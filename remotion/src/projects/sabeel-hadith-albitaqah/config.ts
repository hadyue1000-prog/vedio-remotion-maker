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

export const SABEEL_HADITH_ALBITAQAH_CONFIG = {
  slug: 'sabeel-hadith-albitaqah',
  titleAr: 'حديث البطاقة — لا إله إلا الله ترجح بالميزان',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps,
  audioSrc: 'inputs/sabeel-hadith-albitaqah/sermon.wav',
  atmosphereBed: 'inputs/sabeel-hadith-albitaqah/sfx/halal-atmosphere-bed.wav',
  /** Official adopted standard: 100% code-built True 2.5D Stage-Lock SVG backdrops (zero raster plates!) */
  useProceduralBackdropsOnly: true,
  audioDurationFrames: 900,
  starts: {
    s1: 0,
    outro: 870,
  },
  scenes: {
    s1Frames: 900,
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames,
  },
  totalDurationInFrames: 900,
} as const;

export const getSabeelHadithAlbitaqahRmsAtTime = createRmsLookup(envelopeJson);
