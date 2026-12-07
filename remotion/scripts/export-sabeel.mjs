#!/usr/bin/env node
/**
 * Sabeel Studio v9.0 — Unified Broadcast-Safe 30fps Export & QA Pipeline
 *
 * Automates in ONE fast command:
 *   1. Isolated publicDir staging (links ONLY shared/, sfx/, and inputs/<slug>/ — avoids copying 285MB+ of archived WAVs!)
 *   2. Native 30fps Remotion H.264 render
 *   3. Broadcast color-range normalization -> exact `yuv420p` (`bt709`, `color_range=tv`, `-movflags +faststart`, lossless audio copy)
 *   4. Automated `ffprobe` + EBU R128 loudness (`I` LUFS & `True Peak` dBFS) pass/fail verification!
 *
 * Usage:
 *   node scripts/export-sabeel.mjs <slug> [--concurrency=4] [--skip-normalize]
 *   (or via npm: npm.cmd run export -- <slug>)
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { createIsolatedPublicDir, detectBrowser } from './browser-detect.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const slug = positional[0];

if (!slug || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node scripts/export-sabeel.mjs <slug> [--concurrency=4] [--skip-normalize]');
  process.exit(slug ? 0 : 1);
}

const concArg = args.find((a) => a.startsWith('--concurrency='));
const concurrency = concArg ? Math.max(1, Math.min(16, Number(concArg.slice('--concurrency='.length)) || 4)) : 4;
const skipNormalize = args.includes('--skip-normalize');

const outDir = path.join(REMOTION_ROOT, 'out');
fs.mkdirSync(outDir, { recursive: true });
const finalMp4 = path.join(outDir, `${slug}.mp4`);
const rawMp4 = skipNormalize ? finalMp4 : path.join(outDir, `.raw-${slug}.mp4`);

const t0 = Date.now();
const staged = createIsolatedPublicDir(REMOTION_ROOT, slug);
const { browserExecutable, chromeMode } = detectBrowser();

try {
  console.log(`[1/4] Bundling isolated "${slug}" (skipping archived project media)...`);
  const serveUrl = await bundle({
    entryPoint: path.join(REMOTION_ROOT, 'src', 'index.ts'),
    publicDir: staged.publicDir,
  });

  const composition = await selectComposition({
    serveUrl,
    id: slug,
    browserExecutable,
    chromeMode,
    chromiumOptions: { gl: 'angle' },
  });

  console.log(
    `[2/4] Rendering "${slug}" (${composition.durationInFrames}f @ ${composition.fps}fps, ${composition.width}x${composition.height}, concurrency=${concurrency})...`
  );

  let lastLoggedPct = -10;
  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    imageFormat: 'jpeg',
    jpegQuality: 92,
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
} finally {
  staged.cleanup();
}

if (!skipNormalize) {
  console.log('[3/4] Normalizing color range to strict broadcast yuv420p (bt709, tv, +faststart)...');
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      rawMp4,
      '-c:v',
      'libx264',
      '-preset',
      'fast',
      '-crf',
      '18',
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
      '-c:a',
      'copy',
      '-movflags',
      '+faststart',
      finalMp4,
    ],
    { stdio: 'inherit' }
  );
  if (fs.existsSync(rawMp4)) fs.unlinkSync(rawMp4);
} else {
  console.log('[3/4] Skipping color normalization (--skip-normalize).');
}

console.log('[4/4] Running automated ffprobe + EBU R128 broadcast audit...');
const probeOut = execFileSync(
  'ffprobe',
  [
    '-v',
    'error',
    '-show_entries',
    'stream=codec_name,width,height,pix_fmt,color_range,r_frame_rate,nb_frames,duration,sample_rate,channels',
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
const elapsedSec = ((Date.now() - t0) / 1000).toFixed(1);

console.log('\n=== Sabeel Studio v9.0 Export Audit ===');
console.log(`Output          : ${finalMp4} (${sizeMb} MB)`);
console.log(`Video           : ${vStream.codec_name} | ${vStream.width}x${vStream.height} | ${vStream.r_frame_rate} fps | ${vStream.pix_fmt} (${vStream.color_range ?? 'n/a'}) | ${vStream.nb_frames}f`);
console.log(`Audio           : ${aStream.codec_name} | ${aStream.sample_rate} Hz | ${aStream.channels}ch`);
console.log(`Loudness        : I = ${Number.isFinite(integratedLufs) ? integratedLufs.toFixed(1) : '?'} LUFS | True Peak = ${Number.isFinite(truePeakDbfs) ? truePeakDbfs.toFixed(1) : '?'} dBFS`);
console.log(`Total Time      : ${elapsedSec}s`);

const okRes = vStream.width === 1080 && vStream.height === 1920;
const okFps = vStream.r_frame_rate === '30/1';
const okPix = vStream.pix_fmt === 'yuv420p';
const okLufs = Number.isFinite(integratedLufs) && integratedLufs >= -16.5 && integratedLufs <= -13.0;
const okPeak = Number.isFinite(truePeakDbfs) && truePeakDbfs <= -1.0;

if (okRes && okFps && okPix && okLufs && okPeak) {
  console.log('Broadcast Status: PASS (100% YouTube Shorts / Reels / TikTok Ready!)');
} else {
  console.warn('Broadcast Status: CHECK WARNINGS ->', { okRes, okFps, okPix, okLufs, okPeak });
}
