import rawStudioConfig from '../../studio.config.json';

export type StudioDirection = 'rtl' | 'ltr';

export type ContentTypeId =
  | 'islamic-reflections'
  | 'storytelling-drama'
  | 'self-development'
  | 'business-finance'
  | 'tech-science'
  | 'history-documentary'
  | 'education-tips'
  | 'custom';

export type AspectRatioId = '9:16' | '16:9' | '1:1' | '4:5';
export type AudioPolicy = 'halal-no-music' | 'ambient-sfx' | 'free';
export type VisualStyleMode = 'pure-visual-2.5d' | 'editorial-motion' | 'kinetic-explainer';
export type CharacterStyleMode = 'faceless-thobe' | 'faceless-modern' | 'motion-graphics-only';
export type WatermarkPosition = 'top-right' | 'top-left';
export type OutroPresentationMode = 'luminous-float' | 'overlay' | 'full';
export type StudioMoodName = 'serenity' | 'sorrow' | 'awe' | 'hope' | 'comedic' | 'neutral';
export type StudioGarmentChoice = 'thobe' | 'legacy';
export type StudioHeadwearChoice = 'none' | 'taqiyah' | 'ghutra';
export type StudioThobePaletteChoice = 'ivory' | 'sand' | 'midnight' | 'charcoal' | 'slate';

export interface StudioBrandColors {
  primary: string;
  accent: string;
  glow: string;
  backgroundDark: string;
  surfaceDark: string;
  backgroundLight: string;
}

export interface StudioChannelConfig {
  schemaVersion: string;
  channel: {
    name: string;
    nameEn: string;
    slugPrefix: string;
    tagline: string;
    language: string;
    direction: StudioDirection;
    contentType: ContentTypeId;
    contentTypeCustom: string;
  };
  brand: {
    logoFile: string;
    showWatermark: boolean;
    watermarkPosition: WatermarkPosition;
    watermarkHeight: number;
    watermarkOpacity: number;
    showProgressBar: boolean;
    outroEnabled: boolean;
    outroMode: OutroPresentationMode;
    outroAnchorYPercent: number;
    colors: StudioBrandColors;
  };
  contentProfile: {
    defaultMood: StudioMoodName;
    visualStyle: VisualStyleMode;
    characterMode: CharacterStyleMode;
    defaultGarment: StudioGarmentChoice;
    defaultHeadwear: StudioHeadwearChoice;
    defaultThobePreset: StudioThobePaletteChoice;
    allowOnScreenText: boolean;
    allowFacialFeatures: boolean;
    audioPolicy: AudioPolicy;
    outroSound: string;
  };
  video: {
    aspectRatio: AspectRatioId;
    width: number;
    height: number;
    fps: number;
  };
  publishing: {
    defaultSpeaker: string;
    creditLabel: string;
    descriptionFooter: string;
    hashtags: string[];
  };
}

export interface AspectRatioSpec {
  id: AspectRatioId;
  labelAr: string;
  labelEn: string;
  width: number;
  height: number;
  platforms: string;
}

export const ASPECT_RATIO_PRESETS: Record<AspectRatioId, AspectRatioSpec> = {
  '9:16': {
    id: '9:16',
    labelAr: 'عمودي 9:16 (شورتس / ريلز / تيك توك)',
    labelEn: 'Vertical 9:16 (Shorts / Reels / TikTok)',
    width: 1080,
    height: 1920,
    platforms: 'YouTube Shorts, Instagram Reels, TikTok',
  },
  '16:9': {
    id: '16:9',
    labelAr: 'أفقي 16:9 (يوتيوب عريض)',
    labelEn: 'Landscape 16:9 (YouTube Wide)',
    width: 1920,
    height: 1080,
    platforms: 'YouTube, X, LinkedIn, Web',
  },
  '1:1': {
    id: '1:1',
    labelAr: 'مربّع 1:1 (منشورات السوشال)',
    labelEn: 'Square 1:1 (Social Feed)',
    width: 1080,
    height: 1080,
    platforms: 'Instagram, LinkedIn, X',
  },
  '4:5': {
    id: '4:5',
    labelAr: 'بورتريه 4:5 (إنستغرام وفيسبوك)',
    labelEn: 'Portrait 4:5 (Instagram / Facebook Feed)',
    width: 1080,
    height: 1350,
    platforms: 'Instagram Feed, Facebook',
  },
};

