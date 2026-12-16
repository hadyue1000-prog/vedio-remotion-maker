import type { VocalMoodLighting } from '../brandTheme';

/**
 * Sabeel Studio v10.0 — Official 30-Transition Catalog (01–30)
 *
 * Canonical registry of all 30 officially adopted transitions for Sabeel Pure Visual Cinema.
 * Every transition is:
 *  - Strictly single-mount (`1×` `{children}` DOM mount) for fast 30fps rendering
 *  - 100% Pure Visual (ZERO text, ZERO facial features, ZERO sci-fi HUD motifs)
 *  - Arabic RTL-aware by default (`direction: 'rtl'`, Right -> Left progression)
 *  - Paired with 100% instrument-free halal SFX references (ZERO `ding.wav`)
 */

export type OfficialTransitionId =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12'
  | '13'
  | '14'
  | '15'
  | '16'
  | '17'
  | '18'
  | '19'
  | '20'
  | '21'
  | '22'
  | '23'
  | '24'
  | '25'
  | '26'
  | '27'
  | '28'
  | '29'
  | '30';

export type OfficialTransitionSlug =
  | 'walk-in'
  | 'running-match'
  | 'doorway'
  | 'story-reveal'
  | 'look-and-reveal'
  | 'punch-zoom'
  | 'zoom-out'
  | 'whip-pan'
  | 'tracking'
  | 'tilt-reveal'
  | 'morph'
  | 'shape-wipe'
  | 'draw-on'
  | 'paper-cut'
  | 'particle-transformation'
  | 'foreground-wipe'
  | 'day-to-night'
  | 'parallax'
  | 'iris'
  | 'environmental-sweep'
  | 'flash'
  | 'shadow-reveal'
  | 'motion-blur'
  | 'silhouette-fade'
  | 'split-screen'
  | '3d-rotation'
  | 'page-flip'
  | 'speed-ramp'
  | 'fly-through'
  | 'graphic-match-cut';

export type OfficialTransitionKey = OfficialTransitionId | OfficialTransitionSlug;

export type TransitionCategory =
  | 'character'
  | 'camera'
  | 'material'
  | 'atmosphere'
  | 'editorial';

export type TransitionIntensity = 'subtle' | 'medium' | 'dynamic';

export type TransitionIntegrationMode = 'presentation' | 'hybrid';

export type HalalTransitionSfxRef =
  | 'halalFoley.awakeningDawnBreeze'
  | 'halalFoley.sanctuaryDawnOpen'
  | 'halalFoley.doorOpenMetalGate'
  | 'halalFoley.doorCloseWood'
  | 'halalFoley.rainStormSplash'
  | 'halalFoley.stonesDustCrumble'
  | 'halalFoley.waterPouringStream'
  | 'halalFoley.logoSilkBloom'
  | 'studioSfx.whipPan'
  | 'studioSfx.swipe'
  | 'studioSfx.swooshShort'
  | 'studioSfx.zoomThrough'
  | 'studioSfx.shortRiser'
  | 'studioSfx.impactSoft'
  | 'studioSfx.impactHit'
  | 'studioSfx.waterDrop'
  | 'studioSfx.clothWhoosh';

export interface OfficialTransitionMeta {
  readonly id: OfficialTransitionId;
  readonly number: number;
  readonly name: string;
  readonly nameAr: string;
  readonly slug: OfficialTransitionSlug;
  readonly category: TransitionCategory;
  readonly categoryAr: string;
  readonly intensity: TransitionIntensity;
  /** `'presentation'` works purely as a cut transition; `'hybrid'` also pairs seamlessly with in-scene action/camera choreography */
  readonly mode: TransitionIntegrationMode;
  /** Recommended duration at canonical 30fps */
  readonly defaultDurationFrames: number;
  readonly minFrames: number;
  readonly maxFrames: number;
  readonly factoryName: string;
  readonly rtlDefault: boolean;
  readonly singleMount: true;
  readonly bestMoods: readonly VocalMoodLighting[];
  readonly bestForAr: string;
  readonly bestForEn: string;
  readonly choreographyHintAr: string;
  readonly suggestedSfx: HalalTransitionSfxRef;
}

