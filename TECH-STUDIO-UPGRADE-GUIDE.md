# دليل تحديث وبناء استوديو «السينما التقنية الحيّة» (Tech Living Cinema — v7.1)
### كيف تحوّل استوديو قناتك التقنية لإنتاج فيديوهات بنفس أسلوب وجودة استوديو «سبيل» مع تكييفه بالكامل للمحتوى التقني

> **لمن هذا الدليل؟**
> هذا الدليل مكتوب لصانع محتوى تقني يمتلك استوديو فيديو (أو يعمل عبر **Remotion** ووكيل ذكاء اصطناعي برمجي مثل **Antigravity / Claude Code / Cursor**) ويريد ترقية استوديوه ليصل إلى نفس **العمق السينمائي، نعومة الحركة، الانضباط البصري، تزامن الصوت، وسرعة الرندر** التي يتميز بها معيار **«سبيل v7.1 Focused Artisan Living Cinema»** — ولكن بهوية وعناصر ومشهدية مصمَّمة خصيصاً للقنوات التقنية (البرمجة، الذكاء الاصطناعي، العتاد، الأمن السيبراني، مراجعات الأجهزة، وشرح الأنظمة).

---

## 1. ما هو سرّ «أسلوب سبيل» وكيف نكيّفه للتقنية؟

الفرق بين الفيديوهات العادية المولّدة بالكود وبين أسلوب **Focused Artisan Living Cinema (v7.1)** ليس في كثرة التأثيرات، بل في **7 ركائز هندسية وإبداعية** تعمل معاً كمنظومة واحدة:

| الركيزة | في استوديو «سبيل» الأصلي (v7.1) | النسخة المكيّفة لقناتك التقنية (`Tech Living Cinema v7.1`) |
|---|---|---|
| **الفلسفة البصرية** | سرد بصري سينمائي خالص (`Show, Don't Tell`) بلا أي نصوص على الشاشة | سرد بصري سينمائي أولاً (`95%` مشهد وتمثيل واستعارة بصرية) + خياران للنصوص (صفر نصوص بالكامل، أو بيانات تقنية جراحية فائقة الاختصار) |
| **المحرك والتقنية** | `Remotion 4` + `React/SVG` منحوت بتدرجات حجمية + خلفيات هجينة (`Hybrid Plates`) على `30fps` أصلي | نفس المحرك تماماً `30fps` أصلي، مع دعم مقاس الشورتس/الريلز (`1080×1920`) ومقاس يوتيوب العريض (`1920×1080`) |
| **نظام الكاميرا والعمق** | كاميرا `3D` بـ 3 طبقات Parallax + إضاءة أفق تتنفس مع الصوت (`RMS`) + حبيبات فيلم سريعة | نفس محرك `CinemaCameraShell` تماماً — مع تفاعل الإضاءة وتوهج الشاشات والمعالجات مع نبرة صوتك (`RMS`) |
| **الشخصية البشرية** | شخصية منحوتة بلا ملامح (`SculptedSilhouetteRig`) بـ 36 وضعية وثوب عربي موحّد بدون رداء | نفس المحرك البيوميكانيكي بـ 36+ وضعية، مع ملابس تقنية عصرية (`Smart Casual / Tech Hoodie`) أو ثوب عربي عصري حسب هوية قناتك |
| **العناصر والمجسمات** | عناصر معاصرة ومخصصة لكل جملة منطوقة، بدون تكرار قوالب، وبقاعدة `1–2` عناصر بؤرية فقط | مكتبة عناصر تقنية منحوتة (`TechCinemaProps`: معالجات، خوادم، شبكات عصبية، طرفيات تجريدية) + أشكال مخصّصة لكل فكرة تقنية |
| **الصوت والإيقاع** | سكريبت آلي يقص صمت البداية + ماسترنغ `-14.5 LUFS` + خريطة قمم وفواصل نَفَس + 47 مؤثراً واقعياً | نفس السكريبت الآلي تماماً + مؤثرات لمسية تقنية حقيقية (كيبورد ميكانيكي، نقرات، إشعارات، همهمة خوادم، انتقالات نظيفة) |
| **الفحص والرندر** | `typecheck` + تصدير لقطات QA في 15 ثانية بحزمة واحدة + رندر `30fps` سريع وفحص `ffprobe/ebur128` | نفس مسار الـ QA والرندر فائق السرعة مع قائمة مراجعة مخصّصة للمشاهد التقنية |

---

## 2. القوانين الإبداعية الخمسة الذهبية (سرّ الفخامة البصرية)

إذا أردت أن يشعر المشاهد أن فيديوهاتك التقنية «فيلم وثائقي قصير» وليس «عرض شرائح ممل»، فاجعل هذه القوانين الخمسة إلزامية في استوديوك:

### القانون 1: السرد البصري أولاً (`Show, Don't Tell`) — وسياسة النصوص التقنية
في أسلوب «سبيل»، لا توجد ترجمات سفلية أو عناوين تملأ الشاشة؛ الصوت يحمل الكلام، والشاشة تحكي المشهد. في **القناة التقنية** اختر أحد وضعين وثبّته في دستور الاستوديو:
- **الوضع أ — السينما التقنية الخالصة (`100% Zero On-Screen Text` — مطابق تماماً لـ «سبيل»):**
  - صفر نصوص، صفر ترجمات سفلية، صفر أرقام على الشاشة.
  - نوافذ الكود تُرسم كـ **أسطر ألوان Syntax تجريدية متحركة**، والسرعة تُرى عبر مقارنة مسارين متسابقين، والأمان يُرى عبر نفق مشفّر ودرع ينغلق، والذكاء الاصطناعي يُرى عبر شبكة عقد تضيء وتتصل.
  - *ممتاز للفيديوهات التقنية القصصية والتوعوية والريلز السريعة.*
