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

export const SABEEL_ANA_SANAATUK_CONFIG = {
  slug: 'sabeel-ana-sanaatuk',
  titleAr: 'وإنما أنا صنعتُك يا سيدي',
  speaker: 'الشيخ سمير مصطفى',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-ana-sanaatuk/sermon.wav',
  atmosphereBed: 'inputs/sabeel-ana-sanaatuk/sfx/halal-atmosphere-bed.wav',
  /** Official adopted v10.1 standard: 100% code-built True 2.5D Stage-Lock SVG backdrops (zero raster plates!) */
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 23.850s = 716 frames @ 30fps (First voice frame 1 = 0.03s) */
  audioDurationFrames: 716,
  /**
   * 6 Official 30-Transition Catalog cuts (zero consecutive dynamic transitions, ALL paired with audible halal SFX!):
   * - S1 -> S2 : 03 Doorway (10f, medium)
   * - S2 -> S3 : 08 Whip Pan (8f, dynamic)
   * - S3 -> S4 : 22 Shadow Reveal (10f, subtle)
   * - S4 -> S5 : 10 Tilt Reveal down (10f, subtle)
   * - S5 -> S6 : 11 Morph seedToBloom (10f, medium)
   * - S6 -> S7 : 17 Day to Night nightToDay (12f, subtle)
   */
  transitions: {
    s1ToS2Doorway: 10,
    s2ToS3WhipPan: 8,
    s3ToS4Shadow: 10,
    s4ToS5TiltDown: 10,
    s5ToS6Morph: 10,
    s6ToS7Dawn: 12,
  },
  starts: {
    s1: 0, // 0.00s — «والله العظيم أنا عارف إني أنا مجرم.. بس ما عصيتك إلا بشهوةٍ سرت في نفسي»
    s2: 174, // 5.80s — «وعزّتك ما أفتئتُ على أحكامك.. ولا أتعدى حدودك»
    s3: 309, // 10.30s — «وإنما نفسٌ جاهلة، وشيطانٌ، ودنيا، وهوى»
    s4: 400, // 13.33s — «وها قد كرعتُ مُرَّها يا سيدي»
    s5: 485, // 16.17s — «وانطرحتُ على بابك يا سيدي»
    s6: 554, // 18.47s — «وإنما أنا صنعتُك يا سيدي»
    s7: 624, // 20.80s — «وليس لي إلا أنت يا سيدي.. طول الليل وأنت قاعد..»
    outro: 700, // 23.33s — 1.00s (30f) Luminous-Float Outro in calm upper starry vault
  },
  /**
   * TransitionSeries sum verification:
   * (184 + 143 + 101 + 95 + 79 + 82 + 106) - (10 + 8 + 10 + 10 + 10 + 12)
   * = 790 - 60 = 730 frames (24.33s @ 30fps)
   */
  scenes: {
    s1Frames: 184,
    s2Frames: 143,
    s3Frames: 101,
    s4Frames: 95,
    s5Frames: 79,
    s6Frames: 82,
    s7Frames: 106,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 730,
} as const;

export const getSabeelAnaSanaatukRmsAtTime = createRmsLookup(envelopeJson);