export const OFFICIAL_TRANSITION_CATALOG: readonly OfficialTransitionMeta[] = [
  {
    id: '01',
    number: 1,
    name: 'Walk-In',
    nameAr: 'دخول بالمشي',
    slug: 'walk-in',
    category: 'character',
    categoryAr: 'استمرارية الشخصية والفعل',
    intensity: 'subtle',
    mode: 'hybrid',
    defaultDurationFrames: 14,
    minFrames: 10,
    maxFrames: 20,
    factoryName: 'walkInTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'neutral', 'hope', 'comedic'],
    bestForAr: 'بداية رحلة أو دخول البطل بهدوء إلى مكان جديد مع استمرار إيقاع الخطوات.',
    bestForEn: 'Natural walking passage linking two spaces with continuous stride cadence.',
    choreographyHintAr: 'اربطه بـ computeWalkLocomotion (يمين ← يسار facing=-1) مع startSec سالب في المشهد الداخل.',
    suggestedSfx: 'studioSfx.clothWhoosh',
  },
  {
    id: '02',
    number: 2,
    name: 'Running Match',
    nameAr: 'تطابق الركض',
    slug: 'running-match',
    category: 'character',
    categoryAr: 'استمرارية الشخصية والفعل',
    intensity: 'dynamic',
    mode: 'hybrid',
    defaultDurationFrames: 10,
    minFrames: 7,
    maxFrames: 14,
    factoryName: 'runningMatchTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['awe', 'comedic', 'sorrow', 'neutral'],
    bestForAr: 'الفرار إلى الله، مطاردة الدنيا، العجلة، أو تسارع الزمن عبر أماكن متعددة.',
    bestForEn: 'Kinetic match cut carrying sprint momentum across different environments.',
    choreographyHintAr: 'طابق وضعية buildV3SprintPose ونفس اتجاه facing وارتفاع الأرضية groundY على طرفي القطع.',
    suggestedSfx: 'studioSfx.swooshShort',
  },
  {
    id: '03',
    number: 3,
    name: 'Doorway',
    nameAr: 'بوابة / مدخل',
    slug: 'doorway',
    category: 'character',
    categoryAr: 'استمرارية الشخصية والفعل',
    intensity: 'medium',
    mode: 'hybrid',
    defaultDurationFrames: 16,
    minFrames: 12,
    maxFrames: 24,
    factoryName: 'doorwayTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['hope', 'serenity', 'awe', 'sorrow'],
    bestForAr: 'عبور عتبة التوبة، دخول المسجد/الخلوة، الخروج من الضيق إلى الفرج أو من بيت إلى عالم جديد.',
    bestForEn: 'Architectural threshold or pointed Islamic arch opening into a new realm.',
    choreographyHintAr: 'يمكن تنسيقه مع LockedRoomDoor أو MonumentalPortalGate ومشي عمق computeDepthWalk نحو البوابة.',
    suggestedSfx: 'halalFoley.sanctuaryDawnOpen',
  },
  {
    id: '04',
    number: 4,
    name: 'Story Reveal',
    nameAr: 'كشف القصة',
    slug: 'story-reveal',
    category: 'character',
    categoryAr: 'استمرارية الشخصية والفعل',
    intensity: 'subtle',
    mode: 'presentation',
    defaultDurationFrames: 16,
    minFrames: 12,
    maxFrames: 24,
    factoryName: 'storyRevealTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'hope', 'neutral'],
    bestForAr: 'افتتاح فصل جديد من الحكاية، بدء ضرب المثل البصري، أو الانتقال للعبرة الختامية.',
    bestForEn: 'Contemplative matte curved veil lifting smoothly to reveal the next chapter.',
    choreographyHintAr: 'ابدأ المشهد الجديد بلقطة wideEstablishing أو mediumHero بحركة هادئة فور رفع الستار.',
    suggestedSfx: 'halalFoley.awakeningDawnBreeze',
  },
  {
    id: '05',
    number: 5,
    name: 'Look & Reveal',
    nameAr: 'التفاتة وكشف',
    slug: 'look-and-reveal',
    category: 'character',
    categoryAr: 'استمرارية الشخصية والفعل',
    intensity: 'subtle',
    mode: 'hybrid',
    defaultDurationFrames: 12,
    minFrames: 9,
    maxFrames: 18,
    factoryName: 'lookAndRevealTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'comedic', 'sorrow', 'awe', 'hope'],
    bestForAr: 'الانتقال المبرَّر بنظرة البطل: يلتفت برأسه نحو مصدر صوت/نور فتكشف الكاميرا ما يراه.',
    bestForEn: 'Eyeline-motivated camera swing following a faceless head turn to its target.',
    choreographyHintAr: 'حرّك headYaw قبل القطع بـ 0.25s في نفس اتجاه الانزياح (غالباً نحو اليسار في RTL).',
    suggestedSfx: 'studioSfx.clothWhoosh',
  },
  {
    id: '06',
    number: 6,
    name: 'Punch Zoom',
    nameAr: 'تقريب خاطف',
    slug: 'punch-zoom',
    category: 'camera',
    categoryAr: 'حركات الكاميرا والعدسة',
    intensity: 'dynamic',
    mode: 'presentation',
    defaultDurationFrames: 8,
    minFrames: 6,
    maxFrames: 12,
    factoryName: 'punchZoomTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['awe', 'comedic', 'sorrow'],
    bestForAr: 'قفشات الحوار، لحظات الصدمة والإنذار، صحوة الضمير، أو كلمة محورية ذات نبرة مرتفعة.',
    bestForEn: 'Rapid exponential impact punch-in for emphasis, shock, warning, or punchlines.',
    choreographyHintAr: 'وجّه focalX/focalY نحو العنصر البؤري (الهاتف، القلب، اليد) بالتزامن مع emphasisPeaks.',
    suggestedSfx: 'studioSfx.impactSoft',
  },
  {
    id: '07',
    number: 7,
    name: 'Zoom Out',
    nameAr: 'تراجع العدسة',
    slug: 'zoom-out',
    category: 'camera',
    categoryAr: 'حركات الكاميرا والعدسة',
    intensity: 'medium',
    mode: 'presentation',
    defaultDurationFrames: 14,
    minFrames: 10,
    maxFrames: 20,
    factoryName: 'zoomOutTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'hope', 'sorrow', 'awe'],
    bestForAr: 'توسيع الأفق: الابتعاد من همّ صغير أو لقطة يد قريبة لإظهار سعة الرحمة أو الكون أو العزلة.',
    bestForEn: 'Pull-back optical reveal expanding from an intimate detail to the wider truth.',
    choreographyHintAr: 'مثالي بعد closeupHands أو mediumCloseUp للدخول في wideEstablishing أو highAngleSolitude.',
    suggestedSfx: 'studioSfx.swooshShort',
  },
  {
    id: '08',
    number: 8,
    name: 'Whip Pan',
    nameAr: 'انحراف سريع',
    slug: 'whip-pan',
    category: 'camera',
    categoryAr: 'حركات الكاميرا والعدسة',
    intensity: 'dynamic',
    mode: 'presentation',
    defaultDurationFrames: 9,
    minFrames: 6,
    maxFrames: 13,
    factoryName: 'whipPanOfficialTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['comedic', 'awe', 'neutral'],
    bestForAr: 'حوار سريع بين شخصيتين (النفس والبطل)، مقارنة خاطفة، أو نقل مفاجئ عالي الطاقة.',
    bestForEn: 'High-velocity directional camera whip with streaks and subtle velocity blur.',
    choreographyHintAr: 'اتجاه RTL الافتراضي يدفع المشهد القديم يميناً لتقدّم السرد نحو اليسار (أو عكسه للرد الحواري).',
    suggestedSfx: 'studioSfx.whipPan',
  },
  {
    id: '09',
    number: 9,
    name: 'Tracking',
    nameAr: 'تتبّع سينمائي',
    slug: 'tracking',
    category: 'camera',
    categoryAr: 'حركات الكاميرا والعدسة',
    intensity: 'subtle',
    mode: 'hybrid',
    defaultDurationFrames: 16,
    minFrames: 12,
    maxFrames: 22,
    factoryName: 'trackingTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'neutral', 'hope', 'sorrow'],
    bestForAr: 'مرافقة البطل في مسير مستمر تتبدل خلفه البيئات أو الفصول دون توتر أو ضبابية.',
    bestForEn: 'Steady dignified lateral dolly slide with subtle architectural divider depth.',
    choreographyHintAr: 'حافظ على ثبات سرعة panX واتجاه المشي يمين ← يسار ليشعر المشاهد أنها لقطة متصلة واحدة.',
    suggestedSfx: 'studioSfx.swipe',
  },
  {
    id: '10',
    number: 10,
    name: 'Tilt Reveal',
    nameAr: 'إمالة عمودية',
    slug: 'tilt-reveal',
    category: 'camera',
    categoryAr: 'حركات الكاميرا والعدسة',
    intensity: 'subtle',
    mode: 'presentation',
    defaultDurationFrames: 14,
    minFrames: 10,
    maxFrames: 20,
    factoryName: 'tiltRevealTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['hope', 'serenity', 'awe', 'sorrow'],
    bestForAr: 'الدعاء ورفع البصر للسماء (tiltDirection="up") أو الخشوع والسجود والانكسار (tiltDirection="down").',
    bestForEn: 'Vertical crane tilt connecting earth and sky with pitch rotation and horizon glow.',
    choreographyHintAr: 'استفد من الارتفاع العمودي 9:16: up نحو lowAngleAwe / Skylight، وdown نحو السجود أو الأرض.',
    suggestedSfx: 'halalFoley.awakeningDawnBreeze',
  },
  {
    id: '11',
    number: 11,
    name: 'Morph',
    nameAr: 'تحوّل عضوي',
    slug: 'morph',
    category: 'material',
    categoryAr: 'الأشكال والخامات البصرية',
    intensity: 'medium',
    mode: 'hybrid',
    defaultDurationFrames: 15,
    minFrames: 11,
    maxFrames: 22,
    factoryName: 'morphTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'hope', 'sorrow'],
    bestForAr: 'تبدّل حال إلى حال (دمعة ← رحمة، بذرة ← زهرة، حجر ← نور، ضيق ← قوس محراب).',
    bestForEn: 'Fluid organic silhouette contour morphing from a focal motif into the next scene.',
    choreographyHintAr: 'اختر variant المناسب: organic أو archToCircle أو seedToBloom وضع originX/originY على الرمز.',
    suggestedSfx: 'studioSfx.waterDrop',
  },
  {
    id: '12',
    number: 12,
    name: 'Shape Wipe',
    nameAr: 'مسح هندسي',
    slug: 'shape-wipe',
    category: 'material',
    categoryAr: 'الأشكال والخامات البصرية',
    intensity: 'medium',
    mode: 'presentation',
    defaultDurationFrames: 12,
    minFrames: 8,
    maxFrames: 18,
    factoryName: 'shapeWipeTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['neutral', 'serenity', 'hope', 'comedic'],
    bestForAr: 'انتقالات أنيقة بأشكال هندسية إسلامية وتحريرية (معيّن، مثمّن، قوس، قطري، سهم).',
    bestForEn: 'Crisp editorial/Islamic geometric wipe with pixel-aligned luminous edge trace.',
    choreographyHintAr: 'الافتراضي diagonal يسحب يمين ← يسار (RTL)؛ اختر arch أو octagon للعمارة والسكينة.',
    suggestedSfx: 'studioSfx.swipe',
  },
  {
    id: '13',
    number: 13,
    name: 'Draw-On',
    nameAr: 'رسم بالفرشاة',
    slug: 'draw-on',
    category: 'material',
    categoryAr: 'الأشكال والخامات البصرية',
    intensity: 'medium',
    mode: 'presentation',
    defaultDurationFrames: 16,
    minFrames: 12,
    maxFrames: 24,
    factoryName: 'drawOnTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'hope', 'neutral'],
    bestForAr: 'الحكايات الرمزية والتأملات المرسومة بأسلوب الجواش الدافئ وبدايات الأمثال.',
    bestForEn: 'Painterly gouache brush strokes sweeping across the canvas to paint the next scene.',
    choreographyHintAr: 'ينسجم جداً مع خلفيات Matte Painterly Gouache؛ الفرشاة تسحب افتراضياً من اليمين إلى اليسار.',
    suggestedSfx: 'studioSfx.clothWhoosh',
  },
  {
    id: '14',
    number: 14,
    name: 'Paper Cut',
    nameAr: 'قصّ ورقي طبقي',
    slug: 'paper-cut',
    category: 'material',
    categoryAr: 'الأشكال والخامات البصرية',
    intensity: 'medium',
    mode: 'presentation',
    defaultDurationFrames: 14,
    minFrames: 10,
    maxFrames: 20,
    factoryName: 'paperCutTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['neutral', 'comedic', 'serenity', 'hope'],
    bestForAr: 'التشبيهات المعاصرة، الذكريات التحريرية، وكشف طبقات المعنى بأسلوب Paper-Cinema.',
    bestForEn: 'Tactile layered torn-paper strata peeling away to reveal the next illustration.',
    choreographyHintAr: 'استخدم palette بألوان متناغمة مع مزاج المشهد الجديد (برشمان/رمل/برونز أو كحلي).',
    suggestedSfx: 'studioSfx.swipe',
  },
  {
    id: '15',
    number: 15,
    name: 'Particle Transformation',
    nameAr: 'تحوّل بالذرات',
    slug: 'particle-transformation',
    category: 'material',
    categoryAr: 'الأشكال والخامات البصرية',
    intensity: 'medium',
    mode: 'presentation',
    defaultDurationFrames: 18,
    minFrames: 14,
    maxFrames: 26,
    factoryName: 'particleTransformationTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['hope', 'serenity', 'awe', 'sorrow'],
    bestForAr: 'تبدّد الدنيا هباءً، محو الذنب بالنور، تحطّم الهمّ إلى ذرات فجر، أو البعث والأثر الباقي.',
    bestForEn: 'Feathered dissolve erupting deterministic golden motes/embers along the moving seam.',
    choreographyHintAr: 'اربطه مع WorldlyIllusionsToDust أو dropBurdenRelief أو SFX تفتت الحجر/الحرير.',
    suggestedSfx: 'halalFoley.stonesDustCrumble',
  },
  {
    id: '16',
    number: 16,
    name: 'Foreground Wipe',
    nameAr: 'مسح بعنصر أمامي',
    slug: 'foreground-wipe',
    category: 'atmosphere',
    categoryAr: 'الأجواء والضوء والطبيعة',
    intensity: 'subtle',
    mode: 'presentation',
    defaultDurationFrames: 11,
    minFrames: 8,
    maxFrames: 16,
    factoryName: 'foregroundWipeTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['neutral', 'serenity', 'sorrow', 'comedic'],
    bestForAr: 'قطع سينمائي خفي طبيعي (عمود، ستارة، ظل عابر) يبدّل الزمان أو المكان بلا تكلّف.',
    bestForEn: 'Invisible filmic wipe hidden behind a close passing foreground occluder.',
    choreographyHintAr: 'اختر motif: pillar للمسجد/الشارع، curtain للغرفة، silhouette للحشد والممرات.',
    suggestedSfx: 'studioSfx.clothWhoosh',
  },
  {
    id: '17',
    number: 17,
    name: 'Day to Night',
    nameAr: 'ليل ونهار',
    slug: 'day-to-night',
    category: 'atmosphere',
    categoryAr: 'الأجواء والضوء والطبيعة',
    intensity: 'subtle',
    mode: 'presentation',
    defaultDurationFrames: 20,
    minFrames: 15,
    maxFrames: 28,
    factoryName: 'dayToNightTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'sorrow', 'hope'],
    bestForAr: 'مرور الأيام، الخلوة الليلية والقيام (dayToNight)، أو انبلاج الفجر بعد العسر (nightToDay).',
    bestForEn: 'Atmospheric twilight terminator sweep shifting between warm daylight and indigo night.',
    choreographyHintAr: 'مرّر mode="nightToDay" للانتقال من sorrow إلى hope، و"dayToNight" لدخول السكون الليلي.',
    suggestedSfx: 'halalFoley.awakeningDawnBreeze',
  },
  {
    id: '18',
    number: 18,
    name: 'Parallax',
    nameAr: 'تفاوت العمق',
    slug: 'parallax',
    category: 'atmosphere',
    categoryAr: 'الأجواء والضوء والطبيعة',
    intensity: 'medium',
    mode: 'presentation',
    defaultDurationFrames: 15,
    minFrames: 11,
    maxFrames: 22,
    factoryName: 'parallaxTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'hope', 'neutral', 'awe'],
    bestForAr: 'رحلات 2.5D العميقة والانتقال بين مشاهد معمارية/طبيعية غنية بالطبقات.',
    bestForEn: 'Multi-plane 2.5D depth slide separating background, hero, and foreground dust speeds.',
    choreographyHintAr: 'يعزّز إحساس العمق مع CinemaCameraShell وforegroundDustCount.',
    suggestedSfx: 'studioSfx.swooshShort',
  },
  {
    id: '19',
    number: 19,
    name: 'Iris',
    nameAr: 'حدقة ضوئية',
    slug: 'iris',
    category: 'atmosphere',
    categoryAr: 'الأجواء والضوء والطبيعة',
    intensity: 'subtle',
    mode: 'presentation',
    defaultDurationFrames: 14,
    minFrames: 10,
    maxFrames: 20,
    factoryName: 'irisTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'hope', 'sorrow', 'neutral'],
    bestForAr: 'التركيز على نقطة نور، قلب، فانوس، مفتاح، أو إنهاء/فتح فصل تأملي بوقار.',
    bestForEn: 'Circular optical aperture opening (or closing & reopening) around a focal point.',
    choreographyHintAr: 'استخدم mode="open" للكشف المباشر أو mode="closeOpen" لفصل زمني أعمق حول originX/Y.',
    suggestedSfx: 'studioSfx.swooshShort',
  },
  {
    id: '20',
    number: 20,
    name: 'Environmental Sweep',
    nameAr: 'موجة طبيعية',
    slug: 'environmental-sweep',
    category: 'atmosphere',
    categoryAr: 'الأجواء والضوء والطبيعة',
    intensity: 'medium',
    mode: 'presentation',
    defaultDurationFrames: 16,
    minFrames: 12,
    maxFrames: 24,
    factoryName: 'environmentalSweepTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'sorrow', 'hope', 'awe'],
    bestForAr: 'مشاهد الصحراء والريح (sandWind)، الفجر والضباب (mist)، الحزن والمطر (rain)، أو تقلّب الفصول (leaves).',
    bestForEn: 'Organic natural element (sand wind, mist, rain, leaves) sweeping across the cut.',
    choreographyHintAr: 'طابق element مع الصوت: rain مع rainStormSplash وsandWind/mist مع awakeningDawnBreeze.',
    suggestedSfx: 'halalFoley.awakeningDawnBreeze',
  },
  {
    id: '21',
    number: 21,
    name: 'Flash',
    nameAr: 'وميض نور',
    slug: 'flash',
    category: 'atmosphere',
    categoryAr: 'الأجواء والضوء والطبيعة',
    intensity: 'dynamic',
    mode: 'presentation',
    defaultDurationFrames: 10,
    minFrames: 7,
    maxFrames: 15,
    factoryName: 'flashTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['hope', 'awe', 'serenity'],
    bestForAr: 'لحظة هداية وإشراق، إدراك مفاجئ، دعاء مستجاب، أو برق تحذيري (بدون ومض مزعج).',
    bestForEn: 'Dignified luminous radial bloom (warm dawn, ivory, amber, or lightning) across the cut.',
    choreographyHintAr: 'استخدمه باعتدال (مرة واحدة بالذروة غالباً)؛ tone="warmDawn" للرحمة و"lightning" للرهبة.',
    suggestedSfx: 'halalFoley.sanctuaryDawnOpen',
  },
  {
    id: '22',
    number: 22,
    name: 'Shadow Reveal',
    nameAr: 'كشف الظل',
    slug: 'shadow-reveal',
    category: 'atmosphere',
    categoryAr: 'الأجواء والضوء والطبيعة',
    intensity: 'subtle',
    mode: 'presentation',
    defaultDurationFrames: 15,
    minFrames: 11,
    maxFrames: 22,
    factoryName: 'shadowRevealTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['sorrow', 'awe', 'serenity', 'neutral'],
    bestForAr: 'ذنوب الخلوات، الهمّ، الوسوسة، أو انقشاع الغفلة وبزوغ حافة النور من خلف الظل.',
    bestForEn: 'Diagonal feathered espresso shadow-wedge sweeping across to reveal a newly lit scene.',
    choreographyHintAr: 'يتناغم ممتازاً مع ShadowVeilCurtain وWallCastShadow.',
    suggestedSfx: 'studioSfx.clothWhoosh',
  },
  {
    id: '23',
    number: 23,
    name: 'Motion Blur',
    nameAr: 'انسياب ضبابي',
    slug: 'motion-blur',
    category: 'atmosphere',
    categoryAr: 'الأجواء والضوء والطبيعة',
    intensity: 'dynamic',
    mode: 'presentation',
    defaultDurationFrames: 10,
    minFrames: 7,
    maxFrames: 14,
    factoryName: 'motionBlurTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['awe', 'sorrow', 'comedic', 'neutral'],
    bestForAr: 'دوامة التشتّت والانشغال بالهاتف، اضطراب النفس، أو تسارع خاطف للأفكار.',
    bestForEn: 'Optical directional smear and ghost streaks conveying rush or sudden mental shift.',
    choreographyHintAr: 'اجعله قصيراً (8–11f) كي يبقى خفيفاً على العين ومناسباً لإيقاع 30fps.',
    suggestedSfx: 'studioSfx.swooshShort',
  },
  {
    id: '24',
    number: 24,
    name: 'Silhouette Fade',
    nameAr: 'تلاشي الظلال',
    slug: 'silhouette-fade',
    category: 'atmosphere',
    categoryAr: 'الأجواء والضوء والطبيعة',
    intensity: 'subtle',
    mode: 'presentation',
    defaultDurationFrames: 18,
    minFrames: 12,
    maxFrames: 26,
    factoryName: 'silhouetteFadeTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'sorrow', 'hope', 'neutral'],
    bestForAr: 'وقفة خشوع وتأمل عميقة؛ يذوب المشهد إلى ظل مضاء من الخلف دون سواد قاسٍ ميت.',
    bestForEn: 'Signature poetic fade deepening into backlit espresso silhouette and horizon halo.',
    choreographyHintAr: 'بديل شاعري راقٍ للتلاشي العادي عند الوقفات التنفسية (breathValleys) في الصوت.',
    suggestedSfx: 'halalFoley.logoSilkBloom',
  },
  {
    id: '25',
    number: 25,
    name: 'Split Screen',
    nameAr: 'انقسام الشاشة',
    slug: 'split-screen',
    category: 'editorial',
    categoryAr: 'المونتاج التحريري و3D والمطابقة',
    intensity: 'medium',
    mode: 'presentation',
    defaultDurationFrames: 18,
    minFrames: 14,
    maxFrames: 26,
    factoryName: 'splitScreenTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['neutral', 'comedic', 'awe', 'hope'],
    bestForAr: 'المقارنات الحسية (قبل/بعد، الظاهر/الباطن، الدنيا/الآخرة، فعل/نتيجة، يمين/يسار).',
    bestForEn: 'Comparative split reveal pausing briefly at 50/50 before the new scene takes over.',
    choreographyHintAr: 'في RTL يثبت «قبل/الحق» على اليمين ويدخل «بعد/التحوّل» من اليسار مع خط برونزي فاصل.',
    suggestedSfx: 'studioSfx.swipe',
  },
  {
    id: '26',
    number: 26,
    name: '3D Rotation',
    nameAr: 'دوران ثلاثي الأبعاد',
    slug: '3d-rotation',
    category: 'editorial',
    categoryAr: 'المونتاج التحريري و3D والمطابقة',
    intensity: 'dynamic',
    mode: 'presentation',
    defaultDurationFrames: 15,
    minFrames: 11,
    maxFrames: 22,
    factoryName: 'rotation3dTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['awe', 'comedic', 'neutral', 'hope'],
    bestForAr: 'كشف الوجه الآخر للحقيقة (الظاهر مقابل حقيقة القلب، اختبار الدنيا، انقلاب الموازين).',
    bestForEn: 'True perspective 3D cube-turn or card-flip with light-responsive shading.',
    choreographyHintAr: 'استخدم variant="cubeTurn" للمشاهد المعمارية و"cardFlip" لمقارنة «الوجه الآخر».',
    suggestedSfx: 'studioSfx.swipe',
  },
  {
    id: '27',
    number: 27,
    name: 'Page Flip',
    nameAr: 'تقليب صفحة عربية',
    slug: 'page-flip',
    category: 'editorial',
    categoryAr: 'المونتاج التحريري و3D والمطابقة',
    intensity: 'subtle',
    mode: 'presentation',
    defaultDurationFrames: 16,
    minFrames: 12,
    maxFrames: 24,
    factoryName: 'pageFlipTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'hope', 'neutral'],
    bestForAr: 'فتح صفحة جديدة مع الله (التوبة)، صحيفة الأعمال، قصص السلف، ومشاهد المصحف.',
    bestForEn: 'Authentic Arabic RTL book page turn pivoting around the right spine (Left -> Right).',
    choreographyHintAr: 'الكعب افتراضياً على اليمين (100% 50%) مطابقاً للمصحف العربي والكتاب العربي.',
    suggestedSfx: 'studioSfx.clothWhoosh',
  },
  {
    id: '28',
    number: 28,
    name: 'Speed Ramp',
    nameAr: 'تسارع وتباطؤ زمني',
    slug: 'speed-ramp',
    category: 'editorial',
    categoryAr: 'المونتاج التحريري و3D والمطابقة',
    intensity: 'dynamic',
    mode: 'hybrid',
    defaultDurationFrames: 12,
    minFrames: 8,
    maxFrames: 18,
    factoryName: 'speedRampTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['awe', 'comedic', 'sorrow', 'hope'],
    bestForAr: 'تسارع صخب الحياة ثم سكون مفاجئ عند الصلاة/الذكر، أو قفزة زمنية حماسية.',
    bestForEn: 'Exponential time-warp push accelerating into the cut and landing in slow stillness.',
    choreographyHintAr: 'يمكن أيضاً استخدام computeSpeedRampTime() داخل المشهد لتسريع الحركة قبل القطع.',
    suggestedSfx: 'studioSfx.shortRiser',
  },
  {
    id: '29',
    number: 29,
    name: 'Fly Through',
    nameAr: 'اختراق في العمق',
    slug: 'fly-through',
    category: 'editorial',
    categoryAr: 'المونتاج التحريري و3D والمطابقة',
    intensity: 'dynamic',
    mode: 'presentation',
    defaultDurationFrames: 13,
    minFrames: 9,
    maxFrames: 19,
    factoryName: 'flyThroughTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['awe', 'hope', 'serenity'],
    bestForAr: 'الغوص داخل شاشة هاتف، ثقب مفتاح، نافذة، نور فانوس، أو أعماق القلب والآخرة.',
    bestForEn: 'Deep 3D optical plunge through a focal portal with volumetric aperture halo.',
    choreographyHintAr: 'اضبط focalX وfocalY بدقة على مركز النافذة/الهاتف/الفانوس ليكون الاختراق مقنعاً.',
    suggestedSfx: 'studioSfx.zoomThrough',
  },
  {
    id: '30',
    number: 30,
    name: 'Graphic Match Cut',
    nameAr: 'مطابقة شكلية',
    slug: 'graphic-match-cut',
    category: 'editorial',
    categoryAr: 'المونتاج التحريري و3D والمطابقة',
    intensity: 'subtle',
    mode: 'hybrid',
    defaultDurationFrames: 10,
    minFrames: 6,
    maxFrames: 16,
    factoryName: 'graphicMatchCutTransition',
    rtlDefault: true,
    singleMount: true,
    bestMoods: ['serenity', 'hope', 'sorrow', 'awe', 'comedic', 'neutral'],
    bestForAr: 'أرقى انتقال رمزي بلا نص: ساعة ↔ شمس، هاتف ↔ باب مغلق، دمعة ↔ بذرة، قبة ↔ سجادة صلاة.',
    bestForEn: 'Shared geometric anchor glyph aligning two visual metaphors seamlessly across a cut.',
    choreographyHintAr: 'ضع العنصرين في المشهدين عند نفس (originX%, originY%) واختر motif المشترك بينهما.',
    suggestedSfx: 'studioSfx.impactSoft',
  },
] as const;

