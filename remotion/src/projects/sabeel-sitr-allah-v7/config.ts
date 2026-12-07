import { STUDIO_DEFAULTS } from '../../shared';
import envelopeJson from './audioEnvelope.json';

export const SABEEL_SITR_V7_CONFIG = {
  slug: 'sabeel-sitr-allah-v7',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native!
  audioSrc: 'inputs/sabeel-sitr-allah-v7/sermon.wav',
  atmosphereBed: 'inputs/sabeel-sitr-allah-v7/sfx/halal-atmosphere-bed.wav',
  plates: {
    nightBedroom: 'inputs/sabeel-sitr-allah-v7/bg/bg-01-modern-night-bedroom.jpg',
    closingWalls: 'inputs/sabeel-sitr-allah-v7/bg/bg-02-closing-earth-walls.jpg',
    fajrMajesty: 'inputs/sabeel-sitr-allah-v7/bg/bg-03-fajr-dawn-majesty.jpg',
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
  starts: {
    s1: 0, // 0.00s: Late-night locked bedroom, smartphone temptation, poised heavenly gaze
    s2: 405, // 13.50s: Close-up plea "يا رب استرني" -> Golden Silk Veil of Divine Sitr
    s3: 780, // 26.00s: Deep Hayaa', Living Tear, Healing Pulsing Heart, casting away phone/sin
    s4: 1275, // 42.50s: "ضاقت عليهم الأرض بما رحبت.. لا ملجأ من الله إلا إليه، ثم تاب عليهم!"
    s5: 1755, // 58.50s: Fajr dawn blinds, filth crumbling to dust, stepping to Open Mushaf
    s6: 2040, // 68.00s: "أن الله غفورٌ قهار.. هيجيبك وأنت في أي حتة" (Grand Ivory Thobe Finale)
    outro: 2430, // 81.00s: 1.50s SnappyStingOutro
  },
  scenes: {
    s1Frames: 415,
    s2Frames: 385,
    s3Frames: 505,
    s4Frames: 492,
    s5Frames: 295,
    s6Frames: 402,
    outroFrames: STUDIO_DEFAULTS.outroFrames, // 45f @ 30fps
  },
  // Sum(D_k) - Sum(T_k) = 2539 - 64 = 2475 frames (82.50s @ 30fps)
  totalDurationInFrames: 2475,
} as const;

const envData = envelopeJson as { fps?: number; values: number[] };
const envFps = envData.fps ?? 30;

export function getSitrV7RmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envData.values.length - 1, Math.round(globalSec * envFps)));
  return envData.values[idx] ?? 0;
}
