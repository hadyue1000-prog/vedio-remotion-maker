#!/usr/bin/env node
/**
 * Sabeel Studio v10.0 — Automated Audio Mastering, Vocal Director Map & Halal Soundscape Pipeline
 *
 * Usage:
 *   node scripts/prepare-v4-audio.mjs <raw-input-audio> <slug> [options]
 *   (or via npm: npm.cmd run audio:prep -- "<raw-input-audio>" <slug> --drops=18.2,35.0 --mood=serenity)
 *
 * What it automates for EVERY Sabeel v10.0 Pure Visual film:
 *   1. Robust leading-silence detection (handles MP3 negative/epsilon encoder delay!) trimmed down to ~0.03s
 *   2. Optional `--clean` voice polish chain (`afftdn` + subtle presence EQ + `acompressor` + `deesser`)
 *      tailored for scraped/mosque recordings in `00_inbox/`
 *   3. Two-pass linear EBU R128 loudness mastering (I=-14.5 LUFS, TP=-1.5 dBFS, LRA=9) -> 48kHz stereo PCM WAV
 *   4. Native 30fps (configurable via `--fps`) `src/projects/<slug>/audioEnvelope.json` parsed via hardened RIFF scanner
 *      with adaptive noise-floor `breathValleys`, `suggestedSceneCuts`, `emphasisPeaks`, and `energyWindows`
 *   5. 100% instrument-free `halal-atmosphere-bed.wav` with:
 *      - Click-free raised-cosine ramps on `--drops` (ZERO single-sample pop!)
 *      - Mono-correlated sub-bass (ZERO phase cancellation on smartphone mono speakers!)
 *      - Mood-tailored organic air textures (`--mood=serenity|sorrow|awe|hope|night|warm`) & per-slug `--seed`
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

export const ATMOSPHERE_MOODS = {
  serenity: { lp1: 0.022, lp2: 0.018, lp3: 0.012, subAlpha: 0.005, airGain: 2.35, subGain: 2.65, lfoHz: 0.42, baseEnv: 0.56, sideWidth: 0.36 },
  sorrow:   { lp1: 0.017, lp2: 0.014, lp3: 0.009, subAlpha: 0.0042, airGain: 1.95, subGain: 3.1, lfoHz: 0.28, baseEnv: 0.54, sideWidth: 0.3 },
  awe:      { lp1: 0.020, lp2: 0.015, lp3: 0.010, subAlpha: 0.0038, airGain: 2.1, subGain: 3.4, lfoHz: 0.32, baseEnv: 0.58, sideWidth: 0.26 },
  hope:     { lp1: 0.030, lp2: 0.023, lp3: 0.016, subAlpha: 0.0055, airGain: 2.65, subGain: 2.15, lfoHz: 0.52, baseEnv: 0.52, sideWidth: 0.44 },
  night:    { lp1: 0.015, lp2: 0.012, lp3: 0.0085, subAlpha: 0.0045, airGain: 1.85, subGain: 2.9, lfoHz: 0.24, baseEnv: 0.50, sideWidth: 0.34 },
  warm:     { lp1: 0.025, lp2: 0.020, lp3: 0.013, subAlpha: 0.0052, airGain: 2.45, subGain: 2.45, lfoHz: 0.46, baseEnv: 0.55, sideWidth: 0.38 },
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function raisedCosine(t) {
  const c = clamp(t, 0, 1);
  return 0.5 - 0.5 * Math.cos(c * Math.PI);
}

/** Deterministic 32-bit FNV-1a hash so every project gets its own unique organic air seed */
export function hashSlugSeed(slug) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h || 1234567;
}

/**
 * Parses ffmpeg `silencedetect` stderr to compute leading trim seconds.
 * Handles negative/epsilon MP3 encoder-delay values (e.g. `silence_start: -0.0005` or `0.0012`).
 */
