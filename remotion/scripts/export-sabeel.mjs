#!/usr/bin/env node
/**
 * Sabeel Studio v10.0 — Unified Broadcast-Safe 30fps Export & QA Pipeline
 *
 * Automates in ONE fast, clean command:
 *   1. Isolated publicDir staging (handles variant slugs + `--input-slug=<dir>`)
 *   2. High-fidelity Remotion 30fps intermediate render (`crf=12`, `jpegQuality=96` or `--png` lossless)
 *   3. Single final broadcast encode:
 *      - Explicit `scale` BT.709 matrix & TV range conversion (`yuv420p`, `bt709`, `tv`, `+faststart`)
 *      - Post-mix `alimiter` master bus guard (`limit=0.89` ≈ `-1.0 dBFS` — zero clipping with stacked SFX!)
 *      - Consistent `AAC 192 kbps / 48 kHz stereo` audio
 *   4. Automated `ffprobe` + EBU R128 loudness (`I` LUFS & `True Peak` dBFS) audit
 *      -> exits with code `1` on failure (unless `--allow-warnings` is supplied!)
 *   5. Guaranteed cleanup of temporary `.raw-*.mp4`, staged junctions, AND Remotion's `serveUrl` bundle dir.
 *
 * Usage:
 *   node scripts/export-sabeel.mjs <slug> [--concurrency=4] [--crf=18] [--png] [--input-slug=<dir>] [--skip-normalize] [--allow-warnings]
 *   (or via npm: npm.cmd run export -- <slug>)
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import {
  cleanupTempPath,
  createIsolatedPublicDir,
  createSingleProjectEntry,
  detectBrowser,
} from './browser-detect.mjs';
import { loadStudioConfig } from './studio-config-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');
const studioCfg = loadStudioConfig(REMOTION_ROOT);

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const slug = positional[0];

if (!slug || args.includes('--help') || args.includes('-h')) {
  console.log(
    'Usage: node scripts/export-sabeel.mjs <slug> [--concurrency=4] [--crf=18] [--png] [--input-slug=<dir>] [--skip-normalize] [--allow-warnings]'
  );
  process.exit(slug ? 0 : 1);
}

const concArg = args.find((a) => a.startsWith('--concurrency='));
const concurrency = concArg
  ? Math.max(1, Math.min(16, Number(concArg.slice('--concurrency='.length)) || 4))
  : 4;
const crfArg = args.find((a) => a.startsWith('--crf='));
const finalCrf = crfArg ? Math.max(12, Math.min(28, Number(crfArg.slice('--crf='.length)) || 18)) : 18;
const inputSlugArg = args.find((a) => a.startsWith('--input-slug='));
const explicitInputSlug = inputSlugArg ? inputSlugArg.slice('--input-slug='.length).trim() : undefined;
const usePngFrames = args.includes('--png');
const skipNormalize = args.includes('--skip-normalize');
const allowWarnings = args.includes('--allow-warnings');
const useFullRoot = args.includes('--full-root');
const buildPack = args.includes('--pack');

const outDir = path.join(REMOTION_ROOT, 'out');
fs.mkdirSync(outDir, { recursive: true });
const finalMp4 = path.join(outDir, `${slug}.mp4`);
const rawMp4 = skipNormalize ? finalMp4 : path.join(outDir, `.raw-${slug}-${process.pid}.mp4`);

const t0 = Date.now();
const staged = createIsolatedPublicDir(REMOTION_ROOT, slug, { inputSlug: explicitInputSlug });
const entry = useFullRoot
  ? { entryPoint: path.join(REMOTION_ROOT, 'src', 'index.ts'), scoped: false, cleanup: () => {} }
  : createSingleProjectEntry(REMOTION_ROOT, slug);
const { browserExecutable, chromeMode } = detectBrowser();
let serveUrl = null;
let expectedWidth = studioCfg.video.width || 1080;
let expectedHeight = studioCfg.video.height || 1920;
let expectedFps = studioCfg.video.fps || 30;

try {
  console.log(
    `[1/4] Bundling "${slug}" (${entry.scoped ? 'single-project entry' : 'full Root.tsx'}, ${staged.isolated ? `isolated -> inputs/${staged.resolvedSlug}` : 'full public fallback'})...`
  );
  serveUrl = await bundle({
    entryPoint: entry.entryPoint,
    publicDir: staged.publicDir,
  });

  const composition = await selectComposition({
    serveUrl,
    id: slug,
    browserExecutable,
    chromeMode,
    chromiumOptions: { gl: 'angle' },
  });
  expectedWidth = composition.width;
  expectedHeight = composition.height;
  expectedFps = composition.fps;

  console.log(
    `[2/4] Rendering "${slug}" (${composition.durationInFrames}f @ ${composition.fps}fps, ${composition.width}x${composition.height}, concurrency=${concurrency}, ${usePngFrames ? 'lossless PNG' : 'JPEG q96'}, ${skipNormalize ? 'direct' : 'near-lossless CRF 12 intermediate'})...`
  );

  let lastLoggedPct = -10;
  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    crf: skipNormalize ? finalCrf : 12,
    imageFormat: usePngFrames ? 'png' : 'jpeg',
    ...(usePngFrames ? {} : { jpegQuality: 96 }),
    pixelFormat: 'yuv420p',
    outputLocation: rawMp4,
    concurrency,
    browserExecutable,
    chromeMode,
    chromiumOptions: { gl: 'angle' },
    timeoutInMilliseconds: 90000,
    onProgress: ({ progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct >= lastLoggedPct + 10 || pct === 100) {
        lastLoggedPct = pct;
        console.log(`  Render progress: ${pct}%`);
      }
    },
  });

  if (!skipNormalize) {
    console.log(
      `[3/4] Final broadcast master pass (explicit BT.709/TV matrix, CRF ${finalCrf}, post-mix alimiter -1.5 dBFS, AAC 192k, +faststart)...`
    );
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
  } else {
    console.log('[3/4] Skipping final normalization pass (--skip-normalize).');
  }
} finally {
  staged.cleanup();
  entry.cleanup();
  if (!skipNormalize) cleanupTempPath(rawMp4, false);
  if (serveUrl && !serveUrl.startsWith('http')) {
    cleanupTempPath(serveUrl, true);
  }
}

console.log('[4/4] Running automated ffprobe + EBU R128 broadcast audit...');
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

const sizeMb = (Number(probe.format?.size || 0) / (1024 * 1024)).toFixed(2);
const audioKbps = aStream.bit_rate ? `${Math.round(Number(aStream.bit_rate) / 1000)}k` : '?';
const elapsedSec = ((Date.now() - t0) / 1000).toFixed(1);

console.log(`\n=== ${studioCfg.channel.nameEn} Studio v10.2 Export Audit ===`);
console.log(`Output          : ${finalMp4} (${sizeMb} MB)`);
console.log(
  `Video           : ${vStream.codec_name} | ${vStream.width}x${vStream.height} | ${vStream.r_frame_rate} fps | ${vStream.pix_fmt} (${vStream.color_range ?? 'n/a'}/${vStream.color_space ?? 'n/a'}) | ${vStream.nb_frames}f`
);
console.log(`Audio           : ${aStream.codec_name} ${audioKbps} | ${aStream.sample_rate} Hz | ${aStream.channels}ch`);
console.log(
  `Loudness        : I = ${Number.isFinite(integratedLufs) ? integratedLufs.toFixed(1) : '?'} LUFS | True Peak = ${Number.isFinite(truePeakDbfs) ? truePeakDbfs.toFixed(1) : '?'} dBFS`
);
console.log(`Total Time      : ${elapsedSec}s`);

const checks = {
  okRes: vStream.width === expectedWidth && vStream.height === expectedHeight,
  okFps: vStream.r_frame_rate === `${expectedFps}/1`,
  okPix: vStream.pix_fmt === 'yuv420p',
  okRange: vStream.color_range === 'tv',
  okSpace: vStream.color_space === 'bt709',
  okLufs: Number.isFinite(integratedLufs) && integratedLufs >= -16.5 && integratedLufs <= -13.0,
  okPeak: Number.isFinite(truePeakDbfs) && truePeakDbfs <= -1.0,
};

const allPass = Object.values(checks).every(Boolean);
if (allPass) {
  console.log('Broadcast Status: PASS (100% YouTube Shorts / Reels / TikTok Ready!)');
  if (buildPack) {
    execFileSync(process.execPath, [path.join(__dirname, 'publish-pack.mjs'), slug], {
      stdio: 'inherit',
    });
  }
} else {
  console.error('Broadcast Status: FAIL ->', checks);
  if (!allowWarnings) {
    process.exitCode = 1;
  } else {
    console.warn('Continuing with exit code 0 due to --allow-warnings.');
  }
}
