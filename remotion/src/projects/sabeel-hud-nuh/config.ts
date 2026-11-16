import envelopeJson from './audioEnvelope.json';

export interface WordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

export interface PhraseConfig {
  id: number;
  title: string;
  iconName:
    | 'waves'
    | 'anchor'
    | 'shield-alert'
    | 'mountain'
    | 'sparkles'
    | 'tornado'
    | 'cloud-off'
    | 'sun';
  sceneStartSec: number;
  accentColor: string;
  secondaryAccent: string;
  glowColor: string;
  lines: WordTiming[][];
  showEndSeal?: boolean;
}

export const SABEEL_HUD_NUH_CONFIG = {
  slug: 'sabeel-hud-nuh',
  title: 'قصة نوح وابنه والطوفان — سورة هود (٤٢ – ٤٤)',
  surahLabel: 'سُورَةُ هُودٍ',
  ayahRangeBadge: 'الآيَاتُ ٤٢ - ٤٤',
  width: 1080,
  height: 1920,
  fps: 60,
  transitionFrames: 18,
  audioSrc: 'inputs/sabeel-hud-nuh/recitation.wav',
  audioDurationFrames: 4667,
  scenes: {
    scene1Frames: 549, // 0..549 (trans @ 531 = 8.85s)
    scene2Frames: 687, // 531..1218 (trans @ 1200 = 20.00s)
    scene3Frames: 471, // 1200..1671 (trans @ 1653 = 27.55s)
    scene4Frames: 699, // 1653..2352 (trans @ 2334 = 38.90s)
    scene5Frames: 762, // 2334..3096 (trans @ 3078 = 51.30s)
    scene6Frames: 373, // 3078..3451 (trans @ 3433 = 57.22s)
    scene7Frames: 725, // 3433..4158 (trans @ 4140 = 69.00s)
    scene8Frames: 543, // 4140..4683 (trans @ 4665 = 77.75s)
    scene9Frames: 156, // 4665..4821 (BrandOutro)
  },
  // (549+687+471+699+762+373+725+543+156) - 8 * 18 = 4965 - 144 = 4821 frames (80.35s @ 60fps)
  totalDurationInFrames: 4821,
} as const;

