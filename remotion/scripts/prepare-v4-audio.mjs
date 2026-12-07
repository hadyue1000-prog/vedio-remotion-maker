#!/usr/bin/env node
/**
 * Sabeel v5.0 Automated Audio Mastering, Vocal Director Map & Halal Soundscape Pipeline
 *
 * Usage:
 *   node scripts/prepare-v4-audio.mjs <raw-input-audio> <slug> [--out=sermon.wav] [--drops=18.2,35.0]
 *   (or via npm: npm.cmd run audio:prep -- "<raw-input-audio>" <slug> --drops=18.2,35.0)
 *
 * What it automates for EVERY Sabeel visual-storytelling film:
 *   1. Auto-detects & trims leading dead silence down to ~0.02s (instant Frame-0 visual + audio onset)
 *   2. Runs two-pass EBU R128 loudness mastering (I=-14.5 LUFS, TP=-1.5 dBFS, LRA=9) + clean voice HPF -> 48kHz stereo PCM WAV
 *   3. Generates 60fps `src/projects/<slug>/audioEnvelope.json` enriched with:
 *      - `values` (per-frame RMS for voice-reactive light/motion)
 *      - `breathValleys` (natural breath pauses for locking scene cuts within <50ms)
 *      - `emphasisPeaks` (vocal climax timestamps for timing visual transformations, shatters & camera punches!)
 *      - `energyWindows` (2-second emotional intensity curve: quiet | narrative | climax)
 *   4. Synthesizes a duration-matched, 100% instrument-free `public/inputs/<slug>/sfx/halal-atmosphere-bed.wav`
 *      with optional dramatic 0.24s Silence Drops right before visual breakthroughs (`--drops=...`)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

function printHelp() {
  console.log(`
Sabeel v5.0 Audio Mastering, Vocal Director Map & Halal Soundscape Pipeline
Usage:
  node scripts/prepare-v4-audio.mjs <raw-input-audio> <slug> [options]

Options:
  --out=<filename>     Output WAV filename (default: sermon.wav; use recitation.wav for Quran)
  --drops=<t1,t2,...>  Comma-separated breakthrough seconds where atmospheric bed drops briefly for impact
  --no-trim            Skip automatic leading-silence trim
  --help               Show this help message
`);
}

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  printHelp();
  process.exit(0);
}

const positional = args.filter((a) => !a.startsWith('--'));
const inputPath = path.resolve(positional[0] ?? '');
const slug = positional[1];

if (!slug || !fs.existsSync(inputPath)) {
  console.error('Error: Provide a valid <raw-input-audio> path and kebab-case <slug>.');
  printHelp();
  process.exit(1);
}

const outArg = args.find((a) => a.startsWith('--out='));
const outFilename = outArg ? outArg.slice('--out='.length) : 'sermon.wav';
const fpsArg = args.find((a) => a.startsWith('--fps='));
const fps = fpsArg ? Math.max(15, Math.min(120, Number(fpsArg.slice('--fps='.length)) || 30)) : 30;
const dropsArg = args.find((a) => a.startsWith('--drops='));
const dropTimes = dropsArg
  ? dropsArg
      .slice('--drops='.length)
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n > 0.3)
  : [];
const skipTrim = args.includes('--no-trim');

const inputDir = path.join(REMOTION_ROOT, 'public', 'inputs', slug);
const sfxDir = path.join(inputDir, 'sfx');
const bgDir = path.join(inputDir, 'bg');
const projectDir = path.join(REMOTION_ROOT, 'src', 'projects', slug);
fs.mkdirSync(sfxDir, { recursive: true });
fs.mkdirSync(bgDir, { recursive: true });
fs.mkdirSync(projectDir, { recursive: true });

const outWav = path.join(inputDir, outFilename);
const tmpTrimWav = path.join(inputDir, '.tmp-pre-master.wav');

// 1. Detect leading silence via ffmpeg silencedetect
let trimSec = 0;
if (!skipTrim) {
  const probe = spawnSync(
    'ffmpeg',
    ['-hide_banner', '-i', inputPath, '-af', 'silencedetect=noise=-35dB:d=0.06', '-f', 'null', '-'],
    { encoding: 'utf8' }
  );
  const stderr = probe.stderr || '';
  const startZeroMatch = stderr.match(/silence_start:\s*0(?:\.0+)?\b[\s\S]*?silence_end:\s*([0-9.]+)/);
  if (startZeroMatch) {
    const endSec = Number(startZeroMatch[1]);
    if (Number.isFinite(endSec) && endSec > 0.08) {
      trimSec = Math.max(0, Number((endSec - 0.03).toFixed(3)));
    }
  }
}

console.log(`[1/4] Leading silence trim: ${trimSec.toFixed(3)}s`);

// Extract trimmed clean 48kHz stereo WAV
const preArgs = ['-y', '-v', 'error'];
if (trimSec > 0) preArgs.push('-ss', String(trimSec));
preArgs.push('-i', inputPath, '-af', 'highpass=f=75,afade=t=in:st=0:d=0.015', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', tmpTrimWav);
execFileSync('ffmpeg', preArgs, { stdio: 'inherit' });

// 2. Two-pass EBU R128 loudnorm (-14.5 LUFS, TP=-1.5 dBFS, LRA=9)
console.log('[2/4] Measuring loudness (Pass 1/2)...');
const pass1 = spawnSync(
  'ffmpeg',
  ['-hide_banner', '-i', tmpTrimWav, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=9:print_format=json', '-f', 'null', '-'],
  { encoding: 'utf8' }
);
const jsonMatch = (pass1.stderr || '').match(/\{[\s\S]*"input_i"[\s\S]*\}/);
if (!jsonMatch) {
  console.error('Failed to parse loudnorm Pass 1 JSON.');
  process.exit(1);
}
const m = JSON.parse(jsonMatch[0]);

const loudnormFilter =
  `loudnorm=I=-14.5:TP=-1.5:LRA=9:linear=true` +
  `:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`;

console.log('[2/4] Applying linear two-pass master (Pass 2/2)...');
execFileSync(
  'ffmpeg',
  ['-y', '-v', 'error', '-i', tmpTrimWav, '-af', loudnormFilter, '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', outWav],
  { stdio: 'inherit' }
);
fs.unlinkSync(tmpTrimWav);

// 3. Build 30fps (default) audioEnvelope.json + Vocal Director Map (breathValleys, emphasisPeaks, energyWindows)
console.log(`[3/4] Generating ${fps}fps audioEnvelope.json & Vocal Director Map...`);
const wavBuf = fs.readFileSync(outWav);
const sr = wavBuf.readUInt32LE(24);
const ch = wavBuf.readUInt16LE(22);
let pos = 12;
while (pos < wavBuf.length && wavBuf.toString('ascii', pos, pos + 4) !== 'data') {
  pos += 8 + wavBuf.readUInt32LE(pos + 4);
}
const dataLen = wavBuf.readUInt32LE(pos + 4);
const dataStart = pos + 8;
const totalSamples = Math.floor(dataLen / (ch * 2));
const durationSec = totalSamples / sr;
const totalFrames = Math.ceil(durationSec * fps);
const spf = sr / fps;

const rawVals = [];
let maxRms = 1e-6;
for (let f = 0; f < totalFrames; f++) {
  const i0 = Math.floor(f * spf);
  const i1 = Math.min(totalSamples, Math.floor((f + 1) * spf));
  let sum = 0;
  let cnt = 0;
  for (let i = i0; i < i1; i++) {
    let v = 0;
    for (let c = 0; c < ch; c++) v += wavBuf.readInt16LE(dataStart + (i * ch + c) * 2) / 32768;
    v /= ch;
    sum += v * v;
    cnt++;
  }
  const r = cnt ? Math.sqrt(sum / cnt) : 0;
  if (r > maxRms) maxRms = r;
  rawVals.push(r);
}

const values = rawVals.map((v, i) => {
  const prev = rawVals[Math.max(0, i - 1)];
  const next = rawVals[Math.min(rawVals.length - 1, i + 1)];
  return Number(Math.min(1, (prev * 0.25 + v * 0.5 + next * 0.25) / maxRms).toFixed(4));
});

// Detect pause/breath valleys with ADAPTIVE noise floor (handles recordings with soft vocal humming/ambience!)
const sortedRms = [...values].sort((a, b) => a - b);
const p12Floor = sortedRms[Math.floor(sortedRms.length * 0.12)] ?? 0.04;
const p50Median = sortedRms[Math.floor(sortedRms.length * 0.5)] ?? 0.25;
const adaptiveValleyThresh = Number(
  Math.max(0.06, Math.min(p50Median * 0.62, Math.max(p12Floor * 1.38, p12Floor + 0.035))).toFixed(3)
);

const breathValleys = [];
const minValleyFrames = Math.max(4, Math.round(0.16 * fps));
const minStartFrames = Math.round(0.5 * fps);
let runStart = -1;
for (let f = 0; f < values.length; f++) {
  if (values[f] < adaptiveValleyThresh) {
    if (runStart === -1) runStart = f;
  } else if (runStart !== -1) {
    const len = f - runStart;
    if (len >= minValleyFrames && runStart > minStartFrames) {
      let minVal = 1;
      let minIdx = runStart;
      for (let k = runStart; k < f; k++) {
        if (values[k] < minVal) {
          minVal = values[k];
          minIdx = k;
        }
      }
      breathValleys.push({
        startSec: Number((runStart / fps).toFixed(2)),
        endSec: Number((f / fps).toFixed(2)),
        midSec: Number((minIdx / fps).toFixed(2)),
        depth: Number(minVal.toFixed(3)),
      });
    }
    runStart = -1;
  }
}

// Suggest clean natural scene cuts spaced ~7–13s apart locked strictly to real breath valleys
const suggestedSceneCuts = [];
let lastCutSec = 0;
for (const v of breathValleys) {
  if (v.midSec - lastCutSec >= 7.2 && durationSec - v.midSec >= 4.5) {
    suggestedSceneCuts.push(v.midSec);
    lastCutSec = v.midSec;
  }
}

// Detect vocal emphasis peaks (>= 0.72 normalized RMS, spaced >= 1.2s apart) for visual transformations & camera hits
const emphasisPeaks = [];
const minPeakGapFrames = Math.round(1.2 * fps);
const peakMargin = Math.max(3, Math.round(0.13 * fps));
let lastPeakFrame = -minPeakGapFrames;
for (let f = peakMargin; f < values.length - peakMargin; f++) {
  const cur = values[f];
  if (cur >= 0.72 && cur >= values[f - 1] && cur >= values[f + 1] && f - lastPeakFrame >= minPeakGapFrames) {
    let isLocalMax = true;
    for (let k = -peakMargin; k <= peakMargin; k++) {
      if (values[f + k] > cur) {
        isLocalMax = false;
        break;
      }
    }
    if (isLocalMax) {
      emphasisPeaks.push({
        sec: Number((f / fps).toFixed(2)),
        frame: f,
        strength: Number(cur.toFixed(3)),
      });
      lastPeakFrame = f;
    }
  }
}

// Compute 2-second energy arc windows to guide scene mood & visual intensity
const windowFrames = 2 * fps;
const energyWindows = [];
for (let startF = 0; startF < totalFrames; startF += windowFrames) {
  const endF = Math.min(totalFrames, startF + windowFrames);
  let sum = 0;
  for (let f = startF; f < endF; f++) sum += values[f];
  const avg = sum / Math.max(1, endF - startF);
  const intensity = avg >= 0.42 ? 'climax' : avg <= 0.18 ? 'quiet' : 'narrative';
  energyWindows.push({
    startSec: Number((startF / fps).toFixed(1)),
    endSec: Number((endF / fps).toFixed(1)),
    avgRms: Number(avg.toFixed(3)),
    intensity,
  });
}

const envPath = path.join(projectDir, 'audioEnvelope.json');
fs.writeFileSync(
  envPath,
  JSON.stringify({
    fps,
    durationSec: Number(durationSec.toFixed(3)),
    frames: totalFrames,
    adaptiveValleyThresh,
    breathValleys,
    suggestedSceneCuts,
    emphasisPeaks,
    energyWindows,
    values,
  })
);

// 4. Synthesize 100% Instrument-Free Halal Atmospheric Air & Warm Sub-Breath Bed
console.log('[4/4] Synthesizing 100% instrument-free halal-atmosphere-bed.wav...');
const bedDur = durationSec + 1.35; // Covers narrative + 1.25s SnappyStingOutro
const nBed = Math.floor(bedDur * sr);
const bedBuf = Buffer.alloc(44 + nBed * 4);
bedBuf.write('RIFF', 0);
bedBuf.writeUInt32LE(36 + nBed * 4, 4);
bedBuf.write('WAVE', 8);
bedBuf.write('fmt ', 12);
bedBuf.writeUInt32LE(16, 16);
bedBuf.writeUInt16LE(1, 20);
bedBuf.writeUInt16LE(2, 22);
bedBuf.writeUInt32LE(sr, 24);
bedBuf.writeUInt32LE(sr * 4, 28);
bedBuf.writeUInt16LE(4, 32);
bedBuf.writeUInt16LE(16, 34);
bedBuf.write('data', 36);
bedBuf.writeUInt32LE(nBed * 4, 40);

let seedL = 1234567;
let seedR = 7654321;
const randL = () => {
  seedL = (seedL * 1664525 + 1013904223) >>> 0;
  return (seedL / 4294967296) * 2 - 1;
};
const randR = () => {
  seedR = (seedR * 1664525 + 1013904223) >>> 0;
  return (seedR / 4294967296) * 2 - 1;
};

let lp1L = 0, lp2L = 0, lp3L = 0, subL = 0;
let lp1R = 0, lp2R = 0, lp3R = 0, subR = 0;

for (let i = 0; i < nBed; i++) {
  const t = i / sr;
  const nL = randL();
  const nR = randR();
  lp1L += 0.022 * (nL - lp1L);
  lp2L += 0.018 * (lp1L - lp2L);
  lp3L += 0.012 * (lp2L - lp3L);
  lp1R += 0.022 * (nR - lp1R);
  lp2R += 0.018 * (lp1R - lp2R);
  lp3R += 0.012 * (lp2R - lp3R);
  subL += 0.005 * (nL - subL);
  subR += 0.005 * (nR - subR);

  let env = 0.56 + 0.12 * Math.sin(t * 0.45);
  if (t < 0.22) env *= t / 0.22;
  for (const dropT of dropTimes) {
    if (t >= dropT - 0.24 && t < dropT) {
      env *= 0.08;
    } else if (t >= dropT && t < dropT + 1.2) {
      env *= 1.18;
    }
  }
  if (t >= durationSec) {
    env *= Math.max(0, 1 - (t - durationSec) / 1.2);
  }

  const outL = (lp3L * 2.4 + subL * 2.8) * env * 0.45;
  const outR = (lp3R * 2.4 + subR * 2.8) * env * 0.45;
  bedBuf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(outL * 32767))), 44 + i * 4);
  bedBuf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(outR * 32767))), 44 + i * 4 + 2);
}

const bedPath = path.join(sfxDir, 'halal-atmosphere-bed.wav');
fs.writeFileSync(bedPath, bedBuf);

const firstVoiceFrame = values.findIndex((v) => v > 0.05);
console.log(`\n=== Sabeel v9.0 Audio & Vocal Director Prep Complete (${fps}fps Native) ===`);
console.log(`Master WAV      : ${outWav}`);
console.log(`Duration        : ${durationSec.toFixed(3)}s (${totalFrames} frames @ ${fps}fps)`);
console.log(`First Voice     : frame ${firstVoiceFrame} (${(firstVoiceFrame / fps).toFixed(2)}s)`);
console.log(`Adaptive Floor  : valleyThresh=${adaptiveValleyThresh} (p12=${p12Floor.toFixed(3)}, median=${p50Median.toFixed(3)})`);
console.log(`Envelope JSON   : ${envPath}`);
console.log(`Halal Bed WAV   : ${bedPath} (drops: ${dropTimes.length ? dropTimes.join(', ') + 's' : 'none'})`);
console.log(`Breath Valleys  : ${breathValleys.slice(0, 16).map((v) => `${v.midSec}s`).join(' | ')}`);
console.log(`Suggested Cuts  : ${suggestedSceneCuts.map((t) => `${t}s`).join(' | ')}`);
console.log(`Emphasis Peaks  : ${emphasisPeaks.slice(0, 12).map((p) => `${p.sec}s (${p.strength})`).join(' | ')}`);