export const OFFICIAL_TRANSITIONS_BY_ID: Record<OfficialTransitionId, OfficialTransitionMeta> =
  Object.fromEntries(
    OFFICIAL_TRANSITION_CATALOG.map((item) => [item.id, item])
  ) as Record<OfficialTransitionId, OfficialTransitionMeta>;

export const OFFICIAL_TRANSITIONS_BY_SLUG: Record<OfficialTransitionSlug, OfficialTransitionMeta> =
  Object.fromEntries(
    OFFICIAL_TRANSITION_CATALOG.map((item) => [item.slug, item])
  ) as Record<OfficialTransitionSlug, OfficialTransitionMeta>;

export function getOfficialTransitionMeta(key: OfficialTransitionKey): OfficialTransitionMeta {
  if (key in OFFICIAL_TRANSITIONS_BY_ID) {
    return OFFICIAL_TRANSITIONS_BY_ID[key as OfficialTransitionId];
  }
  return OFFICIAL_TRANSITIONS_BY_SLUG[key as OfficialTransitionSlug];
}

export interface RecommendTransitionsOptions {
  intensity?: TransitionIntensity;
  category?: TransitionCategory;
  mode?: TransitionIntegrationMode;
  limit?: number;
}

/**
 * Recommends matching official transitions (`01–30`) for a clip's vocal mood,
 * optionally filtered by intensity, category, or integration mode.
 */
export function recommendTransitionsForMood(
  mood: VocalMoodLighting,
  options: RecommendTransitionsOptions = {}
): OfficialTransitionMeta[] {
  const { intensity, category, mode, limit } = options;
  const scored = OFFICIAL_TRANSITION_CATALOG.filter((item) => {
    if (intensity && item.intensity !== intensity) return false;
    if (category && item.category !== category) return false;
    if (mode && item.mode !== mode) return false;
    return item.bestMoods.includes(mood);
  }).sort((a, b) => {
    const rankA = a.bestMoods.indexOf(mood);
    const rankB = b.bestMoods.indexOf(mood);
    if (rankA !== rankB) return rankA - rankB;
    return a.number - b.number;
  });

  return typeof limit === 'number' && limit > 0 ? scored.slice(0, limit) : scored;
}