export function detectLeadingSilenceOffset(stderr, padSec = 0.03) {
  const match = String(stderr || '').match(
    /silence_start:\s*(-?[0-9]+(?:\.[0-9]+)?)[\s\S]*?silence_end:\s*([0-9]+(?:\.[0-9]+)?)/
  );
  if (!match) return 0;
  const startSec = Number(match[1]);
  const endSec = Number(match[2]);
  if (!Number.isFinite(startSec) || !Number.isFinite(endSec)) return 0;
  if (startSec <= 0.05 && endSec > 0.08) {
    return Math.max(0, Number((endSec - padSec).toFixed(3)));
  }
  return 0;
}

/**
 * Hardened RIFF/WAVE PCM-16 parser:
 * - Dynamically locates `fmt ` and `data` chunks (tolerates `JUNK`, `LIST`, `bext`, etc.)
 * - Applies RIFF 2-byte alignment padding for odd-sized chunks
 * - Bounds-checks every header & slice
 */
export function parseWavPcm16(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 44) {
    throw new Error('Invalid WAV buffer: file too small.');
  }
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error('Invalid WAV buffer: missing RIFF/WAVE signature.');
  }

  let sampleRate = 0;
  let channels = 0;
  let audioFormat = 0;
  let bitsPerSample = 0;
  let dataStart = -1;
  let dataLen = 0;

  let pos = 12;
  while (pos + 8 <= buf.length) {
    const chunkId = buf.toString('ascii', pos, pos + 4);
    const chunkSize = buf.readUInt32LE(pos + 4);
    const bodyStart = pos + 8;

    if (chunkId === 'fmt ') {
      if (bodyStart + 16 > buf.length || chunkSize < 16) {
        throw new Error('Invalid WAV buffer: truncated fmt chunk.');
      }
      audioFormat = buf.readUInt16LE(bodyStart);
      channels = buf.readUInt16LE(bodyStart + 2);
      sampleRate = buf.readUInt32LE(bodyStart + 4);
      bitsPerSample = buf.readUInt16LE(bodyStart + 14);
    } else if (chunkId === 'data') {
      dataStart = bodyStart;
      dataLen = Math.min(chunkSize, Math.max(0, buf.length - bodyStart));
      break;
    }

    // RIFF spec: chunks with odd byte lengths are followed by a 1-byte pad
    const paddedSize = chunkSize + (chunkSize & 1);
    const nextPos = bodyStart + paddedSize;
    if (nextPos <= pos) break;
    pos = nextPos;
  }

  if (!sampleRate || !channels) {
    throw new Error('Invalid WAV buffer: missing fmt chunk.');
  }
  if (audioFormat !== 1 || bitsPerSample !== 16) {
    throw new Error(`Unsupported WAV format: expected PCM-16, got format=${audioFormat}, bits=${bitsPerSample}.`);
  }
  if (dataStart < 0 || dataLen < channels * 2) {
    throw new Error('Invalid WAV buffer: missing or empty data chunk.');
  }

  const totalSamples = Math.floor(dataLen / (channels * 2));
  return { sampleRate, channels, bitsPerSample, dataStart, dataLen, totalSamples };
}

/**
 * Click-free raised-cosine silence-drop envelope multiplier for atmospheric beds.
 * Replaces rectangular `1.0 -> 0.08 -> 1.18 -> 1.0` step discontinuities that caused audible pops!
 */
export function computeDropEnvelope(t, dropTimes) {
  let mult = 1.0;
  const dipLead = 0.24;
  const downRamp = 0.032; // 32ms smooth dip entry
  const upRamp = 0.044;   // 44ms smooth impact swell
  const swellHold = 1.02;
  const tailRamp = 0.18;  // 180ms gentle settle back to 1.0

  for (const dropT of dropTimes) {
    const startDip = dropT - dipLead;
    const endDown = startDip + downRamp;
    const endUp = dropT + upRamp;
    const startSettle = dropT + swellHold;
    const endSettle = startSettle + tailRamp;

    if (t < startDip || t >= endSettle) continue;

    if (t < endDown) {
      const u = raisedCosine((t - startDip) / downRamp);
      mult *= 1.0 + (0.08 - 1.0) * u;
    } else if (t < dropT) {
      mult *= 0.08;
    } else if (t < endUp) {
      const u = raisedCosine((t - dropT) / upRamp);
      mult *= 0.08 + (1.18 - 0.08) * u;
    } else if (t < startSettle) {
      mult *= 1.18;
    } else {
      const u = raisedCosine((t - startSettle) / tailRamp);
      mult *= 1.18 + (1.0 - 1.18) * u;
    }
  }
  return mult;
}

