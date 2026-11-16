import { staticFile } from 'remotion';

export const BRAND_THEME = {
  brandName: 'سبيل',
  brandNameEn: 'Sabeel',
  handle: '@سبيل-10',
  tagline: 'محتوى ديني وتأملات إيمانية',
  direction: 'rtl' as const,
  lang: 'ar' as const,
  colors: {
    primary: '#BA855E',
    backgroundDark: '#14110F',
    surfaceDark: '#1F1A16',
    backgroundLight: '#F6F1EA',
    accentGold: '#E6C9A8',
    textPrimaryDark: '#F6F1EA',
    textMutedDark: '#B8A99A',
    textPrimaryLight: '#14110F',
  },
  fonts: {
    headingFont: "'Amiri', serif",
    displayFont: "'Cairo', sans-serif",
    bodyFont: "'IBM Plex Sans Arabic', sans-serif",
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap',
  },
  typographyRules: {
    arabicLineHeightMin: 1.65,
    arabicLineHeightMax: 1.85,
    tashkeelSafePaddingY: 18,
  },
  physics: {
    defaultSpring: {
      damping: 15,
      stiffness: 110,
      mass: 0.85,
    },
  },
  assets: {
    logoPath: staticFile('shared/sabeel-logo.png'),
    sfx: {
      whoosh: staticFile('sfx/whoosh.wav'),
      pop: staticFile('sfx/pop.wav'),
      impact: staticFile('sfx/impact.wav'),
    },
  },
} as const;

export type BrandTheme = typeof BRAND_THEME;
