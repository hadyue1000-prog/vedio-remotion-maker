import envelopeJson from './audioEnvelope.json';

export interface WordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

export interface PhraseConfig {
  id: number;
  title: string;
  sceneStartSec: number;
  accentColor: string;
  secondaryAccent: string;
  glowColor: string;
  lines: WordTiming[][];
}

export const SABEEL_ILA_MATA_CONFIG = {
  slug: 'sabeel-ila-mata-taasi',
  title: 'إلى متى تعصي وكم تتمرد — الشيخ سمير مصطفى',
  badgeTop: 'مَوْعِظَةٌ وَتَذْكِير',
  speakerBadge: 'الشَّيْخُ سَمِير مُصْطَفَى',
  width: 1080,
  height: 1920,
  fps: 60,
  transitionFrames: 16,
  audioSrc: 'inputs/sabeel-ila-mata-taasi/sermon.wav',
  audioDurationFrames: 2113,
  scenes: {
    scene1Frames: 232, // global 0..232 (trans @ 216 = 3.60s)
    scene2Frames: 301, // global 216..517 (trans @ 501 = 8.35s)
    scene3Frames: 298, // global 501..799 (trans @ 783 = 13.05s)
    scene4Frames: 343, // global 783..1126 (trans @ 1110 = 18.50s)
    scene5Frames: 328, // global 1110..1438 (trans @ 1422 = 23.70s)
    scene6Frames: 262, // global 1422..1684 (trans @ 1668 = 27.80s)
    scene7Frames: 448, // global 1668..2116 (trans @ 2100 = 35.00s)
    scene8Frames: 146, // global 2100..2246 (BrandOutro)
  },
  // (232 + 301 + 298 + 343 + 328 + 262 + 448 + 146) - 7 * 16 = 2358 - 112 = 2246 frames (37.43s @ 60fps)
  totalDurationInFrames: 2246,
} as const;

