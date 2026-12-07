import { STUDIO_DEFAULTS } from '../../shared';
import envelopeJson from './audioEnvelope.json';

/**
 * Sabeel v9.0 Canonical Character Garment Settings:
 * Raised steady Arabic Thobe (`thobeHemLift: 34`, `steadyThobe: true`) + zero breeze flap.
 */
export const V9_THOBE_STYLE = {
  garmentMode: 'thobe' as const,
  thobeHemLift: 34,
  steadyThobe: true,
  scarfWind: 0,
} as const;

export const SABEEL_WASWASAT_ALNAFS_CONFIG = {
  slug: 'sabeel-waswasat-alnafs',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-waswasat-alnafs/sermon.wav',
  atmosphereBed: 'inputs/sabeel-waswasat-alnafs/sfx/halal-atmosphere-bed.wav',
  plates: {
    twilightCrossroads: 'inputs/sabeel-waswasat-alnafs/bg/bg-01-twilight-crossroads.jpg',
    nightDeskRoom: 'inputs/sabeel-waswasat-alnafs/bg/bg-02-night-desk-room.jpg',
    eveningStreetWalk: 'inputs/sabeel-waswasat-alnafs/bg/bg-03-evening-street-walk.jpg',
  },
  // 45.166s @ 30fps = 1355 frames
  audioDurationFrames: 1355,
  transitions: {
    t1WhipLeft: 10,
    t2SliceDiag: 10,
    t3WhipRight: 10,
    t4ZoomHorizon: 10,
  },
  starts: {
    s1: 0, // 0.00s – 7.20s: «إيه الفرق بين وسوسة الشيطان ووسوسة النفس؟ الشيطان عايز يلبّسك في أي حرام»
    s2: 216, // 7.20s – 16.43s: «إنما النفس ليها هوى! ما تتصل بفلانة.. يا ستي تبت! طيب»
    s3: 493, // 16.43s – 30.40s: «تسكت شوية.. فين أيام فلانة؟ التليفون قدامك أهو! يا بنتي تبت! هتودينا جهنم!»
    s4: 912, // 30.40s – 41.20s: «إنما الشيطان وأنت ماشي: اشتم فلان -> احدفه بطوبة -> امسك التليفون -> أي معصية!»
    s5: 1236, // 41.20s – 45.67s: «يخبطك في أي معصية، إنما النفس ليها هوى» + 2.5D walk into horizon + fast 1s outro
    outro: 1340, // 44.67s: Fast 1.00s (30f) overlapping overlay outro over final 15f audio tail
  },
  scenes: {
    s1Frames: 226, // 0 -> 216 (+10t)
    s2Frames: 287, // 216 -> 493 (+10t)
    s3Frames: 429, // 493 -> 912 (+10t)
    s4Frames: 334, // 912 -> 1236 (+10t)
    s5Frames: 134, // 1236 -> 1370 (final 30f overlapped cleanly by SnappyStingOutro mode="overlay")
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s @ 30fps
  },
  // Sum(D_k) - Sum(T_k) = (226 + 287 + 429 + 334 + 134) - (4 * 10) = 1410 - 40 = 1370 frames (45.67s)
  totalDurationInFrames: 1370,
} as const;

const envData = envelopeJson as { fps?: number; values: number[] };
const envFps = envData.fps ?? 30;

export function getWaswasahRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envData.values.length - 1, Math.round(globalSec * envFps)));
  return envData.values[idx] ?? 0;
}