- **الوضع ب — السينما التقنية بلمسة بيانات جراحية (`Surgical Micro-Metrics` — الموصى به للمراجعات والشروحات التقنية):**
  - **ممنوع منعاً باتاً:** الترجمات التلقائية السفلية (Captions/Subtitles)، الفقرات الطويلة، قوائم النقاط (Bullet Lists)، والعناوين المزدحمة.
  - **المسموح به فقط عند الضرورة التقنية:** **عنصر نصي/رقمي واحد شديد الاختصار كحد أقصى في اللقطة** ومندمج عضوياً داخل المشهد (مثل رقم مقارنة `4x` أو `12ms`، أو اسم أداة/أمر قصير مثل `git rebase` داخل نافذة Terminal مضيئة)، مع بقاء **95% من الكادر سرداً بصرياً خالصاً**.

### القانون 2: أشكال مخصّصة لكل مشهد — ومنع تكرار القوالب (`Zero Cookie-Cutter Recycling`)
- **أكبر خطأ يفسد جودة فيديوهات الكود:** وضع نفس «أيقونة اللابتوب + الشريحة + الترس + السحابة» في كل فيديو وكل مشهد!
- **القاعدة الذهبية:** كل جملة تقنية يقولها المتحدث يجب أن تولّد **استعارة بصرية مخصّصة لها وحدها**:
  - عند الحديث عن **تسرّب الذاكرة (Memory Leak)**: خزان زجاجي مقسّم يمتلئ تدريجياً بكتل مضيئة حتى تتشقق جدرانه، وليس مجرد كلمة RAM!
  - عند الحديث عن **توازي المعالجة (GPU vs CPU)**: بوابة واحدة يزدحم أمامها طابور ضوئي مقابل 16 مساراً متوازياً تنساب فيها الحزم بسلاسة!
  - عند الحديث عن **تضخيم السياق في الذكاء الاصطناعي**: عدسة بصرية تتسع حلقاتها وتضيء خيوط ربط بين العقد البعيدة!
- لا تستدعِ مكونات المكتبة المشتركة (`GlowingSmartphone`، `ServerRackVault`...) إلا عندما يذكر النص ذلك الشيء صراحةً.

### القانون 3: قاعدة التركيز والبساطة (`Rule of 1–2 Focal Elements`)
- كل مشهد يخدم **فكرة تقنية واحدة واضحة لا غير**.
- لا تحشُ الكادر بـ 5 أو 6 عناصر تتنافس على عين المشاهد. اكتفِ بـ **عنصر إلى عنصرين بؤريين فقط** (مثلاً: الشخصية أمام مكتب العمل + عنصر استعاري واحد فوق الشاشة)، واترك **فراغاً سينمائياً مريحاً (`Negative Space`)** يبرز الإضاءة والعمق.

### القانون 4: التناسب الواقعي الصارم للأحجام (`Realistic Proportions`)
مقارنةً بشخصية بشرية بحجم `scale ~ 2.0`:
- الهاتف في اليد: **`scale 0.72 – 0.85`** (حجم هاتف حقيقي في الكف، وليس بحجم آيباد!).
- اللابتوب والشاشة على المكتب: متناسب مع عرض الأكتاف وارتفاع المرفقين، ومرتكز فعلياً على سطح المكتب لا يطفو في الهواء.
- الأيقونات والشارات العائمة فوق الأجهزة: صغيرة ومنضبطة (`0.38 – 0.58`) ولا تغطي وجه أو رأس الشخصية أبداً.
- **في اللقطات القريبة المنفردة (Macro Solo Shot):** فقط عندما تغيب الشخصية، يمكن تكبير المعالج أو الهاتف أو المعمارية إلى مركز الكادر (`scale 0.90 – 1.20`).

### القانون 5: خطّاف الفريم صفر (`Frame-0 Action Hook`) وإيقاع اللقطات
- **الفريم `0` يبدأ في منتصف الحركة فوراً** (صفر شاشة سوداء، صفر Fade-in بطيء، وبداية الصوت خلال `<= 0.05s`).
- غيّر **زاوية وحجم اللقطة كل `3 إلى 6` ثوانٍ** بالتناوب بين 5 أنواع لقطات:
  1. لقطة قريبة جداً للتفاصيل (Macro على معالج/شاشة/كود).
  2. لقطة متوسطة للشخصية وهي تعمل أو تتفاعل مع الجهاز.
  3. لقطة مقارنة بصرية (Split-Screen أو قبل/بعد).
  4. لقطة واسعة لمعمارية النظام أو البيئة (غرفة خوادم / مكتب ليلي / فضاء شبكي).
  5. لقطة POV من منظور المستخدم أو فوق الكتف.

---

## 3. المعمارية التقنية وهيكلة الاستوديو (`Architecture`)

### 3.1 الأدوات والحزم المطلوبة
- **Node.js `20+`** و**FFmpeg `6.1+`** (مثبّت في مسار النظام `PATH`).
- **Remotion 4** (نفس الحزم الخفيفة بدون تضخم):
  ```json
  {
    "dependencies": {
      "@remotion/cli": "^4.0.543",
      "@remotion/transitions": "^4.0.543",
      "lucide-react": "^1.72.0",
      "react": "^18.2.0",
      "react-dom": "^18.2.0",
      "remotion": "^4.0.0"
    }
  }
  ```
- **الـ Skills الموصى بإضافتها للوكيل الذكي في استوديوك:**
  - `remotion-best-practices` + `remotion-markup` + `remotion-render` (من `remotion-dev/skills`).
  - `ffmpeg-skill` (لمعالجة الصوت والـ `ffprobe` والـ `ebur128`).
  - `motion-effects` + `reel-export` + `sound-effects` (لإتقان فيزياء الواجهات والمؤثرات الصوتية).

### 3.2 هيكلة المجلدات القياسية (العزل الصارم لكل فيديو)
لا تخلط ملفات الفيديوهات ببعضها أبداً؛ اعزل كل حلقة/فيديو داخل `<slug>` مستقل:

