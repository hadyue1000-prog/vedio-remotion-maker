/**
 * Universal Remotion Expressive Cinema Studio — Shared Channel Config Library (Node ESM)
 *
 * Single source of truth used by:
 *   - `setup-channel.mjs` (CLI Setup Wizard)
 *   - `setup-ui.mjs`      (Local Browser Setup Studio with Logo Drag-and-Drop & Live Preview)
 *   - `new-project.mjs`   (Channel-Aware Project Scaffolder)
 *   - `lint-policy.mjs`   (Policy-Aware Linter)
 *   - `publish-pack.mjs`  (Channel-Aware Publish Sheet & Cover Generator)
 *   - `export-sabeel.mjs` (Aspect-Ratio-Aware Broadcast Exporter)
 */
import fs from 'node:fs';
import path from 'node:path';

export const ALLOWED_LOGO_EXTS = new Set(['.png', '.svg', '.jpg', '.jpeg', '.webp']);
export const MAX_LOGO_BYTES = 10 * 1024 * 1024; // 10 MB

export const ASPECT_RATIO_PRESETS = {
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

export const CONTENT_TYPE_PRESETS = {
  'islamic-reflections': {
    id: 'islamic-reflections',
    icon: '🕌',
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
    defaultHeadwear: 'none',
    defaultThobePreset: 'ivory',
    allowOnScreenText: false,
    allowFacialFeatures: false,
    audioPolicy: 'halal-no-music',
    outroSound: 'halal:logoSilkBloom',
    storytellingGuidanceAr:
      'اعتمد ضرب الأمثال البصرية الخالصة، العمارة الإسلامية البرمجية الدافئة، لغة الجسد والمشاعر الـ 11 بلا وجوه وبلا نصوص، مع صوتيات حلال 100% بلا آلات موسيقية.',
    storytellingGuidanceEn:
      'Use pure visual parables, warm procedural architecture, faceless body language & 11 emotion auras, zero text, and 100% instrument-free foley.',
    defaultFooterAr: 'شارك المقطع مع من تحب له الخير، فالدالّ على الخير كفاعله.',
    defaultFooterEn: 'Share this reminder with someone you care about.',
    defaultHashtagsAr: ['#مواعظ', '#رقائق', '#تأملات', '#محتوى_هادف', '#شورتس'],
    defaultHashtagsEn: ['#IslamicReminders', '#Reflections', '#VisualStorytelling', '#Shorts'],
  },
  'storytelling-drama': {
    id: 'storytelling-drama',
    icon: '🎬',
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
    defaultHeadwear: 'none',
    defaultThobePreset: 'charcoal',
    allowOnScreenText: false,
    allowFacialFeatures: false,
    audioPolicy: 'ambient-sfx',
    outroSound: 'halal:logoSilkBloom',
    storytellingGuidanceAr:
      'ركّز على الصراع الدرامي، تحوّل الإضاءة بين الظلمة والفجر، ولقطات Close-Up للأيدي والانفعالات لشدّ المشاهد من أول ثانية.',
    storytellingGuidanceEn:
      'Emphasize dramatic tension, lighting contrasts, intimate close-ups on hands & posture, and emotional beat timing.',
    defaultFooterAr: 'اشترك في القناة لمزيد من القصص المرئية المؤثرة.',
    defaultFooterEn: 'Subscribe for more cinematic visual stories.',
    defaultHashtagsAr: ['#قصص', '#حكايات', '#دراما', '#سينما_بصرية', '#شورتس'],
    defaultHashtagsEn: ['#Storytelling', '#ShortFilm', '#MotionCinema', '#Shorts'],
  },
  'self-development': {
    id: 'self-development',
    icon: '🌱',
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
    defaultHeadwear: 'none',
    defaultThobePreset: 'slate',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'ambient-sfx',
    outroSound: 'halal:logoSilkBloom',
    storytellingGuidanceAr:
      'جسّد الصراع بين التشتّت والانضباط عبر استعارات ملموسة (سرب الإشعارات، العبء والفرج، البذرة التي تزهر) مع إيقاع سريع واضح.',
    storytellingGuidanceEn:
      'Contrast distraction vs. mastery using tangible metaphors (notification swarms, breaking chains, compass & growth) with crisp pacing.',
    defaultFooterAr: 'احفظ المقطع للرجوع إليه وشاركه مع من يطوّر نفسه كل يوم.',
    defaultFooterEn: 'Save this video and share it with someone building better habits.',
    defaultHashtagsAr: ['#تطوير_الذات', '#عادات', '#إنتاجية', '#وعي', '#شورتس'],
    defaultHashtagsEn: ['#SelfImprovement', '#Mindset', '#Habits', '#Productivity', '#Shorts'],
  },
  'business-finance': {
    id: 'business-finance',
    icon: '📈',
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
    defaultHeadwear: 'none',
    defaultThobePreset: 'midnight',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'free',
    outroSound: 'studio:swooshShort',
    storytellingGuidanceAr:
      'استخدم استعارات الميزان، الوقت، المفاتيح، والقرار عند مفترق الطرق مع انتقالات حادة ونظيفة (Split Screen / Punch Zoom / Graphic Match).',
    storytellingGuidanceEn:
      'Use scales, hourglasses, crossroads, and clean editorial transitions (Split Screen, Punch Zoom, Graphic Match Cut) to make business insights unforgettable.',
    defaultFooterAr: 'تابع القناة لمزيد من الدروس العملية في المال والأعمال.',
    defaultFooterEn: 'Follow for practical lessons on business, finance, and strategy.',
    defaultHashtagsAr: ['#ريادة_الأعمال', '#المال', '#نجاح', '#إدارة', '#شورتس'],
    defaultHashtagsEn: ['#Business', '#Finance', '#Entrepreneurship', '#Strategy', '#Shorts'],
  },
  'tech-science': {
    id: 'tech-science',
    icon: '⚡',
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
    defaultHeadwear: 'none',
    defaultThobePreset: 'slate',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'free',
    outroSound: 'studio:swooshShort',
    storytellingGuidanceAr:
      'حوّل المفاهيم المعقدة إلى استعارات بصرية واضحة وفيزياء حقيقية، مع انتقالات ديناميكية (Fly Through / Morph / Particle Transformation).',
    storytellingGuidanceEn:
      'Translate abstract technical or scientific mechanisms into crisp visual diagrams, physics demonstrations, and dynamic morph/fly-through transitions.',
    defaultFooterAr: 'اشترك لتبسيط أحدث مفاهيم التقنية والعلوم بالصورة والحركة.',
    defaultFooterEn: 'Subscribe for visual explainers on tech, AI, and science.',
    defaultHashtagsAr: ['#تقنية', '#ذكاء_اصطناعي', '#علوم', '#برمجة', '#شورتس'],
    defaultHashtagsEn: ['#Tech', '#AI', '#Science', '#Explainer', '#Shorts'],
  },
  'history-documentary': {
    id: 'history-documentary',
    icon: '🏛️',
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
    defaultHeadwear: 'none',
    defaultThobePreset: 'sand',
    allowOnScreenText: false,
    allowFacialFeatures: false,
    audioPolicy: 'ambient-sfx',
    outroSound: 'halal:logoSilkBloom',
    storytellingGuidanceAr:
      'استخدم العمارة التاريخية، رحلات العمق 2.5D، انتقالات تقليب الصفحات وقصّ الورق (Page Flip / Paper Cut / Day to Night) لإبراز مرور الزمن.',
    storytellingGuidanceEn:
      'Leverage historical architecture, 2.5D horizon journeys, and Page Flip / Paper Cut / Day-to-Night transitions to convey the passage of eras.',
    defaultFooterAr: 'اشترك لرحلات تاريخية ووثائقية قصيرة بأسلوب سينمائي.',
    defaultFooterEn: 'Subscribe for short cinematic journeys through history.',
    defaultHashtagsAr: ['#تاريخ', '#وثائقي', '#قصص_تاريخية', '#ثقافة', '#شورتس'],
    defaultHashtagsEn: ['#History', '#Documentary', '#Biography', '#Culture', '#Shorts'],
  },
  'education-tips': {
    id: 'education-tips',
    icon: '🎓',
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
    defaultHeadwear: 'none',
    defaultThobePreset: 'ivory',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'free',
    outroSound: 'studio:swooshShort',
    storytellingGuidanceAr:
      'اعتمد المقارنات السريعة (قبل/بعد، خطأ/صواب) وتنويع اللقطات كل 2–3 ثوانٍ مع حركات تمثيلية خفيفة وإيماءات يد واضحة.',
    storytellingGuidanceEn:
      'Use clear before/after visual comparisons, lively 2–3s pattern interrupts, expressive hand gestures, and crisp beat timing.',
    defaultFooterAr: 'احفظ الدرس وشاركه مع صديق يستفيد منه!',
    defaultFooterEn: 'Save this micro-lesson and share it with a friend!',
    defaultHashtagsAr: ['#تعليم', '#معلومة', '#نصائح', '#تعلّم', '#شورتس'],
    defaultHashtagsEn: ['#Education', '#Learning', '#Tips', '#MicroLesson', '#Shorts'],
  },
  custom: {
    id: 'custom',
    icon: '✨',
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
    defaultHeadwear: 'none',
    defaultThobePreset: 'ivory',
    allowOnScreenText: true,
    allowFacialFeatures: false,
    audioPolicy: 'ambient-sfx',
    outroSound: 'halal:logoSilkBloom',
    storytellingGuidanceAr:
      'اتبِع وصف المحتوى المخصّص في إعدادات القناة وابتكر استعارات بصرية فريدة تعبّر عن موضوع كل حلقة.',
    storytellingGuidanceEn:
      'Follow the custom niche description in studio.config.json and craft bespoke visual metaphors for every episode.',
    defaultFooterAr: 'اشترك في القناة وشارك المقطع.',
    defaultFooterEn: 'Subscribe and share if you enjoyed this episode.',
    defaultHashtagsAr: ['#محتوى', '#فيديو', '#شورتس'],
    defaultHashtagsEn: ['#Content', '#MotionGraphics', '#Shorts'],
  },
};

export const DEFAULT_STUDIO_CONFIG = {
  $schema: './studio.config.schema.json',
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

function isValidHex(v) {
  return typeof v === 'string' && /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(v.trim());
}

function clampNum(v, fallback, min, max) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
}

export function sanitizeSlugPrefix(raw, fallback = 'studio') {
  const cleaned = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24);
  return cleaned || fallback;
}

