#!/usr/bin/env node
/**
 * Sabeel Studio v10.4 — 100% Offline Crash-Proof Auto-Resume Broadcast Export
 *
 * Official Studio Workflow (100% Offline · Auto-Resume Checkpoints · Detached Mode · Live Frame Counter):
 *   1. [Pre-Render] Prepares unified Arabic folder `out/<العنوان بالعربي>/` + writes `publish.md`
 *      (YouTube Shorts · Facebook Reels · TikTok — NO cover.png) BEFORE rendering or detaching!
 *   2. [Offline Bundle] Bundles single-project entry + isolated publicDir 100% offline.
 *   3. [Auto-Resume Render] On Android, renders in atomic 180-frame checkpoints (`--chunk-size=180`)
 *      across 2 isolated worker processes (`concurrency=2`, 0% tiling), printing LIVE REAL-TIME
 *      FRAME COUNTS (`Frame 360 / 1656`) instead of percentages!
 *      - If Android stops the app mid-render, re-running the exact same command resumes automatically
 *        from the last saved 180-frame checkpoint (zero wasted frames!).
 *      - Source fingerprint auto-invalidates old checkpoints if you edit any project file (`--fresh` forces clean start).
 *   4. [Detached Mode] Pass `--detach` (or `npm run export:bg -- <slug>`) to launch fully detached
 *      from the chat session so you can turn OFF internet and let it finish autonomously, with live
 *      local offline Android tray notifications (`agy-notify`) and instant inspection via `--status`!
 *   5. [Finalize] Assembles broadcast MP4 (`bt709/tv`, `CRF 18`, `alimiter -1.5 dBFS`, `AAC 192k`, `+faststart`)
 *      directly to `out/<العنوان بالعربي>/<العنوان بالعربي>.mp4`, clears resume cache, notifies locally,
 *      and EXITS IMMEDIATELY with ZERO post-export steps!
 *
 * Usage:
 *   node scripts/export-sabeel.mjs <slug> [--concurrency=2] [--chunk-size=180] [--fresh] [--detach] [--status] [--crf=18] [--png] [--input-slug=<dir>] [--skip-normalize] [--no-pack] [--audit]
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  bootstrapAndroidRuntime,
  bundleStudioProject,
  getDefaultExportConcurrency,
  getStudioChromiumOptions,
  isAndroidRuntime,
  loadStudioPackage,
  notifyAndroidLocal,
  scanAndroidMediaFile,
} from './android-runtime.mjs';
import {
  cleanupTempPath,
  createIsolatedPublicDir,
  createSingleProjectEntry,
  detectBrowser,
} from './browser-detect.mjs';
import { generatePublishSheet, resolveProjectOutputLayout } from './publish-pack.mjs';
import { loadStudioConfig } from './studio-config-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');
const studioCfg = loadStudioConfig(REMOTION_ROOT);

bootstrapAndroidRuntime();
const { renderMedia, selectComposition } = loadStudioPackage('@remotion/renderer', REMOTION_ROOT);
const chromiumOptions = getStudioChromiumOptions();
const isAndroid = isAndroidRuntime();

// Internal Android single-tab chunk worker mode (guarantees 0% multi-tab tiling + atomic checkpoint write!)
if (process.argv[2] === '--android-chunk') {
  const cfg = JSON.parse(process.argv[3]);
  const chunkTotal = cfg.frameRange[1] - cfg.frameRange[0] + 1;
  let lastReported = -1;
  let lastEncoded = -1;
  let lastStage = '';
  const partOut = `${cfg.outputLocation}.part.mp4`;
  try {
    if (fs.existsSync(partOut)) fs.rmSync(partOut, { force: true });
  } catch {
    // Ignore stale part cleanup error
  }

  await renderMedia({
    composition: cfg.composition,
    serveUrl: cfg.serveUrl,
    codec: 'h264',
    crf: cfg.crf,
    imageFormat: cfg.usePngFrames ? 'png' : 'jpeg',
    ...(cfg.usePngFrames ? {} : { jpegQuality: 96 }),
    pixelFormat: 'yuv420p',
    outputLocation: partOut,
    concurrency: 1,
    frameRange: cfg.frameRange,
    muted: true,
    browserExecutable: cfg.browserExecutable,
    chromeMode: cfg.chromeMode,
    chromiumOptions,
    ...(cfg.port ? { port: cfg.port } : {}),
    timeoutInMilliseconds: 120000,
    onProgress: ({ renderedFrames, encodedFrames, stitchStage }) => {
      const done = Math.min(chunkTotal, Math.max(0, Math.floor(renderedFrames || 0)));
      const enc = Math.min(chunkTotal, Math.max(0, Math.floor(encodedFrames || 0)));
      const stage = stitchStage || '';
      if (done > lastReported) {
        lastReported = done;
        if (typeof process.send === 'function') {
          process.send({
            type: 'frame',
            workerId: cfg.workerId,
            segIndex: cfg.segIndex,
            renderedFrames: done,
            chunkTotal,
          });
        } else {
          console.log(`  [Worker ${cfg.workerId}] Frame ${done} / ${chunkTotal}`);
        }
      } else if (enc > lastEncoded || (stage && stage !== lastStage)) {
        lastEncoded = enc;
        lastStage = stage;
        if (typeof process.send === 'function') {
          process.send({
            type: 'heartbeat',
            workerId: cfg.workerId,
            segIndex: cfg.segIndex,
            encodedFrames: enc,
            stitchStage: stage,
          });
        }
      }
    },
  });

  // Atomically commit finished segment so a mid-render kill can NEVER corrupt a saved checkpoint!
  fs.renameSync(partOut, cfg.outputLocation);
  process.exit(0);
}

const activeWorkerPids = new Set();

function killWorkerProcessGroup(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return;
  try {
    // Negative PID kills the entire detached process group (worker Node + Chromium + GPU + renderer children)
    process.kill(-pid, 'SIGKILL');
  } catch {
    try {
      process.kill(pid, 'SIGKILL');
    } catch {
      // Already exited
    }
  }
}

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    for (const pid of activeWorkerPids) killWorkerProcessGroup(pid);
    process.exit(130);
  });
}

function spawnAndroidChunkWorker(workerCfg, onFrameUpdate) {
  const coldBootTimeoutMs = 90_000;
  const stallTimeoutMs = 60_000;
  const encodeTimeoutMs = 90_000;

  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [__filename, '--android-chunk', JSON.stringify(workerCfg)],
      {
        stdio: ['ignore', 'inherit', 'inherit', 'ipc'],
        env: process.env,
        detached: true,
      }
    );
    if (child.pid) activeWorkerPids.add(child.pid);

    let settled = false;
    let hasFirstFrame = false;
    let inEncodePhase = false;
    let lastActivityMs = Date.now();

    const finish = (fn, val) => {
      if (settled) return;
      settled = true;
      clearInterval(watchdog);
      if (child.pid) activeWorkerPids.delete(child.pid);
      fn(val);
    };

    const watchdog = setInterval(() => {
      if (settled) return;
      const idleMs = Date.now() - lastActivityMs;
      const limitMs = inEncodePhase
        ? encodeTimeoutMs
        : hasFirstFrame
          ? stallTimeoutMs
          : coldBootTimeoutMs;
      if (idleMs >= limitMs) {
        const idleSec = Math.round(idleMs / 1000);
        console.warn(
          `  [Watchdog] Worker ${workerCfg.workerId} (seg ${workerCfg.segIndex}) stalled for ${idleSec}s — killing process group & retrying...`
        );
        killWorkerProcessGroup(child.pid);
        finish(
          reject,
          new Error(
            `Watchdog killed stalled Android worker ${workerCfg.workerId} (seg ${workerCfg.segIndex}) after ${idleSec}s without progress`
          )
        );
      }
    }, 5_000);
    if (typeof watchdog.unref === 'function') watchdog.unref();

    child.on('message', (msg) => {
      if (!msg) return;
      if (msg.type === 'frame') {
        hasFirstFrame = true;
        lastActivityMs = Date.now();
        if (onFrameUpdate) {
          onFrameUpdate(msg.workerId, msg.segIndex, msg.renderedFrames, msg.chunkTotal);
        }
      } else if (msg.type === 'heartbeat') {
        inEncodePhase = true;
        lastActivityMs = Date.now();
      }
    });
    child.on('error', (err) => {
      killWorkerProcessGroup(child.pid);
      finish(reject, err);
    });
    child.on('exit', (code) => {
      killWorkerProcessGroup(child.pid);
      if (code === 0) finish(resolve);
      else
        finish(
          reject,
          new Error(
            `Android chunk worker ${workerCfg.workerId} (seg ${workerCfg.segIndex}) exited with code ${code}`
          )
        );
    });
  });
}

function walkFilesForHash(dir, hash) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walkFilesForHash(full, hash);
    } else if (ent.isFile()) {
      const st = fs.statSync(full);
      hash.update(`${path.relative(REMOTION_ROOT, full)}:${st.size}:${Math.floor(st.mtimeMs)}\n`);
    }
  }
}

function computeResumeFingerprint(slug, extraMeta) {
  const hash = crypto.createHash('sha1');
  hash.update(JSON.stringify(extraMeta));
  walkFilesForHash(path.join(REMOTION_ROOT, 'src', 'projects', slug), hash);
  walkFilesForHash(path.join(REMOTION_ROOT, 'public', 'inputs', slug), hash);
  return hash.digest('hex').slice(0, 16);
}

function buildCheckpointSegments(startFrame, endFrame, chunkSize) {
  const segments = [];
  let cursor = startFrame;
  while (cursor <= endFrame) {
    let segEnd = Math.min(endFrame, cursor + chunkSize - 1);
    const remainingAfter = endFrame - segEnd;
    // Merge a tiny tail (< 35% of chunkSize, < 48f) into the current segment to avoid extra browser boot
    if (remainingAfter > 0 && remainingAfter < Math.min(48, Math.floor(chunkSize * 0.35))) {
      segEnd = endFrame;
    }
    segments.push({
      index: segments.length,
      start: cursor,
      end: segEnd,
      count: segEnd - cursor + 1,
      fileName: `seg_${String(cursor).padStart(5, '0')}_${String(segEnd).padStart(5, '0')}.mp4`,
    });
    cursor = segEnd + 1;
  }
  return segments;
}

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const slug = positional[0];

if (!slug || args.includes('--help') || args.includes('-h')) {
  console.log(
    'Usage: node scripts/export-sabeel.mjs <slug> [--concurrency=2] [--chunk-size=180] [--fresh] [--detach] [--status] [--crf=18] [--png] [--input-slug=<dir>] [--skip-normalize] [--no-pack] [--audit]'
  );
  process.exit(slug ? 0 : 1);
}

const logsRoot = path.join(REMOTION_ROOT, '.cache', 'export-logs');
const resumeRoot = path.join(REMOTION_ROOT, '.cache', 'export-resume');
const logFile = path.join(logsRoot, `${slug}.log`);
const pidFile = path.join(logsRoot, `${slug}.pid`);
const layout = resolveProjectOutputLayout(REMOTION_ROOT, slug);

// Instant offline status checker (`npm run export:status -- <slug>`)
if (args.includes('--status')) {
  let pid = null;
  if (fs.existsSync(pidFile)) {
    pid = Number(fs.readFileSync(pidFile, 'utf8').trim()) || null;
  }
  const running = isPidAlive(pid);
  const resDir = path.join(resumeRoot, slug);
  let savedSegs = 0;
  let totalSegs = 0;
  let savedFrames = 0;
  let totalFrames = 0;
  if (fs.existsSync(path.join(resDir, 'meta.json'))) {
    try {
      const meta = JSON.parse(fs.readFileSync(path.join(resDir, 'meta.json'), 'utf8'));
      totalSegs = Array.isArray(meta.segments) ? meta.segments.length : 0;
      totalFrames = Number(meta.totalFrames) || 0;
      for (const s of meta.segments || []) {
        const sp = path.join(resDir, s.fileName);
        if (fs.existsSync(sp) && fs.statSync(sp).size > 16_000) {
          savedSegs++;
          savedFrames += s.count;
        }
      }
    } catch {
      // Ignore malformed meta
    }
  }
  const mp4Exists = fs.existsSync(layout.mp4Path);
  const mp4SizeMb = mp4Exists ? (fs.statSync(layout.mp4Path).size / (1024 * 1024)).toFixed(2) : null;

  console.log(`=== Sabeel Offline Export Status: ${slug} ===`);
  console.log(`Process     : ${running ? `RUNNING (PID ${pid})` : mp4Exists ? 'FINISHED' : 'STOPPED / NOT RUNNING'}`);
  if (totalSegs > 0) {
    console.log(`Checkpoints : ${savedSegs} / ${totalSegs} segments saved (${savedFrames} / ${totalFrames} frames safe on disk)`);
  }
  console.log(`Final MP4   : ${mp4Exists ? `READY (${mp4SizeMb} MB) -> ${layout.mp4Path}` : 'Not assembled yet'}`);
  if (fs.existsSync(logFile)) {
    const lines = fs
      .readFileSync(logFile, 'utf8')
      .split(/\r?\n/)
      .filter((l) => l.trim().length > 0);
    const tail = lines.slice(-6);
    if (tail.length > 0) {
      console.log('Latest Log  :');
      for (const l of tail) console.log(`  ${l}`);
    }
  }
  process.exit(0);
}

const defaultConcurrency = getDefaultExportConcurrency();
const concArg = args.find((a) => a.startsWith('--concurrency='));
const concurrency = concArg
  ? Math.max(
      1,
      Math.min(isAndroid ? 2 : 16, Number(concArg.slice('--concurrency='.length)) || defaultConcurrency)
    )
  : defaultConcurrency;
const chunkSizeArg = args.find((a) => a.startsWith('--chunk-size='));
const chunkSize = chunkSizeArg
  ? Math.max(30, Math.min(600, Number(chunkSizeArg.slice('--chunk-size='.length)) || 180))
  : 180;
const crfArg = args.find((a) => a.startsWith('--crf='));
const finalCrf = crfArg ? Math.max(12, Math.min(28, Number(crfArg.slice('--crf='.length)) || 18)) : 18;
const inputSlugArg = args.find((a) => a.startsWith('--input-slug='));
const explicitInputSlug = inputSlugArg ? inputSlugArg.slice('--input-slug='.length).trim() : undefined;
const outArg = args.find((a) => a.startsWith('--out='));
const explicitOut = outArg ? path.resolve(outArg.slice('--out='.length).trim()) : undefined;
const rangeArg = args.find((a) => a.startsWith('--frame-range='));
const parsedRange = rangeArg
  ? rangeArg
      .slice('--frame-range='.length)
      .split('-')
      .map((n) => Number(n.trim()))
  : null;
const explicitFrameRange =
  parsedRange && parsedRange.length === 2 && parsedRange.every((n) => Number.isFinite(n) && n >= 0)
    ? [Math.floor(parsedRange[0]), Math.floor(parsedRange[1])]
    : undefined;
const usePngFrames = args.includes('--png');
const skipNormalize = args.includes('--skip-normalize');
const allowWarnings = args.includes('--allow-warnings');
const useFullRoot = args.includes('--full-root');
const runPostAudit = args.includes('--audit');
const forceFresh = args.includes('--fresh');
const detachMode = args.includes('--detach');
const skipPublishSheet = args.includes('--no-pack') || Boolean(explicitOut);
const alreadyPrepped = args.includes('--prepped');

const outDir = explicitOut ? path.dirname(explicitOut) : layout.folder;
fs.mkdirSync(outDir, { recursive: true });
const finalMp4 = explicitOut || layout.mp4Path;
const rawMp4 = skipNormalize ? finalMp4 : path.join(outDir, `.raw-${slug}-${process.pid}.mp4`);
const notifyTag = `sabeel-export-${slug}`;

// [1/3] PRE-RENDER PREP: Generate `publish.md` BEFORE detaching or rendering (ZERO post-export operations!)
if (!alreadyPrepped) {
  if (!skipPublishSheet) {
    const prepSheet = generatePublishSheet(REMOTION_ROOT, slug, {
      outDir,
      probeExisting: false,
    });
    console.log(`[1/3] Pre-Render Ready -> ${prepSheet.sheetPath} (YouTube · Facebook · TikTok, offline)`);
  } else {
    console.log(`[1/3] Pre-Render Ready -> ${outDir}`);
  }
}

// Detached offline launcher (`npm run export:bg -- <slug>`): survives chat restarts & offline mode!
if (detachMode) {
  fs.mkdirSync(logsRoot, { recursive: true });
  const forwardedArgs = args.filter((a) => a !== '--detach');
  forwardedArgs.push('--prepped');
  const logFd = fs.openSync(logFile, 'w');
  const child = spawn(process.execPath, [__filename, ...forwardedArgs], {
    cwd: REMOTION_ROOT,
    detached: true,
    stdio: ['ignore', logFd, logFd],
    env: process.env,
  });
  fs.closeSync(logFd);
  fs.writeFileSync(pidFile, `${child.pid}\n`, 'utf8');
  child.unref();

  notifyAndroidLocal({
    title: '🚀 بدأ رندر سبيل (أوفلاين)',
    message: `${layout.titleAr} — حفظ تلقائي كل ${chunkSize} فريم`,
    tag: notifyTag,
  });

  console.log(`[Detached Offline Export Started]`);
  console.log(`  PID    : ${child.pid}`);
  console.log(`  Log    : ${logFile}`);
  console.log(`  Check  : npm run export:status -- ${slug}`);
  console.log(`  Status : 100% OFFLINE READY — safe to turn OFF internet while rendering!`);
  process.exit(0);
}

const t0 = Date.now();
const staged = createIsolatedPublicDir(REMOTION_ROOT, slug, { inputSlug: explicitInputSlug });
const entry = useFullRoot
  ? { entryPoint: path.join(REMOTION_ROOT, 'src', 'index.ts'), scoped: false, cleanup: () => {} }
  : createSingleProjectEntry(REMOTION_ROOT, slug);
const { browserExecutable, chromeMode } = detectBrowser();
let serveUrl = null;
let exportSucceeded = false;
let expectedWidth = studioCfg.video.width || 1080;
let expectedHeight = studioCfg.video.height || 1920;
let expectedFps = studioCfg.video.fps || 30;

const rangeTag = explicitFrameRange ? `${slug}__${explicitFrameRange[0]}_${explicitFrameRange[1]}` : slug;
const resumeDir = path.join(resumeRoot, rangeTag);

try {
  console.log(
    `[2/3] Offline Bundling "${slug}" (${entry.scoped ? 'single-project entry' : 'full Root.tsx'}, ${staged.isolated ? `isolated -> inputs/${staged.resolvedSlug}` : 'full public fallback'})...`
  );
  serveUrl = await bundleStudioProject({
    remotionRoot: REMOTION_ROOT,
    entryPoint: entry.entryPoint,
    publicDir: staged.publicDir,
  });

  const exportBasePort = 35000 + Math.floor(Math.random() * 5000);
  const composition = await selectComposition({
    serveUrl,
    id: slug,
    browserExecutable,
    chromeMode,
    chromiumOptions,
    port: exportBasePort,
  });
  expectedWidth = composition.width;
  expectedHeight = composition.height;
  expectedFps = composition.fps;

  const frameRange = explicitFrameRange
    ? [
        Math.max(0, Math.min(composition.durationInFrames - 1, explicitFrameRange[0])),
        Math.max(0, Math.min(composition.durationInFrames - 1, explicitFrameRange[1])),
      ]
    : [0, composition.durationInFrames - 1];
  const totalFrames = frameRange[1] - frameRange[0] + 1;
  const useAndroidCheckpointedExport =
    isAndroid && (concurrency > 1 || totalFrames > chunkSize) && totalFrames >= 60;

  if (useAndroidCheckpointedExport) {
    const segments = buildCheckpointSegments(frameRange[0], frameRange[1], chunkSize);
    const fingerprint = computeResumeFingerprint(slug, {
      slug,
      frameRange,
      totalFrames,
      fps: composition.fps,
      width: composition.width,
      height: composition.height,
      chunkSize,
      usePngFrames,
      crf: skipNormalize ? finalCrf : 12,
    });

    const metaPath = path.join(resumeDir, 'meta.json');
    let canResume = false;
    if (!forceFresh && fs.existsSync(metaPath)) {
      try {
        const prev = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        if (prev && prev.fingerprint === fingerprint) {
          canResume = true;
        }
      } catch {
        canResume = false;
      }
    }

    if (!canResume && fs.existsSync(resumeDir)) {
      fs.rmSync(resumeDir, { recursive: true, force: true });
    }
    fs.mkdirSync(resumeDir, { recursive: true });
    fs.writeFileSync(
      metaPath,
      JSON.stringify({ slug, fingerprint, totalFrames, frameRange, chunkSize, segments }, null, 2),
      'utf8'
    );

    // Clean any incomplete `.part.*` files left over from a previous abrupt kill
    for (const f of fs.readdirSync(resumeDir)) {
      if (f.endsWith('.part.mp4') || f.endsWith('.part.aac')) {
        try {
          fs.rmSync(path.join(resumeDir, f), { force: true });
        } catch {
          // Ignore
        }
      }
    }

    const pendingSegments = [];
    let savedFrames = 0;
    let savedSegCount = 0;
    for (const seg of segments) {
      const segPath = path.join(resumeDir, seg.fileName);
      if (canResume && fs.existsSync(segPath) && fs.statSync(segPath).size > 16_000) {
        savedFrames += seg.count;
        savedSegCount++;
      } else {
        pendingSegments.push(seg);
      }
    }

    console.log(
      `[3/3] Offline Checkpointed Rendering "${slug}" (${totalFrames} frames @ ${composition.fps}fps, ${composition.width}x${composition.height}, ${concurrency} isolated workers, ${segments.length} checkpoints x ~${chunkSize}f${savedFrames > 0 ? `, RESUMING from ${savedFrames}/${totalFrames} saved!` : ''})...`
    );

    const activeWorkerDone = new Array(concurrency).fill(0);
    const activeWorkerTotal = new Array(concurrency).fill(0);
    let lastCombined = savedFrames;

    const reportCombinedProgress = () => {
      const inFlight = activeWorkerDone.reduce((acc, n) => acc + n, 0);
      const combined = Math.min(totalFrames, savedFrames + inFlight);
      if (combined > lastCombined) {
        lastCombined = combined;
        const parts = [];
        if (savedFrames > 0) parts.push(`Saved: ${savedFrames}`);
        for (let i = 0; i < concurrency; i++) {
          if (activeWorkerTotal[i] > 0) {
            parts.push(`W${i}: ${activeWorkerDone[i]}/${activeWorkerTotal[i]}`);
          }
        }
        console.log(`  [Render] Frame ${combined} / ${totalFrames} (${parts.join(' | ')})`);
      }
    };

    let queueCursor = 0;
    const runWorkerLoop = async (workerId) => {
      while (true) {
        const nextIdx = queueCursor++;
        if (nextIdx >= pendingSegments.length) {
          activeWorkerDone[workerId] = 0;
          activeWorkerTotal[workerId] = 0;
          return;
        }
        const seg = pendingSegments[nextIdx];
        const segPath = path.join(resumeDir, seg.fileName);
        activeWorkerDone[workerId] = 0;
        activeWorkerTotal[workerId] = seg.count;

        const maxAttempts = 3;
        let segDone = false;
        let lastErr = null;
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
          activeWorkerDone[workerId] = 0;
          try {
            await spawnAndroidChunkWorker(
              {
                workerId,
                segIndex: seg.index,
                composition,
                serveUrl,
                crf: skipNormalize ? finalCrf : 12,
                usePngFrames,
                outputLocation: segPath,
                frameRange: [seg.start, seg.end],
                browserExecutable,
                chromeMode,
                port: exportBasePort + 10 + workerId * 20 + ((seg.index * 3 + attempt) % 19),
              },
              (wid, _segIdx, done, total) => {
                activeWorkerDone[wid] = done;
                activeWorkerTotal[wid] = total;
                reportCombinedProgress();
              }
            );
            segDone = true;
            break;
          } catch (err) {
            lastErr = err;
            if (attempt < maxAttempts) {
              console.warn(
                `  [Retry] Worker ${workerId} seg ${seg.index} failed on attempt ${attempt}/${maxAttempts}; retrying cleanly in 2s...`
              );
              await new Promise((r) => setTimeout(r, 2000));
            }
          }
        }
        if (!segDone) {
          throw lastErr;
        }

        // Segment atomically committed on disk!
        savedFrames += seg.count;
        savedSegCount++;
        activeWorkerDone[workerId] = 0;
        activeWorkerTotal[workerId] = 0;
        console.log(
          `  [Checkpoint] Saved ${savedSegCount}/${segments.length} (${savedFrames} / ${totalFrames} frames safe on disk)`
        );
        notifyAndroidLocal({
          title: '⏳ رندر سبيل (أوفلاين)',
          message: `حفظ ${savedFrames} / ${totalFrames} فريم (${savedSegCount}/${segments.length}) — ${layout.titleAr}`,
          tag: notifyTag,
        });
      }
    };

    const audioPath = path.join(resumeDir, 'full_audio.aac');
    const audioPartPath = path.join(resumeDir, 'full_audio.part.aac');
    const needAudio = !(canResume && fs.existsSync(audioPath) && fs.statSync(audioPath).size > 16_000);

    // Extract audio FIRST (~4-6s) so peak concurrency stays at 2 Chromium browsers (never 3!) on Android RAM
    if (needAudio) {
      await renderMedia({
        composition,
        serveUrl,
        codec: 'aac',
        outputLocation: audioPartPath,
        frameRange,
        browserExecutable,
        chromeMode,
        chromiumOptions,
        port: exportBasePort + 80,
        timeoutInMilliseconds: 120000,
      })
        .then(() => {
          if (fs.existsSync(audioPartPath) && fs.statSync(audioPartPath).size > 0) {
            fs.renameSync(audioPartPath, audioPath);
          }
        })
        .catch(() => {});
    }

    const promises = [];
    const activeWorkers = Math.min(concurrency, Math.max(1, pendingSegments.length));
    if (pendingSegments.length > 0) {
      for (let w = 0; w < activeWorkers; w++) {
        // Stagger worker Chromium launches by 2.5s to prevent simultaneous Android GPU/decoder contention at Frame 0
        promises.push(
          (async () => {
            if (w > 0) await new Promise((r) => setTimeout(r, w * 2500));
            await runWorkerLoop(w);
          })()
        );
      }
    }

    await Promise.all(promises);

    const chunkFiles = segments.map((s) => path.join(resumeDir, s.fileName));
    const listPath = path.join(resumeDir, 'concat.txt');
    fs.writeFileSync(
      listPath,
      chunkFiles.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n') + '\n'
    );

    const hasAudio = fs.existsSync(audioPath) && fs.statSync(audioPath).size > 0;

    // Single-pass offline FFmpeg assemble -> final broadcast MP4 directly (ZERO post-export ops!)
    if (skipNormalize) {
      const ffArgs = ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', listPath];
      if (hasAudio) {
        ffArgs.push('-i', audioPath, '-c:v', 'copy', '-c:a', 'copy', '-movflags', '+faststart', finalMp4);
      } else {
        ffArgs.push('-c:v', 'copy', '-movflags', '+faststart', finalMp4);
      }
      execFileSync('ffmpeg', ffArgs, { stdio: 'inherit' });
    } else {
      const ffArgs = ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', listPath];
      if (hasAudio) {
        ffArgs.push('-i', audioPath);
      }
      ffArgs.push(
        '-vf',
        'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int',
        '-c:v',
        'libx264',
        '-preset',
        'fast',
        '-crf',
        String(finalCrf),
        '-pix_fmt',
        'yuv420p',
        '-colorspace',
        'bt709',
        '-color_primaries',
        'bt709',
        '-color_trc',
        'bt709',
        '-color_range',
        'tv'
      );
      if (hasAudio) {
        ffArgs.push(
          '-af',
          'alimiter=limit=0.84:attack=5:release=50:level=false',
          '-c:a',
          'aac',
          '-b:a',
          '192k',
          '-ar',
          '48000',
          '-ac',
          '2'
        );
      }
      ffArgs.push('-movflags', '+faststart', finalMp4);
      execFileSync('ffmpeg', ffArgs, { stdio: 'inherit' });
    }
    exportSucceeded = true;
  } else {
    console.log(
      `[3/3] Offline Rendering "${slug}" (${totalFrames} frames${explicitFrameRange ? ` [${frameRange[0]}..${frameRange[1]}]` : ''} @ ${composition.fps}fps, ${composition.width}x${composition.height}, concurrency=${isAndroid ? 1 : concurrency})...`
    );
    let lastRendered = -1;
    await renderMedia({
      composition,
      serveUrl,
      codec: 'h264',
      crf: skipNormalize ? finalCrf : 12,
      imageFormat: usePngFrames ? 'png' : 'jpeg',
      ...(usePngFrames ? {} : { jpegQuality: 96 }),
      pixelFormat: 'yuv420p',
      outputLocation: rawMp4,
      concurrency: isAndroid ? 1 : concurrency,
      ...(explicitFrameRange ? { frameRange } : {}),
      browserExecutable,
      chromeMode,
      chromiumOptions,
      port: exportBasePort + 10,
      timeoutInMilliseconds: isAndroid ? 120000 : 90000,
      onProgress: ({ renderedFrames }) => {
        const done = Math.min(totalFrames, Math.max(0, Math.floor(renderedFrames || 0)));
        if (done > lastRendered) {
          lastRendered = done;
          console.log(`  [Render] Frame ${done} / ${totalFrames}`);
        }
      },
    });

    if (!skipNormalize) {
      execFileSync(
        'ffmpeg',
        [
          '-y',
          '-v',
          'error',
          '-i',
          rawMp4,
          '-vf',
          'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int',
          '-c:v',
          'libx264',
          '-preset',
          'fast',
          '-crf',
          String(finalCrf),
          '-pix_fmt',
          'yuv420p',
          '-colorspace',
          'bt709',
          '-color_primaries',
          'bt709',
          '-color_trc',
          'bt709',
          '-color_range',
          'tv',
          '-af',
          'alimiter=limit=0.84:attack=5:release=50:level=false',
          '-c:a',
          'aac',
          '-b:a',
          '192k',
          '-ar',
          '48000',
          '-ac',
          '2',
          '-movflags',
          '+faststart',
          finalMp4,
        ],
        { stdio: 'inherit' }
      );
    }
    exportSucceeded = true;
  }
} finally {
  staged.cleanup();
  entry.cleanup();
  if (!skipNormalize && rawMp4 !== finalMp4) cleanupTempPath(rawMp4, false);
  if (serveUrl && !serveUrl.startsWith('http')) {
    cleanupTempPath(serveUrl, true);
  }
  // Only delete resume checkpoints after final MP4 is safely written; keep them intact on crash/kill!
  if (exportSucceeded && fs.existsSync(resumeDir)) {
    cleanupTempPath(resumeDir, true);
  }
}

scanAndroidMediaFile(finalMp4);
const sizeMb = (fs.statSync(finalMp4).size / (1024 * 1024)).toFixed(2);
const elapsedSec = ((Date.now() - t0) / 1000).toFixed(1);

notifyAndroidLocal({
  title: `✅ اكتمل تصدير ${studioCfg.channel.name} (أوفلاين)`,
  message: `${layout.titleAr} (${sizeMb} MB · ${elapsedSec}s)`,
  tag: notifyTag,
});

console.log(`\n=== ${studioCfg.channel.nameEn} Studio v10.4 Export Complete (100% Offline) ===`);
console.log(`Output     : ${finalMp4} (${sizeMb} MB)`);
console.log(`Total Time : ${elapsedSec}s`);

// Optional post-export audit ONLY when explicitly requested via `--audit` (ZERO post-export operations by default!)
if (runPostAudit) {
  const probeOut = execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'stream=codec_name,width,height,pix_fmt,color_range,color_space,r_frame_rate,nb_frames,duration,bit_rate,sample_rate,channels',
      '-show_entries',
      'format=duration,size',
      '-of',
      'json',
      finalMp4,
    ],
    { encoding: 'utf8' }
  );
  const probe = JSON.parse(probeOut);
  const vStream = probe.streams.find((s) => s.width && s.height) ?? {};
  const aStream = probe.streams.find((s) => s.sample_rate) ?? {};
  const loudProbe = spawnSync(
    'ffmpeg',
    ['-hide_banner', '-nostats', '-i', finalMp4, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
    { encoding: 'utf8' }
  );
  const loudErr = loudProbe.stderr || '';
  const iMatch = loudErr.match(/Integrated loudness:\s*\r?\n\s*I:\s*([-0-9.]+)\s*LUFS/);
  const tpMatch = loudErr.match(/True peak:\s*\r?\n\s*Peak:\s*([-0-9.]+)\s*dBFS/);
  const integratedLufs = iMatch ? Number(iMatch[1]) : NaN;
  const truePeakDbfs = tpMatch ? Number(tpMatch[1]) : NaN;
  const audioKbps = aStream.bit_rate ? `${Math.round(Number(aStream.bit_rate) / 1000)}k` : '?';

  console.log(
    `Video      : ${vStream.codec_name} | ${vStream.width}x${vStream.height} | ${vStream.r_frame_rate} fps | ${vStream.pix_fmt} (${vStream.color_range ?? 'n/a'}/${vStream.color_space ?? 'n/a'}) | ${vStream.nb_frames}f`
  );
  console.log(`Audio      : ${aStream.codec_name} ${audioKbps} | ${aStream.sample_rate} Hz | ${aStream.channels}ch`);
  console.log(
    `Loudness   : I = ${Number.isFinite(integratedLufs) ? integratedLufs.toFixed(1) : '?'} LUFS | True Peak = ${Number.isFinite(truePeakDbfs) ? truePeakDbfs.toFixed(1) : '?'} dBFS`
  );

  const checks = {
    okRes: vStream.width === expectedWidth && vStream.height === expectedHeight,
    okFps: vStream.r_frame_rate === `${expectedFps}/1`,
    okPix: vStream.pix_fmt === 'yuv420p',
    okRange: vStream.color_range === 'tv',
    okSpace: vStream.color_space === 'bt709',
    okLufs: Number.isFinite(integratedLufs) && integratedLufs >= -16.5 && integratedLufs <= -13.0,
    okPeak: Number.isFinite(truePeakDbfs) && truePeakDbfs <= -1.0,
  };
  if (Object.values(checks).every(Boolean)) {
    console.log('Audit      : PASS (100% YouTube Shorts / Reels / TikTok Ready!)');
  } else {
    console.error('Audit      : FAIL ->', checks);
    if (!allowWarnings) process.exitCode = 1;
  }
}