```text
Tech-Studio/
├── GEMINI.md                          # التعليمات الدائمة للوكيل (أو CLAUDE.md حسب الأداة)
├── .agent/
│   └── rules/
│       └── motion.md                  # دستور الإخراج التقني السينمائي (v7.1 Tech Edition)
├── 00_inbox/                          # ضع هنا ملف الصوت الخام (VO) لأي فيديو جديد
├── 01_archive/                        # أرشيف الصوتيات بعد اكتمال الإنتاج
└── remotion/
    ├── package.json
    ├── remotion.config.ts             # إعدادات التصدير السريع على 30fps
    ├── out/                           # الفيديوهات النهائية الجاهزة للنشر (.mp4)
    ├── scripts/
    │   ├── prepare-audio.mjs          # ماسترنغ الصوت + خريطة القمم والفواصل + الفرشة الجوية
    │   └── fast-qa-stills.mjs         # تصدير 6-8 لقطات فحص في ~15 ثانية بحزمة واحدة
    ├── public/
    │   ├── shared/
    │   │   ├── channel-logo.png       # شعار قناتك التقنية (PNG شفاف بدقة عالية)
    │   │   └── cinema-grain-256.png   # نسيج حبيبات فيلم مسبق الخبز (256x256 سريع جداً)
    │   ├── sfx/
    │   │   ├── tech/                  # مؤثرات تقنية واقعية CC0 (كيبورد، خوادم، إشعارات، كهرباء)
    │   │   └── studio/                # انتقالات ونقرات وصدمات سينمائية CC0
    │   └── inputs/<slug>/             # ملفات هذا الفيديو فقط
    │       ├── voiceover.wav          # الصوت الماستر (-14.5 LUFS)
    │       ├── bg/bg-01..03.jpg       # 2 إلى 3 خلفيات هجينة فقط (بلا بشر ولا نصوص)
    │       └── sfx/atmosphere-bed.wav # الفرشة الجوية المولّدة بطول الفيديو
    └── src/
        ├── index.ts
        ├── Root.tsx                   # تسجيل كل فيديو كـ <Composition /> مستقل
        ├── shared/                    # المحرك السينمائي المشترك
        │   ├── index.ts
        │   ├── brandTheme.ts          # الألوان التقنية، المقاسات، فيزياء الـ Spring، ومسارات الصوت
        │   ├── CinemaCameraShell.tsx  # كاميرا 3D + 3 طبقات Parallax + تفاعل RMS + حبيبات فيلم
        │   ├── ParticleField.tsx      # ذرات ضوئية / غبار بصري ناعم
        │   ├── SculptedSilhouetteRig.tsx  # محرك الشخصية المنحوتة (بملابس تقنية أو ثوب عصري)
        │   ├── ContemporaryLifeProps.tsx  # عناصر الحياة المعاصرة (مكتب، هاتف، نافذة، باب، كرسي)
        │   ├── TechCinemaProps.tsx    # مكتبة العناصر التقنية المنحوتة (معالج، خادم، كود، شبكة...)
        │   ├── StudioTransitions.tsx  # 6 انتقالات سينمائية سريعة
        │   ├── TopCornerSignature.tsx # الشعار العلوي الآمن + خيط التقدم النحيف
        │   └── SnappyStingOutro.tsx   # خاتمة الشعار الخاطفة (1.50 ثانية)
        └── projects/<slug>/
            ├── config.ts              # التوقيتات، مسار الصوت والخلفيات، ودالة قراءة RMS
            ├── audioEnvelope.json     # يولَّد تلقائياً من prepare-audio.mjs
            ├── Main.tsx               # تجميع المشاهد + TransitionSeries + جدول الـ SFX
            └── scenes/
                ├── Scene01....tsx
                └── Scene0N....tsx
```

### 3.3 دعم المقاسين: الشورتس/الريلز (`9:16`) واليوتيوب (`16:9`)
لأن القنوات التقنية تنشر غالباً فيديوهات طولية (Shorts / Reels) وأفقية (YouTube)، أضف إعدادَين في `brandTheme.ts` مع الإبقاء على **`30fps` كمعيار أصلي**:

```ts
export const FORMAT_PRESETS = {
  vertical: { width: 1080, height: 1920, fps: 30, safeTop: 136 }, // Shorts / Reels / TikTok
  landscape: { width: 1920, height: 1080, fps: 30, safeTop: 52 }, // YouTube 16:9
} as const;
```

### 3.4 إعدادات التصدير السريع (`remotion/remotion.config.ts`)
هذا الإعداد هو أحد أسرار سرعة الرندر في الاستوديو بدون التضحية بالجودة (بدلاً من PNG البطيء، نستخدم `jpeg` بجودة `92` مع `angle` وتوازي `4`):

```ts
import fs from 'node:fs';
import path from 'node:path';
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
Config.setConcurrency(4);
Config.setChromiumOpenGlRenderer('angle');

// كشف تلقائي لمتصفح Chrome لتجنّب إعادة التحميل البطيئة
const chromeCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
];
const detected = chromeCandidates.find((p) => fs.existsSync(p));
if (detected) {
  Config.setBrowserExecutable(detected);
  Config.setChromeMode('chrome-for-testing');
}
```

---

## 4. الهوية البصرية وألوان «السينما التقنية الراقية» (`brandTheme.ts`)

سرّ فخامة أسلوب «سبيل» هو أن ألوانه **داكنة دافئة ومتزنة سينمائياً** وليست ألوان نيون فاقعة مؤذية للعين. في قناتك التقنية، تجنّب أسلوب «الهاكر الأخضر الفاقع» أو «السايبربانك المشتّت»، واختر إحدى هذه الباليتات السينمائية الثلاث وثبّتها في `brandTheme.ts`:

### الخيار 1: `Obsidian & Precision Cyan/Amber` (الأقرب لأسلوب Apple / Linear / MKBHD) — **موصى به**
- **الخلفية الداكنة:** `#0B0E14` (Obsidian Deep) و`#131823` (Surface)
- **اللون الرئيسي (Primary):** `#38BDF8` (Precision Cyan) أو `#60A5FA` (Electric Ice)
- **لون التباين الدافئ (Accent):** `#F5B971` (Warm Silicon Gold / Amber — يكسر برودة الأزرق ويعطي فخامة سينمائية!)
- **ألوان الحالات القصصية (`storyAccents`):**
  - نجاح / تسريع / أمان: `#34D399` (Emerald Signal)
  - تحذير / خطأ / ثغرة / عنق زجاجة: `#FF5E62` (Alert Crimson)
  - ذكاء اصطناعي / استدلال: `#A78BFA` (Neural Violet)
  - توهج الشاشة: `#64B5FF` (Screen Blue)