/**
 * Normalizes any partial/user JSON into a valid, complete studio configuration object.
 */
export function resolveStudioConfig(raw) {
  const input = raw && typeof raw === 'object' ? raw : {};
  const ch = input.channel && typeof input.channel === 'object' ? input.channel : {};
  const br = input.brand && typeof input.brand === 'object' ? input.brand : {};
  const cp = input.contentProfile && typeof input.contentProfile === 'object' ? input.contentProfile : {};
  const vid = input.video && typeof input.video === 'object' ? input.video : {};
  const pub = input.publishing && typeof input.publishing === 'object' ? input.publishing : {};

  const contentType =
    typeof ch.contentType === 'string' && ch.contentType in CONTENT_TYPE_PRESETS
      ? ch.contentType
      : DEFAULT_STUDIO_CONFIG.channel.contentType;
  const preset = CONTENT_TYPE_PRESETS[contentType];

  const direction = ch.direction === 'ltr' || ch.direction === 'rtl' ? ch.direction : 'rtl';
  const language =
    typeof ch.language === 'string' && ch.language.trim()
      ? ch.language.trim().toLowerCase()
      : direction === 'rtl'
        ? 'ar'
        : 'en';

  const aspectRatio =
    typeof vid.aspectRatio === 'string' && vid.aspectRatio in ASPECT_RATIO_PRESETS
      ? vid.aspectRatio
      : '9:16';
  const ratioSpec = ASPECT_RATIO_PRESETS[aspectRatio];

  const colorsIn = br.colors && typeof br.colors === 'object' ? br.colors : {};
  const colors = {
    primary: isValidHex(colorsIn.primary) ? colorsIn.primary.trim() : preset.colors.primary,
    accent: isValidHex(colorsIn.accent) ? colorsIn.accent.trim() : preset.colors.accent,
    glow: isValidHex(colorsIn.glow) ? colorsIn.glow.trim() : preset.colors.glow,
    backgroundDark: isValidHex(colorsIn.backgroundDark)
      ? colorsIn.backgroundDark.trim()
      : preset.colors.backgroundDark,
    surfaceDark: isValidHex(colorsIn.surfaceDark)
      ? colorsIn.surfaceDark.trim()
      : preset.colors.surfaceDark,
    backgroundLight: isValidHex(colorsIn.backgroundLight)
      ? colorsIn.backgroundLight.trim()
      : preset.colors.backgroundLight,
  };

  const validMoods = new Set(['serenity', 'sorrow', 'awe', 'hope', 'comedic', 'neutral']);
  const validThobe = new Set(['ivory', 'sand', 'midnight', 'charcoal', 'slate']);

  const hashtags = Array.isArray(pub.hashtags)
    ? pub.hashtags.map((h) => String(h || '').trim()).filter(Boolean)
    : direction === 'rtl'
      ? [...preset.defaultHashtagsAr]
      : [...preset.defaultHashtagsEn];

  const logoFile =
    typeof br.logoFile === 'string' && br.logoFile.trim()
      ? br.logoFile.trim().replace(/^\/+/, '').replace(/\\/g, '/')
      : DEFAULT_STUDIO_CONFIG.brand.logoFile;

  const watermarkPosition =
    br.watermarkPosition === 'top-left' || br.watermarkPosition === 'top-right'
      ? br.watermarkPosition
      : direction === 'rtl'
        ? 'top-right'
        : 'top-left';

  return {
    $schema: './studio.config.schema.json',
    schemaVersion: '1.0',
    channel: {
      name:
        typeof ch.name === 'string' && ch.name.trim()
          ? ch.name.trim()
          : DEFAULT_STUDIO_CONFIG.channel.name,
      nameEn:
        typeof ch.nameEn === 'string' && ch.nameEn.trim()
          ? ch.nameEn.trim()
          : DEFAULT_STUDIO_CONFIG.channel.nameEn,
      slugPrefix: sanitizeSlugPrefix(ch.slugPrefix, DEFAULT_STUDIO_CONFIG.channel.slugPrefix),
      tagline: typeof ch.tagline === 'string' ? ch.tagline.trim() : '',
      language,
      direction,
      contentType,
      contentTypeCustom: typeof ch.contentTypeCustom === 'string' ? ch.contentTypeCustom.trim() : '',
    },
    brand: {
      logoFile,
      showWatermark: typeof br.showWatermark === 'boolean' ? br.showWatermark : true,
      watermarkPosition,
      watermarkHeight: clampNum(br.watermarkHeight, 60, 24, 140),
      watermarkOpacity: clampNum(br.watermarkOpacity, 0.78, 0, 1),
      showProgressBar: typeof br.showProgressBar === 'boolean' ? br.showProgressBar : true,
      outroEnabled: typeof br.outroEnabled === 'boolean' ? br.outroEnabled : true,
      outroMode:
        br.outroMode === 'full' || br.outroMode === 'overlay' || br.outroMode === 'luminous-float'
          ? br.outroMode
          : 'luminous-float',
      outroAnchorYPercent: clampNum(br.outroAnchorYPercent, 34, 15, 85),
      colors,
    },
    contentProfile: {
      defaultMood: validMoods.has(cp.defaultMood) ? cp.defaultMood : preset.defaultMood,
      visualStyle:
        cp.visualStyle === 'pure-visual-2.5d' ||
        cp.visualStyle === 'editorial-motion' ||
        cp.visualStyle === 'kinetic-explainer'
          ? cp.visualStyle
          : preset.visualStyle,
      characterMode:
        cp.characterMode === 'faceless-thobe' ||
        cp.characterMode === 'faceless-modern' ||
        cp.characterMode === 'motion-graphics-only'
          ? cp.characterMode
          : preset.characterMode,
      defaultGarment:
        cp.defaultGarment === 'thobe' || cp.defaultGarment === 'legacy'
          ? cp.defaultGarment
          : preset.defaultGarment,
      defaultHeadwear:
        cp.defaultHeadwear === 'none' ||
        cp.defaultHeadwear === 'taqiyah' ||
        cp.defaultHeadwear === 'ghutra'
          ? cp.defaultHeadwear
          : 'none',
      defaultThobePreset: validThobe.has(cp.defaultThobePreset)
        ? cp.defaultThobePreset
        : preset.defaultThobePreset,
      allowOnScreenText:
        typeof cp.allowOnScreenText === 'boolean' ? cp.allowOnScreenText : preset.allowOnScreenText,
      allowFacialFeatures:
        typeof cp.allowFacialFeatures === 'boolean'
          ? cp.allowFacialFeatures
          : preset.allowFacialFeatures,
      audioPolicy:
        cp.audioPolicy === 'halal-no-music' ||
        cp.audioPolicy === 'ambient-sfx' ||
        cp.audioPolicy === 'free'
          ? cp.audioPolicy
          : preset.audioPolicy,
      outroSound:
        typeof cp.outroSound === 'string' && cp.outroSound.trim()
          ? cp.outroSound.trim()
          : preset.outroSound,
    },
    video: {
      aspectRatio,
      width: Math.round(clampNum(vid.width, ratioSpec.width, 360, 3840)),
      height: Math.round(clampNum(vid.height, ratioSpec.height, 360, 3840)),
      fps: [24, 25, 30, 60].includes(Number(vid.fps)) ? Number(vid.fps) : 30,
    },
    publishing: {
      defaultSpeaker: typeof pub.defaultSpeaker === 'string' ? pub.defaultSpeaker.trim() : '',
      creditLabel:
        typeof pub.creditLabel === 'string' && pub.creditLabel.trim()
          ? pub.creditLabel.trim()
          : direction === 'rtl'
            ? 'المتحدث'
            : 'Speaker',
      descriptionFooter:
        typeof pub.descriptionFooter === 'string'
          ? pub.descriptionFooter.trim()
          : direction === 'rtl'
            ? preset.defaultFooterAr
            : preset.defaultFooterEn,
      hashtags,
    },
  };
}

