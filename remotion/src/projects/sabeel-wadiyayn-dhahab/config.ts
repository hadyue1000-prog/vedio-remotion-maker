import { STUDIO_DEFAULTS, createRmsLookup } from '../../shared';
import envelopeJson from './audioEnvelope.json';

/** Canonical Sabeel v10.4 steady raised Arabic Thobe + 5-layer faceless head cue */
export const V10_THOBE_STYLE = {
  garmentMode: 'thobe' as const,
  thobeHemLift: 34,
  steadyThobe: true,
  scarfWind: 0,
  headCueMode: 'sculptedCap' as const,
  showReflection: false,
  showFootContactAO: true,
} as const;

/**
 * Flagship Cinematic Palette Progression (`sabeel-wadiyayn-dhahab`)
 * Mirrors the dramatic arc: mirage amber -> reverent moonlit indigo -> epic bullion gold
 * -> bronze/crimson hourglass -> emerald-dawn awakening -> haunting midnight mirage!
 */
export const WADI_PALETTES = {
  believer: {
    thobePreset: 'ivory' as const,
    headwear: 'taqiyah' as const,
    collarAccent: '#FFFDF7',
    hairColor: '#2E2219',
  },
  nafsPhantom: {
    thobePreset: 'charcoal' as const,
    headwear: 'none' as const,
    collarAccent: '#D9A758',
    hairColor: '#1E1A18',
  },
  gold: {
    highlight: '#FFF6C8',
    bright: '#FFE27D',
    rich: '#E3AD42',
    deep: '#9A6819',
    shadow: '#54350A',
  },
  emerald: {
    glow: '#8EF2D4',
    bright: '#3BB896',
    mid: '#1D5E52',
    deep: '#0D2924',
  },
  crimson: {
    glow: '#FF7F6B',
    bright: '#E04438',
    deep: '#4B1211',
  },
} as const;

export const SABEEL_WADIYAYN_DHAHAB_CONFIG = {
  slug: 'sabeel-wadiyayn-dhahab',
  titleAr: 'لو ليك واديين من ذهب.. عاوز الثالث!',
  speaker: 'يُرجى تأكيد اسم المتحدث قبل النشر',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-wadiyayn-dhahab/sermon.wav',
  atmosphereBed: 'inputs/sabeel-wadiyayn-dhahab/sfx/halal-atmosphere-bed.wav',
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 59.559s = 1787 frames @ 30fps (First voice frame 2 = 0.07s) */
  audioDurationFrames: 1787,
  /**
   * 6 Official 30-Transition Catalog Cinematic Cuts (ALL paired with audible halal SFX!):
   * - S1 -> S2 : 08 Whip Pan left (10f)  -> snapping into the endless chase
   * - S2 -> S3 : 29 Fly Through (10f)    -> soaring straight into the Twin Valleys of Gold
   * - S3 -> S4 : 06 Punch Zoom (9f)      -> slamming into the colossal Hourglass & Coins
   * - S4 -> S5 : 26 3D Rotation Y (10f)  -> flipping into the inner Nafs struggle & Dawn Paths
   * - S5 -> S6 : 14 Paper Cut RTL (10f)  -> tearing sharply back to the Two Valleys reversal
   * - S6 -> S7 : 21 Flash Amber (10f)    -> dramatic golden flash unveiling the Phantom 3rd Valley!
   */
  transitions: {
    s1ToS2Whip: 10,
    s2ToS3Fly: 10,
    s3ToS4Punch: 9,
    s4ToS5Flip: 10,
    s5ToS6Paper: 10,
    s6ToS7Flash: 10,
  },
  starts: {
    s1: 0, // 0.00s — «شباب.. اوعى تفتكر إنك هتوصل لحاجة في الدنيا تقول بس الحمد لله»
    s2: 224, // 7.47s — «ما بيحصلش.. اللي هيجري ورا الدنيا مالهاش نهاية! النبي قال كده ﷺ»
    s3: 556, // 18.53s — «لو ليك واديين من ذهب.. وادي بين جبلين كده والتاني كله ذهب!»
    s4: 846, // 28.20s — «قل لي إنت لو عشت حياتك كلها هتنفق الذهب ده؟ مستحيل!»
    s5: 1043, // 34.77s — «ربنا جبلنا كده.. عشان نجاهد! ﴿والذين جاهدوا فينا لنهدينهم سبلنا﴾»
    s6: 1402, // 46.73s — «لو ليك واديين من ذهب.. ها هتقول الحمد لله وكفى؟ خالص!»
    s7: 1539, // 51.30s — «لتمنى لهما ثالثاً.. يجي الثالث.. عاوز الثالث!»
    outro: 1794, // 59.80s — 1.00s (30f) Luminous-Float Sabeel Outro
  },
  /**
   * TransitionSeries exact frame verification:
   * (234 + 342 + 299 + 207 + 369 + 147 + 285) - (10 + 10 + 9 + 10 + 10 + 10)
   * = 1883 - 59 = 1824 frames (60.80s @ 30fps)
   */
  scenes: {
    s1Frames: 234,
    s2Frames: 342,
    s3Frames: 299,
    s4Frames: 207,
    s5Frames: 369,
    s6Frames: 147,
    s7Frames: 285,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 1824,
} as const;

export const getWadiRmsAtTime = createRmsLookup(envelopeJson);