/**
 * Synthesizes a 100% instrument-free 48kHz stereo PCM-16 halal organic air bed:
 * - Strictly MONO-CORRELATED sub-bass (zero phone-speaker mono cancellation!)
 * - Soft mid-side upper warm air band tailored per `--mood`
 * - Smooth raised-cosine silence drops (zero clicks!)
 */
export function synthesizeHalalBed({
  durationSec,
  sampleRate = 48000,
  dropTimes = [],
  mood = 'serenity',
  seed = 1234567,
  tailSec = 1.15,
}) {
  const spec = ATMOSPHERE_MOODS[mood] ?? ATMOSPHERE_MOODS.serenity;
  const bedDur = Math.max(0.2, durationSec + tailSec);
  const nBed = Math.floor(bedDur * sampleRate);
  const bedBuf = Buffer.alloc(44 + nBed * 4);

  bedBuf.write('RIFF', 0);
  bedBuf.writeUInt32LE(36 + nBed * 4, 4);
  bedBuf.write('WAVE', 8);
  bedBuf.write('fmt ', 12);
  bedBuf.writeUInt32LE(16, 16);
  bedBuf.writeUInt16LE(1, 20);
  bedBuf.writeUInt16LE(2, 22);
  bedBuf.writeUInt32LE(sampleRate, 24);
  bedBuf.writeUInt32LE(sampleRate * 4, 28);
  bedBuf.writeUInt16LE(4, 32);
  bedBuf.writeUInt16LE(16, 34);
  bedBuf.write('data', 36);
  bedBuf.writeUInt32LE(nBed * 4, 40);

  let sL = (seed >>> 0) || 1234567;
  let sR = ((seed ^ 0x9e3779b9) >>> 0) || 7654321;
  let sSub = ((seed ^ 0x517cc1b7) >>> 0) || 3141592;
  const nextRand = (s) => (Math.imul(s, 1664525) + 1013904223) >>> 0;
  const toUnit = (s) => (s / 4294967296) * 2 - 1;

  let lp1L = 0, lp2L = 0, lp3L = 0;
  let lp1R = 0, lp2R = 0, lp3R = 0;
  let sub1 = 0, sub2 = 0;

  for (let i = 0; i < nBed; i++) {
    const t = i / sampleRate;
    sL = nextRand(sL);
    sR = nextRand(sR);
    sSub = nextRand(sSub);
    const nL = toUnit(sL);
    const nR = toUnit(sR);
    const nSub = toUnit(sSub);

    lp1L += spec.lp1 * (nL - lp1L);
    lp2L += spec.lp2 * (lp1L - lp2L);
    lp3L += spec.lp3 * (lp2L - lp3L);

    lp1R += spec.lp1 * (nR - lp1R);
    lp2R += spec.lp2 * (lp1R - lp2R);
    lp3R += spec.lp3 * (lp2R - lp3R);

    // Strictly mono-correlated sub-breath warmth (sums cleanly on mono mobile speakers!)
    sub1 += spec.subAlpha * (nSub - sub1);
    sub2 += spec.subAlpha * 0.85 * (sub1 - sub2);

    // Gentle mid-side control on upper air band so stereo feels open yet mono-safe
    const airMid = (lp3L + lp3R) * 0.5;
    const airSide = (lp3L - lp3R) * 0.5 * spec.sideWidth;
    const airL = airMid + airSide;
    const airR = airMid - airSide;

    let env = spec.baseEnv + 0.11 * Math.sin(t * spec.lfoHz);
    if (t < 0.22) env *= raisedCosine(t / 0.22);
    if (dropTimes.length > 0) {
      env *= computeDropEnvelope(t, dropTimes);
    }
    if (t >= durationSec && tailSec > 0.05) {
      env *= 1 - raisedCosine((t - durationSec) / tailSec);
    }

    const monoSub = sub2 * spec.subGain;
    const outL = (airL * spec.airGain + monoSub) * env * 0.45;
    const outR = (airR * spec.airGain + monoSub) * env * 0.45;

    bedBuf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(outL * 32767))), 44 + i * 4);
    bedBuf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(outR * 32767))), 44 + i * 4 + 2);
  }

  return bedBuf;
}

