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
  glowColor: string;
  lines: WordTiming[][];
  showAyahEnd?: boolean;
  ayahNumber?: string;
}

export const SABEEL_MAIDAH_32_CONFIG = {
  slug: 'sabeel-maidah-32',
  title: 'سورة المائدة (الآية ٣٢) — حرمة النفس البشرية',
  surahLabel: 'سُورَةُ المَائِدَةِ',
  ayahBadge: 'الآيَةُ ٣٢',
  width: 1080,
  height: 1920,
  fps: 60,
  transitionFrames: 18,
  audioSrc: 'inputs/sabeel-maidah-32/recitation.wav',
  audioDurationFrames: 3011,
  scenes: {
    scene1Frames: 626, // global 0..626 (trans @ 608)
    scene2Frames: 616, // global 608..1224 (trans @ 1206)
    scene3Frames: 434, // global 1206..1640 (trans @ 1622)
    scene4Frames: 462, // global 1622..2084 (trans @ 2066)
    scene5Frames: 417, // global 2066..2483 (trans @ 2465)
    scene6Frames: 561, // global 2465..3026 (trans @ 3008)
    scene7Frames: 152, // global 3008..3160 (BrandOutro)
  },
  // (626 + 616 + 434 + 462 + 417 + 561 + 152) - 6 * 18 = 3268 - 108 = 3160 frames (52.67s @ 60fps)
  totalDurationInFrames: 3160,
} as const;

