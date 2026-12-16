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

export const SABEEL_HUKM_ALMUSIQA_V10_CONFIG = {
  slug: 'sabeel-hukm-almusiqa-v10',
  titleAr: 'حكم سماع الموسيقى — مكروه أم حرام؟',
  speaker: 'الشيخ سمير مصطفى',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-hukm-almusiqa-v10/sermon.wav',
  atmosphereBed: 'inputs/sabeel-hukm-almusiqa-v10/sfx/halal-atmosphere-bed.wav',
  /**
   * 100% Procedural Code-Built Architectural Backdrops (`components/SceneBackdrops.tsx`):
   * Zero raster background plates are used anywhere in this film.
   */
  useProceduralBackdropsOnly: true,
  /** Mastered clean WAV: 52.376s = 1572 frames @ 30fps */
  audioDurationFrames: 1572,
  /**
   * Official 30-Transition Catalog selections (all 1x single-mount, RTL-aware, zero consecutive dynamics!):
   * - S1 -> S2 : 22 Shadow Reveal (14f, subtle, RTL diagonal shadow into Hadith warning)
   * - S2 -> S3 : 28 Speed Ramp    (12f, dynamic, tempo plunge into nocturnal storm colonnade)
   * - S3 -> S4 : Hard Cut         (0f, sharp breath silence between night heedlessness & bleak dawn)
   * - S4 -> S5 : 17 Day to Night  (18f, subtle, mode='nightToDay' breaking into sunlit library)
   * - S5 -> S6 : 27 Page Flip     (15f, subtle, Arabic RTL right-spine page turn into Duff study)
   * - S6 -> S7 : 05 Look & Reveal (12f, subtle, RTL gaze pan toward unexpected mosque phone chime)
   */
  transitions: {
    s1ToS2Shadow: 14,
    s2ToS3SpeedRamp: 12,
    s4ToS5Dawn: 18,
    s5ToS6PageFlip: 15,
    s6ToS7LookReveal: 12,
  },
  starts: {
    s1: 0, // 0.00s — «حكم سماع الموسيقى.. مكروه ولا حرام؟ — حرام.»
    s2: 138, // 4.60s — «النبي ﷺ قال: ليكونن من أمتي أقوام يستحلون الحر والحرير والخمر والمعازف.»
    s3: 354, // 11.80s — «وقال عليه الصلاة والسلام: لينزلن قوم من أمتي فيبيتون تضرب على رؤوسهم القيان»
    s4: 570, // 19.00s — «فيصبحون وقد مسخوا قردة وخنازير.»
    s5: 696, // 23.20s — «قال ابن القيم رحمه الله: كل من يعرف من أهل العلم يعلم أن آلات الطرب لا تجوز.»
    s6: 906, // 30.20s — «آلات المعازف والموسيقى لا تجوز.. إنما رخصوا في الدف للنساء.. اللي مفيهوش شخاليل.. مصمت.. دون الرجال.»
    s7: 1236, // 41.20s — [نغمة مفاجئة → ضحك عفوي → «درس أُنس النهارده!» → ضحك دافئ]
    outro: 1552, // 51.73s — 1.00s (30f) Luminous-Float Outro in calm upper sandstone vault
  },
  /**
   * TransitionSeries sum verification:
   * (152 + 228 + 216 + 144 + 225 + 342 + 346) - (14 + 12 + 0 + 18 + 15 + 12)
   * = 1653 - 71 = 1582 frames (52.73s @ 30fps)
   */
  scenes: {
    s1Frames: 152,
    s2Frames: 228,
    s3Frames: 216,
    s4Frames: 144,
    s5Frames: 225,
    s6Frames: 342,
    s7Frames: 346,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 1582,
} as const;

export const getSabeelHukmAlmusiqaV10RmsAtTime = createRmsLookup(envelopeJson);
