import { STUDIO_DEFAULTS, createRmsLookup } from '../../shared';
import envelopeJson from './audioEnvelope.json';

/** Canonical Sabeel v10.2 steady raised Arabic Thobe + 5-layer faceless head cue */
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
 * Curated Baghdad-Abbasid Mosque Gouache Color Harmony (`sabeel-tool-alamal`)
 * Warm Sandstone & Terracotta Plaster + Deep Emerald-Teal Prayer Carpet + Hanging Brass Gold + Sapphire Twilight & Dawn Sky
 */
export const TOOL_ALAMAL_PALETTES = {
  maruf: {
    thobePreset: 'ivory' as const,
    headwear: 'ghutra' as const,
    collarAccent: '#FFFBF2',
    hairColor: '#4A3A2C',
  },
  imam: {
    thobePreset: 'sand' as const,
    headwear: 'taqiyah' as const,
    collarAccent: '#F8ECD9',
    hairColor: '#37291E',
  },
  worshipperA: {
    thobePreset: 'slate' as const,
    headwear: 'taqiyah' as const,
    hairColor: '#252C36',
  },
  worshipperB: {
    thobePreset: 'charcoal' as const,
    headwear: 'none' as const,
    hairColor: '#2B2420',
  },
  worshipperC: {
    thobePreset: 'midnight' as const,
    headwear: 'taqiyah' as const,
    hairColor: '#1B202C',
  },
  seeker: {
    thobePreset: 'sand' as const,
    headwear: 'none' as const,
    hairColor: '#3B2C21',
  },
  mosque: {
    stoneLight: '#B48A60',
    stoneMid: '#6E5037',
    stoneDark: '#36261A',
    stoneDeep: '#1E150F',
    mihrabGold: '#E8BE78',
    mihrabTileDark: '#1C3F3B',
    mihrabTileAccent: '#2D6159',
    carpetBase: '#1C3E38',
    carpetMid: '#15312C',
    carpetDeep: '#0B1B18',
    carpetStripeGold: '#D7AD6D',
    brassLight: '#F7D996',
    brassMid: '#B9823C',
    brassDark: '#593A18',
    minbarWood: '#513420',
    minbarHighlight: '#855A38',
  },
  sky: {
    dhuhrTop: '#1A455A',
    dhuhrMid: '#3C788B',
    dhuhrHorizon: '#F2CE92',
    asrTop: '#1F3A52',
    asrMid: '#5A6D7E',
    asrHorizon: '#EAA863',
    twilightTop: '#0A1324',
    twilightMid: '#192E4D',
    twilightHorizon: '#4D5A76',
    dawnTop: '#183A4E',
    dawnMid: '#4C828E',
    dawnHorizon: '#F6D79D',
  },
} as const;

export const SABEEL_TOOL_ALAMAL_CONFIG = {
  slug: 'sabeel-tool-alamal',
  titleAr: 'نعوذ بالله من طول الأمل — قصة معروف الكرخي في المسجد',
  speaker: 'يُرجى تأكيد اسم المتحدث قبل النشر',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-tool-alamal/sermon.wav',
  atmosphereBed: 'inputs/sabeel-tool-alamal/sfx/halal-atmosphere-bed.wav',
  /** Official adopted v10.2 standard: 100% code-built True 2.5D Stage-Lock SVG backdrops + Official Faceless Emotions */
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 50.416s = 1513 frames @ 30fps (First voice frame 2 = 0.07s) */
  audioDurationFrames: 1513,
  /**
   * 5 Official 30-Transition Catalog cuts (zero consecutive dynamic transitions, ALL paired with audible halal SFX!):
   * - S1 -> S2 : 03 Doorway (14f, medium)        -> stepping into the sunlit Grand Mosque Hall
   * - S2 -> S3 : 05 Look & Reveal (12f, subtle)  -> following the Imam's pivot toward the congregation
   * - S3 -> S4 : 06 Punch Zoom (10f, dynamic)    -> dramatic punch into Ma'ruf's awakening rebuke
   * - S4 -> S5 : 24 Silhouette Fade (16f, subtle)-> hushed dissolve into the candlelit scholar alcove
   * - S5 -> S6 : 17 Day to Night (16f, subtle)   -> nightToDay bloom into unified dawn mosque rows
   */
  transitions: {
    s1ToS2Doorway: 14,
    s2ToS3Look: 12,
    s3ToS4Punch: 10,
    s4ToS5Silhouette: 16,
    s5ToS6Dawn: 16,
  },
  starts: {
    s1: 0, // 0.00s — «بعض السلف بيقول: لو ذهب ذكر الموت عني ساعة.. ساعة يعني لحظة يعني.. فسد قلبي!»
    s2: 171, // 5.70s — «مرة معروف الكرخي رحمه الله بيصلي بالناس.. لازم تصلي أنت بينا.. فدخلوا واحد يصلي ومعروف واقف»
    s3: 486, // 16.20s — «فراح قال لهم إيه؟ بصّ لهم كده.. أصلي بكم الظهر بس محدش يقول لي العصر لو سمحتم!»
    s4: 758, // 25.27s — «فقال له معروف: وتظن أنك تحيا إلى الصلاة التي تليها؟! نعوذ بالله من طول الأمل! ده طول أمل ده!»
    s5: 1034, // 34.47s — «قال بعض العلماء وسُئل عن أمله.. إذا خرج نفَسي لا أضمن أن يعود! بشكّ فيه، هيرجع ولا لأ!»
    s6: 1372, // 45.73s — «ذكر الموت الدائم بشيء من الموضوعية...» + unified Dawn Mosque Hall
    outro: 1506, // 50.20s — 1.00s (30f) Luminous-Float Outro in calm upper dawn dome sky
  },
  /**
   * TransitionSeries sum verification:
   * (185 + 327 + 282 + 292 + 354 + 164) - (14 + 12 + 10 + 16 + 16)
   * = 1604 - 68 = 1536 frames (51.20s @ 30fps)
   */
  scenes: {
    s1Frames: 185,
    s2Frames: 327,
    s3Frames: 282,
    s4Frames: 292,
    s5Frames: 354,
    s6Frames: 164,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 1536,
} as const;

export const getToolAlamalRmsAtTime = createRmsLookup(envelopeJson);