export interface ContentTypePreset {
  id: ContentTypeId;
  labelAr: string;
  labelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  colors: StudioBrandColors;
  defaultMood: StudioMoodName;
  visualStyle: VisualStyleMode;
  characterMode: CharacterStyleMode;
  defaultGarment: StudioGarmentChoice;
  defaultThobePreset: StudioThobePaletteChoice;
  allowOnScreenText: boolean;
  allowFacialFeatures: boolean;
  audioPolicy: AudioPolicy;
  recommendedProps: readonly string[];
  storytellingGuidanceAr: string;
  storytellingGuidanceEn: string;
  defaultHashtagsAr: readonly string[];
  defaultHashtagsEn: readonly string[];
}

export const CONTENT_TYPE_PRESETS: Record<ContentTypeId, ContentTypePreset> = {
  'islamic-reflections': {
    id: 'islamic-reflections',
    labelAr: 'مواعظ وتأملات إسلامية',
    labelEn: 'Islamic Reflections & Reminders',
    descriptionAr: 'سرد بصري تأملي خالص بلا نصوص أو وجوه وبصوتيات حلال 100% خالية من الموسيقى.',
    descriptionEn: 'Pure visual parables with zero text, faceless characters, and 100% instrument-free halal audio.',
    colors: {
      primary: '#BA855E',
      accent: '#E6C9A8',
      glow: '#FFE49C',
      backgroundDark: '#14110F',
      surfaceDark: '#1F1A16',
      backgroundLight: '#F6F1EA',
    },
    defaultMood: 'serenity',
    visualStyle: 'pure-visual-2.5d',
    characterMode: 'faceless-thobe',
    defaultGarment: 'thobe',
    defaultThobePreset: 'ivory',
    allowOnScreenText: false,
    allowFacialFeatures: false,
    audioPolicy: 'halal-no-music',
    recommendedProps: ['SacredMetaphors', 'SculptedOpenMushaf', 'PrayerMatSanctuary', 'GuidingLantern', 'LivingBalanceScales'],
    storytellingGuidanceAr: 'اعتمد ضرب الأمثال البصرية الخالصة، العمارة الإسلامية الدافئة، لغة الجسد والمشاعر الـ 11 بلا وجوه وبلا نصوص، مع صوتيات حلال خالصة.',
    storytellingGuidanceEn: 'Use pure visual parables, warm architectural staging, faceless body language & emotion auras, zero text, and 100% instrument-free foley.',
    defaultHashtagsAr: ['#مواعظ', '#رقائق', '#تأملات', '#محتوى_هادف', '#شورتس'],
    defaultHashtagsEn: ['#IslamicReminders', '#Reflections', '#VisualStorytelling', '#Shorts'],
  },
  'storytelling-drama': {
    id: 'storytelling-drama',
    labelAr: 'قصص وحكايات درامية',
    labelEn: 'Cinematic Storytelling & Drama',
    descriptionAr: 'حكايات إنسانية مؤثرة بإخراج سينمائي 2.5D وتعبير حركي غني ولقطات قريبة.',
    descriptionEn: 'Emotional human stories built with 2.5D parallax cinema, expressive body acting, and atmospheric sound.',
    colors: {
      primary: '#D4945A',
      accent: '#F0D5B2',
      glow: '#FFDD9E',
      backgroundDark: '#101319',
      surfaceDark: '#1A1F29',
      backgroundLight: '#F5EFE6',
    },
    defaultMood: 'awe',
    visualStyle: 'pure-visual-2.5d',
    characterMode: 'faceless-modern',
    defaultGarment: 'legacy',
    defaultThobePreset: 'charcoal',
    allowOnScreenText: false,
    allowFacialFeatures: false,
    audioPolicy: 'ambient-sfx',
    recommendedProps: ['ContemporaryLifeProps', 'LockedRoomDoor', 'CarWindshieldScene', 'LivingPulsingHeart', 'ShadowVeilCurtain'],
    storytellingGuidanceAr: 'ركّز على الصراع الدرامي، تحوّل الإضاءة بين الظلمة والفجر، ولقطات Close-Up للأيدي والانفعالات لشد المشاهد من أول ثانية.',
    storytellingGuidanceEn: 'Emphasize dramatic tension, lighting contrasts, intimate close-ups on hands & posture, and emotional beat timing.',
    defaultHashtagsAr: ['#قصص', '#حكايات', '#دراما', '#سينما_بصرية', '#شورتس'],
    defaultHashtagsEn: ['#Storytelling', '#ShortFilm', '#MotionCinema', '#Shorts'],
  },
  'self-development': {
    id: 'self-development',
    labelAr: 'تطوير الذات والعادات والنفسية',
    labelEn: 'Self-Development & Psychology',
    descriptionAr: 'محتوى تحفيزي وتوعوي حول العادات، التركيز، الوعي الذاتي، وبناء الانضباط.',
    descriptionEn: 'Actionable psychology, habits, focus, and personal growth stories with crisp visual metaphors.',
    colors: {
      primary: '#3FA885',
      accent: '#B8E6D4',
      glow: '#9CF6D6',
      backgroundDark: '#0E1615',
      surfaceDark: '#162220',
      backgroundLight: '#F2F8F6',
    },
    defaultMood: 'hope',
    visualStyle: 'pure-visual-2.5d',
    characterMode: 'faceless-modern',
    defaultGarment: 'legacy',
    defaultThobePreset: 'slate',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'ambient-sfx',
    recommendedProps: ['ModernWorkDesk', 'GlowingSmartphone', 'NotificationSwarm', 'ModernWallClock', 'LivingSeedToBlossom', 'SculptedCompass'],
    storytellingGuidanceAr: 'جسّد الصراع بين التشتّت والانضباط عبر استعارات ملموسة (سرب الإشعارات، العبء والفرج، البذرة التي تزهر) مع إيقاع سريع واضح.',
    storytellingGuidanceEn: 'Contrast distraction vs. mastery using tangible metaphors (notification swarms, breaking chains, compass & growth) with crisp pacing.',
    defaultHashtagsAr: ['#تطوير_الذات', '#عادات', '#إنتاجية', '#وعي', '#شورتس'],
    defaultHashtagsEn: ['#SelfImprovement', '#Mindset', '#Habits', '#Productivity', '#Shorts'],
  },
  'business-finance': {
    id: 'business-finance',
    labelAr: 'ريادة الأعمال والمال والإنتاجية',
    labelEn: 'Business, Finance & Strategy',
    descriptionAr: 'تحليلات مالية، دروس ريادة أعمال، وقصص نجاح بإخراج عصري أنيق.',
    descriptionEn: 'Clean editorial visuals for entrepreneurship, personal finance, decision-making, and strategy.',
    colors: {
      primary: '#D9A441',
      accent: '#F3D89B',
      glow: '#FFE599',
      backgroundDark: '#0D1220',
      surfaceDark: '#161E33',
      backgroundLight: '#F7F5EE',
    },
    defaultMood: 'neutral',
    visualStyle: 'editorial-motion',
    characterMode: 'faceless-modern',
    defaultGarment: 'legacy',
    defaultThobePreset: 'midnight',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'free',
    recommendedProps: ['ModernWorkDesk', 'LivingBalanceScales', 'CelestialHourglass', 'SculptedKeyAndLock', 'SculptedCompass'],
    storytellingGuidanceAr: 'استخدم استعارات الميزان، الوقت، المفاتيح، والقرار عند مفترق الطرق مع انتقالات حادة ونظيفة (Split Screen / Punch Zoom / Graphic Match).',
    storytellingGuidanceEn: 'Use scales, hourglasses, crossroads, and clean editorial transitions (Split Screen, Punch Zoom, Graphic Match Cut) to make business insights unforgettable.',
    defaultHashtagsAr: ['#ريادة_الأعمال', '#المال', '#نجاح', '#إدارة', '#شورتس'],
    defaultHashtagsEn: ['#Business', '#Finance', '#Entrepreneurship', '#Strategy', '#Shorts'],
  },
  'tech-science': {
    id: 'tech-science',
    labelAr: 'تقنية وعلوم وذكاء اصطناعي',
    labelEn: 'Tech, AI & Science Explainers',
    descriptionAr: 'تبسيط المفاهيم التقنية والعلمية بمشاهد 2.5D نظيفة ورسوم توضيحية متحركة.',
    descriptionEn: 'Crisp visual explainers for technology, AI, physics, and scientific concepts.',
    colors: {
      primary: '#38BDF8',
      accent: '#BAE6FD',
      glow: '#7DD3FC',
      backgroundDark: '#090E1A',
      surfaceDark: '#11192C',
      backgroundLight: '#F0F7FF',
    },
    defaultMood: 'neutral',
    visualStyle: 'kinetic-explainer',
    characterMode: 'faceless-modern',
    defaultGarment: 'legacy',
    defaultThobePreset: 'slate',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'free',
    recommendedProps: ['GlowingSmartphone', 'ModernWorkDesk', 'NotificationSwarm', 'SculptedCompass', 'SculptedKeyAndLock'],
    storytellingGuidanceAr: 'حوّل المفاهيم المعقدة إلى استعارات بصرية واضحة وفيزياء حقيقية، مع انتقالات ديناميكية (Fly Through / Morph / Particle Transformation).',
    storytellingGuidanceEn: 'Translate abstract technical or scientific mechanisms into crisp visual diagrams, physics demonstrations, and dynamic morph/fly-through transitions.',
    defaultHashtagsAr: ['#تقنية', '#ذكاء_اصطناعي', '#علوم', '#برمجة', '#شورتس'],
    defaultHashtagsEn: ['#Tech', '#AI', '#Science', '#Explainer', '#Shorts'],
  },
  'history-documentary': {
    id: 'history-documentary',
    labelAr: 'تاريخ وسير ووثائقيات',
    labelEn: 'History, Biography & Documentary',
    descriptionAr: 'سرد تاريخي ووثائقي بأجواء دافئة وعمارة برمجية كلاسيكية وانتقالات ورقية.',
    descriptionEn: 'Atmospheric documentary visuals with warm parchment tones, architectural staging, and paper-cut/page-flip transitions.',
    colors: {
      primary: '#C47A53',
      accent: '#E9C9AE',
      glow: '#FFD9A8',
      backgroundDark: '#17110D',
      surfaceDark: '#241A14',
      backgroundLight: '#F6EFE5',
    },
    defaultMood: 'awe',
    visualStyle: 'pure-visual-2.5d',
    characterMode: 'faceless-thobe',
    defaultGarment: 'thobe',
    defaultThobePreset: 'sand',
    allowOnScreenText: false,
    allowFacialFeatures: false,
    audioPolicy: 'ambient-sfx',
    recommendedProps: ['MonumentalPortalGate', 'CelestialHourglass', 'GuidingLantern', 'SculptedCompass', 'WorldlyIllusionsToDust'],
    storytellingGuidanceAr: 'استخدم العمارة التاريخية، رحلات العمق 2.5D، انتقالات تقليب الصفحات وقصّ الورق (Page Flip / Paper Cut / Day to Night) لإبراز مرور الزمن.',
    storytellingGuidanceEn: 'Leverage historical architecture, 2.5D horizon journeys, and Page Flip / Paper Cut / Day-to-Night transitions to convey the passage of eras.',
    defaultHashtagsAr: ['#تاريخ', '#وثائقي', '#قصص_تاريخية', '#ثقافة', '#شورتس'],
    defaultHashtagsEn: ['#History', '#Documentary', '#Biography', '#Culture', '#Shorts'],
  },
  'education-tips': {
    id: 'education-tips',
    labelAr: 'محتوى تعليمي ونصائح سريعة',
    labelEn: 'Educational Micro-Lessons & Tips',
    descriptionAr: 'دروس قصيرة ومقارنات ذكية بإيقاع حيوي ووضوح بصري عالٍ.',
    descriptionEn: 'High-clarity micro-lessons, step-by-step comparisons, and memorable visual analogies.',
    colors: {
      primary: '#818CF8',
      accent: '#DDD6FE',
      glow: '#C4B5FD',
      backgroundDark: '#11101C',
      surfaceDark: '#1B192E',
      backgroundLight: '#F5F3FF',
    },
    defaultMood: 'comedic',
    visualStyle: 'kinetic-explainer',
    characterMode: 'faceless-modern',
    defaultGarment: 'legacy',
    defaultThobePreset: 'ivory',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'free',
    recommendedProps: ['LivingBalanceScales', 'ModernWorkDesk', 'ModernWallClock', 'SculptedKeyAndLock'],
    storytellingGuidanceAr: 'اعتمد المقارنات السريعة (قبل/بعد، خطأ/صواب) وتنويع اللقطات كل 2–3 ثوانٍ مع حركات تمثيلية خفيفة وإيماءات يد واضحة.',
    storytellingGuidanceEn: 'Use clear before/after visual comparisons, lively 2–3s pattern interrupts, expressive hand gestures, and crisp beat timing.',
    defaultHashtagsAr: ['#تعليم', '#معلومة', '#نصائح', '#تعلّم', '#شورتس'],
    defaultHashtagsEn: ['#Education', '#Learning', '#Tips', '#MicroLesson', '#Shorts'],
  },
  custom: {
    id: 'custom',
    labelAr: 'محتوى مخصّص',
    labelEn: 'Custom Content Niche',
    descriptionAr: 'تحكّم كامل بنوع المحتوى والألوان والسياسات الصوتية والبصرية حسب هوية قناتك.',
    descriptionEn: 'Fully custom niche, palette, typography/text rules, character style, and audio policy.',
    colors: {
      primary: '#BA855E',
      accent: '#E6C9A8',
      glow: '#FFE49C',
      backgroundDark: '#14110F',
      surfaceDark: '#1F1A16',
      backgroundLight: '#F6F1EA',
    },
    defaultMood: 'neutral',
    visualStyle: 'pure-visual-2.5d',
    characterMode: 'faceless-modern',
    defaultGarment: 'legacy',
    defaultThobePreset: 'ivory',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'ambient-sfx',
    recommendedProps: ['ContemporaryLifeProps', 'VisualMetaphors', 'LivingArtisanProps'],
    storytellingGuidanceAr: 'اتبِع وصف المحتوى المخصّص في إعدادات القناة وابتكر استعارات بصرية فريدة تعبّر عن موضوع كل حلقة.',
    storytellingGuidanceEn: 'Follow the custom niche description in studio.config.json and craft bespoke visual metaphors for every episode.',
    defaultHashtagsAr: ['#محتوى', '#فيديو', '#شورتس'],
    defaultHashtagsEn: ['#Content', '#MotionGraphics', '#Shorts'],
  },
};

