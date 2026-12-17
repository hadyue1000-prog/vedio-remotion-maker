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
 * Curated Damascene-Qayrawani Limestone, Aged Brass, Stormy Indigo & Emerald-Honey Fajr Palette
 * (`sabeel-la-tanzuru-arbab` — distinct tactile world built 100% in code)
 */
export const ARBAB_PALETTES = {
  prideful: {
    thobePreset: 'slate' as const,
    headwear: 'none' as const,
    hairColor: '#1B2028',
  },
  humbleHero: {
    thobePreset: 'ivory' as const,
    headwear: 'taqiyah' as const,
    collarAccent: '#FFFBF2',
    hairColor: '#36271C',
  },
  afflicted: {
    thobePreset: 'charcoal' as const,
    headwear: 'none' as const,
    hairColor: '#171514',
  },
  stone: {
    limestoneLight: '#CAB396',
    limestoneMid: '#8A735A',
    limestoneDark: '#4B3E32',
    limestoneDeep: '#241D18',
    wetSlateLight: '#495466',
    wetSlateMid: '#2D3645',
    wetSlateDeep: '#151A24',
    brassBright: '#FFE8AD',
    brassGold: '#D9AE62',
    brassDeep: '#7A5928',
    mihrabEmerald: '#1F4B43',
    mihrabEmeraldGlow: '#4C9A89',
    crimsonTint: '#C85242',
  },
  sky: {
    overcastTop: '#161B26',
    overcastMid: '#373B47',
    overcastHorizon: '#7C6C60',
    chamberTop: '#121520',
    chamberMid: '#292938',
    chamberHorizon: '#63534A',
    stormTop: '#0B1220',
    stormMid: '#1C2C44',
    stormHorizon: '#425870',
    fajrTop: '#0E2D38',
    fajrMid: '#2C6A6E',
    fajrHorizon: '#F2C98A',
  },
} as const;

export const SABEEL_LA_TANZURU_ARBAB_CONFIG = {
  slug: 'sabeel-la-tanzuru-arbab',
  titleAr: 'لا تنظروا إلى ذنوب الناس كأنكم أرباب',
  speaker: 'يُرجى تأكيد اسم المُلقي الصوتي قبل النشر (الأثر عن الإمام مالك رحمه الله)',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-la-tanzuru-arbab/sermon.wav',
  atmosphereBed: 'inputs/sabeel-la-tanzuru-arbab/sfx/halal-atmosphere-bed.wav',
  /** Official adopted v10.2 standard: 100% code-built True 2.5D Stage-Lock SVG backdrops + Official Faceless Emotions */
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 22.727s = 682 frames @ 30fps (First voice frame 1 = 0.03s) */
  audioDurationFrames: 682,
  /**
   * 3 Official 30-Transition Catalog cuts (zero consecutive dynamic transitions, ALL paired with audible halal SFX!):
   * - S1 -> S2 : 26 3D Rotation (cardFlip Y, 12f, dynamic) -> flipping perspective 180° from judging others to seeing oneself
   * - S2 -> S3 : 25 Split Screen (RTL 50/50 hold, 16f, medium) -> dividing people into afflicted & spared
   * - S3 -> S4 : 03 Doorway (islamicPointed, 14f, medium) -> crossing from courtyard mercy into the righteous sanctuary
   */
  transitions: {
    s1ToS2Flip: 12,
    s2ToS3Split: 16,
    s3ToS4Doorway: 14,
  },
  starts: {
    s1: 0, // 0.00s — «لا تنظروا إلى ذنوب الناس كأنكم أرباب»
    s2: 106, // 3.53s — «وانظروا إلى ذنوبكم كأنكم عباد» (peak at 4.67s, valley at 7.27s)
    s3: 218, // 7.27s — «فإنما الناس مبتلى ومعافى · فارحموا أهل البلاء · واحمدوا الله على العافية»
    s4: 444, // 14.80s — «والصالحون كانوا دائماً يتهمون أنفسهم · ويقفون في موقف العبودية والانكسار»
    outro: 666, // 22.20s — 1.00s (30f) Luminous-Float Outro in calm upper Fajr dome
  },
  /**
   * TransitionSeries exact frame verification:
   * (118 + 128 + 240 + 252) - (12 + 16 + 14)
   * = 738 - 42 = 696 frames (23.20s @ 30fps)
   */
  scenes: {
    s1Frames: 118,
    s2Frames: 128,
    s3Frames: 240,
    s4Frames: 252,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 696,
} as const;

export const getLaTanzuruArbabRmsAtTime = createRmsLookup(envelopeJson);