### الخيار 2: `Warm Graphite & Copper` (الأقرب روحياً لفخامة «سبيل» مع طابع عتاد/هندسة راقٍ)
- **الخلفية:** `#111215` (Carbon Graphite) و`#1A1C21`
- **الرئيسي:** `#D48C59` (Anodized Copper) مع `#7DD3FC` (Cooling Ice)

### الخيار 3: `Studio Light Mode` (للقطات الشرح المشرق والانفراجات التقنية)
- **الخلفية الفاتحة:** `#F4F6F9` (Lab Ceramic White) مع نص/أشكال `#111622` ولمسة `#2563EB`.

> **فيزياء الحركة المعتمدة (`BRAND_THEME.physics`):**
> لا تستخدم حركة خطية ميتة (`linear`) للعناصر! اعتمد فيزياء النوابض الثلاثة نفسها:
> - `defaultSpring`: `{ damping: 15, stiffness: 110, mass: 0.85 }` (متزن وسلس)
> - `snappySpring`: `{ damping: 12, stiffness: 165, mass: 0.78 }` (للواجهات والقفزات التقنية السريعة)
> - `gentleSpring`: `{ damping: 20, stiffness: 80, mass: 1.05 }` (للكاميرا والتحولات الهادئة)

---

## 5. بناء وتحديث المحرك البصري المشترك (`src/shared/`)

هذه هي المكونات الستة التي تصنع الفارق البصري الحقيقي. انسخ معماريتها وطوّرها لقناتك التقنية كالتالي:

### 5.1 محرك الكاميرا والعمق ثلاثي الطبقات (`CinemaCameraShell.tsx`)
هذا المكون هو العمود الفقري لكل مشهد. اجعله يدير تلقائياً **7 طبقات متراكبة**:
1. **طبقة السماء والتدرج الجوي (Sky Gradient):** تحدد مزاج اللقطة (`obsidian`, `cyberDeep`, `alertCrimson`, `labLight`).
2. **لوحة البيئة الهجينة (`bgImage` بـ Parallax `0.24x`):**
   - **قاعدة الـ 2–3 خلفيات فقط لكل فيديو:** ولّد بالذكاء الاصطناعي **2 إلى 3 صور خلفيات فائقة الجودة فقط** (مثلاً: مكتب مطوّر ليلي بإضاءة سينمائية، ممر خوادم عميق بضباب ناعم، مختبر تقني نظيف مشرق) بشرط **صفر بشر، صفر وجوه، صفر نصوص أو حروف عشوائية** داخل الصورة!
   - أعد توظيفها عبر المشاهد بتغيير زاوية الكاميرا (`zoom 0.90 ↔ 1.55`, `panX/panY`) وطبقة التلوين (`moodTint`).
3. **التوهج التفاعلي مع الصوت (`Audio-Reactive Horizon Glow`):**
   - دائرة ضوء حجمية ناعمة خلف البؤرة يتغير حجمها وشدتها لحظياً بقيمة `rms` من `audioEnvelope.json` (`scale = 0.96 + rms * 0.15`)، مع خيار أشعة ضوئية (`showLightShafts`) أو شبكة هندسية تقنية خافتة جداً.
4. **طبقة الخلفية العميقة (`background` بـ Parallax `0.32x`)** + **`ParticleField`** (ذرات ضوئية ناعمة قليلة العدد `12–28` تضيف حياة دون ضوضاء).
5. **مسرح البطل والمنتصف (`midground` بـ Parallax `1.0x`):** يتحرك بكامل كوريغرافيا الكاميرا (`zoom`, `panX/Y`, `tiltX/Y`, `rotateDeg`, `shakeX/Y`, وتنفس كاميرا يدوي خفيف `breathT`).
6. **طبقة المقدمة المعزولة (`foreground` بـ Parallax `1.55x` + ضبابية عدسة CSS `blur(3.5px)`):** مثل حافة شاشة، كابل قريب، أو إطار عدسة يمر أمام الكاميرا ليمنح عمقاً بصرياً ثلاثي الأبعاد.
7. **طبقة الـ Vignette + حبيبات الفيلم السريعة (`cinema-grain-256.png`):**
   - **تحذير أداء مهم جداً:** لا تستخدم `<feGaussianBlur>` أو `<feTurbulence>` داخل SVG إطلاقاً لأنها تبطئ الرندر بنسبة 30–50%! استبدلها دائماً بـ `radialGradient` / `linearGradient` متعددة التوقفات، وبصورة `cinema-grain-256.png` متحركة الإحداثيات (`18–24` خطوة بالثانية).

### 5.2 محرك الشخصية البشرية المنحوتة (`SculptedSilhouetteRig.tsx` — النسخة التقنية)
أحد أكثر ما يميز فيديوهات «سبيل» هو وجود **شخصية بشرية أنيقة بلا ملامح (Aniconic / Faceless)** تُمثّل الموقف الإنساني بوضوح فوري دون الحاجة للتصوير الحقيقي أو الكرتون المبتذل:
- **حافظ على الهندسة البيوميكانيكية نفسها:**
  - حساب المفاصل الكامل (`computeV3Joints`) + **الارتكاز الأرضي التلقائي** (`groundY - probe.lowestY`) حتى لا تطفو قدما الشخصية أو تغوصان في الأرض!
  - انتقال الوضعيات بتتابع عضوي (`lerpV3Pose`) حيث يسبق الجذعُ حركةَ الذراعين والرأس بجزء من الثانية لمنع الحركة الآلية الجامدة.
  - تمرير **`timeSec={localSec}`** مباشرةً (مستقل تماماً عن عدد الفريمات).
  - **ممنوع نهائياً:** أي رداء متطاير (Cape) أو مفاصل دائرية مرئية داخل الجسم.