export const DEFAULT_STUDIO_CONFIG: StudioChannelConfig = {
  schemaVersion: '1.0',
  channel: {
    name: 'سبيل',
    nameEn: 'Sabeel',
    slugPrefix: 'sabeel',
    tagline: 'محتوى قصصي وتأملي بصري',
    language: 'ar',
    direction: 'rtl',
    contentType: 'islamic-reflections',
    contentTypeCustom: '',
  },
  brand: {
    logoFile: 'shared/sabeel-logo.png',
    showWatermark: true,
    watermarkPosition: 'top-right',
    watermarkHeight: 60,
    watermarkOpacity: 0.78,
    showProgressBar: true,
    outroEnabled: true,
    outroMode: 'luminous-float',
    outroAnchorYPercent: 34,
    colors: {
      primary: '#BA855E',
      accent: '#E6C9A8',
      glow: '#FFE49C',
      backgroundDark: '#14110F',
      surfaceDark: '#1F1A16',
      backgroundLight: '#F6F1EA',
    },
  },
  contentProfile: {
    defaultMood: 'serenity',
    visualStyle: 'pure-visual-2.5d',
    characterMode: 'faceless-thobe',
    defaultGarment: 'thobe',
    defaultHeadwear: 'none',
    defaultThobePreset: 'ivory',
    allowOnScreenText: false,
    allowFacialFeatures: false,
    audioPolicy: 'halal-no-music',
    outroSound: 'halal:logoSilkBloom',
  },
  video: {
    aspectRatio: '9:16',
    width: 1080,
    height: 1920,
    fps: 30,
  },
  publishing: {
    defaultSpeaker: '',
    creditLabel: 'المتحدث',
    descriptionFooter: 'شارك المقطع مع من تحب له الخير، فالدالّ على الخير كفاعله.',
    hashtags: ['#سبيل', '#مواعظ', '#رقائق', '#تأملات', '#محتوى_هادف', '#شورتس'],
  },
};

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? Array<U>
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

