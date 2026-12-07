#!/usr/bin/env node
/**
 * Reads `scenes.json` and converts each raw Veo clip in `assets/clips/scene_01..09.mp4`
 * into a muted (`-an`), 30fps, exact-duration (with +6f safety pad), broadcast `bt709`
 * `yuv420p`, keyframe-dense (`-g 15`) ready clip in `assets/clips_ready/scene_XX.mp4`.
 *
 * Also fixes framing anomalies detected during visual QA:
 *  - `scene_02`: removes 362px top/bottom letterbox bars via subtle 1.10x lift + smoothstep
 *    feathered vertical blend into a darkened, softly blurred ambient extension (full-bleed 9:16).
 *  - `scene_04`: crops 14px/25px to eliminate faint rounded black corners cleanly.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFile, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..', '..', '..');
const WORKSPACE_ROOT = path.resolve(REMOTION_ROOT, '..');
const SCENES_JSON = path.join(__dirname, 'scenes.json');

const data = JSON.parse(fs.readFileSync(SCENES_JSON, 'utf8'));
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const onlySet = onlyArg
  ? new Set(onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean))
  : null;
const fps = data.project.fps || 30;
const rawDir = path.join(WORKSPACE_ROOT, data.paths.clipsDirWorkspacePath);
const readyDir = path.join(path.dirname(rawDir), 'clips_ready');
fs.mkdirSync(readyDir, { recursive: true });

// Pre-build a 1-frame smoothstep vertical feather mask for scene_02 (1080x1316)
const maskPath = path.join(os.tmpdir(), 'sabeel-scene02-feather-1080x1316.png');
execFileSync(
  'ffmpeg',
  [
    '-y',
    '-hide_banner',
    '-loglevel',
    'error',
    '-f',
    'lavfi',
    '-i',
    "nullsrc=s=1080x1316,format=gray,geq=lum='255*st(0,clip(min(Y,H-1-Y)/155,0,1))*ld(0)*ld(0)*(3-2*ld(0))'",
    '-frames:v',
    '1',
    maskPath,
  ],
  { stdio: 'inherit' }
);

function probeDuration(filePath) {
  const out = execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-select_streams',
      'v:0',
      '-show_entries',
      'stream=duration',
      '-of',
      'default=nw=1:nk=1',
      filePath,
    ],
    { encoding: 'utf8' }
  ).trim();
  const v = Number(out);
  if (Number.isFinite(v) && v > 0.2) return v;
  const fmtOut = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', filePath],
    { encoding: 'utf8' }
  ).trim();
  return Number(fmtOut) || 3.916667;
}

function runFfmpeg(args) {
  return new Promise((resolve, reject) => {
    execFile('ffmpeg', args, { maxBuffer: 10 * 1024 * 1024 }, (err, _stdout, stderr) => {
      if (err) {
        reject(new Error(stderr || err.message));
      } else {
        resolve();
      }
    });
  });
}

async function processScene(scene) {
  const inFile = path.join(rawDir, scene.filename);
  const outFile = path.join(readyDir, scene.filename);
  if (!fs.existsSync(inFile)) {
    throw new Error(`Missing raw clip: ${inFile}`);
  }

  const srcDur = probeDuration(inFile);
  // Target exact sequence frames + 8 safety pad frames (~0.27s) so OffthreadVideo never stalls on tail
  const targetFrames = scene.sequenceDurationFramesWithTransition + 8;
  const targetSec = targetFrames / fps;
  const stretch = (targetSec / srcDur).toFixed(6);

  const retime = `setpts=${stretch}*PTS,framerate=fps=${fps}:interp_start=0:interp_end=255:scene=100`;
  const colorArgs = [
    '-c:v',
    'libx264',
    '-preset',
    'superfast',
    '-crf',
    '16',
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
    '-g',
    '15',
    '-movflags',
    '+faststart',
  ];

  const t0 = Date.now();
  let args;
  if (scene.id === 'scene_02') {
    // Seamless dark espresso cathedral fade (NO offset blurred bright window pillar!)
    // Uses crisp nearest-frame retime (`fps=30`, ZERO double-rim ghosting on horizontal pan!)
    // + fast downscaled ambient fill (`135x240 -> gblur=sigma=8 -> 1080x1920`) blended softly into #0D0A08.
    const sharpRetime = `crop=1080:1196:0:362,setpts=${stretch}*PTS,fps=${fps}`;
    const fc = [
      `color=c=#0D0A08:s=1080x1920:r=${fps},format=yuv420p[bg_solid]`,
      `[0:v]${sharpRetime},scale=1188:1316:flags=lanczos,crop=1080:1316:54:0,split=2[fg_src][amb_src]`,
      `[amb_src]scale=135:240:flags=bilinear,gblur=sigma=10,eq=brightness=-0.26:saturation=0.50,scale=1080:1920:flags=bilinear,format=yuv420p[amb]`,
      `[bg_solid][amb]blend=all_mode=normal:all_opacity=0.36:shortest=1[bg]`,
      `[fg_src]format=rgba[fg_rgba]`,
      `[1:v]format=gray[mask]`,
      `[fg_rgba][mask]alphamerge[fg]`,
      `[bg][fg]overlay=0:302:shortest=1:format=auto,format=yuv420p[vout]`,
    ].join(';');
    args = [
      '-y',
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      inFile,
      '-loop',
      '1',
      '-framerate',
      String(fps),
      '-i',
      maskPath,
      '-an',
      '-filter_complex',
      fc,
      '-map',
      '[vout]',
      '-frames:v',
      String(targetFrames),
      ...colorArgs,
      outFile,
    ];
  } else if (scene.id === 'scene_04') {
    // Cleanly crop faint rounded black corners (~5.5% uniform 9:16 crop -> zero dark corner arcs)
    const vf = `${retime},crop=1020:1814:30:53,scale=1080:1920:flags=lanczos`;
    args = [
      '-y',
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      inFile,
      '-an',
      '-vf',
      vf,
      '-frames:v',
      String(targetFrames),
      ...colorArgs,
      outFile,
    ];
  } else {
    args = [
      '-y',
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      inFile,
      '-an',
      '-vf',
      retime,
      '-frames:v',
      String(targetFrames),
      ...colorArgs,
      outFile,
    ];
  }

  await runFfmpeg(args);
  const outDur = probeDuration(outFile);
  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(
    `[OK] ${scene.filename} | ${srcDur.toFixed(2)}s -> ${outDur.toFixed(2)}s (${targetFrames}f @ ${fps}fps, speed ${(srcDur / targetSec).toFixed(2)}x) | ${elapsed}s`
  );
}

const tStart = Date.now();
const CONCURRENCY = 3;
const queue = onlySet ? data.scenes.filter((s) => onlySet.has(s.id)) : [...data.scenes];
const workers = Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length > 0) {
    const scene = queue.shift();
    if (scene) await processScene(scene);
  }
});

await Promise.all(workers);
try {
  fs.unlinkSync(maskPath);
} catch {
  // ignore cleanup error
}
console.log(`All ${data.scenes.length} ready clips generated in ${((Date.now() - tStart) / 1000).toFixed(1)}s -> ${readyDir}`);