- **التكييف الخاص بقناتك التقنية (`garmentMode`):**
  - أضف نمط ملابس تقني موحّد وأنيق يناسب قناتك:
    - `'techHoodie'` / `'smartCasual'`: سترة تقنية مينيمال بياقة مرتبة وأكمام كاملة وبنطال متناسق بظلال قماش حجمية وتوهّج حواف (`rimHighlight`) يعكس لون الشاشة أمامه!
    - أو `'thobe'`: إذا أردت تميّزاً عربياً فريداً (مقدّم تقني بثوب عربي عصري بألوان `charcoal` / `slate` / `midnight`).
  - أضف إلى الوضعيات المعاصرة (`deskWork`, `phoneScrollSit`, `phoneScrollStand`, `seatedChair`, `headInHands`, `walkingWithPhone`) **6 وضعيات تقنية جديدة**:
    - `codingDeepFocus` (انحناءة تركيز أمام الكيبورد والشاشتين)
    - `presentingHolo` (وقفة تقديم تشير بيد مفتوحة نحو مجسم تقني عائم)
    - `eurekaMoment` (رفع الرأس واليد عند اكتشاف الحل البرمجي)
    - `serverInspect` (الوقوف جانباً لتفحّص رف خوادم أو لوحة نظام)
    - `unboxingInspect` (حمل جهاز بيدين والنظر إليه بتركيز)
    - `overwhelmedAlerts` (التراجع قليلاً مع رفع الكفّين أمام سيل إشعارات/أخطاء)

### 5.3 مكتبة العناصر التقنية المنحوتة (`TechCinemaProps.tsx` + `ContemporaryLifeProps.tsx`)
استبقِ من `ContemporaryLifeProps.tsx` العناصر المعاصرة الجاهزة:
- `GlowingSmartphone` (هاتف يضيء وجه الشخصية بمخروط ضوئي أزرق/أحمر مع شاشة تجريدية متحركة).
- `ModernWorkDesk` (مكتب عمل + لابتوب مضيء + كوب قهوة يتصاعد منه بخار + مصباح مكتب).
- `ModernWindowBlinds`، `LockedRoomDoor`، `ModernSeatingFurniture`، `NotificationSwarm`.

وأنشئ ملفاً جديداً باسم **`src/shared/TechCinemaProps.tsx`** (بنفس أسلوب النحت الحجمي بدون `<feGaussianBlur>` وبخاصية `timeSec`) يضم الأدوات التقنية الأساسية — **تُستخدم فقط عندما يطلبها السكريبت**:
1. **`SculptedMicrochip`**: شريحة معالج/AI بسطح سيليكوني عاكس، أرجل ذهبية، ومسارات بيانات تنبض متزامنة مع `rms`.
2. **`ServerRackVault`**: وحدة خوادم بعمق منظوري، مؤشرات حالة LED خضراء/حمراء، وتيارات تبريد.
3. **`LivingNeuralMesh`**: شبكة عقد عصبية متصلة بخيوط ضوئية تسري فيها نبضات استدلال (`inference pulses`).
4. **`AbstractCodeTerminal`**: نافذة محرر كود/طرفية بكتل Syntax ملونة تكتب وتتمرر بانسيابية (ومجال اختياري لسطر أمر قصير في الوضع ب).
5. **`EncryptedDataTunnel`**: أنبوب نقل بيانات مع حزم مضيئة ودرع/قفل تشفير ينفتح أو ينغلق بسلاسة.
6. **`HardwareStackExploded`**: طبقات عتاد متراكبة (شاشة ← معالج ← بطارية ← هيكل) تتباعد بتأثير ثلاثي الأبعاد عند الشرح.
7. **`LatencySpeedMeter`**: عداد/مسار مقارنة أداء يوضّح الفرق بين البطء (`bottleneck`) والسرعة الفائقة بصرياً.

### 5.4 الانتقالات السينمائية الـ 6 (`StudioTransitions.tsx`)
استخدم `@remotion/transitions` (`TransitionSeries`) مع الانتقالات الـ 6 السريعة (مدة الانتقال **`10–12` فريم** فقط على `30fps` = `0.33–0.40s`، مربوطة تماماً بـ `breathValleys`):
- `whipPanTransition`: سحب كاميرا سريع بخطوط سرعة (ممتاز للانتقال بين مشكلة وحلّها).
- `sliceTransition`: انقسام حاد للشاشة بخط ضوئي (ممتاز للمقارنات التقنية).
- `glitchTearTransition`: تمزّق رقمي Chromatic سريع (مثالي للأخطاء البرمجية، الثغرات، أو التحولات التقنية الصادمة).
- `zoomThroughTransition`: غوص بالكاميرا داخل معالج أو شاشة للانتقال إلى «داخل النظام»!
- `staggerTransition`: شرائح ستائرية متتابعة (ممتاز للانتقال بين طبقات معمارية).
- `maskRevealTransition`: كشف دائري/ماسي ناعم (ممتاز للانتقال إلى الخاتمة).

> **معادلة حساب طول الفيديو في `TransitionSeries` (احفظها دائماً لمنع أي انزياح صوتي):**
> $$\text{TotalFrames} = \sum \text{SceneDurations} - \sum \text{TransitionDurations}$$

### 5.5 الهوية العلوية والخاتمة الخاطفة (`TopCornerSignature.tsx` + `SnappyStingOutro.tsx`)
- **`TopCornerSignature`**: يعرض شعار قناتك التقنية فقط في الزاوية العلوية (`top={136}` للعمودي ليتجاوز واجهة Reels/Shorts، أو `top={52}` للأفقي) + خيط تقدّم رفيع جداً (`height: 3px`)، ويتلاشى تلقائياً قبل الخاتمة.
- **`SnappyStingOutro`**: خاتمة خاطفة مدتها **`1.50` ثانية (`45` فريم على `30fps`)** — حلقتان هندسيتان دوّارتان + ومضة ضوئية تعبر شعار قناتك + مؤثر `impactSoft` و`ding` — وتنتهي فوراً قبل أن يملّ المشاهد ويغادر (ما يرفع معدل الإكمال `Retention`!).

---

## 6. خط أنابيب الصوت والـ Foley وهندسة الإيقاع (`prepare-audio.mjs`)

**نصف الإحساس السينمائي في الفيديوهات يأتي من الصوت والتزامن!**
لا تضع ملف الصوت الخام في Remotion مباشرة أبداً. ابنِ في استوديوك سكريبت **`remotion/scripts/prepare-audio.mjs`** ليقوم بـ 4 مهام آلية في ~4 ثوانٍ عند كل فيديو جديد:

```powershell
node scripts/prepare-audio.mjs "../00_inbox/my-tech-video.mp3" tech-ai-agents --drops=14.2,36.8
```

ماذا يفعل السكريبت تلقائياً؟
1. **قصّ صمت البداية تلقائياً (`silencedetect`):** يزيل أي فراغ صامت في أول التسجيل ليبقى `~0.02s` فقط، فيبدأ صوتك مع الفريم صفر مباشرة!
2. **فلتر تنظيف + ماسترنغ EBU R128 من مرحلتين (`loudnorm`):**
   - `highpass=f=75` لإزالة همهمة المايك المنخفضة.
   - قياس ثم ضبط خطي دقيق على **`I=-14.5 LUFS`**، **`TP=-1.5 dBFS`**، **`LRA=9`**، بصيغة `48kHz stereo PCM WAV`.
3. **توليد خريطة الإخراج الصوتي `audioEnvelope.json` على `30fps`:**
   - `values`: شدة الصوت (`0..1`) لكل فريم (لتغذية توهج المعالجات والكاميرا والضوء!).
   - `breathValleys`: ثواني فواصل النَّفَس (`>= 0.16s` هدوء) — **تُقفل عندها جميع انتقالات المشاهد بدقة `< 50ms`** فلا ينقطع كلامك في منتصف كلمة أبداً!
   - `emphasisPeaks`: قمم التوكيد الصوتي (`>= 0.72 RMS`) — **تُربط بها لحظات الصدمات البصرية وتفجير الأرقام أو تحوّل المشهد!**
   - `energyWindows`: تصنيف الإيقاع كل ثانيتين (`quiet` | `narrative` | `climax`).
4. **توليد فرشة جوية متطابقة الطول (`atmosphere-bed.wav`) مع `Silence Drops`:**
   - فرشة هواء/عمق استوديو هادئة وخالية من الضوضاء (أو موسيقى اختيارية منخفضة جداً)، تنخفض فجأة لمدة `0.24s` قبل لحظات الكشف التقني الكبرى (`--drops=t1,t2`) لتمنح وقعاً درامياً قوياً!

### هندسة المؤثرات الصوتية التقنية (`Tech Foley & Studio SFX`)
أنشئ مجلدين في `remotion/public/sfx/` بملفات `WAV` مجانية (`CC0 / Public Domain`):
- **`sfx/tech/` (أصوات واقعية تقنية):**
  - كتابة كيبورد ميكانيكي (`mechanical-keyboard.wav`)
  - نقرة زر/ماوس دقيقة (`switch-click.wav`, `mouse-click.wav`)
  - إشعار وتمرير هاتف (`phone-notify.wav`, `phone-scroll.wav`)
  - همهمة خوادم/مكيف غرفة تقنية (`server-hum-subtle.wav`)
  - تشغيل طاقة/معالج (`power-up-pulse.wav`)
  - خطأ نظام/تشويش خفيف (`error-glitch.wav`)
  - رنين زجاجي ناعم عند الحل (`glass-chime.wav`)
- **`sfx/studio/` (انتقالات وصدمات):**
  - `whip-pan.wav`, `slice-chop.wav`, `zoom-through.wav`, `glitch-trans.wav`, `swoosh-short.wav`, `short-riser.wav`, `impact-hit.wav`, `impact-soft.wav`, `pop.wav`, `tick.wav`, `ding.wav`.

> **قاعدة المزج الحرجة (`Headroom Rule`):**
> - الصوت الرئيسي (Voiceover): `volume={0.96}`
> - الفرشة الجوية (`atmosphereBed`): `volume={0.08 – 0.11}`
> - كل مؤثر Foley/SFX: **`volume={0.09 – 0.17}` فقط!** (حتى يبقى الصوت البشري واضحاً تماماً ولا يتجاوز المزج النهائي `True Peak <= -1.5 dBFS`).
> - *ملاحظة:* إذا أرادت قناتك الالتزام بصوتيات **حلال 100% بدون معازف** مثل «سبيل»، فإن الاعتماد على الـ Foley التقني الواقعي + الفرشة الهوائية النقية يمنح الفيديوهات التقنية طابعاً فائق النقاء والاحترافية يشبه إعلانات شركات التقنية الكبرى!

---

## 7. نظام الفحص البصري السريع والرندر (`Fast QA & 30fps Export`)

لا ترندر الفيديو كاملاً قبل فحصه! استخدم نفس مسار التحقق السريع الذي يختصر الوقت من 10 دقائق إلى ثوانٍ:

1. **فحص TypeScript (~3 ثوانٍ):**
   ```powershell
   npm.cmd run typecheck
   ```
2. **تصدير لقطات QA بحزمة واحدة (`fast-qa-stills.mjs` — ~15 ثانية):**
   بدلاً من تشغيل `remotion still` لكل فريم على حدة (وهو بطيء جداً)، استخدم سكريبت `fast-qa-stills.mjs` الذي يقوم بـ `bundle()` مرة واحدة ويفتح متصفح Chromium واحد ليصدّر 6–8 لقطات حاسمة (الفريم `0` + ذروة كل مشهد + الخاتمة):
   ```powershell
   node scripts/fast-qa-stills.mjs <slug> "./qa-stills/<slug>" 0,180,450,820,1200,1550
   ```
3. **قائمة التحقق البصري (Tech Visual QA Checklist) — راجع الصور بعينك أو عبر الوكيل:**
   - [ ] الفريم `0` حي ومليء بالحركة فوراً (لا شاشة سوداء).
   - [ ] التزام تام بسياسة النصوص (صفر ترجمات، لا تداخل نصوص، ولا حروف مشوّهة في الخلفيات).
   - [ ] التناسب الواقعي للأحجام (الهاتف واللابتوب والعناصر منطقية مقارنةً بالشخصية).
   - [ ] لا ازدحام بصري (1–2 عناصر بؤرية فقط + فراغ سينمائي مريح).
   - [ ] الشخصية والكرسي والمكتب مرتكزة على الأرضية (`groundY`) بلا طفو ولا قصّ عند الحواف.
   - [ ] شعار القناة العلوي داخل المنطقة الآمنة (`top=136` في العمودي) ولا يصطدم بأي عنصر.