export function getStudioConfigPath(remotionRoot) {
  return path.join(remotionRoot, 'studio.config.json');
}

export function loadStudioConfig(remotionRoot) {
  const cfgPath = getStudioConfigPath(remotionRoot);
  if (!fs.existsSync(cfgPath)) {
    return resolveStudioConfig(DEFAULT_STUDIO_CONFIG);
  }
  try {
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    return resolveStudioConfig(raw);
  } catch (err) {
    console.warn(`[studio-config] Could not parse ${cfgPath}: ${err.message}. Falling back to defaults.`);
    return resolveStudioConfig(DEFAULT_STUDIO_CONFIG);
  }
}

export function saveStudioConfig(remotionRoot, rawConfig) {
  const resolved = resolveStudioConfig(rawConfig);
  const cfgPath = getStudioConfigPath(remotionRoot);
  fs.writeFileSync(cfgPath, JSON.stringify(resolved, null, 2) + '\n', 'utf8');
  return resolved;
}

/**
 * Copies a local image file from anywhere on disk into `remotion/public/brand/`
 * and returns the relative `public/` path (e.g. `brand/channel-logo.png`).
 */
export function installLogoFile(remotionRoot, sourceFilePath, preferredBaseName = 'channel-logo') {
  const absSrc = path.resolve(sourceFilePath);
  if (!fs.existsSync(absSrc)) {
    throw new Error(`Logo file not found: ${absSrc}`);
  }
  const stat = fs.statSync(absSrc);
  if (!stat.isFile()) {
    throw new Error(`Logo path is not a file: ${absSrc}`);
  }
  if (stat.size > MAX_LOGO_BYTES) {
    throw new Error(`Logo file exceeds 10 MB limit (${(stat.size / (1024 * 1024)).toFixed(1)} MB).`);
  }
  const ext = path.extname(absSrc).toLowerCase();
  if (!ALLOWED_LOGO_EXTS.has(ext)) {
    throw new Error(`Unsupported logo format "${ext}". Allowed: ${[...ALLOWED_LOGO_EXTS].join(', ')}`);
  }

  const safeBase = sanitizeSlugPrefix(preferredBaseName, 'channel-logo');
  const fileName = `${safeBase}${ext}`;
  const brandDir = path.join(remotionRoot, 'public', 'brand');
  fs.mkdirSync(brandDir, { recursive: true });
  const dest = path.join(brandDir, fileName);
  if (path.resolve(dest) !== absSrc) {
    fs.copyFileSync(absSrc, dest);
  }
  return `brand/${fileName}`;
}

