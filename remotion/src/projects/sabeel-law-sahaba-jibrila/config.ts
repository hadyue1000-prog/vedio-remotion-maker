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
 * Curated Andalusian-Levantine Travertine & Sapphire-to-Turquoise Dawn Gouache Palette (`sabeel-law-sahaba-jibrila`)
 * Distinct warm travertine stone colonnade, candlelit sanctuary indigo, starlit observatory slate,
 * pearl-rose Fajr balcony, and luminous turquoise-gold dawn promenade!
 */
export const JIBRILA_PALETTES = {
  hero: {
    thobePreset: 'ivory' as const,
    headwear: 'taqiyah' as const,
    collarAccent: '#FFFBF3',
    hairColor: '#3B2C20',
  },
  gossiperA: {
    thobePreset: 'charcoal' as const,
    headwear: 'none' as const,
    hairColor: '#191615',
  },
  gossiperB: {
    thobePreset: 'midnight' as const,
    headwear: 'none' as const,
    hairColor: '#121621',
  },
  slandererA: {
    thobePreset: 'midnight' as const,
    headwear: 'none' as const,
    hairColor: '#10141F',
  },
  slandererB: {
    thobePreset: 'slate' as const,
    headwear: 'none' as const,
    hairColor: '#19202B',
  },
  stone: {
    travertineLight: '#C5A27B',
    travertineMid: '#7D5E43',
    travertineDark: '#443123',
    travertineDeep: '#231912',
    pavingLight: '#6A533E',
    pavingMid: '#443528',
    pavingDeep: '#1E1610',
    brassGold: '#E8BE76',
    brassBright: '#FFF1C6',
    sanctuaryIndigo: '#142034',
    sanctuarySlate: '#24354F',
    observatoryStone: '#232B3A',
    observatoryRim: '#627999',
    dawnStoneLight: '#D8B994',
    dawnStoneMid: '#8F7153',
    dawnStoneShadow: '#46382B',
  },
  sky: {
    duskTop: '#141E35',
    duskMid: '#4A3F57',
    duskHorizon: '#DE9B63',
    nightTop: '#050B18',
    nightMid: '#10203C',
    nightHorizon: '#233B61',
    cosmosTop: '#040915',
    cosmosMid: '#0D1C37',
    cosmosHorizon: '#284065',
    fajrTop: '#162C47',
    fajrMid: '#58627C',
    fajrHorizon: '#EBB680',
    dawnTop: '#163D52',
    dawnMid: '#4E8D99',
    dawnHorizon: '#F8DDA2',
  },
} as const;

export const SABEEL_LAW_SAHABA_JIBRILA_CONFIG = {
  slug: 'sabeel-law-sahaba-jibrila',
  titleAr: 'والله لو صاحب الإنسان جبريلا — لا سلامة من كلام الناس',
  speaker: 'يُرجى تأكيد اسم المُلقي قبل النشر (الأبيات منسوبة للإمام الشافعي رحمه الله)',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-law-sahaba-jibrila/sermon.wav',
  atmosphereBed: 'inputs/sabeel-law-sahaba-jibrila/sfx/halal-atmosphere-bed.wav',
  /** Official adopted v10.2 standard: 100% code-built True 2.5D Stage-Lock SVG backdrops + Official Faceless Emotions */
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 27.690s = 831 frames @ 30fps (First voice frame 1 = 0.03s) */
  audioDurationFrames: 831,
  /**
   * 4 Official 30-Transition Catalog cuts (zero consecutive dynamic transitions, ALL paired with unique halal SFX!):
   * - S1 -> S2 : 03 Doorway (14f, medium)          -> entering the hushed Quranic Sanctuary
   * - S2 -> S3 : 22 Shadow Reveal (14f, subtle)    -> midnight shadow veil opening to the Starlit Observatory
   * - S3 -> S4 : 07 Zoom Out (14f, medium)         -> pulling back into wide Fajr cosmic perspective
   * - S4 -> S5 : 17 Day to Night (16f, subtle)     -> nightToDay bloom into the open Dawn Promenade
   */
  transitions: {
    s1ToS2Doorway: 14,
    s2ToS3Shadow: 14,
    s3ToS4ZoomOut: 14,
    s4ToS5Dawn: 16,
  },
  starts: {
    s1: 0, // 0.00s — «واللهِ لو صاحَبَ الإنسانُ جبريلا / لم يَخلُصِ المرءُ من قالٍ ومن قيلا»
    s2: 201, // 6.70s — «قد قيلَ في اللهِ أقوالٌ مُدَبَّجةٌ تُتلى / إذا رُتِّلَ القرآنُ ترتيلا»
    s3: 402, // 13.40s — «قالوا بأنَّ له ولداً وصاحبةً / جوراً عليه وبُهتاناً وتضليلا»
    s4: 614, // 20.47s — «هذي مقالتُهم في اللهِ خالقِهم»
    s5: 734, // 24.47s — «فكيفَ إن قيلَ فينا بعضُ ما قيلا» + 2.5D Dawn Walk
    outro: 822, // 27.40s — 1.00s (30f) Luminous-Float Outro in calm upper dawn sky
  },
  /**
   * TransitionSeries exact frame verification:
   * (215 + 215 + 226 + 136 + 118) - (14 + 14 + 14 + 16)
   * = 910 - 58 = 852 frames (28.40s @ 30fps)
   */
  scenes: {
    s1Frames: 215,
    s2Frames: 215,
    s3Frames: 226,
    s4Frames: 136,
    s5Frames: 118,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 852,
} as const;

export const getLawSahabaJibrilaRmsAtTime = createRmsLookup(envelopeJson);