export const PHRASES: Record<number, PhraseConfig> = {
  1: {
    id: 1,
    title: 'السَّفِينَةُ وَالمَوْجُ كَالجِبَال',
    iconName: 'waves',
    sceneStartSec: 0,
    accentColor: '#E6C9A8',
    secondaryAccent: '#7AB8D9',
    glowColor: 'rgba(122, 184, 217, 0.42)',
    lines: [
      [
        { word: 'وَهِيَ', startSec: 0.35, endSec: 0.86 },
        { word: 'تَجْرِي', startSec: 0.86, endSec: 1.66 },
        { word: 'بِهِمْ', startSec: 1.66, endSec: 2.3 },
        { word: 'فِي', startSec: 2.3, endSec: 2.7 },
        { word: 'مَوْجٍ', startSec: 2.7, endSec: 3.74 },
        { word: 'كَالْجِبَالِ', startSec: 3.74, endSec: 5.98 },
      ],
      [
        { word: 'وَنَادَىٰ', startSec: 5.98, endSec: 7.12 },
        { word: 'نُوحٌ', startSec: 7.12, endSec: 7.74 },
        { word: 'ابْنَهُ', startSec: 7.74, endSec: 8.65 },
      ],
    ],
  },
  2: {
    id: 2,
    title: 'الْعُزْلَةُ وَدَعْوَةُ النَّجَاة',
    iconName: 'anchor',
    sceneStartSec: 531 / 60,
    accentColor: '#9CE0C8',
    secondaryAccent: '#E6C9A8',
    glowColor: 'rgba(156, 224, 200, 0.42)',
    lines: [
      [
        { word: 'وَنَادَىٰ', startSec: 9.1, endSec: 10.21 },
        { word: 'نُوحٌ', startSec: 10.21, endSec: 10.75 },
        { word: 'ابْنَهُ', startSec: 10.75, endSec: 11.69 },
        { word: 'وَكَانَ', startSec: 11.69, endSec: 12.43 },
        { word: 'فِي', startSec: 12.43, endSec: 12.77 },
        { word: 'مَعْزِلٍ', startSec: 12.77, endSec: 14.15 },
      ],
      [
        { word: 'يَا', startSec: 14.19, endSec: 15.77 },
        { word: 'بُنَيَّ', startSec: 15.77, endSec: 16.65 },
        { word: 'ارْكَب', startSec: 16.75, endSec: 18.27 },
        { word: 'مَّعَنَا', startSec: 18.27, endSec: 19.95 },
      ],
    ],
  },
  3: {
    id: 3,
    title: 'نِدَاءُ الشَّفَقَةِ وَالتَّحْذِير',
    iconName: 'shield-alert',
    sceneStartSec: 1200 / 60,
    accentColor: '#E6C9A8',
    secondaryAccent: '#E06D53',
    glowColor: 'rgba(224, 109, 83, 0.42)',
    lines: [
      [
        { word: 'يَا', startSec: 20.05, endSec: 20.45 },
        { word: 'بُنَيَّ', startSec: 20.45, endSec: 21.3 },
        { word: 'ارْكَب', startSec: 21.38, endSec: 22.25 },
        { word: 'مَّعَنَا', startSec: 22.25, endSec: 23.31 },
      ],
      [
        { word: 'وَلَا', startSec: 23.31, endSec: 23.69 },
        { word: 'تَكُن', startSec: 23.69, endSec: 24.69 },
        { word: 'مَّعَ', startSec: 24.69, endSec: 25.67 },
        { word: 'الْكَافِرِينَ', startSec: 25.67, endSec: 27.35 },
      ],
    ],
  },
  4: {
    id: 4,
    title: 'الوَهْمُ بِالحِمَايَةِ المَادِّيَّة',
    iconName: 'mountain',
    sceneStartSec: 1653 / 60,
    accentColor: '#F2B89A',
    secondaryAccent: '#7AB8D9',
    glowColor: 'rgba(242, 184, 154, 0.42)',
    lines: [
      [
        { word: 'قَالَ', startSec: 27.75, endSec: 28.31 },
        { word: 'سَآوِي', startSec: 28.31, endSec: 29.95 },
        { word: 'إِلَىٰ', startSec: 29.95, endSec: 32.39 },
        { word: 'جَبَلٍ', startSec: 32.39, endSec: 33.59 },
      ],
      [
        { word: 'يَعْصِمُنِي', startSec: 33.59, endSec: 35.55 },
        { word: 'مِنَ', startSec: 35.55, endSec: 35.89 },
        { word: 'الْمَاءِ', startSec: 35.89, endSec: 38.45 },
      ],
    ],
  },
  5: {
    id: 5,
    title: 'نَفَاذُ أَمْرِ اللهِ وَرَحْمَتُهُ',
    iconName: 'sparkles',
    sceneStartSec: 2334 / 60,
    accentColor: '#E6C9A8',
    secondaryAccent: '#9CE0C8',
    glowColor: 'rgba(230, 201, 168, 0.45)',
    lines: [
      [
        { word: 'قَالَ', startSec: 39.05, endSec: 39.74 },
        { word: 'لَا', startSec: 39.74, endSec: 40.22 },
        { word: 'عَاصِمَ', startSec: 40.22, endSec: 41.06 },
        { word: 'الْيَوْمَ', startSec: 41.06, endSec: 44.5 },
      ],
      [
        { word: 'قَالَ', startSec: 44.85, endSec: 45.48 },
        { word: 'لَا', startSec: 45.48, endSec: 45.9 },
        { word: 'عَاصِمَ', startSec: 45.9, endSec: 46.68 },
        { word: 'الْيَوْمَ', startSec: 46.68, endSec: 47.52 },
      ],
      [
        { word: 'مِنْ', startSec: 47.52, endSec: 47.9 },
        { word: 'أَمْرِ', startSec: 47.9, endSec: 48.46 },
        { word: 'اللَّهِ', startSec: 48.46, endSec: 49.34 },
        { word: 'إِلَّا', startSec: 49.34, endSec: 49.96 },
        { word: 'مَن', startSec: 49.96, endSec: 50.38 },
        { word: 'رَّحِمَ', startSec: 50.38, endSec: 51.2 },
      ],
    ],
  },
  6: {
    id: 6,
    title: 'حَيْلُولَةُ المَوْجِ وَالفِرَاق',
    iconName: 'tornado',
    sceneStartSec: 3078 / 60,
    accentColor: '#E07A68',
    secondaryAccent: '#7AB8D9',
    glowColor: 'rgba(224, 122, 104, 0.46)',
    lines: [
      [
        { word: 'وَحَالَ', startSec: 51.4, endSec: 52.22 },
        { word: 'بَيْنَهُمَا', startSec: 52.22, endSec: 53.3 },
        { word: 'الْمَوْجُ', startSec: 53.3, endSec: 54.08 },
      ],
      [
        { word: 'فَكَانَ', startSec: 54.08, endSec: 54.94 },
        { word: 'مِنَ', startSec: 54.94, endSec: 55.3 },
        { word: 'الْمُغْرَقِينَ', startSec: 55.3, endSec: 57.05 },
      ],
    ],
  },
  7: {
    id: 7,
    title: 'الأَمْرُ الكَوْنِيُّ لِلأَرْضِ وَالسَّمَاء',
    iconName: 'cloud-off',
    sceneStartSec: 3433 / 60,
    accentColor: '#A7E3CE',
    secondaryAccent: '#E6C9A8',
    glowColor: 'rgba(167, 227, 206, 0.44)',
    lines: [
      [
        { word: 'وَقِيلَ', startSec: 57.35, endSec: 58.15 },
        { word: 'يَا', startSec: 58.15, endSec: 59.29 },
        { word: 'أَرْضُ', startSec: 59.29, endSec: 61.21 },
        { word: 'ابْلَعِي', startSec: 61.21, endSec: 62.09 },
        { word: 'مَاءَكِ', startSec: 62.09, endSec: 64.89 },
      ],
      [
        { word: 'وَيَا', startSec: 64.89, endSec: 65.49 },
        { word: 'سَمَاءُ', startSec: 65.49, endSec: 67.47 },
        { word: 'أَقْلِعِي', startSec: 67.47, endSec: 68.75 },
      ],
    ],
  },
  8: {
    id: 8,
    title: 'انْحِسَارُ الطُّوفَانِ وَرُسُوُّ السَّفِينَة',
    iconName: 'sun',
    sceneStartSec: 4140 / 60,
    accentColor: '#FFE7A3',
    secondaryAccent: '#9CE0C8',
    glowColor: 'rgba(255, 231, 163, 0.48)',
    showEndSeal: true,
    lines: [
      [
        { word: 'وَغِيضَ', startSec: 69.3, endSec: 70.04 },
        { word: 'الْمَاءُ', startSec: 70.04, endSec: 73.16 },
        { word: 'وَقُضِيَ', startSec: 73.16, endSec: 73.94 },
        { word: 'الْأَمْرُ', startSec: 73.94, endSec: 74.72 },
      ],
      [
        { word: 'وَاسْتَوَتْ', startSec: 74.72, endSec: 75.72 },
        { word: 'عَلَى', startSec: 75.72, endSec: 76.14 },
        { word: 'الْجُودِيِّ', startSec: 76.14, endSec: 77.38 },
      ],
    ],
  },
};

const RMS_ARRAY: number[] = envelopeJson.rms;

export function getVoiceRmsAtTime(timeSec: number): number {
  const idx = Math.max(0, Math.min(RMS_ARRAY.length - 1, Math.round(timeSec * 60)));
  return RMS_ARRAY[idx] ?? 0;
}