/**
 * Saves an uploaded logo Buffer (from the Visual Setup UI) into `remotion/public/brand/`.
 */
export function saveUploadedLogoBuffer(remotionRoot, originalFileName, buffer, preferredBaseName = 'channel-logo') {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new Error('Uploaded logo payload is empty.');
  }
  if (buffer.length > MAX_LOGO_BYTES) {
    throw new Error(`Logo exceeds 10 MB limit (${(buffer.length / (1024 * 1024)).toFixed(1)} MB).`);
  }
  const ext = path.extname(String(originalFileName || '')).toLowerCase();
  if (!ALLOWED_LOGO_EXTS.has(ext)) {
    throw new Error(`Unsupported logo format "${ext}". Allowed: ${[...ALLOWED_LOGO_EXTS].join(', ')}`);
  }

  const safeBase = sanitizeSlugPrefix(preferredBaseName, 'channel-logo');
  const fileName = `${safeBase}${ext}`;
  const brandDir = path.join(remotionRoot, 'public', 'brand');
  fs.mkdirSync(brandDir, { recursive: true });
  fs.writeFileSync(path.join(brandDir, fileName), buffer);
  return `brand/${fileName}`;
}

/**
 * Generates `.agent/rules/channel-profile.md` so AI coding assistants (Antigravity, Claude Code,
 * Cursor, Gemini CLI) automatically adapt storytelling, logo, palette, language & policy to the active channel!
 */
