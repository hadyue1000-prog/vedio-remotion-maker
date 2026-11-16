import envelopeJson from './audioEnvelope.json';

export interface WordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

export interface PhraseConfig {
  id: number;
  title: string;
  iconName: 'sparkles' | 'scale' | 'compass' | 'sun';
  sceneStartSec: number;
  accentColor: string;
  glowColor: string;
  lines: WordTiming[][];
  ayahNumber: string;
  medallionRevealSec: number;
}

export const SABEEL_HIJR_CONFIG = {
  slug: 'sabeel-hijr-49-52',
  title: 'سورة الحجر (٤٩ - ٥٢) — نبئ عبادي أني أنا الغفور الرحيم',
  surahLabel: 'سُورَةُ الحِجْرِ',
  ayahBadge: 'الآيَاتُ ٤٩ - ٥٢',
  width: 1080,
  height: 1920,
  fps: 60,
  transitionFrames: 18,
  audioSrc: 'inputs/sabeel-hijr-49-52/recitation.wav',
  audioDurationFrames: 2488,
  scenes: {
    scene1Frames: 855, // 0..855 (trans @ 837 = 13.95s)
    scene2Frames: 660, // 837..1497 (trans @ 1479 = 24.65s)
    scene3Frames: 369, // 1479..1848 (trans @ 1830 = 30.50s)
    scene4Frames: 675, // 1830..2505 (trans @ 2487 = 41.45s)
    scene5Frames: 152, // 2487..2639 (BrandOutro)
  },
  // (855 + 660 + 369 + 675 + 152) - 4 * 18 = 2711 - 72 = 2639 frames (43.98s @ 60fps)
  totalDurationInFrames: 2639,
} as const;

export const PHRASES: Record<number, PhraseConfig> = {
  1: {
    id: 1,
    title: 'بِشَارَةُ المَغْفِرَةِ وَالرَّحْمَةِ',
    iconName: 'sparkles',
    sceneStartSec: 0,
    accentColor: '#A7E3CE',
    glowColor: 'rgba(82, 196, 158, 0.45)',
    ayahNumber: '٤٩',
    medallionRevealSec: 12.1,
    lines: [
      [
        { word: 'نَبِّئْ', startSec: 0.1, endSec: 0.92 },
        { word: 'عِبَادِي', startSec: 0.92, endSec: 6.75 },
        { word: 'أَنِّي', startSec: 6.9, endSec: 10.14 },
      ],
      [
        { word: 'أَنَا', startSec: 10.14, endSec: 10.72 },
        { word: 'الْغَفُورُ', startSec: 10.72, endSec: 11.74 },
        { word: 'الرَّحِيمُ', startSec: 11.74, endSec: 13.5 },
      ],
    ],
  },
  2: {
    id: 2,
    title: 'هَيْبَةُ العَدْلِ وَالوَعِيدِ',
    iconName: 'scale',
    sceneStartSec: 837 / 60,
    accentColor: '#F3B08E',
    glowColor: 'rgba(224, 122, 82, 0.45)',
    ayahNumber: '٥٠',
    medallionRevealSec: 21.8,
    lines: [
      [
        { word: 'وَأَنَّ', startSec: 14.4, endSec: 16.8 },
        { word: 'عَذَابِي', startSec: 16.8, endSec: 18.8 },
        { word: 'هُوَ', startSec: 18.8, endSec: 19.28 },
      ],
      [
        { word: 'الْعَذَابُ', startSec: 19.28, endSec: 20.38 },
        { word: 'الْأَلِيمُ', startSec: 20.38, endSec: 24.3 },
      ],
    ],
  },
  3: {
    id: 3,
    title: 'ضَيْفُ إِبْرَاهِيمَ الكِرَامُ',
    iconName: 'compass',
    sceneStartSec: 1479 / 60,
    accentColor: '#F7D7A8',
    glowColor: 'rgba(235, 190, 118, 0.48)',
    ayahNumber: '٥١',
    medallionRevealSec: 28.6,
    lines: [
      [
        { word: 'وَنَبِّئْهُمْ', startSec: 25.0, endSec: 26.32 },
        { word: 'عَن', startSec: 26.32, endSec: 26.9 },
      ],
      [
        { word: 'ضَيْفِ', startSec: 26.9, endSec: 28.16 },
        { word: 'إِبْرَاهِيمَ', startSec: 28.16, endSec: 30.25 },
      ],
    ],
  },
  4: {
    id: 4,
    title: 'تَحِيَّةُ السَّلَامِ وَالرَّهْبَةُ',
    iconName: 'sun',
    sceneStartSec: 1830 / 60,
    accentColor: '#E6C9A8',
    glowColor: 'rgba(230, 201, 168, 0.48)',
    ayahNumber: '٥٢',
    medallionRevealSec: 39.8,
    lines: [
      [
        { word: 'إِذْ', startSec: 30.75, endSec: 31.14 },
        { word: 'دَخَلُوا', startSec: 31.14, endSec: 31.84 },
        { word: 'عَلَيْهِ', startSec: 31.84, endSec: 32.3 },
        { word: 'فَقَالُوا', startSec: 32.3, endSec: 33.62 },
        { word: 'سَلَامًا', startSec: 33.62, endSec: 36.35 },
      ],
      [
        { word: 'قَالَ', startSec: 36.45, endSec: 37.15 },
        { word: 'إِنَّا', startSec: 37.15, endSec: 38.36 },
        { word: 'مِنكُمْ', startSec: 38.36, endSec: 39.7 },
        { word: 'وَجِلُونَ', startSec: 39.7, endSec: 41.38 },
      ],
    ],
  },
};

const RMS_ARRAY: number[] = envelopeJson.rms;

export function getVoiceRmsAtTime(timeSec: number): number {
  const idx = Math.max(0, Math.min(RMS_ARRAY.length - 1, Math.round(timeSec * 60)));
  return RMS_ARRAY[idx] ?? 0;
}
