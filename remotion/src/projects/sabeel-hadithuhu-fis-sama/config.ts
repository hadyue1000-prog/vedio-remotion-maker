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
 * Curated Celestial Devotion Palette (`sabeel-hadithuhu-fis-sama`)
 * Twilight indigo mihrab, warm moonlit walnut sanctuary, fragrant emerald-gold horizon terrace,
 * and towering royal-sapphire & starlit gold celestial vault over humble earth!
 */
export const SAMA_PALETTES = {
  believer: {
    thobePreset: 'ivory' as const,
    headwear: 'taqiyah' as const,
    collarAccent: '#FFFDF7',
    hairColor: '#2F231A',
  },
  accent: {
    goldBright: '#FFF0B3',
    goldRich: '#E8B85A',
    goldDeep: '#94661F',
    indigoDeep: '#0B132B',
    indigoMid: '#1C2541',
    emeraldMist: '#3E9C86',
    emeraldGlow: '#8CEAD2',
    parchmentLight: '#FFF6E0',
    parchmentEdge: '#C79E5B',
    moonSilver: '#DDEEFF',
  },
} as const;

export const SABEEL_HADITHUHU_FIS_SAMA_CONFIG = {
  slug: 'sabeel-hadithuhu-fis-sama',
  titleAr: 'يا سيدي صلِّ عليه.. حديثه في السماء أكثر من الأرض',
  speaker: 'يُرجى تأكيد اسم المتحدث قبل النشر',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-hadithuhu-fis-sama/sermon.wav',
  atmosphereBed: 'inputs/sabeel-hadithuhu-fis-sama/sfx/halal-atmosphere-bed.wav',
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 21.094s = 633 frames @ 30fps (First voice frame 4 = 0.13s) */
  audioDurationFrames: 633,
  /**
   * 3 Official 30-Transition Catalog Spiritual Cuts (ALL paired with audible halal SFX!):
   * - S1 -> S2 : 29 Fly Through (10f)         -> soaring from twilight mihrab into moonlit awe chamber
   * - S2 -> S3 : 20 Environmental Sweep (10f) -> fragrant golden mist sweeping RTL onto mountain horizon
   * - S3 -> S4 : 10 Tilt Reveal (10f)         -> gliding upward into the towering Celestial Vault above Earth!
   */
  transitions: {
    s1ToS2Fly: 10,
    s2ToS3Sweep: 10,
    s3ToS4Tilt: 10,
  },
  starts: {
    s1: 0, // 0.00s — «يا سيدي صلِّ عليه.. من أعماقِ عمقِك! شوف عليه الصلاة والسلام»
    s2: 146, // 4.87s — «ده هو عليه الصلاة والسلام.. هوّ.. أقول إيه؟ هو إيه؟ والله ما هو عارف يقول صحيح!»
    s3: 393, // 13.10s — «ده هو عليه الصلاة والسلام صِيتُهُ عِطرٌ ما بين سـ…»
    s4: 509, // 16.97s — «ده هو عليه الصلاة والسلام حديثُهُ في السماء أكثرُ من الأرض!»
    outro: 641, // 21.37s — 1.00s (30f) Luminous-Float Sabeel Outro
  },
  /**
   * TransitionSeries exact frame verification:
   * (156 + 257 + 126 + 162) - (10 + 10 + 10)
   * = 701 - 30 = 671 frames (22.37s @ 30fps)
   */
  scenes: {
    s1Frames: 156,
    s2Frames: 257,
    s3Frames: 126,
    s4Frames: 162,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 671,
} as const;

export const getSamaRmsAtTime = createRmsLookup(envelopeJson);