export function syncAgentChannelProfile(repoRoot, rawConfig) {
  const cfg = resolveStudioConfig(rawConfig);
  const preset = CONTENT_TYPE_PRESETS[cfg.channel.contentType] ?? CONTENT_TYPE_PRESETS.custom;
  const rulesDir = path.join(repoRoot, '.agent', 'rules');
  fs.mkdirSync(rulesDir, { recursive: true });
  const profilePath = path.join(rulesDir, 'channel-profile.md');

  const audioLabels = {
    'halal-no-music': '100% Instrument-Free Halal Audio Only (NO music, NO ding.wav — organic foley & room beds only)',
    'ambient-sfx': 'Ambient Soundscapes & Organic Foley SFX (cinematic sound design)',
    free: 'Unrestricted Audio (voiceover, foley, and background music permitted)',
  };

  const md = `# Active Channel Profile (Auto-Generated from \`remotion/studio.config.json\`)

> **Do not edit manually** — update via \`npm run setup:ui\`, \`npm run setup\`, or \`remotion/studio.config.json\`.
> AI agents MUST read this profile before scaffolding, storyboarding, animating, or exporting any new episode!

## 1. Channel Identity
- **Channel Name:** ${cfg.channel.name} (\`${cfg.channel.nameEn}\`)
- **Slug Prefix:** \`${cfg.channel.slugPrefix}-*\`
- **Tagline:** ${cfg.channel.tagline || '—'}
- **Language & Visual Flow:** \`lang="${cfg.channel.language}"\` · \`dir="${cfg.channel.direction}"\` (${cfg.channel.direction === 'rtl' ? 'Right → Left forward progression' : 'Left → Right forward progression'})
- **Content Niche:** \`${cfg.channel.contentType}\` — **${preset.labelAr} / ${preset.labelEn}**${cfg.channel.contentTypeCustom ? `\n- **Custom Niche Details:** ${cfg.channel.contentTypeCustom}` : ''}

## 2. Branding & Video Format
- **Logo Asset:** \`remotion/public/${cfg.brand.logoFile}\` (loaded automatically via \`BRAND_THEME.assets.logoPath\`)
- **Watermark:** ${cfg.brand.showWatermark ? `Enabled (\`${cfg.brand.watermarkPosition}\`, height \`${cfg.brand.watermarkHeight}px\`, opacity \`${cfg.brand.watermarkOpacity}\`, progress bar: \`${cfg.brand.showProgressBar}\`)` : 'Disabled'}
- **Outro Sting:** ${cfg.brand.outroEnabled ? `Enabled (\`mode="${cfg.brand.outroMode}"\`, \`anchorYPercent={${cfg.brand.outroAnchorYPercent}}\`, sound: \`${cfg.contentProfile.outroSound}\`)` : 'Disabled'}
- **Brand Palette:** Primary \`${cfg.brand.colors.primary}\` · Accent \`${cfg.brand.colors.accent}\` · Glow \`${cfg.brand.colors.glow}\` · Dark BG \`${cfg.brand.colors.backgroundDark}\`
- **Canvas & FPS:** \`${cfg.video.width}×${cfg.video.height}\` (\`${cfg.video.aspectRatio}\`) @ \`${cfg.video.fps}fps\`

## 3. Creative & Editorial Policies
- **Visual Style:** \`${cfg.contentProfile.visualStyle}\` (100% code-built True 2.5D Stage-Lock SVG backdrops)
- **Character Style:** \`${cfg.contentProfile.characterMode}\` (default garment: \`${cfg.contentProfile.defaultGarment}\`, headwear: \`${cfg.contentProfile.defaultHeadwear}\`, palette: \`${cfg.contentProfile.defaultThobePreset}\`)
- **Default Mood Lighting:** \`${cfg.contentProfile.defaultMood}\`
- **On-Screen Text Policy:** ${cfg.contentProfile.allowOnScreenText ? 'ALLOWED (kinetic keywords, titles & captions permitted when serving clarity)' : 'STRICT ZERO ON-SCREEN TEXT (100% pure visual storytelling — no captions, titles, or text overlays)'}
- **Facial Features Policy:** ${cfg.contentProfile.allowFacialFeatures ? 'Relaxed' : 'STRICT 100% FACELESS / ANICONIC (express emotion through body language, 58 poses, hands, head yaw & 11 CharacterEmotionAura cues)'}
- **Audio Policy:** ${audioLabels[cfg.contentProfile.audioPolicy] ?? cfg.contentProfile.audioPolicy}

## 4. Tailored Storytelling Guidance
- **AR:** ${preset.storytellingGuidanceAr}
- **EN:** ${preset.storytellingGuidanceEn}

## 5. Publishing Defaults
- **Credit Label:** ${cfg.publishing.creditLabel}${cfg.publishing.defaultSpeaker ? ` (Default: ${cfg.publishing.defaultSpeaker})` : ''}
- **Footer:** ${cfg.publishing.descriptionFooter || '—'}
- **Hashtags:** ${cfg.publishing.hashtags.join(' ')}
`;

  fs.writeFileSync(profilePath, md, 'utf8');
  return profilePath;
}
