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

export const SABEEL_ANNAHU_YARAK_CONFIG = {
  slug: 'sabeel-annahu-yarak',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-annahu-yarak/sermon.wav',
  atmosphereBed: 'inputs/sabeel-annahu-yarak/sfx/halal-atmosphere-bed.wav',
  plates: {
    stoneSanctuary: 'inputs/sabeel-annahu-yarak/bg/bg-01-stone-sanctuary-arch.jpg',
    solitudeChamber: 'inputs/sabeel-annahu-yarak/bg/bg-02-solitude-dark-chamber.jpg',
    obsidianHorizon: 'inputs/sabeel-annahu-yarak/bg/bg-03-obsidian-horizon-veil.jpg',
  },
  // 27.920s @ 30fps = 838 frames (voice onset at frame 1 = 0.03s <= 0.05s)
  audioDurationFrames: 838,
  transitions: {
    t1SliceDiag: 10,
    t2WhipLeft: 10,
    t3ZoomHorizon: 10,
  },
  starts: {
    s1: 0, // 0.00s – 8.50s: «قال عِظني، قال: لئن كنتَ إذا عصيتَ الله خالياً ظننتَ أنه يراك... لقد اجترأتَ على أمرٍ عظيم»
    s2: 255, // 8.50s – 16.00s: «بتعصي ربنا وأنت لوحدك في البيت... عارف إن ربنا بيشوفك؟ آه، مصيبة سودا! بتستهين بنظره»
    s3: 480, // 16.00s – 22.00s: «ولئن كنتَ تظنُّ أنه لا يراك... فقد كفرت.»
    s4: 660, // 22.00s – 28.47s: «يعني بيقولوا ربنا مش مطّلع عليّا... يبقى ده كفر، فقد كفرت.» + 2.5D walk away
    outro: 824, // 27.47s: Fast 1.00s (30f) overlapping overlay outro over final 14f reverb tail
  },
  scenes: {
    s1Frames: 265, // 0 -> 255 (+10t)
    s2Frames: 235, // 255 -> 480 (+10t)
    s3Frames: 190, // 480 -> 660 (+10t)
    s4Frames: 194, // 660 -> 854 (final 30f overlapped cleanly by SnappyStingOutro mode="overlay")
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s @ 30fps
  },
  // Sum(D_k) - Sum(T_k) = (265 + 235 + 190 + 194) - (3 * 10) = 884 - 30 = 854 frames (28.47s)
  totalDurationInFrames: 854,
} as const;

const envData = envelopeJson as { fps?: number; values: number[] };
const envFps = envData.fps ?? 30;

export function getAnnahuYarakRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envData.values.length - 1, Math.round(globalSec * envFps)));
  return envData.values[idx] ?? 0;
}
