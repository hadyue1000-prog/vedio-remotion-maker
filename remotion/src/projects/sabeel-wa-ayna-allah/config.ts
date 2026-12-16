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
 * Curated Desert-Oasis & Twilight-to-Dawn Gouache Color Harmony (`sabeel-wa-ayna-allah`)
 * Analogous Sandstone-Ochre + Olive Acacia + Split-Complementary Turquoise/Sapphire Sky + Antique Gold
 */
export const AYNA_ALLAH_PALETTES = {
  shepherd: {
    thobePreset: 'ivory' as const,
    hairColor: '#3A2B20',
  },
  ibnUmar: {
    thobePreset: 'sand' as const,
    headwear: 'ghutra' as const,
    collarAccent: '#F7EFE2',
    hairColor: '#4A382A',
  },
  idleTalker: {
    thobePreset: 'slate' as const,
    hairColor: '#1E2530',
  },
  desert: {
    skyTurquoiseTop: '#1A3B4C',
    skyTurquoiseMid: '#3C6D7B',
    skyWarmHorizon: '#EFC98E',
    duneFar: '#8E6440',
    duneMid: '#6E4A2E',
    duneNear: '#47301E',
    groundTop: '#563A24',
    groundBot: '#1B120C',
    acaciaDark: '#233528',
    acaciaMid: '#37503C',
    acaciaLight: '#567456',
    sandstoneLight: '#A87D55',
    sandstoneMid: '#6C4B32',
    sandstoneDeep: '#2C1E15',
  },
  twilight: {
    skyTop: '#091322',
    skyMid: '#18304C',
    skyHorizon: '#4A5B73',
    emberHorizon: '#9C4838',
    goldBeam: '#FFE4A0',
    tearPearl: '#CFE6FF',
    oasisWater: '#1B3A54',
  },
  dawn: {
    skyTop: '#1B394B',
    skyMid: '#4E7D88',
    skyHorizon: '#F6D59B',
    goldHalo: '#FFF1C6',
  },
} as const;

export const SABEEL_WA_AYNA_ALLAH_CONFIG = {
  slug: 'sabeel-wa-ayna-allah',
  titleAr: 'وأين الله؟ قصة الغلام الراعي',
  speaker: 'الشيخ سمير مصطفى',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-wa-ayna-allah/sermon.wav',
  atmosphereBed: 'inputs/sabeel-wa-ayna-allah/sfx/halal-atmosphere-bed.wav',
  /** Official adopted v10.2 standard: 100% code-built True 2.5D Stage-Lock SVG backdrops + Official Faceless Emotions */
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 80.405s = 2413 frames @ 30fps (First voice frame 2 = 0.07s) */
  audioDurationFrames: 2413,
  /**
   * 7 Official 30-Transition Catalog cuts (zero consecutive dynamic transitions, ALL paired with audible halal SFX!):
   * - S1 -> S2 : 03 Doorway (14f, medium)
   * - S2 -> S3 : 05 Look & Reveal (12f, subtle)
   * - S3 -> S4 : 22 Shadow Reveal (14f, subtle)
   * - S4 -> S5 : 08 Whip Pan (10f, dynamic)
   * - S5 -> S6 : 10 Tilt Reveal UP (14f, subtle)
   * - S6 -> S7 : 24 Silhouette Fade (16f, subtle)
   * - S7 -> S8 : 17 Day to Night -> nightToDay (16f, subtle)
   */
  transitions: {
    s1ToS2Doorway: 14,
    s2ToS3Look: 12,
    s3ToS4Shadow: 14,
    s4ToS5WhipPan: 10,
    s5ToS6TiltUp: 14,
    s6ToS7Silhouette: 16,
    s7ToS8Dawn: 16,
  },
  starts: {
    s1: 0, // 0.00s — «أحياناً العباد من كتر ما في قلوبهم من توحيد.. لما حد يهيف في الكلام ما يبصّلوش»
    s2: 270, // 9.00s — «لما عدّى سيدنا عبد الله بن عمر على الغلام ولقى عنده غنم.. مش بتاعتي»
    s3: 522, // 17.40s — «فما عساك أن تذبح لنا شاةً فنجتزرها.. قل: أكلها الذئب»
    s4: 822, // 27.40s — «عبد الله بن عمر بيختبره.. قول لصاحبها الديب كلها، بتحصل عادي»
    s5: 1206, // 40.20s — «قال فولّى الغلام.. راح مدّيله ضهره! إيه الكلام ده كده؟ بتكلمني أنا كده؟»
    s6: 1482, // 49.40s — «راح مولّي ضهره وأشار إلى السماء وهو مولٍّ وقال: وأين الله؟! وأين الله؟!»
    s7: 1674, // 55.80s — «فلم يزل ابن عمر يقول: وأين الله؟.. يا غلام! ١٧ سنة والتوحيد كده؟!»
    s8: 1986, // 66.20s — «ماشي رافع إيده في السما.. عيش ناشف.. وكفى بالله وكيلا»
    outro: 2404, // 80.13s — 1.00s (30f) Luminous-Float Outro in open golden dawn sky
  },
  /**
   * TransitionSeries sum verification:
   * (284 + 264 + 314 + 394 + 290 + 208 + 328 + 448) - (14 + 12 + 14 + 10 + 14 + 16 + 16)
   * = 2530 - 96 = 2434 frames (81.13s @ 30fps)
   */
  scenes: {
    s1Frames: 284,
    s2Frames: 264,
    s3Frames: 314,
    s4Frames: 394,
    s5Frames: 290,
    s6Frames: 208,
    s7Frames: 328,
    s8Frames: 448,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 2434,
} as const;

export const getSabeelWaAynaAllahRmsAtTime = createRmsLookup(envelopeJson);