4. **الرندر السريع على `30fps`:**
   ```powershell
   cd remotion
   npx remotion render src/index.ts <slug> out/<slug>.mp4 --timeout=90000
   ```
5. **فحص الجودة التقنية بعد التصدير (`ffprobe` + `ebur128`):**
   ```powershell
   # التحقق من الدقة والفريمات ونظام الألوان (30fps, yuv420p)
   ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,pix_fmt -of default=nw=1 out/<slug>.mp4

   # التحقق من علو الصوت (-14.5 LUFS و True Peak <= -1.5 dBFS)
   ffmpeg -hide_banner -i out/<slug>.mp4 -af ebur128=peak=true -f null -
   ```

---

## 8. الملفات الجاهزة للنسخ واللصق في استوديو صديقك (دستور الوكيل الذكي)

أقوى ما في استوديو «سبيل» هو أن الوكيل الذكي يقرأ التعليمات تلقائياً عند كل طلب جديد، فبمجرد أن تضع له ملفاً صوتياً يقوم بالإخراج الكامل بنفس المستوى.
انسخ هذين الملفين وعدّل اسم قناتك وألوانك:

### 8.1 ملف `GEMINI.md` (أو `CLAUDE.md` في جذر الاستوديو)

```markdown
# استوديو «[اسم قناتك التقنية]» — التعليمات الدائمة لإنتاج الفيديو (v7.1 Tech Living Cinema — 30fps Native)

عند طلب إنتاج أو تعديل أي فيديو تقني في مساحة العمل هذه — حتى لو أُرفق ملف صوتي فقط — يجب الالتزام تلقائياً بمعيار **Tech Living Cinema v7.1** الموثّق في `.agent/rules/motion.md`:

1. **العزل والانضباط:** اعزل كل فيديو داخل `remotion/src/projects/<slug>/` و`remotion/public/inputs/<slug>/` دون تعديل المشاريع السابقة أو تثبيت حزم npm جديدة بدون إذن صريح.
2. **السرد البصري أولاً (`Show, Don't Tell`):**
   - يُمنع منعاً باتاً وضع ترجمات سفلية (Subtitles/Captions) أو فقرات نصية أو قوائم نقطية على الشاشة.
   - [اختر خيارك: إما «100% Zero On-Screen Text» بلا أي نصوص نهائياً، أو «Surgical Micro-Metrics» بالسماح بمؤشر رقمي/تقني واحد شديد الاختصار فقط عند الضرورة القصوى داخل مشهد بصري متكامل].
   - الخلفيات المولّدة يجب أن تكون خالية 100% من البشر والوجوه والنصوص.
3. **الشخصية التقنية المنحوتة (`SculptedSilhouetteRig`):**
   - استخدم الشخصية المنحوتة بلا ملامح بملابس `[techHoodie / smartCasual / thobe]` متناسقة بدون أي رداء متطاير (Cape) أو مفاصل داخلية مرئية، مع الارتكاز الأرضي التلقائي `groundY` والوضعيات الـ 36+ المتنوعة.
4. **أشكال مخصّصة لكل مشهد + قاعدة الـ 1–2 عناصر + التناسب الواقعي:**
   - ابتكر لكل مشهد استعارة بصرية تقنية مخصّصة من منطوق الكلام (ممنوع تدوير نفس الأيقونات واللابتوب في كل مشهد!).
   - حافظ على 1–2 عناصر بؤرية فقط مع فراغ سينمائي واضح.
   - التزم بالتناسب الواقعي للأحجام (الهاتف `0.72–0.85` مقارنةً بشخصية `2.0`) واستخدم تدرجات SVG ناعمة بدون `<feGaussianBlur>`.
5. **المعيار الرسمي `30fps` + خط أنابيب الصوت الآلي:**
   - جهّز الصوت دائماً عبر `node remotion/scripts/prepare-audio.mjs "<audio>" <slug> --drops=t1,t2` لتوليد صوت `-14.5 LUFS` وخريطة `audioEnvelope.json` (30fps) وفرشة جوية.
   - اربط انتقالات المشاهد (`10–12f`) بفواصل النفس `breathValleys`، والتحولات البصرية بقمم التوكيد `emphasisPeaks`.
   - امزج مؤثرات الـ Foley التقنية والانتقالات بأحجام متوازنة (`0.09–0.17`).
6. **الفحص السريع والرندر:**
   - خطّاف الفريم-0 بدون شاشة سوداء + `<TopCornerSignature />` + `<SnappyStingOutro />` (`45f`).
   - نفّذ `npm.cmd run typecheck` ثم `node remotion/scripts/fast-qa-stills.mjs <slug> ...` وافحص اللقطات بصرياً قبل الرندر النهائي على `30fps` والتحقق عبر `ffprobe` و`ebur128`.
```

### 8.2 ملف `.agent/rules/motion.md` (دستور الإخراج التفصيلي)

```markdown
# Tech Living Cinema Studio Constitution — v7.1 (30fps Native)

## Core Creative Direction
Translate every spoken tech concept into a vivid, cinema-grade animated short film using
Remotion 4, hybrid AI environment plates (0 people, 0 faces, 0 text), 3-plane optical parallax,
aniconic biomechanical character acting, bespoke sculpted tech metaphors, and tactile sound design.

## Hard Laws
1. **Show, Don't Tell:** Zero captions/subtitles, zero bullet walls, zero text in AI plates.
   (Mode: Pure Zero Text OR Surgical Single Micro-Metric only when strictly required by a benchmark/command.)
2. **Bespoke Visuals Per Scene:** Invent custom volumetric SVG metaphors born from each spoken
   tech concept. Never spam generic laptop/gear/cloud stickers across unrelated scenes.
3. **Rule of 1–2 Focal Elements:** One unmistakable idea per shot + generous negative space.
4. **Strict Proportions (vs Hero scale ~2.0):** Handheld phone `0.72–0.85`, micro-badges `0.38–0.55`,
   grounded desk/furniture contact via auto-grounding solver (`groundY - probe.lowestY`).
