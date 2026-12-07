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

export const SABEEL_ANNAHU_YARAK_V10_CONFIG = {
  slug: 'sabeel-annahu-yarak-v10',
  titleAr: 'قال عظني.. إن الله يراك',
  speaker: 'الشيخ سمير مصطفى',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native
  audioSrc: 'inputs/sabeel-annahu-yarak-v10/sermon.wav',
  atmosphereBed: 'inputs/sabeel-annahu-yarak-v10/sfx/halal-atmosphere-bed.wav',
  /** Cohesive v10.0 Matte Painterly Gouache / Editorial Paper-Cinema plates (ZERO 3D gloss, ZERO text/faces) */
  plates: {
    courtyard: 'inputs/sabeel-annahu-yarak-v10/bg/bg-01-gouache-courtyard.jpg',
    nightRoom: 'inputs/sabeel-annahu-yarak-v10/bg/bg-02-gouache-night-room.jpg',
    obsidianArch: 'inputs/sabeel-annahu-yarak-v10/bg/bg-03-gouache-obsidian-arch.jpg',
  },
  /** Mastered clean WAV: 27.930s = 838 frames @ 30fps (First voice frame 1 = 0.03s <= 0.05s!) */
  audioDurationFrames: 838,
  /**
   * Disciplined v10.0 transitions (1× mount, ZERO blur):
   * - S1 -> S2: Clean Hard Cut (0f) on breath valley at 8.60s
   * - S2 -> S3: Dip to Espresso (8f) across 15.95s..16.50s pause
   * - S3 -> S4: Arabic RTL Forward Slide (8f) across 21.83s..22.50s pause
   */
  transitions: {
    s2ToS3Dip: 8,
    s3ToS4RtlSlide: 8,
  },
  starts: {
    /** 0.00s – 8.60s: «قال عظني، قال: لئن كنت إذا عصيت الله خالياً ظننت أنه يراك... لقد اجترأت على أمر عظيم» */
    s1: 0,
    /** 8.60s – 16.20s: «قال له بتعصي ربنا وأنت لوحدك في البيت... عارف إن ربنا بيشوفك؟ آه، مصيبة سودا!» */
    s2: 258,
    /** 16.20s – 22.10s: «ولئن كنت تظن أنه لا يراك... فقد كفرت.» */
    s3: 486,
    /** 22.10s – 28.40s: «يعني بيقولوا ربنا مش مطلع عليّ... يبقى ده كفر، فقد كفرت.» + 2.5D depth walk */
    s4: 663,
    /** 27.40s – 28.40s: Luminous-float retention outro nestled cleanly in upper negative space (y=33%) */
    outro: 822,
  },
  /**
   * TransitionSeries sum check:
   * (258 + 236 + 185 + 189) - (8 + 8) = 868 - 16 = 852 frames (28.40s @ 30fps)
   */
  scenes: {
    s1Frames: 258,
    s2Frames: 236,
    s3Frames: 185,
    s4Frames: 189,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames, // 30f = 1.00s
  },
  totalDurationInFrames: 852,
} as const;

export const getSabeelAnnahuYarakV10RmsAtTime = createRmsLookup(envelopeJson);
