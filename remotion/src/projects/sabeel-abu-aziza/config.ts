import { STUDIO_DEFAULTS, createRmsLookup } from '../../shared';
import envelopeJson from './audioEnvelope.json';

/** Canonical Sabeel v10.3 steady raised Arabic Thobe + 5-layer faceless head cue */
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
 * Curated Andalusian-Egyptian Storybook Comedy Palette (`sabeel-abu-aziza`)
 * Sunlit terracotta study, warm golden-ochre majlis library, royal azure dream checklist,
 * rich bullion vault -> red alert, dramatic emerald spotlight desk, and starburst comedy finale!
 */
export const AZIZA_PALETTES = {
  bachelor: {
    thobePreset: 'ivory' as const,
    headwear: 'taqiyah' as const,
    collarAccent: '#FFFDF7',
    hairColor: '#36261B',
  },
  sheikh: {
    thobePreset: 'sand' as const,
    headwear: 'ghutra' as const,
    collarAccent: '#F8ECD4',
    hairColor: '#3A3430',
  },
  accent: {
    parchmentLight: '#FFF6DE',
    parchmentMid: '#EAD2A2',
    parchmentEdge: '#B08A52',
    goldBright: '#FFE894',
    goldRich: '#E5B149',
    goldDeep: '#8E621C',
    emeraldDeep: '#133A33',
    emeraldMid: '#246658',
    crimsonAlert: '#D93B34',
    aquaBright: '#6ED4FF',
    coralPop: '#EE6C4D',
  },
} as const;

export const SABEEL_ABU_AZIZA_CONFIG = {
  slug: 'sabeel-abu-aziza',
  titleAr: 'رسالة لأبي عزيزة.. طلبات العروسة المستحيلة',
  speaker: 'يُرجى تأكيد اسم المتحدث قبل النشر (الأبيات الطريفة المنسوبة لأبي عزيزة)',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-abu-aziza/sermon.wav',
  atmosphereBed: 'inputs/sabeel-abu-aziza/sfx/halal-atmosphere-bed.wav',
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 54.751s = 1643 frames @ 30fps (First voice frame 2 = 0.07s) */
  audioDurationFrames: 1643,
  /**
   * 5 Official 30-Transition Catalog Comedy Cuts (ALL paired with audible halal SFX!):
   * - S1 -> S2 : 27 Page Flip RTL (10f)     -> flipping straight into the poetic scroll!
   * - S2 -> S3 : 08 Whip Pan left (10f)     -> snapping into the 5-star fantasy checklist!
   * - S3 -> S4 : 06 Punch Zoom (9f)         -> slamming into raining gold coins & money bags!
   * - S4 -> S5 : 26 3D Card Flip Y (10f)    -> flipping the tables to Sheikh Abu Aziza's reply!
   * - S5 -> S6 : 14 Paper Cut RTL (10f)     -> ripping open the nuclear knockout finale!
   */
  transitions: {
    s1ToS2Page: 10,
    s2ToS3Whip: 10,
    s3ToS4Punch: 9,
    s4ToS5Flip: 10,
    s5ToS6Paper: 10,
  },
  starts: {
    s1: 0, // 0.00s — «ومن الطرافة واحد بعت لشيخ.. عايز واحدة حلوة جداً وثرية جداً.. عمله في بيت شعر»
    s2: 384, // 12.80s — «بعث امرؤ لأبي عزيزة مرةً.. برسالةٍ يُبكي ويُضحك ما بها»
    s3: 617, // 20.57s — «فيها يقول أريد منك حليلةً.. شقراء معروف لديكم أصلها وعزيزة وأريبة ورزينة»
    s4: 911, // 30.37s — «وتكون ذا مال وفير تعطيه لبعلها [ضحك].. وتطيعني دوماً وتهجر أهلها!»
    s5: 1182, // 39.40s — «فأجابه الشيخ: وافى كتابك سيدي فقرأته وعرفتها تلك المطالب كلها»
    s6: 1395, // 46.50s — «لو كنت أقدر أن أرى ما تشتهي.. طلّقت أم عزيزة وأخذتها!! [انفجار ضحك]»
    outro: 1626, // 54.20s — 1.00s (30f) Luminous-Float Sabeel Outro
  },
  /**
   * TransitionSeries exact frame verification:
   * (394 + 243 + 303 + 281 + 223 + 261) - (10 + 10 + 9 + 10 + 10)
   * = 1705 - 49 = 1656 frames (55.20s @ 30fps)
   */
  scenes: {
    s1Frames: 394,
    s2Frames: 243,
    s3Frames: 303,
    s4Frames: 281,
    s5Frames: 223,
    s6Frames: 261,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 1656,
} as const;

export const getAbuAzizaRmsAtTime = createRmsLookup(envelopeJson);