5. **Performance & Craft:** Use smooth multi-stop SVG radial/linear gradients; ZERO `<feGaussianBlur>`
   or `<feTurbulence>` inside SVG. Use pre-baked `cinema-grain-256.png`. Reuse 2–3 plates per video.
6. **30fps Native & Audio Sync:** `fps: 30`, `outroFrames: 45` (`1.50s`), transitions `10–12f` locked
   to `breathValleys`, key reveals synced to `emphasisPeaks`, voice onset `<= 0.05s`, Frame-0 live action.
7. **Audio Mastering:** Voice `-14.5 LUFS`, `True Peak <= -1.5 dBFS`, foley/SFX cues at `0.09–0.17`,
   `atmosphereBed` at `0.08–0.11`.
8. **QA Before Render:** `tsc --noEmit` -> single-bundle `fast-qa-stills.mjs` visual inspection ->
   `30fps` H.264 `yuv420p` export -> verify with `ffprobe` and `ebur128`.
```

---

## 9. خطة التحديث العملية خطوة بخطوة (تُنفَّذ في جلسة واحدة!)

اتبع هذه الخطوات الـ 7 بالترتيب لترقية استوديوك الحالي إلى معيار **Tech Living Cinema v7.1**:

1. **حدّد هويتك التقنية (10 دقائق):** اختر باليت الألوان، مقاس القناة الافتراضي (`9:16` أو `16:9`)، نمط الشخصية (`smartCasual` / `techHoodie` أو `thobe`)، وسياسة النصوص (`Zero Text` أو `Surgical Micro-Metrics`)، وجهّز شعار قناتك الشفاف `channel-logo.png`.
2. **أضف ملفات الدستور:** ضع `GEMINI.md` (أو `CLAUDE.md`) و`.agent/rules/motion.md` في جذر الاستوديو.
3. **حدّث إعدادات Remotion إلى `30fps` السريع:** انسخ إعدادات `remotion.config.ts` وتأكد من وجود `@remotion/transitions`.
4. **أضف سكريبتَي الأتمتة:** أنشئ `scripts/prepare-audio.mjs` (مع FFmpeg) و`scripts/fast-qa-stills.mjs` لتسريع الصوت والـ QA بعشرة أضعاف.
5. **ابنِ/حدّث المحرك المشترك (`src/shared/`):**
   - `brandTheme.ts` (ألوانك التقنية + مسارات الـ SFX)
   - `CinemaCameraShell.tsx` + `ParticleField.tsx` + `cinema-grain-256.png`
   - `SculptedSilhouetteRig.tsx` (بملابسك التقنية المختارة)
   - `StudioTransitions.tsx` (الـ 6 انتقالات)
   - `ContemporaryLifeProps.tsx` + `TechCinemaProps.tsx`
   - `TopCornerSignature.tsx` + `SnappyStingOutro.tsx`
6. **جهّز حزمة المؤثرات الصوتية (`public/sfx/`):** حمّل 25–45 مؤثراً مجانياً (`CC0`) من Freesound/Pixabay/Mixkit بصيغة WAV (كيبورد، نقرات، إشعارات، انتقالات، صدمات، أجواء) وسجّلها في `brandTheme.ts`.
7. **اختبر الاستوديو بفيديو تجريبي مدته 30–45 ثانية:** ضع ملفاً صوتياً تقنياً في `00_inbox/`، شغّل خط الإنتاج الكامل من `prepare-audio.mjs` إلى `fast-qa-stills.mjs` ثم الرندر، وراجع الجودة قبل اعتماد القالب رسمياً!

---

## 10. برومبت جاهز: أعطِه للوكيل الذكي مع هذا الملف ليحدّث استوديوك تلقائياً!

إذا كنت تستخدم **Antigravity** أو **Claude Code** أو **Cursor** داخل مجلد استوديوك الحالي، فما عليك إلا وضع هذا الملف (`TECH-STUDIO-UPGRADE-GUIDE.md`) في مجلد مشروعك ثم لصق هذا الأمر للوكيل:

> ```text
> اقرأ ملف TECH-STUDIO-UPGRADE-GUIDE.md بالكامل، ثم افحص بنية استوديو الفيديو الحالي لديّ.
> أريدك أن تضع خطة واضحة وتقوم بترقية الاستوديو بالكامل إلى معيار Tech Living Cinema v7.1 الموصوف في الدليل وفق اختياراتي التالية:
> - اسم القناة التقنية: [اكتب اسم قناتك]
> - المقاس الافتراضي: [9:16 عمودي / 16:9 أفقي / كلاهما]
> - سياسة النصوص: [Zero Text بالكامل / Surgical Micro-Metrics]
> - باليت الألوان المفضلة: [Obsidian Cyan & Amber / Warm Graphite & Copper / ألواني الخاصة: ...]
> - أسلوب الشخصية المنحوتة: [techHoodie / smartCasual / thobe عصري]
> - أسلوب الصوت: [حلال بدون معازف Foley + فرشة هوائية فقط / مع خلفية سينث هادئة جداً]
>
> ابدأ بإنشاء/تحديث:
> 1. ملفات الدستور (GEMINI.md أو CLAUDE.md و .agent/rules/motion.md).
> 2. إعدادات remotion.config.ts على 30fps السريع.
> 3. سكريبتي scripts/prepare-audio.mjs و scripts/fast-qa-stills.mjs.
> 4. المحرك المشترك src/shared/ (brandTheme, CinemaCameraShell, ParticleField, SculptedSilhouetteRig, StudioTransitions, ContemporaryLifeProps, TechCinemaProps, TopCornerSignature, SnappyStingOutro).
> 5. تحقق عبر tsc --noEmit من خلو كل المكونات من أي أخطاء قبل الانتهاء.
> ```

---
*صُمِّم هذا الدليل استناداً إلى المعمارية الفعلية لمعيار **Sabeel Studio v7.1 (Focused Artisan Living Cinema — 30fps Native)** ومكيّف هندسياً وإبداعياً لإنتاج فيديوهات تقنية عالية الجودة.*
