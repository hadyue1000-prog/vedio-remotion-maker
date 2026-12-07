import { STUDIO_DEFAULTS } from '../../shared';
import envelopeJson from './audioEnvelope.json';

export const SABEEL_MASA_ALKHAYR_CONFIG = {
  slug: 'sabeel-masa-alkhayr',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native!
  audioSrc: 'inputs/sabeel-masa-alkhayr/sermon.wav',
  atmosphereBed: 'inputs/sabeel-masa-alkhayr/sfx/halal-atmosphere-bed.wav',
  plates: {
    warmLivingRoom: 'inputs/sabeel-masa-alkhayr/bg/bg-01-warm-arab-living-room.jpg',
    duskHallway: 'inputs/sabeel-masa-alkhayr/bg/bg-02-dusk-home-hallway.jpg',
    prayerCorner: 'inputs/sabeel-masa-alkhayr/bg/bg-03-quiet-prayer-corner.jpg',
  },
  // 53.002s @ 30fps = 1591 frames
  audioDurationFrames: 1591,
  transitions: {
    t1WhipLeft: 10,
    t2Slice: 10,
    t3Stagger: 10,
    t4Zoom: 12,
    t5Iris: 12,
  },
  starts: {
    s1: 0, // 0.00s: Newlywed marital pact — Frost "Masa Al-Khayr" vs Golden "As-Salamu Alaykum"
    s2: 415, // 13.83s: Cold greetings day & night + wife's bewildered shrug
    s3: 697, // 23.23s: Wife's "Aha!" plan — sitting on his left during Salah & dreaming of warm reconciliation
    s4: 1104, // 36.80s: Fiqh plot twist — Only the FIRST Tasleem is obligatory! Left arc vanishes!
    s5: 1330, // 44.33s: Legendary finale — Right Tasleem in gold -> Left turn frost "Masa Al-Khayr ya Umm Ahmad!"
    outro: 1590, // 53.00s: 1.50s SnappyStingOutro
  },
  scenes: {
    s1Frames: 425, // 0 -> 415 (+10t)
    s2Frames: 292, // 415 -> 697 (+10t)
    s3Frames: 417, // 697 -> 1104 (+10t)
    s4Frames: 238, // 1104 -> 1330 (+12t)
    s5Frames: 272, // 1330 -> 1590 (+12t)
    outroFrames: STUDIO_DEFAULTS.outroFrames, // 45f @ 30fps
  },
  // Sum(D_k) - Sum(T_k) = (425+292+417+238+272+45) - (10+10+10+12+12) = 1689 - 54 = 1635 frames (54.50s)
  totalDurationInFrames: 1635,
} as const;

const envData = envelopeJson as { fps?: number; values: number[] };
const envFps = envData.fps ?? 30;

export function getMasaRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envData.values.length - 1, Math.round(globalSec * envFps)));
  return envData.values[idx] ?? 0;
}
