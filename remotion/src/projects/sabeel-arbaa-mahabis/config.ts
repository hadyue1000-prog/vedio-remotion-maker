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

/** 100% Offline local Android/system Arabic display font (ZERO network requests, instant render!) */
export const COMEDY_FONT_FAMILY = '"Noto Naskh Arabic", "Noto Naskh Arabic UI", "Cairo", sans-serif';

/**
 * Curated Warm Egyptian-Salon-Meets-Comic-Pop Matte Gouache Palette (`sabeel-arbaa-mahabis`)
 * Rich terracotta, warm ochre, cosmic indigo, vibrant valve crimson, playful towel pastels,
 * café awning burgundy-cream, and smoky slate kitchen!
 */
export const COMEDY_PALETTES = {
  groom: {
    thobePreset: 'ivory' as const,
    headwear: 'taqiyah' as const,
    collarAccent: '#FFFDF7',
    hairColor: '#332419',
  },
  father: {
    thobePreset: 'charcoal' as const,
    headwear: 'none' as const,
    hairColor: '#25262B',
  },
  accent: {
    goldBright: '#FFE48F',
    goldRich: '#E5B24C',
    coralPop: '#EE6C4D',
    valveRed: '#D93B34',
    waterBright: '#6ED4FF',
    waterDeep: '#2C8BC9',
    mintPop: '#5CD6B5',
    cafeBurgundy: '#9E2A3B',
    creamWarm: '#FFF6E3',
    espressoDark: '#1A1412',
    spaceIndigo: '#0B122A',
    spaceNebula: '#2A2356',
  },
} as const;

export const SABEEL_ARBAA_MAHABIS_CONFIG = {
  slug: 'sabeel-arbaa-mahabis',
  titleAr: 'طلبات الجواز.. 4 محابس و500 فوطة',
  speaker: 'يُرجى تأكيد اسم المتحدث قبل النشر',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-arbaa-mahabis/sermon.wav',
  atmosphereBed: 'inputs/sabeel-arbaa-mahabis/sfx/halal-atmosphere-bed.wav',
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 23.824s = 715 frames @ 30fps (First voice frame 0 = 0.00s) */
  audioDurationFrames: 715,
  /**
   * 4 Snappy Official 30-Transition Catalog Comedy Cuts (ALL paired with audible halal SFX!):
   * - S1 -> S2 : 08 Whip Pan RTL (9f)      -> cutting from outer space salon to "4 محابس!"
   * - S2 -> S3 : 06 Punch Zoom (8f)        -> slamming from bursting water pipes to "500 فوطة!"
   * - S3 -> S4 : 26 3D Card Flip (10f)     -> flipping from folded Earth to the giant Neesh café!
   * - S4 -> S5 : 14 Paper Cut RTL (10f)    -> ripping straight to the burnt smoking kitchen twist!
   */
  transitions: {
    s1ToS2Whip: 9,
    s2ToS3Punch: 8,
    s3ToS4Flip: 10,
    s4ToS5Paper: 10,
  },
  starts: {
    s1: 0, // 0.00s — «تخيل كده شاب يروح يتجوز ويخطب.. تلاقي الأب كأنه مش معانا في الكوكب»
    s2: 288, // 9.60s — «وبيقول للشاب عاوز أربع محابس! ليه إيه ده بتسرب مية؟!»
    s3: 412, // 13.73s — «و500 فوطة! ليه همّ هيطبّقوا الكرة الأرضية؟!»
    s4: 513, // 17.10s — «ونيش مليان أطباق.. كوبايات! ليه هيفتح كافيه ولا إيه؟!»
    s5: 637, // 21.23s — «وفي الآخر تلاقي محدّش بيعرف يطبخ!»
    outro: 705, // 23.50s — 1.00s (30f) Luminous-Float Sabeel Outro
  },
  /**
   * TransitionSeries exact frame verification:
   * (297 + 132 + 111 + 134 + 98) - (9 + 8 + 10 + 10)
   * = 772 - 37 = 735 frames (24.50s @ 30fps)
   */
  scenes: {
    s1Frames: 297,
    s2Frames: 132,
    s3Frames: 111,
    s4Frames: 134,
    s5Frames: 98,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 735,
} as const;

export const getArbaaMahabisRmsAtTime = createRmsLookup(envelopeJson);
