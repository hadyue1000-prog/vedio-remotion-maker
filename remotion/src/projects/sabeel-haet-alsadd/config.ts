import { STUDIO_DEFAULTS, createRmsLookup } from '../../shared';
import envelopeJson from './audioEnvelope.json';

/** Canonical Sabeel v10.0 steady raised Arabic Thobe + 5-layer faceless head cue */
export const V10_THOBE_STYLE = {
  garmentMode: 'thobe' as const,
  thobeHemLift: 34,
  steadyThobe: true,
  scarfWind: 0,
  headCueMode: 'sculptedCap' as const,
  showReflection: false,
  showFootContactAO: true,
} as const;

export const SABEEL_HAET_ALSADD_CONFIG = {
  slug: 'sabeel-haet-alsadd',
  titleAr: 'حائط صد — اوعى الحرام يحرّف فطرتك',
  speaker: 'يُرجى تأكيد اسم المتحدث قبل النشر',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-haet-alsadd/sermon.wav',
  atmosphereBed: 'inputs/sabeel-haet-alsadd/sfx/halal-atmosphere-bed.wav',
  /**
   * Optional matte painterly gouache plates (populated automatically when raster plates exist;
   * paired with rich procedural matte-gouache SVG architecture in `StoryVisuals.tsx`).
   */
  plates: {
    corridor: 'inputs/sabeel-haet-alsadd/bg/bg-01-stone-corridor.jpg',
    sanctuary: 'inputs/sabeel-haet-alsadd/bg/bg-02-sanctuary-arch.jpg',
    nightRoom: 'inputs/sabeel-haet-alsadd/bg/bg-03-night-chamber.jpg',
    obsidianHall: 'inputs/sabeel-haet-alsadd/bg/bg-04-obsidian-hall.jpg',
  },
  /** Mastered clean WAV: 79.112s = 2374 frames @ 30fps (First voice frame 1 = 0.03s <= 0.05s) */
  audioDurationFrames: 2374,
  /**
   * Official 30-Transition Catalog selections (all 1× single-mount, RTL-aware, zero consecutive dynamics!):
   * - S1 -> S2 : 03 Doorway (16f, medium, islamicPointed)
   * - S2 -> S3 : 27 Page Flip (16f, subtle, Arabic RTL right-spine)
   * - S3 -> S4 : 22 Shadow Reveal (15f, subtle, RTL diagonal shadow)
   * - S4 -> S5 : Hard Cut (0f, disciplined silence breath on 43.70s)
   * - S5 -> S6 : 26 3D Rotation (14f, dynamic, cubeTurn RTL — revealing inner warped Fitrah)
   * - S6 -> S7 : 17 Day to Night (20f, subtle, mode='nightToDay' — Prophetic dawn)
   * - S7 -> S8 : 30 Graphic Match Cut (12f, subtle, motif='arch')
   */
  transitions: {
    s1ToS2Doorway: 16,
    s2ToS3PageFlip: 16,
    s3ToS4Shadow: 15,
    s5ToS6Rot3d: 14,
    s6ToS7Dawn: 20,
    s7ToS8MatchArch: 12,
  },
  starts: {
    s1: 0, // 0.00s — «اوعى النساء.. حائط صد.. مسافة إلا ما يحلّ لك»
    s2: 318, // 10.60s — «الزواج الحلال.. مثنى وثلاث ورباع»
    s3: 585, // 19.50s — «الأولى أفضل.. ألا يعلم من خلق وهو اللطيف الخبير»
    s4: 941, // 31.37s — «اوعى بصّة حرام.. كلام في التليفون»
    s5: 1311, // 43.70s — «مش هتكتفي بزوجة.. ولا بأربعة»
    s6: 1641, // 54.70s — «الحرام بيحرّف الفطرة.. لازم يبص برّه»
    s7: 1818, // 60.60s — «شوف النبي ﷺ يقول.. فليأتِ أهله»
    s8: 2151, // 71.70s — «فأنا أخشى عليك إن فطرتك تنحرف..»
    outro: 2358, // 78.60s — 1.00s (30f) Luminous-Float Outro in calm upper space
  },
  /**
   * TransitionSeries sum verification:
   * (334 + 283 + 371 + 370 + 344 + 197 + 345 + 237) - (16 + 16 + 15 + 14 + 20 + 12)
   * = 2481 - 93 = 2388 frames (79.60s @ 30fps)
   */
  scenes: {
    s1Frames: 334,
    s2Frames: 283,
    s3Frames: 371,
    s4Frames: 370,
    s5Frames: 344,
    s6Frames: 197,
    s7Frames: 345,
    s8Frames: 237,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 2388,
} as const;

export const getSabeelHaetAlsaddRmsAtTime = createRmsLookup(envelopeJson);
