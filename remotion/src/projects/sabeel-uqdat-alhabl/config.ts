import { STUDIO_DEFAULTS, createRmsLookup } from '../../shared';
import envelopeJson from './audioEnvelope.json';

/** Canonical Sabeel v10.1 steady raised Arabic Thobe + 5-layer faceless head cue */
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
 * Curated Harmonious Color Palette Tokens for `sabeel-uqdat-alhabl`
 * (Analogous Terracotta/Ochre + Split-Complementary Sage-Teal & Twilight Indigo + Antique Gold)
 */
export const UQDAT_PALETTES = {
  husband: {
    thobePreset: 'ivory' as const,
    hairColor: '#3B2D24',
  },
  wife: {
    abayaColor: '#663447', // Muted warm plum-berry (harmonizes with terracotta & sage-teal!)
    abayaBackColor: '#431F2E',
    abayaFoldShadow: '#2C131E',
    hijabColor: '#F1E2D3', // Soft warm pearl-blush linen
    hijabShadow: '#C7AF9B',
    trimGold: '#E6C38E',
    faceBase: '#EEDCC9', // Smooth warm blank aniconic face plane
    faceShadow: '#BEA48E',
    rimHighlight: '#FFF6E8',
  },
  salon: {
    wallWarmLight: '#6A4D3B',
    wallWarmMid: '#4A3528',
    wallWarmDeep: '#2A1D16',
    terracottaTrim: '#A46A49',
    sageTeal: '#2D4E50',
    sageTealHighlight: '#477375',
    twilightSkyTop: '#0E1926',
    twilightSkyBot: '#21384B',
    floorTop: '#3B2A1F',
    floorBot: '#140E0A',
    amberLamp: '#F4C97A',
    angerCrimson: '#C83B35',
  },
  heritage: {
    skyTurquoiseTop: '#1A3442',
    skyTurquoiseMid: '#3F6F7A',
    skyIvoryHorizon: '#ECCEA0',
    limestoneLight: '#7A5D44',
    limestoneMid: '#4C392A',
    limestoneDeep: '#251B14',
    antiqueGold: '#E8BE6E',
    ropeLight: '#F3D293',
    ropeMid: '#C79248',
    ropeDark: '#7C5222',
  },
} as const;

export const SABEEL_UQDAT_ALHABL_CONFIG = {
  slug: 'sabeel-uqdat-alhabl',
  titleAr: 'كيف حبك لي؟ كعقدة الحبل',
  speaker: 'الشيخ سمير مصطفى',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-uqdat-alhabl/sermon.wav',
  atmosphereBed: 'inputs/sabeel-uqdat-alhabl/sfx/halal-atmosphere-bed.wav',
  /** Official adopted v10.1 standard: 100% code-built True 2.5D Stage-Lock SVG backdrops (zero raster plates!) */
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 66.753s = 2003 frames @ 30fps (First voice frame 1 = 0.03s) */
  audioDurationFrames: 2003,
  /**
   * 7 Official 30-Transition Catalog cuts (zero consecutive dynamic transitions, ALL paired with audible halal SFX!):
   * - S1 -> S2 : 06 Punch Zoom (10f, dynamic)
   * - S2 -> S3 : 05 Look & Reveal (12f, subtle)
   * - S3 -> S4 : 27 Page Flip RTL (14f, subtle)
   * - S4 -> S5 : 08 Whip Pan RTL (10f, dynamic)
   * - S5 -> S6 : 17 Day to Night (16f, subtle)
   * - S6 -> S7 : 14 Paper Cut (12f, medium)
   * - S7 -> S8 : 03 Doorway (14f, medium)
   */
  transitions: {
    s1ToS2Punch: 10,
    s2ToS3Look: 12,
    s3ToS4PageFlip: 14,
    s4ToS5WhipPan: 10,
    s5ToS6DayNight: 16,
    s6ToS7PaperCut: 12,
    s7ToS8Doorway: 14,
  },
  starts: {
    s1: 0, // 0.00s — «أكثر النساء كده.. هو أنت بتحبني؟ آه بحبك.. بالله عليك؟ يا راجل! والله العظيم!»
    s2: 279, // 9.30s — «والقرآن والمصحف الشريف أنا بحبك!»
    s3: 387, // 12.90s — «تفضل لحد ما: بجد؟ طب بس مش باين.. أنا بكرهك وبكره اللي وراكي كمان!»
    s4: 615, // 20.50s — «إنما السؤال ده سؤال سلفي قديم.. كيف حبك لي؟ كعقدة الحبل»
    s5: 898, // 29.93s — «السلَبة لما تعملها عقدة ما تتفكش لو أنت بقى بالطبل البلدي!»
    s6: 1065, // 35.50s — «فكانت تقول له في كل حين: كيف حال العقدة؟ .. فيبتسم ويقول: هي كحالها»
    s7: 1345, // 44.83s — «يعني لو زهّقتك.. ضغط وسكر.. والله العظيم حاضر.. ربنا يكون في عونكم»
    s8: 1620, // 54.00s — «وأنا بقول كده للشباب الصفوف الأولى.. تجيب الضغط دلوقتي أو تستورده!»
    outro: 1990, // 66.33s — 1.00s (30f) Luminous-Float Outro in calm upper mosque dome
  },
  /**
   * TransitionSeries sum verification:
   * (289 + 120 + 242 + 293 + 183 + 292 + 289 + 400) - (10 + 12 + 14 + 10 + 16 + 12 + 14)
   * = 2108 - 88 = 2020 frames (67.33s @ 30fps)
   */
  scenes: {
    s1Frames: 289,
    s2Frames: 120,
    s3Frames: 242,
    s4Frames: 293,
    s5Frames: 183,
    s6Frames: 292,
    s7Frames: 289,
    s8Frames: 400,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 2020,
} as const;

export const getSabeelUqdatAlhablRmsAtTime = createRmsLookup(envelopeJson);