export const PHRASES: Record<number, PhraseConfig> = {
  1: {
    id: 1,
    title: 'الغَفْلَةُ وَطُولُ التَّمَرُّد',
    sceneStartSec: 0,
    accentColor: '#E6C9A8',
    secondaryAccent: '#E06D53',
    glowColor: 'rgba(224, 109, 83, 0.44)',
    lines: [
      [
        { word: 'إِلَىٰ', startSec: 0.05, endSec: 0.35 },
        { word: 'مَتَىٰ', startSec: 0.35, endSec: 0.72 },
        { word: 'تَعْصِي،', startSec: 0.72, endSec: 1.22 },
      ],
      [
        { word: 'وَكَمْ', startSec: 1.22, endSec: 1.5 },
        { word: 'تَتَمَرَّدُ؟!', startSec: 1.5, endSec: 2.35 },
      ],
    ],
  },
  2: {
    id: 2,
    title: 'قُبْحُ الإِصْرَارِ وَالتَّعَمُّد',
    sceneStartSec: 216 / 60,
    accentColor: '#F08A6C',
    secondaryAccent: '#D94E4E',
    glowColor: 'rgba(217, 78, 78, 0.46)',
    lines: [
      [
        { word: 'وَأَقْبَحُ', startSec: 3.85, endSec: 4.48 },
        { word: 'مِنْ', startSec: 4.48, endSec: 4.82 },
        { word: 'قَبِيحِكَ', startSec: 4.88, endSec: 5.85 },
      ],
      [
        { word: 'أَنَّكَ', startSec: 6.18, endSec: 6.56 },
        { word: 'تَتَعَمَّدُ!', startSec: 6.56, endSec: 7.58 },
      ],
    ],
  },
  3: {
    id: 3,
    title: 'ضَعْفُ العَزِيمَةِ وَفَسَادُ القَصْد',
    sceneStartSec: 501 / 60,
    accentColor: '#E6B980',
    secondaryAccent: '#D96B52',
    glowColor: 'rgba(217, 107, 82, 0.46)',
    lines: [
      [
        { word: 'يَا', startSec: 8.6, endSec: 8.85 },
        { word: 'رَدِيءَ', startSec: 8.85, endSec: 9.35 },
        { word: 'الْعَزْمِ..', startSec: 9.35, endSec: 10.25 },
      ],
      [
        { word: 'يَا', startSec: 11.0, endSec: 11.25 },
        { word: 'سَيِّئَ', startSec: 11.25, endSec: 11.68 },
        { word: 'الْمَقْصَدِ!', startSec: 11.68, endSec: 12.9 },
      ],
    ],
  },
  4: {
    id: 4,
    title: 'بَيَاضُ الظَّاهِرِ وَسَوَادُ البَاطِن',
    sceneStartSec: 783 / 60,
    accentColor: '#F6F1EA',
    secondaryAccent: '#E05A47',
    glowColor: 'rgba(224, 90, 71, 0.48)',
    lines: [
      [
        { word: 'يَا', startSec: 13.3, endSec: 13.55 },
        { word: 'نَقِيَّ', startSec: 13.55, endSec: 14.0 },
        { word: 'الثَّوْبِ..', startSec: 14.0, endSec: 15.55 },
      ],
      [
        { word: 'وَالْقَلْبُ', startSec: 16.15, endSec: 16.88 },
        { word: 'أَسْوَدُ!', startSec: 16.88, endSec: 17.98 },
      ],
    ],
  },
  5: {
    id: 5,
    title: 'سَرَابُ الأَمَلِ وَحَتْمِيَّةُ الأَجَل',
    sceneStartSec: 1110 / 60,
    accentColor: '#E6C9A8',
    secondaryAccent: '#7CC6B0',
    glowColor: 'rgba(230, 201, 168, 0.45)',
    lines: [
      [
        { word: 'مَا', startSec: 18.8, endSec: 19.05 },
        { word: 'هَٰذَا', startSec: 19.05, endSec: 19.45 },
        { word: 'الْأَمَلُ..', startSec: 19.52, endSec: 20.2 },
      ],
      [
        { word: 'وَأَنْتَ', startSec: 21.2, endSec: 21.6 },
        { word: 'لَسْتَ', startSec: 21.6, endSec: 21.94 },
        { word: 'بِمُخَلَّدٍ؟!', startSec: 21.94, endSec: 22.92 },
      ],
    ],
  },
  6: {
    id: 6,
    title: 'هَيْبَةُ الوَعِيدِ وَالحِسَاب',
    sceneStartSec: 1422 / 60,
    accentColor: '#F2A679',
    secondaryAccent: '#E05A47',
    glowColor: 'rgba(242, 166, 121, 0.48)',
    lines: [
      [
        { word: 'أَمَا', startSec: 24.0, endSec: 24.3 },
        { word: 'تَخَافُ', startSec: 24.32, endSec: 24.78 },
        { word: 'مَنْ', startSec: 24.78, endSec: 25.04 },
      ],
      [
        { word: 'أَوْعَدَكَ', startSec: 25.04, endSec: 25.95 },
        { word: 'وَهَدَّدَ؟!', startSec: 26.15, endSec: 27.55 },
      ],
    ],
  },
  7: {
    id: 7,
    title: 'بَيْنَ سِتْرِ اللهِ وَالإِقْرَارِ بِالذَّنْب',
    sceneStartSec: 1668 / 60,
    accentColor: '#9CE0C8',
    secondaryAccent: '#E6C9A8',
    glowColor: 'rgba(156, 224, 200, 0.46)',
    lines: [
      [
        { word: 'يَا', startSec: 28.1, endSec: 28.35 },
        { word: 'مَسْتُورًا', startSec: 28.35, endSec: 29.02 },
        { word: 'عَلَى', startSec: 29.02, endSec: 29.3 },
        { word: 'الْقَبِيحِ..', startSec: 29.35, endSec: 30.8 },
      ],
      [
        { word: 'أَتُقِرُّ', startSec: 31.0, endSec: 31.6 },
        { word: 'بِذَنْبِكَ', startSec: 31.6, endSec: 32.38 },
        { word: 'الْآنَ', startSec: 32.38, endSec: 32.98 },
        { word: 'أَمْ', startSec: 32.98, endSec: 33.25 },
        { word: 'تَجْحَدُ؟!', startSec: 33.25, endSec: 34.25 },
      ],
    ],
  },
};

const RMS_ARRAY: number[] = envelopeJson.rms;

export function getVoiceRmsAtTime(timeSec: number): number {
  const idx = Math.max(0, Math.min(RMS_ARRAY.length - 1, Math.round(timeSec * 60)));
  return RMS_ARRAY[idx] ?? 0;
}