function printHelp() {
  console.log(`
Sabeel v10.0 Audio Mastering, Vocal Director Map & Halal Soundscape Pipeline (30fps Native)
Usage:
  node scripts/prepare-v4-audio.mjs <raw-input-audio> <slug> [options]

Options:
  --out=<filename>     Output WAV filename (default: sermon.wav; use recitation.wav for Quran)
  --fps=<number>       Envelope frame rate 15..120 (default: 30)
  --drops=<t1,t2,...>  Comma-separated breakthrough seconds for smooth click-free bed drops
  --mood=<preset>      Organic bed texture: ${Object.keys(ATMOSPHERE_MOODS).join(' | ')} (default: serenity)
  --seed=<number>      Explicit deterministic seed for air bed (default: hash of <slug>)
  --clean              Apply gentle voice polish chain (afftdn + presence EQ + acompressor + deesser)
  --no-trim            Skip automatic leading-silence trim
  --help               Show this help message
`);
}

function runCli() {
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
  const moodArg = args.find((a) => a.startsWith('--mood='));
  const moodRaw = moodArg ? moodArg.slice('--mood='.length).trim().toLowerCase() : 'serenity';
  const mood = Object.prototype.hasOwnProperty.call(ATMOSPHERE_MOODS, moodRaw) ? moodRaw : 'serenity';
  const seedArg = args.find((a) => a.startsWith('--seed='));
  const seed = seedArg ? (Number(seedArg.slice('--seed='.length)) >>> 0) || hashSlugSeed(slug) : hashSlugSeed(slug);
  const dropsArg = args.find((a) => a.startsWith('--drops='));
  const dropTimes = dropsArg
    ? dropsArg
        .slice('--drops='.length)
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isFinite(n) && n > 0.3)
    : [];
  const skipTrim = args.includes('--no-trim');
  const cleanVoice = args.includes('--clean');

  const inputDir = path.join(REMOTION_ROOT, 'public', 'inputs', slug);
  const sfxDir = path.join(inputDir, 'sfx');
  const bgDir = path.join(inputDir, 'bg');
  const projectDir = path.join(REMOTION_ROOT, 'src', 'projects', slug);
  fs.mkdirSync(sfxDir, { recursive: true });
  fs.mkdirSync(bgDir, { recursive: true });
  fs.mkdirSync(projectDir, { recursive: true });

  const outWav = path.join(inputDir, outFilename);
  const tmpTrimWav = path.join(inputDir, '.tmp-pre-master.wav');

  try {
    // 1. Detect leading silence via ffmpeg silencedetect (handles negative MP3 encoder delay!)
    let trimSec = 0;
    if (!skipTrim) {
      const probe = spawnSync(
        'ffmpeg',
        ['-hide_banner', '-i', inputPath, '-af', 'silencedetect=noise=-35dB:d=0.06', '-f', 'null', '-'],
        { encoding: 'utf8' }
      );
      trimSec = detectLeadingSilenceOffset(probe.stderr, 0.03);
    }

    console.log(`[1/4] Leading silence trim: ${trimSec.toFixed(3)}s | voice polish: ${cleanVoice ? 'ON (--clean)' : 'standard'}`);

    const preFilterChain = cleanVoice
      ? 'highpass=f=75,afftdn=nr=9:nf=-28:tn=1,equalizer=f=2800:t=q:w=1.4:g=1.8,acompressor=threshold=-20dB:ratio=2.4:attack=12:release=140:makeup=1,deesser=i=0.22:m=0.5:f=0.5:s=o,afade=t=in:st=0:d=0.015'
      : 'highpass=f=75,afade=t=in:st=0:d=0.015';

    const preArgs = ['-y', '-v', 'error'];
    if (trimSec > 0) preArgs.push('-ss', String(trimSec));
    preArgs.push('-i', inputPath, '-af', preFilterChain, '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', tmpTrimWav);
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
      throw new Error('Failed to parse loudnorm Pass 1 JSON from ffmpeg.');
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
  } finally {
    if (fs.existsSync(tmpTrimWav)) {
      try {
        fs.unlinkSync(tmpTrimWav);
      } catch {
        // Ignore cleanup error
      }
    }
  }

  // 3. Build native 30fps audioEnvelope.json via hardened RIFF parser
  console.log(`[3/4] Generating ${fps}fps audioEnvelope.json & Vocal Director Map...`);
  const wavBuf = fs.readFileSync(outWav);
  const { sampleRate: sr, channels: ch, dataStart, totalSamples } = parseWavPcm16(wavBuf);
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

  const suggestedSceneCuts = [];
  let lastCutSec = 0;
  for (const v of breathValleys) {
    if (v.midSec - lastCutSec >= 7.2 && durationSec - v.midSec >= 4.5) {
      suggestedSceneCuts.push(v.midSec);
      lastCutSec = v.midSec;
    }
  }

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
      mood,
      adaptiveValleyThresh,
      breathValleys,
      suggestedSceneCuts,
      emphasisPeaks,
      energyWindows,
      values,
    })
  );

  // 4. Synthesize click-free, mono-safe, 100% instrument-free halal atmosphere bed
  console.log(`[4/4] Synthesizing halal-atmosphere-bed.wav (mood=${mood}, seed=${seed}, mono-sub)...`);
  const bedBuf = synthesizeHalalBed({
    durationSec,
    sampleRate: sr,
    dropTimes,
    mood,
    seed,
  });
  const bedPath = path.join(sfxDir, 'halal-atmosphere-bed.wav');
  fs.writeFileSync(bedPath, bedBuf);

  const firstVoiceFrame = values.findIndex((v) => v > 0.05);
  console.log(`\n=== Sabeel v10.0 Audio & Vocal Director Prep Complete (${fps}fps Native) ===`);
  console.log(`Master WAV      : ${outWav}`);
  console.log(`Duration        : ${durationSec.toFixed(3)}s (${totalFrames} frames @ ${fps}fps)`);
  console.log(`First Voice     : frame ${firstVoiceFrame} (${(firstVoiceFrame / fps).toFixed(2)}s)`);
  console.log(`Voice Polish    : ${cleanVoice ? 'ON (afftdn + EQ + compressor + deesser)' : 'standard (HPF 75Hz)'}`);
  console.log(`Adaptive Floor  : valleyThresh=${adaptiveValleyThresh} (p12=${p12Floor.toFixed(3)}, median=${p50Median.toFixed(3)})`);
  console.log(`Envelope JSON   : ${envPath}`);
  console.log(`Halal Bed WAV   : ${bedPath} (mood=${mood}, drops: ${dropTimes.length ? dropTimes.join(', ') + 's' : 'none'})`);
  console.log(`Breath Valleys  : ${breathValleys.slice(0, 16).map((v) => `${v.midSec}s`).join(' | ')}`);
  console.log(`Suggested Cuts  : ${suggestedSceneCuts.map((t) => `${t}s`).join(' | ')}`);
  console.log(`Emphasis Peaks  : ${emphasisPeaks.slice(0, 12).map((p) => `${p.sec}s (${p.strength})`).join(' | ')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runCli();
}