function isValidHex(value: unknown): value is string {
  return typeof value === 'string' && /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value.trim());
}

function clampNum(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

/**
 * Safely resolves any partial JSON into a fully normalized `StudioChannelConfig`.
 * Preserves backward compatibility with Sabeel defaults while enabling full multi-channel customization.
 */
export function resolveStudioConfig(
  raw?: DeepPartial<StudioChannelConfig> | Record<string, unknown> | null
): StudioChannelConfig {
  const input = (raw ?? {}) as DeepPartial<StudioChannelConfig>;
  const rawType = input.channel?.contentType;
  const contentType: ContentTypeId =
    rawType && rawType in CONTENT_TYPE_PRESETS
      ? (rawType as ContentTypeId)
      : DEFAULT_STUDIO_CONFIG.channel.contentType;
  const preset = CONTENT_TYPE_PRESETS[contentType];

  const direction: StudioDirection =
    input.channel?.direction === 'ltr' || input.channel?.direction === 'rtl'
      ? input.channel.direction
      : DEFAULT_STUDIO_CONFIG.channel.direction;

  const language =
    typeof input.channel?.language === 'string' && input.channel.language.trim()
      ? input.channel.language.trim().toLowerCase()
      : direction === 'rtl'
        ? 'ar'
        : 'en';

  const rawRatio = input.video?.aspectRatio;
  const aspectRatio: AspectRatioId =
    rawRatio && rawRatio in ASPECT_RATIO_PRESETS ? (rawRatio as AspectRatioId) : '9:16';
  const ratioSpec = ASPECT_RATIO_PRESETS[aspectRatio];

  const defaultWatermarkPos: WatermarkPosition = direction === 'rtl' ? 'top-right' : 'top-left';
  const watermarkPosition: WatermarkPosition =
    input.brand?.watermarkPosition === 'top-left' || input.brand?.watermarkPosition === 'top-right'
      ? input.brand.watermarkPosition
      : defaultWatermarkPos;

  const outroMode: OutroPresentationMode =
    input.brand?.outroMode === 'full' ||
    input.brand?.outroMode === 'overlay' ||
    input.brand?.outroMode === 'luminous-float'
      ? input.brand.outroMode
      : DEFAULT_STUDIO_CONFIG.brand.outroMode;

  const validMoods: ReadonlySet<string> = new Set(['serenity', 'sorrow', 'awe', 'hope', 'comedic', 'neutral']);
  const defaultMood: StudioMoodName =
    typeof input.contentProfile?.defaultMood === 'string' && validMoods.has(input.contentProfile.defaultMood)
      ? (input.contentProfile.defaultMood as StudioMoodName)
      : preset.defaultMood;

  const visualStyle: VisualStyleMode =
    input.contentProfile?.visualStyle === 'pure-visual-2.5d' ||
    input.contentProfile?.visualStyle === 'editorial-motion' ||
    input.contentProfile?.visualStyle === 'kinetic-explainer'
      ? input.contentProfile.visualStyle
      : preset.visualStyle;

  const characterMode: CharacterStyleMode =
    input.contentProfile?.characterMode === 'faceless-thobe' ||
    input.contentProfile?.characterMode === 'faceless-modern' ||
    input.contentProfile?.characterMode === 'motion-graphics-only'
      ? input.contentProfile.characterMode
      : preset.characterMode;

  const defaultGarment: StudioGarmentChoice =
    input.contentProfile?.defaultGarment === 'thobe' || input.contentProfile?.defaultGarment === 'legacy'
      ? input.contentProfile.defaultGarment
      : preset.defaultGarment;

  const defaultHeadwear: StudioHeadwearChoice =
    input.contentProfile?.defaultHeadwear === 'none' ||
    input.contentProfile?.defaultHeadwear === 'taqiyah' ||
    input.contentProfile?.defaultHeadwear === 'ghutra'
      ? input.contentProfile.defaultHeadwear
      : DEFAULT_STUDIO_CONFIG.contentProfile.defaultHeadwear;

  const validThobe: ReadonlySet<string> = new Set(['ivory', 'sand', 'midnight', 'charcoal', 'slate']);
  const defaultThobePreset: StudioThobePaletteChoice =
    typeof input.contentProfile?.defaultThobePreset === 'string' &&
    validThobe.has(input.contentProfile.defaultThobePreset)
      ? (input.contentProfile.defaultThobePreset as StudioThobePaletteChoice)
      : preset.defaultThobePreset;

  const audioPolicy: AudioPolicy =
    input.contentProfile?.audioPolicy === 'halal-no-music' ||
    input.contentProfile?.audioPolicy === 'ambient-sfx' ||
    input.contentProfile?.audioPolicy === 'free'
      ? input.contentProfile.audioPolicy
      : preset.audioPolicy;

  const rawColors = input.brand?.colors;
  const colors: StudioBrandColors = {
    primary: isValidHex(rawColors?.primary) ? rawColors.primary.trim() : preset.colors.primary,
    accent: isValidHex(rawColors?.accent) ? rawColors.accent.trim() : preset.colors.accent,
    glow: isValidHex(rawColors?.glow) ? rawColors.glow.trim() : preset.colors.glow,
    backgroundDark: isValidHex(rawColors?.backgroundDark)
      ? rawColors.backgroundDark.trim()
      : preset.colors.backgroundDark,
    surfaceDark: isValidHex(rawColors?.surfaceDark)
      ? rawColors.surfaceDark.trim()
      : preset.colors.surfaceDark,
    backgroundLight: isValidHex(rawColors?.backgroundLight)
      ? rawColors.backgroundLight.trim()
      : preset.colors.backgroundLight,
  };

  const logoFile =
    typeof input.brand?.logoFile === 'string' && input.brand.logoFile.trim()
      ? input.brand.logoFile.trim().replace(/^\/+/, '').replace(/\\/g, '/')
      : DEFAULT_STUDIO_CONFIG.brand.logoFile;

  const rawSlugPrefix =
    typeof input.channel?.slugPrefix === 'string'
      ? input.channel.slugPrefix.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '')
      : '';

  const defaultHashtags =
    direction === 'rtl' ? [...preset.defaultHashtagsAr] : [...preset.defaultHashtagsEn];
  const hashtags = Array.isArray(input.publishing?.hashtags)
    ? input.publishing.hashtags
        .map((h) => (typeof h === 'string' ? h.trim() : ''))
        .filter(Boolean)
    : defaultHashtags;

  return {
    schemaVersion:
      typeof input.schemaVersion === 'string' && input.schemaVersion.trim()
        ? input.schemaVersion.trim()
        : '1.0',
    channel: {
      name:
        typeof input.channel?.name === 'string' && input.channel.name.trim()
          ? input.channel.name.trim()
          : DEFAULT_STUDIO_CONFIG.channel.name,
      nameEn:
        typeof input.channel?.nameEn === 'string' && input.channel.nameEn.trim()
          ? input.channel.nameEn.trim()
          : DEFAULT_STUDIO_CONFIG.channel.nameEn,
      slugPrefix: rawSlugPrefix || DEFAULT_STUDIO_CONFIG.channel.slugPrefix,
      tagline:
        typeof input.channel?.tagline === 'string'
          ? input.channel.tagline.trim()
          : DEFAULT_STUDIO_CONFIG.channel.tagline,
      language,
      direction,
      contentType,
      contentTypeCustom:
        typeof input.channel?.contentTypeCustom === 'string'
          ? input.channel.contentTypeCustom.trim()
          : '',
    },
    brand: {
      logoFile,
      showWatermark:
        typeof input.brand?.showWatermark === 'boolean'
          ? input.brand.showWatermark
          : DEFAULT_STUDIO_CONFIG.brand.showWatermark,
      watermarkPosition,
      watermarkHeight: clampNum(input.brand?.watermarkHeight, 60, 24, 140),
      watermarkOpacity: clampNum(input.brand?.watermarkOpacity, 0.78, 0, 1),
      showProgressBar:
        typeof input.brand?.showProgressBar === 'boolean'
          ? input.brand.showProgressBar
          : DEFAULT_STUDIO_CONFIG.brand.showProgressBar,
      outroEnabled:
        typeof input.brand?.outroEnabled === 'boolean'
          ? input.brand.outroEnabled
          : DEFAULT_STUDIO_CONFIG.brand.outroEnabled,
      outroMode,
      outroAnchorYPercent: clampNum(input.brand?.outroAnchorYPercent, 34, 15, 85),
      colors,
    },
    contentProfile: {
      defaultMood,
      visualStyle,
      characterMode,
      defaultGarment,
      defaultHeadwear,
      defaultThobePreset,
      allowOnScreenText:
        typeof input.contentProfile?.allowOnScreenText === 'boolean'
          ? input.contentProfile.allowOnScreenText
          : preset.allowOnScreenText,
      allowFacialFeatures:
        typeof input.contentProfile?.allowFacialFeatures === 'boolean'
          ? input.contentProfile.allowFacialFeatures
          : preset.allowFacialFeatures,
      audioPolicy,
      outroSound:
        typeof input.contentProfile?.outroSound === 'string' && input.contentProfile.outroSound.trim()
          ? input.contentProfile.outroSound.trim()
          : DEFAULT_STUDIO_CONFIG.contentProfile.outroSound,
    },
    video: {
      aspectRatio,
      width: Math.round(clampNum(input.video?.width, ratioSpec.width, 360, 3840)),
      height: Math.round(clampNum(input.video?.height, ratioSpec.height, 360, 3840)),
      fps: [24, 25, 30, 60].includes(Number(input.video?.fps)) ? Number(input.video?.fps) : 30,
    },
    publishing: {
      defaultSpeaker:
        typeof input.publishing?.defaultSpeaker === 'string'
          ? input.publishing.defaultSpeaker.trim()
          : '',
      creditLabel:
        typeof input.publishing?.creditLabel === 'string' && input.publishing.creditLabel.trim()
          ? input.publishing.creditLabel.trim()
          : direction === 'rtl'
            ? 'المتحدث'
            : 'Speaker',
      descriptionFooter:
        typeof input.publishing?.descriptionFooter === 'string'
          ? input.publishing.descriptionFooter.trim()
          : DEFAULT_STUDIO_CONFIG.publishing.descriptionFooter,
      hashtags,
    },
  };
}

