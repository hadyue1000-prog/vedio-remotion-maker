import { STUDIO_DEFAULTS } from '../../shared';
import envelopeJson from './audioEnvelope.json';

export const SABEEL_FULUSAK_CONFIG = {
  slug: 'sabeel-la-alfulus-fulusak',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-la-alfulus-fulusak/sermon.wav',
  atmosphereBed: 'inputs/sabeel-la-alfulus-fulusak/sfx/halal-atmosphere-bed.wav',
  plates: {
    twilightHall: 'inputs/sabeel-la-alfulus-fulusak/bg/bg-01-twilight-vault-hall.jpg',
    mistyCorridor: 'inputs/sabeel-la-alfulus-fulusak/bg/bg-02-misty-corridor-arch.jpg',
    fajrHorizon: 'inputs/sabeel-la-alfulus-fulusak/bg/bg-03-fajr-awakening-horizon.jpg',
  },
  // 23.615s @ 30fps = 709 frames
  audioDurationFrames: 709,
  transitions: {
    t1WhipLeft: 10,
    t2Slice: 10,
    t3Stagger: 10,
    t4Zoom: 12,
  },
  starts: {
    s1: 0, // 0.00s: «لا الفلوس فلوسك.. ولا العقار عقارك.. ولا الدنيا دنيتك»
    s2: 156, // 5.20s: «أنت جاي شوية وماشي..» (No-sliding walk cycle + 4.2% bobbing + open arch)
    s3: 252, // 8.40s: «والفلوس اللي في جيبك النهارده في جيب غيرك بكره..» (Ballistic arc pass + head turn)
    s4: 378, // 12.60s: «والعقار اللي باسمك النهارده بكره هيقسمه الورثة..» (Flat minimal estate splits cleanly)
    s5: 564, // 18.80s: «فاصحى كده وفوق.. اصحى وفوق..» (Awakening Fajr dawn + front view rise & Du'a)
    outro: 694, // 23.13s: Fast 1.00s (30f) overlapping overlay outro overlapping last word!
  },
  scenes: {
    s1Frames: 166, // 0 -> 156 (+10t)
    s2Frames: 106, // 156 -> 252 (+10t)
    s3Frames: 136, // 252 -> 378 (+10t)
    s4Frames: 198, // 378 -> 564 (+12t)
    s5Frames: 160, // 564 -> 724 (final 30f overlapped cleanly by SnappyStingOutro mode="overlay")
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s @ 30fps
  },
  // Sum(D_k) - Sum(T_k) = (166 + 106 + 136 + 198 + 160) - (10 + 10 + 10 + 12) = 766 - 42 = 724 frames (24.13s)
  totalDurationInFrames: 724,
} as const;

const envData = envelopeJson as { fps?: number; values: number[] };
const envFps = envData.fps ?? 30;

export function getFulusakRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envData.values.length - 1, Math.round(globalSec * envFps)));
  return envData.values[idx] ?? 0;
}
