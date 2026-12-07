import envelopeJson from './audioEnvelope.json';

export const SABEEL_SITR_CONFIG = {
  slug: 'sabeel-sitr-allah',
  width: 1080,
  height: 1920,
  fps: 30,
  audioSrc: 'inputs/sabeel-sitr-allah/sermon.wav',
  foley: {
    atmosphereBed: 'inputs/sabeel-sitr-allah/sfx/halal-atmosphere-bed.wav',
    rainNight: 'sfx/halal/rain-storm-splash.wav',
    heartbeat: 'sfx/halal/heartbeat-living-pulse.wav',
    chainsStorm: 'sfx/halal/vortex-chains-shatter.wav',
    dawnBreeze: 'sfx/halal/awakening-dawn-breeze.wav',
    dawnGate: 'sfx/halal/sanctuary-dawn-open.wav',
  },
  plates: {
    secretChamber: 'inputs/sabeel-sitr-allah/bg/bg-01-secret-chamber-night.jpg',
    closingCanyon: 'inputs/sabeel-sitr-allah/bg/bg-02-closing-canyon-earth.jpg',
    cosmicDawn: 'inputs/sabeel-sitr-allah/bg/bg-03-cosmic-dawn-majesty.jpg',
  },
  // 80.980s @ 30fps = 2430 frames
  audioDurationFrames: 2430,
  transitions: {
    t1WhipDown: 10,
    t2Slice: 10,
    t3Glitch: 10,
    t4Zoom: 12,
    t5Stagger: 10,
    t6Iris: 12,
  },
  // Exact global starts @ 30fps aligned to Sheikh Samir Mustafa's natural vocal pauses
  starts: {
    s1: 0, // 0.00s: Secret sin behind closed doors, poised heavenly gaze, defiant "لأ هعمل"
    s2: 405, // 13.50s: "يا رب استرني" -> Golden Celestial Silk Veil of Divine Sitr covers him!
    s3: 780, // 26.00s: Deep shyness (الحياء) -> Casting off ugly dark sin burden toward Beloved
    s4: 1275, // 42.50s: "ضاقت عليهم الأرض بما رحبت.. لا ملجأ من الله إلا إليه، ثم تاب عليهم"
    s5: 1755, // 58.50s: Seeing the filth of sin crumble behind as he walks toward Tawbah
    s6: 2040, // 68.00s: "أن الله غفورٌ قهار.. هيجيبك وأنت في أي حتة" (Golden Mercy + Cosmic Majesty)
    outro: 2430, // 81.00s: 1.50s SnappyStingOutro
  },
  // D_k = (G_{k+1} - G_k) + T_k
  scenes: {
    s1Frames: 415, // (405 - 0) + 10
    s2Frames: 385, // (780 - 405) + 10
    s3Frames: 505, // (1275 - 780) + 10
    s4Frames: 492, // (1755 - 1275) + 12
    s5Frames: 295, // (2040 - 1755) + 10
    s6Frames: 402, // (2430 - 2040) + 12
    outroFrames: 45, // 1.50s @ 30fps
  },
  // Sum(D_k) - Sum(T_k) = 2539 - 64 = 2475 frames (82.50s @ 30fps)
  totalDurationInFrames: 2475,
} as const;

const envelopeValues: number[] = (envelopeJson as { values: number[] }).values;

export function getSitrRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envelopeValues.length - 1, Math.round(globalSec * 60)));
  return envelopeValues[idx] ?? 0;
}