/**
 * Converts a `#RGB` or `#RRGGBB` hex string into an `rgba(r, g, b, alpha)` CSS string.
 * Enables dynamic tinting of halos, astrolabe rings, and shadows for ANY user brand color!
 */
export function hexToRgba(hex: string, alpha: number): string {
  const safeAlpha = Math.max(0, Math.min(1, Number.isFinite(alpha) ? alpha : 1));
  const clean = (hex || '').trim().replace(/^#/, '');
  let r = 186;
  let g = 133;
  let b = 94;
  if (/^[0-9A-Fa-f]{3}$/.test(clean)) {
    r = parseInt(clean[0] + clean[0], 16);
    g = parseInt(clean[1] + clean[1], 16);
    b = parseInt(clean[2] + clean[2], 16);
  } else if (/^[0-9A-Fa-f]{6}$/.test(clean)) {
    r = parseInt(clean.slice(0, 2), 16);
    g = parseInt(clean.slice(2, 4), 16);
    b = parseInt(clean.slice(4, 6), 16);
  }
  return `rgba(${r}, ${g}, ${b}, ${Number(safeAlpha.toFixed(4))})`;
}

export interface VisualFlowAnchors {
  direction: StudioDirection;
  forwardFacing: 1 | -1;
  returnFacing: 1 | -1;
  entryX: number;
  centerX: number;
  destinationX: number;
  beforeX: number;
  afterX: number;
  speakerX: number;
  listenerX: number;
  virtueScaleSide: 'right' | 'left';
}

/**
 * Computes direction-aware horizontal storytelling anchors for EITHER `rtl` (Right -> Left)
 * or `ltr` (Left -> Right), scaled cleanly to any canvas width (`1080`, `1920`, etc.).
 */
export function getVisualFlow(
  direction: StudioDirection = STUDIO_CONFIG.channel.direction,
  width = 1080
): VisualFlowAnchors {
  const scale = width / 1080;
  const centerX = Math.round(540 * scale);
  if (direction === 'ltr') {
    return {
      direction: 'ltr',
      forwardFacing: 1,
      returnFacing: -1,
      entryX: Math.round(300 * scale),
      centerX,
      destinationX: Math.round(780 * scale),
      beforeX: Math.round(360 * scale),
      afterX: Math.round(720 * scale),
      speakerX: Math.round(380 * scale),
      listenerX: Math.round(700 * scale),
      virtueScaleSide: 'left',
    };
  }
  return {
    direction: 'rtl',
    forwardFacing: -1,
    returnFacing: 1,
    entryX: Math.round(780 * scale),
    centerX,
    destinationX: Math.round(300 * scale),
    beforeX: Math.round(720 * scale),
    afterX: Math.round(360 * scale),
    speakerX: Math.round(700 * scale),
    listenerX: Math.round(380 * scale),
    virtueScaleSide: 'right',
  };
}

/** Active studio configuration loaded from `remotion/studio.config.json`. */
export const STUDIO_CONFIG: StudioChannelConfig = resolveStudioConfig(
  rawStudioConfig as Record<string, unknown>
);

/** Active content-type preset metadata matching `STUDIO_CONFIG.channel.contentType`. */
export const ACTIVE_CONTENT_PRESET: ContentTypePreset =
  CONTENT_TYPE_PRESETS[STUDIO_CONFIG.channel.contentType];
