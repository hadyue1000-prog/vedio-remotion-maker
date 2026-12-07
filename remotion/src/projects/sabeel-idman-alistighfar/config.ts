import envelopeJson from './audioEnvelope.json';

export const SABEEL_ISTIGHFAR_CONFIG = {
  slug: 'sabeel-idman-alistighfar',
  title: 'الَّذِي يُدْمِنُ الِاسْتِغْفَارَ.. يَخْتَصِرُ سَنَوَاتٍ ضَوْئِيَّةً',
  speakerName: 'ثَمَرَاتُ مُلَازَمَةِ الِاسْتِغْفَارِ',
  width: 1080,
  height: 1920,
  fps: 60,
  audioSrc: 'inputs/sabeel-idman-alistighfar/sermon.wav',
  foley: {
    atmosphereBed: 'inputs/sabeel-idman-alistighfar/sfx/halal-atmosphere-bed.wav',
    cosmicWarp: 'inputs/sabeel-idman-alistighfar/sfx/cosmic-warp.wav',
    stoneBreakthrough: 'inputs/sabeel-idman-alistighfar/sfx/stone-breakthrough.wav',
    celestialShimmer: 'inputs/sabeel-idman-alistighfar/sfx/celestial-shimmer.wav',
  },
  plates: {
    s1SanctuaryNight: 'inputs/sabeel-idman-alistighfar/bg/bg-01-sanctuary-night.jpg',
    s2GoldenColonnade: 'inputs/sabeel-idman-alistighfar/bg/bg-02-golden-colonnade.jpg',
    s3CosmicNebula: 'inputs/sabeel-idman-alistighfar/bg/bg-03-cosmic-nebula.jpg',
    s4MihrabSanctuary: 'inputs/sabeel-idman-alistighfar/bg/bg-04-mihrab-sanctuary.jpg',
    s5NarrowGorge: 'inputs/sabeel-idman-alistighfar/bg/bg-05-narrow-gorge.jpg',
    s6DawnAbundance: 'inputs/sabeel-idman-alistighfar/bg/bg-06-dawn-abundance.jpg',
  },
  // Trimmed 0.30s leading dead silence -> instant Frame-0 audio onset (44.030s = 2642 frames)
  audioDurationFrames: 2642,
  transitions: {
    t1Slice: 20,
    t2Zoom: 22,
    t3Stagger: 20,
    t4Whip: 20,
    t5SliceH: 20,
    t6Iris: 20,
  },
  starts: {
    s1: 0, // 0.00s
    s2: 495, // 8.25s
    s3: 990, // 16.50s
    s4: 1455, // 24.25s
    s5: 1929, // 32.15s
    s6: 2183, // 36.38s
    outro: 2642, // 44.03s
  },
  // D_k = (G_{k+1} - G_k) + T_k
  scenes: {
    s1Frames: 515, // 495 + 20
    s2Frames: 517, // 495 + 22
    s3Frames: 485, // 465 + 20
    s4Frames: 494, // 474 + 20
    s5Frames: 274, // 254 + 20
    s6Frames: 479, // 459 + 20
    outroFrames: 75, // 1.25s SnappyStingOutro (high completion & replay!)
  },
  // Sum(D_k) - Sum(T_k) = 2839 - 122 = 2717 frames (45.28s @ 60fps)
  totalDurationInFrames: 2717,
} as const;

const envelopeValues: number[] = (envelopeJson as { values: number[] }).values;

export function getVoiceRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envelopeValues.length - 1, Math.round(globalSec * 60)));
  return envelopeValues[idx] ?? 0;
}
