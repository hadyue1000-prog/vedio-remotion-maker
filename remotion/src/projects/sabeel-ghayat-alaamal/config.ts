import { STUDIO_DEFAULTS } from '../../shared';
import envelopeJson from './audioEnvelope.json';

/**
 * Canonical character garment styling for `sabeel-ghayat-alaamal`:
 * Raised Sunnah-length Arabic Thobe (`thobeHemLift: 36`) with rock-steady non-stretching silhouette (`steadyThobe: true`)
 * so both sculpted lower legs & feet are clearly visible striding underneath during every movement.
 */
export const STEADY_RAISED_THOBE_PROPS = {
  garmentMode: 'thobe' as const,
  thobeHemLift: 34,
  steadyThobe: true,
  scarfWind: 0,
} as const;

export const SABEEL_GHAYAT_ALAAMAL_CONFIG = {
  slug: 'sabeel-ghayat-alaamal',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-ghayat-alaamal/sermon.wav',
  atmosphereBed: 'inputs/sabeel-ghayat-alaamal/sfx/halal-atmosphere-bed.wav',
  plates: {
    stormCorridor: 'inputs/sabeel-ghayat-alaamal/bg/bg-01-storm-corridor.jpg',
    sanctuaryTreasures: 'inputs/sabeel-ghayat-alaamal/bg/bg-02-sanctuary-treasures.jpg',
    cosmicHorizonDawn: 'inputs/sabeel-ghayat-alaamal/bg/bg-03-cosmic-horizon-dawn.jpg',
  },
  // 76.069s @ 30fps = 2283 frames
  audioDurationFrames: 2283,
  transitions: {
    t1WhipLeft: 10,
    t2SliceDiag: 10,
    t3ZoomLight: 10,
    t4WhipRight: 10,
    t5Stagger: 10,
    t6SliceVert: 10,
    t7WhipLeft: 10,
  },
  starts: {
    s1: 0, // 0.00s – 9.47s: «قال الله عز وجل: أيؤمل غيري للشدائد والشدائد بيدي وأنا الحي القيوم؟»
    s2: 284, // 9.47s – 16.87s: «ويرجى باب غيري ويطرق بالبكرات وبيدي مفاتيح الخزائن؟»
    s3: 506, // 16.87s – 28.30s: «من ذا الذي سألني فلم أعطه؟ ومن ذا الذي طرق بابي فرددته؟ ومن الذي استنصرني فخذلته؟»
    s4: 849, // 28.30s – 38.80s: «أنا غاية الآمال فكيف تنقطع الآمال دوني؟ كيف لا تسألونه وترجعون إليه؟»
    s5: 1164, // 38.80s – 43.90s: «أبخيل أنا فيبخلني عبدي؟»
    s6: 1317, // 43.90s – 52.47s: «لو اجتمع أهل السماوات وأهل الأرض ثم سألوني مسألتهم وأعطيتهم جميعاً»
    s7: 1574, // 52.47s – 64.47s: «ما نقص ذلك من ملكي مثل ما ينقص قائم بعوضة! رجل ناموسة!»
    s8: 1934, // 64.47s – 76.50s: «فيا خيبة العاصين! يا خيبة الذين رجعوا عني! الذين لم يؤملوه سبحانه وبحمده»
    outro: 2265, // 75.50s: Fast 1.00s (30f) overlapping overlay outro over final 18f audio tail
  },
  scenes: {
    s1Frames: 294, // 0 -> 284 (+10t)
    s2Frames: 232, // 284 -> 506 (+10t)
    s3Frames: 353, // 506 -> 849 (+10t)
    s4Frames: 325, // 849 -> 1164 (+10t)
    s5Frames: 163, // 1164 -> 1317 (+10t)
    s6Frames: 267, // 1317 -> 1574 (+10t)
    s7Frames: 370, // 1574 -> 1934 (+10t)
    s8Frames: 361, // 1934 -> 2295 (final 30f cleanly overlapped by SnappyStingOutro mode="overlay")
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s @ 30fps
  },
  // Sum(D_k) - Sum(T_k) = (294+232+353+325+163+267+370+361) - (7*10) = 2365 - 70 = 2295 frames (76.50s)
  totalDurationInFrames: 2295,
} as const;

const envData = envelopeJson as { fps?: number; values: number[] };
const envFps = envData.fps ?? 30;

export function getAamalRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envData.values.length - 1, Math.round(globalSec * envFps)));
  return envData.values[idx] ?? 0;
}
