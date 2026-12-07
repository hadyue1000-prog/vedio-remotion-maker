import { STUDIO_DEFAULTS } from '../../shared';
import envelopeJson from './audioEnvelope.json';

export const SABEEL_AHL_ALBALAA_CONFIG = {
  slug: 'sabeel-ahl-albalaa',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-ahl-albalaa/sermon.wav',
  atmosphereBed: 'inputs/sabeel-ahl-albalaa/sfx/halal-atmosphere-bed.wav',
  plates: {
    mercyHorizonHall: 'inputs/sabeel-ahl-albalaa/bg/bg-01-mercy-horizon-hall.jpg',
    mahsharJannahVista: 'inputs/sabeel-ahl-albalaa/bg/bg-02-mahshar-jannah-vista.jpg',
    tranquilRewardDawn: 'inputs/sabeel-ahl-albalaa/bg/bg-03-tranquil-reward-dawn.jpg',
  },
  // 62.380s @ 30fps = 1872 frames
  audioDurationFrames: 1872,
  transitions: {
    t1WhipLeft: 10,
    t2Slice: 10,
    t3WhipRight: 10,
    t4Stagger: 10,
    t5ZoomDawn: 12,
  },
  starts: {
    s1: 0, // 0.00s – 10.40s: «يؤتى بأهل البلاء يوم القيامة فيصب الله عز وجل عليهم الرحمات صباً»
    s2: 312, // 10.40s – 21.00s: «وعزتي وجلالي لا أجمع عليكم عذابين.. ما تبتلوش مرتين»
    s3: 630, // 21.00s – 35.10s: «ثم يدخلون الجنة فإذا نظر أهل المحشر إليهم.. مين دول؟ الناس المبتلين»
    s4: 1053, // 35.10s – 46.80s: «يعضوا أصابع الندم ويقولوا يا رب لو أنك قرضتنا بالمقاريض.. ونبلغ ما بلغ هؤلاء»
    s5: 1404, // 46.80s – 54.30s: «لو كنا في الدنيا كده ومسكت مقص وتقطع حتة جلدة.. بس لو شفنا مثل هذا»
    s6: 1629, // 54.30s – 62.80s: «لكن الإنسان ابن لحظته.. فإذا سكن المرء إلى المثوبة وأصل الثواب بيتحس»
    outro: 1854, // 61.80s: Fast 1.00s (30f) overlapping overlay outro over final word tail
  },
  scenes: {
    s1Frames: 322, // 0 -> 312 (+10t)
    s2Frames: 328, // 312 -> 630 (+10t)
    s3Frames: 433, // 630 -> 1053 (+10t)
    s4Frames: 361, // 1053 -> 1404 (+10t)
    s5Frames: 237, // 1404 -> 1629 (+12t)
    s6Frames: 255, // 1629 -> 1884 (final 30f overlapped cleanly by SnappyStingOutro mode="overlay")
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s @ 30fps
  },
  // Sum(D_k) - Sum(T_k) = (322 + 328 + 433 + 361 + 237 + 255) - (10 + 10 + 10 + 10 + 12) = 1936 - 52 = 1884 frames (62.80s)
  totalDurationInFrames: 1884,
} as const;

const envData = envelopeJson as { fps?: number; values: number[] };
const envFps = envData.fps ?? 30;

export function getBalaaRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envData.values.length - 1, Math.round(globalSec * envFps)));
  return envData.values[idx] ?? 0;
}
