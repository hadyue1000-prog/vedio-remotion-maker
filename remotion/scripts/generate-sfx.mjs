import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '..', 'public', 'sfx');

fs.mkdirSync(outDir, { recursive: true });

const SAMPLE_RATE = 44100;

function writeWav(filePath, samplesLeft, samplesRight = null) {
  const numChannels = samplesRight ? 2 : 1;
  const numSamples = samplesLeft.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = SAMPLE_RATE * blockAlign;
  const dataSize = numSamples * blockAlign;

  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(16, 34); // bits per sample
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  let peak = 0;
  for (let i = 0; i < numSamples; i++) {
    peak = Math.max(peak, Math.abs(samplesLeft[i]));
    if (samplesRight) peak = Math.max(peak, Math.abs(samplesRight[i]));
  }
  const norm = peak > 0 ? Math.min(0.85 / peak, 1.0) : 1.0;

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, samplesLeft[i] * norm));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    offset += 2;
    if (samplesRight) {
      const r = Math.max(-1, Math.min(1, samplesRight[i] * norm));
      buffer.writeInt16LE(Math.round(r * 32767), offset);
      offset += 2;
    }
  }

  fs.writeFileSync(filePath, buffer);
}

// Deterministic PRNG for warm repeatable noise synthesis
function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return (state / 4294967296) * 2 - 1;
  };
}

// 1. whoosh.wav (0.35s) — soft warm resonant sweep for transitions, wipes & light rays
function generateWhoosh() {
  const duration = 0.35;
  const n = Math.round(SAMPLE_RATE * duration);
  const left = new Float64Array(n);
  const right = new Float64Array(n);
  const rng = createRng(104729);

  // Pink noise state + two-pole sweeping resonant bandpass filter per channel
  let b0 = 0, b1 = 0, b2 = 0;
  let lpL = 0, bpL = 0, lpR = 0, bpR = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const u = i / (n - 1);

    // Smooth rose-cosine bell envelope biased slightly early for gentle air intake -> settle
    const fadeIn = Math.min(1, t / 0.045);
    const fadeOut = Math.min(1, (duration - t) / 0.08);
    const env = Math.sin(Math.PI * Math.pow(u, 0.85)) * fadeIn * fadeOut;

    const white = rng();
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    const pink = (b0 + b1 + b2 + white * 0.1848) * 0.14;

    // Sweeping warm formant center (240 Hz -> 960 Hz -> 300 Hz)
    const centerHz = 240 + 720 * Math.sin(Math.PI * Math.pow(u, 0.9));
    const f = 2 * Math.sin((Math.PI * centerHz) / SAMPLE_RATE);
    const q = 0.38;

    const hpL = pink - lpL - q * bpL;
    bpL += f * hpL;
    lpL += f * bpL;

    const microR = pink * 0.82 + rng() * 0.03;
    const hpR = microR - lpR - q * bpR;
    bpR += f * 1.03 * hpR;
    lpR += f * 1.03 * bpR;

    // Subtle warm harmonic sheen
    const subTone = Math.sin(2 * Math.PI * (140 + 80 * u) * t) * 0.08;

    left[i] = (bpL * 1.9 + lpL * 0.45 + subTone) * env;
    right[i] = (bpR * 1.9 + lpR * 0.45 + subTone) * env;
  }

  writeWav(path.join(outDir, 'whoosh.wav'), left, right);
}

// 2. pop.wav (0.12s) — gentle resonant chime/pop for cards, badges & sequential reveals
function generatePop() {
  const duration = 0.12;
  const n = Math.round(SAMPLE_RATE * duration);
  const left = new Float64Array(n);
  const right = new Float64Array(n);

  let phase1 = 0;
  let phase2 = 0;
  let phase3 = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const fadeIn = Math.min(1, t / 0.0025);
    const fadeOut = Math.min(1, (duration - t) / 0.018);

    // Quick soft pitch-drop pop + serene fifth harmonic shimmer
    const bodyFreq = 360 + 340 * Math.exp(-t * 95);
    const bellFreq = 720;
    const chimeFreq = 1080;

    phase1 += (2 * Math.PI * bodyFreq) / SAMPLE_RATE;
    phase2 += (2 * Math.PI * bellFreq) / SAMPLE_RATE;
    phase3 += (2 * Math.PI * chimeFreq) / SAMPLE_RATE;

    const bodyEnv = Math.exp(-t * 42);
    const chimeEnv = Math.exp(-t * 28);

    const sampleL =
      (Math.sin(phase1) * 0.55 * bodyEnv +
        Math.sin(phase2) * 0.25 * chimeEnv +
        Math.sin(phase3 + 0.2) * 0.12 * chimeEnv) *
      fadeIn *
      fadeOut;

    const sampleR =
      (Math.sin(phase1) * 0.55 * bodyEnv +
        Math.sin(phase2 + 0.15) * 0.25 * chimeEnv +
        Math.sin(phase3) * 0.12 * chimeEnv) *
      fadeIn *
      fadeOut;

    left[i] = sampleL * 0.78;
    right[i] = sampleR * 0.78;
  }

  writeWav(path.join(outDir, 'pop.wav'), left, right);
}

// 3. impact.wav (0.50s) — deep warm resonant punch for main headlines, ayah reveals & key hits
function generateImpact() {
  const duration = 0.50;
  const n = Math.round(SAMPLE_RATE * duration);
  const left = new Float64Array(n);
  const right = new Float64Array(n);
  const rng = createRng(773311);

  let subPhase = 0;
  let bodyPhase = 0;
  let fifthPhase = 0;
  let airFilter = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const fadeIn = Math.min(1, t / 0.004);
    const fadeOut = Math.min(1, (duration - t) / 0.045);

    // Warm sub sweep 125 Hz -> 46 Hz + resonant 92 Hz harmonic body
    const subFreq = 46 + 79 * Math.exp(-t * 36);
    const bodyFreq = 92;
    const fifthFreq = 138;

    subPhase += (2 * Math.PI * subFreq) / SAMPLE_RATE;
    bodyPhase += (2 * Math.PI * bodyFreq) / SAMPLE_RATE;
    fifthPhase += (2 * Math.PI * fifthFreq) / SAMPLE_RATE;

    const subEnv = Math.exp(-t * 6.5);
    const bodyEnv = Math.exp(-t * 9.0);
    const transientNoise = rng();
    airFilter = 0.85 * airFilter + 0.15 * transientNoise;
    const transient = airFilter * Math.exp(-t * 55) * 0.28;

    const core =
      Math.sin(subPhase) * 0.65 * subEnv +
      Math.sin(bodyPhase) * 0.24 * bodyEnv +
      Math.sin(fifthPhase) * 0.12 * Math.exp(-t * 12.0) +
      transient;

    // Gentle warm saturation
    const shaped = Math.tanh(core * 1.25) * 0.82 * fadeIn * fadeOut;
    left[i] = shaped;
    right[i] = shaped;
  }

  writeWav(path.join(outDir, 'impact.wav'), left, right);
}

generateWhoosh();
generatePop();
generateImpact();

for (const name of ['whoosh.wav', 'pop.wav', 'impact.wav']) {
  const full = path.join(outDir, name);
  const size = fs.statSync(full).size;
  console.log(`Generated ${full} (${size} bytes)`);
}
