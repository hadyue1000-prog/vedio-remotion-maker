#!/usr/bin/env node
/**
 * Ultra-Fast Hybrid Remotion + FFmpeg Broadcast Exporter for `sabeel-hukm-almusiqa`
 *
 * Replaces slow 1571-frame software VP8 alpha encoding (~17 min on 4 cores) with:
 *  - Exact 30 RGBA PNG frames for `<SnappyStingOutro />` (reuses cached frames if present)
 *  - Exact RGBA PNG watermark from `<TopCornerSignature />`
 *  - Exact 20 RGBA PNG caption cards rendered straight from `<HybridCaptionOverlay />` (0.5s each!)
 *  - Native SIMD FFmpeg assembly: 9 muted `clips_ready/*.mp4` + exact `scenes.json` timings +
 *    `0.333s` (`10f`) `xfade` cinema transitions + unified mood color grade + vignette + grain +
 *    mastered `sermon.wav` + 100% halal micro-foley + `logo-silk-bloom.wav` + smooth caption fades!
 *
 * Outputs (~60s total!):
 *  1. `remotion/out/sabeel-hukm-almusiqa.mp4` (Pure Visual — GEMINI.md canonical)
 *  2. `remotion/out/sabeel-hukm-almusiqa-captions.mp4` (Animated Arabic Dubai Captions)
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import { createIsolatedPublicDir, detectBrowser } from '../../../scripts/browser-detect.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..', '..', '..');
const SCENES_JSON = path.join(__dirname, 'scenes.json');

const data = JSON.parse(fs.readFileSync(SCENES_JSON, 'utf8'));
const slug = data.project.slug;
const fps = data.project.fps; // 30
const totalFrames = data.project.totalDurationInFrames; // 1571
const totalSec = totalFrames / fps;
const transFrames = data.project.transitionFrames; // 10
const transSec = transFrames / fps; // 0.333333
const outroStartFrame = data.project.outro.startFrame; // 1541
const outroFrames = data.project.outro.durationFrames; // 30
const outroStartSec = outroStartFrame / fps; // 51.366667

const inputRoot = path.join(REMOTION_ROOT, 'public', 'inputs', slug);
const clipsReadyDir = path.join(inputRoot, 'assets', 'clips_ready');
const outDir = path.join(REMOTION_ROOT, 'out');
const cacheDir = path.join(outDir, `.cache-hybrid-${slug}`);
const oldTmpDir = path.join(outDir, `.tmp-hybrid-${slug}`);
const outroPngDir = path.join(cacheDir, 'outro_rgba');
const capPngDir = path.join(cacheDir, 'captions_rgba');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(outroPngDir, { recursive: true });
fs.mkdirSync(capPngDir, { recursive: true });

const pureMp4 = path.join(outDir, `${slug}.mp4`);
const captionsMp4 = path.join(outDir, `${slug}-captions.mp4`);
const baseVideoMp4 = path.join(cacheDir, 'base_graded.mp4');
const mixedAudioWav = path.join(cacheDir, 'mixed_audio.wav');
const watermarkPng = path.join(cacheDir, 'watermark_rgba.png');

const t0 = Date.now();
const elapsed = () => `${((Date.now() - t0) / 1000).toFixed(1)}s`;

function auditMp4(filePath, label) {
  const probe = JSON.parse(
    execFileSync(
      'ffprobe',
      [
        '-v',
        'error',
        '-show_entries',
        'stream=codec_name,width,height,pix_fmt,color_range,color_space,r_frame_rate,nb_frames,duration,sample_rate,channels',
        '-show_entries',
        'format=duration,size',
        '-of',
        'json',
        filePath,
      ],
      { encoding: 'utf8' }
    )
  );
  const v = probe.streams.find((s) => s.width && s.height) ?? {};
  const a = probe.streams.find((s) => s.sample_rate) ?? {};
  const loud =
    spawnSync(
      'ffmpeg',
      ['-hide_banner', '-nostats', '-i', filePath, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
      { encoding: 'utf8' }
    ).stderr || '';
  const iMatch = loud.match(/Integrated loudness:\s*\r?\n\s*I:\s*([-0-9.]+)\s*LUFS/);
  const tpMatch = loud.match(/True peak:\s*\r?\n\s*Peak:\s*([-0-9.]+)\s*dBFS/);
  const iLufs = iMatch ? Number(iMatch[1]) : NaN;
  const tpDbfs = tpMatch ? Number(tpMatch[1]) : NaN;
  const mb = (Number(probe.format?.size || 0) / (1024 * 1024)).toFixed(2);
  console.log(`\n=== Audit: ${label} ===`);
  console.log(`File     : ${filePath} (${mb} MB)`);
  console.log(
    `Video    : ${v.codec_name} | ${v.width}x${v.height} | ${v.r_frame_rate} fps | ${v.pix_fmt} (${v.color_range}/${v.color_space}) | ${v.nb_frames}f | ${Number(v.duration).toFixed(2)}s`
  );
  console.log(`Audio    : ${a.codec_name} | ${a.sample_rate} Hz | ${a.channels}ch`);
  console.log(`Loudness : I = ${iLufs.toFixed(1)} LUFS | True Peak = ${tpDbfs.toFixed(1)} dBFS`);
  const pass =
    v.width === 1080 &&
    v.height === 1920 &&
    v.r_frame_rate === '30/1' &&
    v.pix_fmt === 'yuv420p' &&
    iLufs >= -16.5 &&
    iLufs <= -13.0 &&
    tpDbfs <= -1.0;
  console.log(`Status   : ${pass ? 'PASS' : 'CHECK'}`);
}

const broadcastCodec = [
  '-c:v',
  'libx264',
  '-preset',
  'veryfast',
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
  '-r',
  String(fps),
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
  '-shortest',
];

// Clean up abandoned tmp directory if present
if (fs.existsSync(oldTmpDir)) {
  fs.rmSync(oldTmpDir, { recursive: true, force: true });
}

// 1. Audio Mix (reuse cache if present)
if (fs.existsSync(mixedAudioWav) && fs.statSync(mixedAudioWav).size > 100000) {
  console.log(`[1/5] Reusing cached mixed_audio.wav (${elapsed()})`);
} else {
  console.log(`[1/5] Mixing mastered voiceover + 100% halal micro-foley (${elapsed()})...`);
  const sfxPublic = path.join(REMOTION_ROOT, 'public', 'sfx');
  const audioInputs = [
    { file: path.join(inputRoot, 'sermon.wav'), delayMs: 0, vol: 0.96 },
    { file: path.join(inputRoot, 'sfx', 'halal-atmosphere-bed.wav'), delayMs: 0, vol: 0.026 },
    { file: path.join(sfxPublic, 'halal', 'awakening-dawn-breeze.wav'), delayMs: 80, vol: 0.042, trimSec: 2.13 },
    { file: path.join(sfxPublic, 'studio', 'cloth-whoosh.wav'), delayMs: 4680, vol: 0.048, trimSec: 0.53 },
    { file: path.join(sfxPublic, 'studio', 'impact-soft.wav'), delayMs: 9880, vol: 0.055, trimSec: 0.67 },
    { file: path.join(sfxPublic, 'studio', 'cloth-whoosh.wav'), delayMs: 11880, vol: 0.045, trimSec: 0.53 },
    { file: path.join(sfxPublic, 'halal', 'rain-window-glass.wav'), delayMs: 12200, vol: 0.028, trimSec: 4.0 },
    { file: path.join(sfxPublic, 'halal', 'stones-dust-crumble.wav'), delayMs: 19350, vol: 0.058, trimSec: 1.2 },
    { file: path.join(sfxPublic, 'halal', 'dull-heavy-thud.wav'), delayMs: 20980, vol: 0.068, trimSec: 0.8 },
    { file: path.join(sfxPublic, 'halal', 'sanctuary-dawn-open.wav'), delayMs: 23250, vol: 0.045, trimSec: 1.8 },
    { file: path.join(sfxPublic, 'studio', 'cloth-whoosh.wav'), delayMs: 30180, vol: 0.04, trimSec: 0.5 },
    { file: path.join(sfxPublic, 'studio', 'cloth-whoosh.wav'), delayMs: 35780, vol: 0.036, trimSec: 0.5 },
    { file: path.join(sfxPublic, 'halal', 'awakening-dawn-breeze.wav'), delayMs: 47750, vol: 0.035, trimSec: 2.4 },
    { file: path.join(sfxPublic, 'halal', 'logo-silk-bloom.wav'), delayMs: Math.round(outroStartSec * 1000), vol: 0.28, trimSec: 1.0 },
  ].filter((x) => fs.existsSync(x.file));

  const aArgs = ['-y', '-hide_banner', '-loglevel', 'error'];
  for (const item of audioInputs) aArgs.push('-i', item.file);
  const aFilters = audioInputs.map((item, idx) => {
    const parts = ['aresample=48000', 'aformat=sample_fmts=fltp:channel_layouts=stereo'];
    if (item.trimSec) {
      parts.push(
        `atrim=0:${item.trimSec.toFixed(3)}`,
        `afade=t=out:st=${Math.max(0, item.trimSec - 0.12).toFixed(3)}:d=0.12`
      );
    }
    parts.push(`volume=${item.vol}`);
    if (item.delayMs > 0) parts.push(`adelay=${item.delayMs}|${item.delayMs}`);
    return `[${idx}:a]${parts.join(',')}[a${idx}]`;
  });
  const mixInputs = audioInputs.map((_, i) => `[a${i}]`).join('');
  aFilters.push(
    `${mixInputs}amix=inputs=${audioInputs.length}:duration=first:normalize=0:dropout_transition=0,atrim=0:${totalSec.toFixed(4)},apad=whole_dur=${totalSec.toFixed(4)},alimiter=limit=0.86:level=false[aout]`
  );
  aArgs.push('-filter_complex', aFilters.join(';'), '-map', '[aout]', '-c:a', 'pcm_s16le', '-ar', '48000', '-ac', '2', mixedAudioWav);
  execFileSync('ffmpeg', aArgs, { stdio: 'inherit' });
}

// 2. Join 9 muted clips_ready with exact `scenes.json` timings, smooth 10f xfade transitions & unifying grade
const hasPureMp4 = fs.existsSync(pureMp4) && fs.statSync(pureMp4).size > 5_000_000;
const hasBaseVideo = fs.existsSync(baseVideoMp4) && fs.statSync(baseVideoMp4).size > 5_000_000;

if (hasPureMp4 || hasBaseVideo) {
  console.log(`[2/5] Reusing cached ${hasPureMp4 ? 'sabeel-hukm-almusiqa.mp4' : 'base_graded.mp4'} (${elapsed()})`);
} else {
  console.log(`[2/5] Joining 9 muted Veo clips + xfade transitions + Sabeel color grade (${elapsed()})...`);
  const xfadeMap = {
    'soft-cross-dissolve-warm': 'fade',
    'dark-fade-through-espresso': 'fadeblack',
    'whip-dissolve-slate': 'smoothleft',
    'light-bloom-dissolve-warm': 'fade',
    'smooth-zoom-dissolve': 'smoothright',
    'warm-amber-dissolve': 'fade',
  };
  const gradeMap = {
    scene_01: 'eq=contrast=1.05:saturation=0.96:brightness=-0.01',
    scene_02: 'eq=contrast=1.07:saturation=0.95:brightness=-0.015',
    scene_03: 'eq=contrast=1.06:saturation=0.88:brightness=-0.025,colorbalance=bs=0.04:bm=0.02:rs=-0.02',
    scene_04: 'eq=contrast=1.10:saturation=0.86:brightness=-0.03,colorbalance=rs=0.03:bs=0.02',
    scene_05: 'eq=contrast=1.04:saturation=0.97:brightness=0.0,colorbalance=rs=0.03:gs=0.01:bs=-0.03',
    scene_06: 'eq=contrast=1.04:saturation=0.96:brightness=-0.005,colorbalance=rs=0.02:bs=-0.02',
    scene_07: 'eq=contrast=1.05:saturation=0.97:brightness=-0.005,colorbalance=rs=0.02:bs=-0.02',
    scene_08: 'eq=contrast=1.04:saturation=0.98:brightness=0.0,colorbalance=rs=0.025:gs=0.01:bs=-0.02',
    scene_09: 'eq=contrast=1.04:saturation=0.98:brightness=-0.005,colorbalance=rs=0.035:gs=0.015:bs=-0.03',
  };

  const vArgs = ['-y', '-hide_banner', '-loglevel', 'error'];
  for (const s of data.scenes) vArgs.push('-i', path.join(clipsReadyDir, s.filename));

  const fc = [];
  data.scenes.forEach((s, i) => {
    const seqSec = s.sequenceDurationFramesWithTransition / fps;
    const g = gradeMap[s.id] ?? 'eq=contrast=1.04';
    if (s.id === 'scene_09') {
      fc.push(
        `[${i}:v]trim=end_frame=${s.sequenceDurationFramesWithTransition},setpts=PTS-STARTPTS,fps=${fps},format=yuv420p,${g},settb=1/${fps}[v${i}a]`,
        `color=c=#120E0B:s=1080x1920:r=${fps}:d=${seqSec.toFixed(4)},format=yuv420p,settb=1/${fps}[s9dark]`,
        `[v${i}a][s9dark]blend=all_expr='A*(1-0.52*clip((T-3.15)/1.0,0,1))+B*(0.52*clip((T-3.15)/1.0,0,1))':shortest=1,settb=1/${fps}[v${i}]`
      );
      return;
    }
    fc.push(
      `[${i}:v]trim=end_frame=${s.sequenceDurationFramesWithTransition},setpts=PTS-STARTPTS,fps=${fps},format=yuv420p,${g},settb=1/${fps}[v${i}]`
    );
  });

  let prev = 'v0';
  for (let i = 0; i < data.scenes.length - 1; i++) {
    const s = data.scenes[i];
    const next = `v${i + 1}`;
    const outLabel = i === data.scenes.length - 2 ? 'vchain' : `vx${i}`;
    const kind = s.transitionAfter?.type ?? 'soft-cross-dissolve-warm';
    const xType = xfadeMap[kind] ?? 'fade';
    fc.push(
      `[${prev}][${next}]xfade=transition=${xType}:duration=${transSec.toFixed(6)}:offset=${s.endSec.toFixed(6)}[${outLabel}]`
    );
    prev = outLabel;
  }
  fc.push(
    `[vchain]vignette=angle=PI/4.6:eval=init,noise=alls=3:allf=t+u,trim=end_frame=${totalFrames},setpts=PTS-STARTPTS,format=yuv420p[vbase]`
  );
  vArgs.push(
    '-filter_complex',
    fc.join(';'),
    '-map',
    '[vbase]',
    '-an',
    '-c:v',
    'libx264',
    '-preset',
    'superfast',
    '-crf',
    '15',
    '-pix_fmt',
    'yuv420p',
    '-r',
    String(fps),
    baseVideoMp4
  );
  execFileSync('ffmpeg', vArgs, { stdio: 'inherit' });
  console.log(`  Base graded timeline ready (${elapsed()})`);
}

// 3. Render missing Remotion RGBA overlays (outro 30f if missing + 20 spoken Arabic Dubai caption PNG cards)
const spokenCaptions = data.transcriptSentences.filter(
  (seg) => seg.type !== 'ambient_event' && !(seg.type === 'audience_response' && seg.text.startsWith('['))
);
const hasOutro =
  fs.existsSync(watermarkPng) &&
  Array.from({ length: outroFrames }, (_, i) =>
    fs.existsSync(path.join(outroPngDir, `outro_${String(i).padStart(3, '0')}.png`))
  ).every(Boolean);

// Export Pure Visual immediately if outro is already cached!
const exportPureVisual = () => {
  console.log(`[3/5] Exporting Pure Visual Master -> ${path.basename(pureMp4)} (${elapsed()})...`);
  const pureFc = [
    `[1:v]format=rgba,fade=t=out:st=${(outroStartSec - 0.24).toFixed(3)}:d=0.30:alpha=1[wm]`,
    `[2:v]format=rgba,setpts=PTS+${outroStartSec.toFixed(6)}/TB[outro]`,
    `[0:v][wm]overlay=0:0:enable='lte(t,${(outroStartSec + 0.1).toFixed(3)})':format=auto[vwm]`,
    `[vwm][outro]overlay=0:0:enable='gte(t,${outroStartSec.toFixed(6)})':eof_action=pass:format=auto,format=yuv420p[vfinal]`,
  ].join(';');
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      baseVideoMp4,
      '-loop',
      '1',
      '-framerate',
      String(fps),
      '-t',
      totalSec.toFixed(4),
      '-i',
      watermarkPng,
      '-framerate',
      String(fps),
      '-i',
      path.join(outroPngDir, 'outro_%03d.png'),
      '-i',
      mixedAudioWav,
      '-filter_complex',
      pureFc,
      '-map',
      '[vfinal]',
      '-map',
      '3:a',
      ...broadcastCodec,
      pureMp4,
    ],
    { stdio: 'inherit' }
  );
  console.log(`  DONE: ${path.basename(pureMp4)} (${elapsed()})`);
};

if (hasPureMp4) {
  console.log(`[3/5] Reusing completed Pure Visual Master -> ${path.basename(pureMp4)} (${elapsed()})`);
} else if (hasOutro) {
  exportPureVisual();
}

console.log(`[4/5] Rendering ${spokenCaptions.length} crisp Remotion RGBA Arabic caption cards (${elapsed()})...`);
const staged = createIsolatedPublicDir(REMOTION_ROOT, slug);
const { browserExecutable, chromeMode } = detectBrowser();
try {
  const serveUrl = await bundle({
    entryPoint: path.join(REMOTION_ROOT, 'src', 'index.ts'),
    publicDir: staged.publicDir,
  });
  const browser = await openBrowser('chrome', {
    browserExecutable,
    chromeMode,
    chromiumOptions: { gl: 'angle' },
  });
  try {
    if (!hasOutro) {
      const pureComp = await selectComposition({
        serveUrl,
        id: slug,
        inputProps: { showCaptions: false, overlayOnly: true },
        puppeteerInstance: browser,
      });
      for (let i = 0; i < outroFrames; i++) {
        await renderStill({
          composition: pureComp,
          serveUrl,
          output: path.join(outroPngDir, `outro_${String(i).padStart(3, '0')}.png`),
          frame: outroStartFrame + i,
          imageFormat: 'png',
          transparent: true,
          puppeteerInstance: browser,
          timeoutInMilliseconds: 30000,
        });
      }
      await renderStill({
        composition: pureComp,
        serveUrl,
        output: watermarkPng,
        frame: 20,
        imageFormat: 'png',
        transparent: true,
        puppeteerInstance: browser,
        timeoutInMilliseconds: 30000,
      });
    }

    const capComp = await selectComposition({
      serveUrl,
      id: `${slug}-captions`,
      inputProps: { showCaptions: true, overlayOnly: true },
      puppeteerInstance: browser,
    });
    for (let idx = 0; idx < spokenCaptions.length; idx++) {
      const seg = spokenCaptions[idx];
      const outPng = path.join(capPngDir, `cap_${String(seg.id).padStart(2, '0')}.png`);
      if (fs.existsSync(outPng) && fs.statSync(outPng).size > 2000) {
        continue;
      }
      // Sample mid-late settled spring frame so typography & golden underline glow cleanly
      const sampleFrame = Math.min(
        seg.endFrame - 2,
        Math.max(seg.startFrame + 6, Math.round((seg.startFrame + seg.endFrame) * 0.52))
      );
      await renderStill({
        composition: capComp,
        serveUrl,
        output: outPng,
        frame: sampleFrame,
        imageFormat: 'png',
        transparent: true,
        puppeteerInstance: browser,
        timeoutInMilliseconds: 30000,
      });
      console.log(`  Caption card ${idx + 1}/${spokenCaptions.length} (${elapsed()})`);
    }
  } finally {
    await browser.close({ silent: false });
  }
} finally {
  staged.cleanup();
}

if (!hasOutro && !hasPureMp4) {
  exportPureVisual();
}

// 5. Overlay the 20 caption PNG cards directly onto the finished Pure Visual master with silky 0.10s fade-in/out!
console.log(`[5/5] Compositing animated Arabic Captions -> ${path.basename(captionsMp4)} (${elapsed()})...`);
const cArgs = ['-y', '-hide_banner', '-loglevel', 'error', '-i', pureMp4];
for (const seg of spokenCaptions) {
  const dur = Math.max(0.35, seg.endSec - seg.startSec + 0.14);
  cArgs.push(
    '-loop',
    '1',
    '-framerate',
    String(fps),
    '-t',
    dur.toFixed(3),
    '-i',
    path.join(capPngDir, `cap_${String(seg.id).padStart(2, '0')}.png`)
  );
}

const cFc = [];
let cur = '0:v';
spokenCaptions.forEach((seg, idx) => {
  const inIdx = idx + 1;
  const st = seg.startSec;
  const dur = Math.max(0.35, seg.endSec - seg.startSec + 0.14);
  const en = Math.min(outroStartSec - 0.08, st + dur);
  // Crop strictly the caption region (y: 1120..1620) so we don't double-stamp the top-right watermark!
  cFc.push(
    `[${inIdx}:v]crop=1080:520:0:1100,format=rgba,fade=t=in:st=0:d=0.10:alpha=1,fade=t=out:st=${Math.max(0.12, dur - 0.12).toFixed(3)}:d=0.12:alpha=1,setpts=PTS+${st.toFixed(4)}/TB[cp${idx}]`
  );
  const nextLabel = idx === spokenCaptions.length - 1 ? 'vcapout' : `vc${idx}`;
  cFc.push(
    `[${cur}][cp${idx}]overlay=0:1100:enable='between(t,${st.toFixed(4)},${en.toFixed(4)})':eof_action=pass:format=auto[${nextLabel}]`
  );
  cur = nextLabel;
});

cArgs.push(
  '-filter_complex',
  `${cFc.join(';')};[vcapout]format=yuv420p[vf]`,
  '-map',
  '[vf]',
  '-map',
  '0:a',
  '-c:v',
  'libx264',
  '-preset',
  'veryfast',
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
  '-r',
  String(fps),
  '-c:a',
  'copy',
  '-movflags',
  '+faststart',
  captionsMp4
);
execFileSync('ffmpeg', cArgs, { stdio: 'inherit' });
console.log(`  DONE: ${path.basename(captionsMp4)} (${elapsed()})`);

auditMp4(pureMp4, 'Pure Visual Master (GEMINI.md v9.0)');
auditMp4(captionsMp4, 'Animated Arabic Captions Variant (Dubai)');

// Clean temporary cache dir cleanly
fs.rmSync(cacheDir, { recursive: true, force: true });
console.log(`\nALL EXPORTS COMPLETE in ${elapsed()}!`);