export const PHRASES: Record<number, PhraseConfig> = {
  1: {
    id: 1,
    title: 'المِيثَاقُ وَالكِتَابُ المَسْطُور',
    sceneStartSec: 0,
    accentColor: '#E6C9A8',
    glowColor: 'rgba(230, 201, 168, 0.48)',
    lines: [
      [
        { word: 'مِنْ', startSec: 0.1, endSec: 0.48 },
        { word: 'أَجْلِ', startSec: 0.48, endSec: 0.99 },
        { word: 'ذَٰلِكَ', startSec: 0.99, endSec: 1.75 },
        { word: 'كَتَبْنَا', startSec: 1.75, endSec: 2.67 },
        { word: 'عَلَىٰ', startSec: 2.67, endSec: 3.17 },
      ],
      [
        { word: 'بَنِي', startSec: 3.17, endSec: 3.85 },
        { word: 'إِسْرَائِيلَ', startSec: 3.85, endSec: 6.17 },
      ],
      [
        { word: 'أَنَّهُ', startSec: 6.17, endSec: 7.41 },
        { word: 'مَن', startSec: 7.41, endSec: 7.93 },
        { word: 'قَتَلَ', startSec: 7.93, endSec: 8.79 },
        { word: 'نَفْسًا', startSec: 8.79, endSec: 10.05 },
      ],
    ],
  },
  2: {
    id: 2,
    title: 'حُرْمَةُ الدَّمِ وَالفَسَادُ فِي الأَرْضِ',
    sceneStartSec: 608 / 60,
    accentColor: '#F3B08E',
    glowColor: 'rgba(224, 122, 82, 0.45)',
    lines: [
      [
        { word: 'أَنَّهُ', startSec: 10.55, endSec: 11.97 },
        { word: 'مَن', startSec: 11.97, endSec: 12.49 },
        { word: 'قَتَلَ', startSec: 12.49, endSec: 13.21 },
        { word: 'نَفْسًا', startSec: 13.21, endSec: 13.95 },
      ],
      [
        { word: 'بِغَيْرِ', startSec: 13.95, endSec: 14.89 },
        { word: 'نَفْسٍ', startSec: 14.89, endSec: 15.47 },
        { word: 'أَوْ', startSec: 15.47, endSec: 15.71 },
        { word: 'فَسَادٍ', startSec: 15.71, endSec: 16.67 },
      ],
      [
        { word: 'فِي', startSec: 16.67, endSec: 17.47 },
        { word: 'الْأَرْضِ', startSec: 17.47, endSec: 17.93 },
        { word: 'فَكَأَنَّمَا', startSec: 17.93, endSec: 19.95 },
      ],
    ],
  },
  3: {
    id: 3,
    title: 'ثِقَلُ النَّفْسِ الوَاحِدَةِ',
    sceneStartSec: 1206 / 60,
    accentColor: '#F2B89A',
    glowColor: 'rgba(217, 108, 72, 0.50)',
    lines: [
      [
        { word: 'فَكَأَنَّمَا', startSec: 20.85, endSec: 22.87 },
        { word: 'قَتَلَ', startSec: 22.87, endSec: 24.13 },
      ],
      [
        { word: 'النَّاسَ', startSec: 24.13, endSec: 25.69 },
        { word: 'جَمِيعًا', startSec: 25.69, endSec: 27.03 },
      ],
    ],
  },
  4: {
    id: 4,
    title: 'نُورُ الإِحْيَاءِ وَالرَّحْمَةِ',
    sceneStartSec: 1622 / 60,
    accentColor: '#A7E3CE',
    glowColor: 'rgba(82, 196, 158, 0.46)',
    lines: [
      [
        { word: 'وَمَنْ', startSec: 27.45, endSec: 28.09 },
        { word: 'أَحْيَاهَا', startSec: 28.09, endSec: 29.03 },
      ],
      [
        { word: 'فَكَأَنَّمَا', startSec: 29.03, endSec: 31.05 },
        { word: 'أَحْيَا', startSec: 31.05, endSec: 31.75 },
      ],
      [
        { word: 'النَّاسَ', startSec: 31.75, endSec: 33.07 },
        { word: 'جَمِيعًا', startSec: 33.07, endSec: 34.51 },
      ],
    ],
  },
  5: {
    id: 5,
    title: 'البَيِّنَاتُ وَالرِّسَالَةُ',
    sceneStartSec: 2066 / 60,
    accentColor: '#F7D7A8',
    glowColor: 'rgba(235, 190, 118, 0.50)',
    lines: [
      [
        { word: 'وَلَقَدْ', startSec: 34.85, endSec: 35.81 },
        { word: 'جَاءَتْهُمْ', startSec: 35.81, endSec: 37.65 },
      ],
      [
        { word: 'رُسُلُنَا', startSec: 37.65, endSec: 38.53 },
        { word: 'بِالْبَيِّنَاتِ', startSec: 38.53, endSec: 41.17 },
      ],
    ],
  },
  6: {
    id: 6,
    title: 'عَاقِبَةُ الإِسْرَافِ',
    sceneStartSec: 2465 / 60,
    accentColor: '#E6C9A8',
    glowColor: 'rgba(186, 133, 94, 0.48)',
    showAyahEnd: true,
    ayahNumber: '٣٢',
    lines: [
      [
        { word: 'ثُمَّ', startSec: 41.4, endSec: 42.4 },
        { word: 'إِنَّ', startSec: 42.4, endSec: 43.12 },
        { word: 'كَثِيرًا', startSec: 43.12, endSec: 44.18 },
        { word: 'مِّنْهُم', startSec: 44.18, endSec: 45.46 },
      ],
      [
        { word: 'بَعْدَ', startSec: 45.46, endSec: 46.1 },
        { word: 'ذَٰلِكَ', startSec: 46.1, endSec: 46.88 },
        { word: 'فِي', startSec: 46.88, endSec: 47.14 },
        { word: 'الْأَرْضِ', startSec: 47.14, endSec: 47.64 },
      ],
      [{ word: 'لَمُسْرِفُونَ', startSec: 47.64, endSec: 50.05 }],
    ],
  },
};

const RMS_ARRAY: number[] = envelopeJson.rms;

export function getVoiceRmsAtTime(timeSec: number): number {
  const idx = Math.max(0, Math.min(RMS_ARRAY.length - 1, Math.round(timeSec * 60)));
  return RMS_ARRAY[idx] ?? 0;
}
