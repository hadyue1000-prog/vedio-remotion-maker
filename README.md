# 🎬 Expressive Cinema Studio (`Remotion 4 + Pure Code 2.5D Engine`)

> **استوديو إنتاج فيديوهات سينمائية تعبيرية بالكود 100% — مرن بالكامل لأي قناة أو صانع محتوى!**
>
> **A 100% Code-Built 2.5D Expressive Motion-Cinema Video Studio powered by Remotion 4 — customizable in 60 seconds for ANY YouTube / Shorts / Reels / TikTok channel.**

ارفع شعار قناتك، اختر نوع محتواك (مواعظ إسلامية، قصص درامية، تطوير ذات، أعمال ومال، تقنية وعلوم، تاريخ، تعليم، أو محتوى مخصّص)، وحدّد ألوانك ولغتك واتجاه السرد (`RTL` / `LTR`) وأبعاد الفيديو (`9:16` / `16:9` / `1:1` / `4:5`) — وسيتكيّف المحرك بالكامل (العلامة المائية، الخاتمة، المولّد، المدقّق، حزمة النشر، وتعليمات الذكاء الاصطناعي) مع هوية قناتك تلقائياً!

---

## ⚡ البداية السريعة في 3 خطوات (`Quick Start`)

### المتطلبات (`Prerequisites`)
- **Node.js 20+**
- **FFmpeg & FFprobe** (للمونتاج الصوتي EBU R128 والتصدير القياسي)
- **Google Chrome / Edge / Chromium** (يُكتشف تلقائياً عبر `browser-detect.mjs` أو عبر متغير `STUDIO_CHROME_PATH`)

### 1) استنساخ المشروع وتثبيت الحزم
```bash
git clone https://github.com/hadyue1000-prog/vedio-remotion-maker.git
cd vedio-remotion-maker/remotion
npm install
```

### 2) تخصيص قناتك (رفع الشعار + تحديد نوع المحتوى + الألوان)

#### الطريقة الأولى — الواجهة البصرية التفاعلية في المتصفح (موصى بها ✨)
```bash
npm run setup:ui
```
تفتح تلقائياً لوحة تحكّم محلية على `http://127.0.0.1:4173` (تدعم العربية والإنجليزية) تتيح لك:
- **سحب وإفلات شعار قناتك** (`PNG` / `SVG` / `WEBP` / `JPG`) مع معاينة حيّة فورية للشعار على العلامة المائية والخاتمة!
- اختيار **نوع المحتوى** من بين **8 قوالب جاهزة** أو كتابة نوع محتوى مخصّص.
- اختيار **اللغة والاتجاه (`RTL` / `LTR`)** و**أبعاد الفيديو (`9:16` · `16:9` · `1:1` · `4:5`)**.
- ضبط **ألوان الهوية**، أسلوب الشخصيات، سياسة النصوص (`صفر نصوص` أو `نصوص مسموحة`)، والسياسة الصوتية (`حلال بلا موسيقى` / `أجواء ومؤثرات` / `مفتوحة`).
- إنشاء أول مشروع حلقة مباشرةً من الواجهة!

#### الطريقة الثانية — عبر الطرفية (`CLI Wizard`) أو بأمر واحد
```bash
# معالج تفاعلي خطوة بخطوة
npm run setup

# أو بسطر واحد مباشر (مناسب للأتمتة والسكربتات)
npm run setup -- \
  --name="آفاق" --name-en="Afaq" --slug-prefix="afaq" \
  --logo="../my-logo.png" \
  --type=tech-science \
  --lang=ar --dir=rtl --ratio=9:16 \
  --primary="#38BDF8" --text=allow --audio=free
```
> يمكن أيضاً تعديل الملف الموحّد [`remotion/studio.config.json`](remotion/studio.config.json) يدوياً (مع دعم الإكمال التلقائي عبر [`studio.config.schema.json`](remotion/studio.config.schema.json)).
> وللاطلاع على القوالب أو الإعدادات الحالية:
> ```bash
> npm run setup -- --list-types
> npm run setup -- --show
> npm run setup -- --reset
> ```

### 3) إنشاء ومعاينة وتصدير أول فيديو
```bash
# 1. إنشاء مشروع جديد معزول بهوية قناتك
npm run new -- mychannel-ep01 --title="عنوان الحلقة" --speaker="اسم المتحدث"

# 2. (اختياري) تجهيز الصوت الخام من مجلد 00_inbox/ وتوليد audioEnvelope.json والفرشة الصوتية
node scripts/prepare-v4-audio.mjs "../00_inbox/audio.mp3" mychannel-ep01 --clean

# 3. المعاينة التفاعلية في Remotion Studio
npm run dev

# 4. الفحص الآلي (السياسات + الأنواع + اختبارات المحرك + لقطات مناطق الأمان)
npm run lint:policy -- mychannel-ep01
npm run typecheck && npm run test:physics
node scripts/fast-qa-stills.mjs mychannel-ep01 "./out/qa-ep01" 0,90,300 --safezones

# 5. التصدير النهائي القياسي + حزمة النشر الجاهزة (cover.png + publish.md)
npm run export -- mychannel-ep01 --pack
```

---

## 🎯 قوالب أنواع المحتوى المدعومة (`Content Type Presets`)

| المعرّف (`--type`) | نوع المحتوى | الطابع والألوان الافتراضية | سياسة النصوص | السياسة الصوتية |
|---|---|---|---|---|
| `islamic-reflections` | 🕌 مواعظ وتأملات إسلامية *(الافتراضي — «سبيل»)* | إسبرسو وبرونز دافئ (`#BA855E`) · ثوب عربي بلا ملامح | صفر نصوص | حلال 100% بلا موسيقى |
| `storytelling-drama` | 🎬 قصص وحكايات درامية | أردوازي داكن وعنبري (`#D4945A`) | صفر نصوص | أجواء ومؤثرات |
| `self-development` | 🌱 تطوير الذات والعادات والنفسية | زمردي وعاجي (`#3FA885`) | مسموحة | أجواء ومؤثرات |
| `business-finance` | 📈 ريادة الأعمال والمال والإنتاجية | كحلي ليلي وذهبي (`#D9A441`) | مسموحة | مفتوحة |
| `tech-science` | ⚡ تقنية وعلوم وذكاء اصطناعي | أوبسيديان وأزرق سماوي (`#38BDF8`) | مسموحة | مفتوحة |
| `history-documentary` | 🏛️ تاريخ وسير ووثائقيات | رقّ تاريخي وتيراكوتا (`#C47A53`) | صفر نصوص | أجواء ومؤثرات |
| `education-tips` | 🎓 محتوى تعليمي ونصائح سريعة | نيلي وبنفسجي هادئ (`#818CF8`) | مسموحة | مفتوحة |
| `custom` | ✨ محتوى مخصّص | تحكّم كامل بكل الإعدادات والوصف | حسب اختيارك | حسب اختيارك |

### أبعاد الفيديو المدعومة (`Aspect Ratios`)
- **`9:16`** (`1080×1920`) — YouTube Shorts, Instagram Reels, TikTok
- **`16:9`** (`1920×1080`) — YouTube Landscape, Web, LinkedIn
- **`1:1`** (`1080×1080`) — Square Social Posts
- **`4:5`** (`1080×1350`) — Instagram / Facebook Portrait Feed

---

## 🤖 تكامل تلقائي مع وكلاء الذكاء الاصطناعي (`AI Agent Ready`)

عند حفظ إعدادات قناتك عبر `npm run setup:ui` أو `npm run setup`، يقوم الاستوديو تلقائياً بتحديث:
1. [`remotion/studio.config.json`](remotion/studio.config.json) — مصدر الحقيقة البرمجي لكل المكوّنات والسكربتات.
2. [`.agent/rules/channel-profile.md`](.agent/rules/channel-profile.md) — ملف بروفايل مقروء تلقائياً من قِبل أدوات الذكاء الاصطناعي (**Antigravity · Claude Code · Cursor · Gemini CLI**) ليعرف الوكيل فوراً اسم قناتك، شعارك، نوع محتواك، لغتك واتجاهك، أسلوب الشخصيات، وسياسات النصوص والصوت قبل كتابة أي مشهد!

---

## 🧱 قدرات المحرك المشترك (`remotion/src/shared/`)

- **`studioConfig.ts` + `brandTheme.ts`**: تحميل ديناميكي لهوية القناة (`STUDIO_CONFIG`, `BRAND_THEME`, `CONTENT_TYPE_PRESETS`, `ASPECT_RATIO_PRESETS`, `getVisualFlow('rtl'|'ltr')`, `hexToRgba`) + `MOOD_LIGHTING_PRESETS` (`serenity` / `sorrow` / `awe` / `hope` / `comedic` / `neutral`).
- **`CinemaCameraShell.tsx` + `CameraChoreography.ts`**: كاميرا ثلاثية الطبقات (`True 2.5D Stage-Lock Parallax`: `0.32×` / `1.00×` / `1.55×`) + `SHOT_PRESETS` + `transitionBetweenShots()` + `computePatternInterruptCamera()`.
- **`SculptedSilhouetteRig.tsx` + `rig/`**: محرك شخصيات بلا ملامح بـ **`58` وضعية** (`V3_POSES`)، **`12` إيماءة يد**، **4 زوايا رؤية** (`side | threeQuarter | front | back`)، اتجاه رأس خماسي الطبقات (`SculptedAniconicHead`)، ووضعيات جلوس وانحناء ناعمة بمنحنيات بيزيه مستمرة.
- **`CharacterEmotionAura.tsx`**: نظام المشاعر الرسمي للشخصيات بلا ملامح (`11` حالة انفعالية: `anger`, `indignation`, `sadness`, `weeping`, `awe`, `surprise`, `joy`, `doubt`, `earnest`, `stress`, `serenity`) تتبع قمة الرأس تلقائياً.
- **`MotionPhysics.ts`**: مشي قصير الخطوات بلا تزلج (`computeWalkLocomotion`) مع تفادي العوائق، مشي في العمق (`computeDepthWalk` بإسقاط `1/z`)، فيزياء القذف والجاذبية (`computeBallisticArc` / `computeGravityDrop`)، والتمثيل الدقيق (`applyMicroActing`).
- **`StudioTransitions.tsx` + `transitions/`**: **الكتالوج الرسمي لـ `30` انتقالاً سينمائياً (`01–30`)** أحادية التركيب (`1× mount`) وداعمة للـ `RTL` و`LTR` مع أصوات انتقالات مسموعة بلا نقرات (`buildTransitionSfxCues` + `<FadedSfxTrack />`) — راجع [`.agent/rules/transitions-catalog.md`](.agent/rules/transitions-catalog.md).
- **`TopCornerSignature.tsx` + `SnappyStingOutro.tsx`**: علامة مائية نظيفة وخاتمة سينمائية (`luminous-float` / `overlay` / `full`) تتلوّن وتتجه وتعرض شعار قناتك تلقائياً من `studio.config.json`.
- **`VisualMetaphors.tsx` + `LivingArtisanProps.tsx` + `SacredMetaphors.tsx` + `ContemporaryLifeProps.tsx`**: مكتبات غنية من العناصر والاستعارات البصرية المبنية بالكود 100%.

---

## 🛠️ السكربتات والأوامر (`remotion/scripts/`)

| الأمر (`cd remotion`) | الوظيفة |
|---|---|
| `npm run setup:ui` | فتح الواجهة البصرية لإعداد القناة ورفع الشعار والمعاينة الحيّة |
| `npm run setup` | معالج إعداد القناة عبر الطرفية (يدعم الوضع التفاعلي والـ Flags) |
| `npm run new -- <slug>` | إنشاء مشروع فيديو معزول ومطابق لهوية قناتك وتسجيله في `Root.tsx` |
| `npm run audio:prep` | تنظيف الصوت وماسترنغ EBU R128 (`-14.5 LUFS`) وتوليد `audioEnvelope.json` والفرشة الصوتية |
| `npm run dev` | تشغيل Remotion Studio للمعاينة التفاعلية |
| `npm run lint:policy -- <slug>` | فحص السياسات والالتزام بقواعد القناة ونظافة الكود |
| `npm run typecheck` | فحص TypeScript الصارم |
| `npm run test:physics` | تشغيل اختبارات الوحدة للفيزياء والكاميرا والانتقالات وإعدادات القناة |
| `npm run qa:stills` | استخراج لقطات QA سريعة مع خيار `--safezones` |
| `npm run export -- <slug> --pack` | تصدير MP4 قياسي (`H.264 BT.709`, `alimiter`, `AAC 192k`) + حزمة النشر (`cover.png` + `publish.md`) |
| `npm run archive -- <slug>` | أرشفة ملفات الوسائط الثقيلة مع إبقاء الكود سليماً |

---

## 📂 هيكل المستودع (`Repository Structure`)

```text
├── remotion/
│   ├── studio.config.json          # ⚙️ إعدادات قناتك الفعّالة (الشعار، النوع، الألوان، اللغة، الأبعاد)
│   ├── studio.config.schema.json   # مخطط التحقق والإكمال التلقائي
│   ├── studio.config.example.json  # مثال جاهز لقناة مخصّصة
│   ├── public/
│   │   ├── brand/                  # 🖼️ شعار قناتك المرفوع يُحفظ هنا تلقائياً
│   │   ├── shared/                 # خامة الحبوب السينمائية + الشعار الافتراضي
│   │   ├── sfx/                    # مكتبة المؤثرات الصوتية الحلال والاستوديو (CC0)
│   │   └── inputs/<slug>/          # ملفات صوت كل حلقة (مستبعدة من Git)
│   ├── scripts/                    # سكربتات الإعداد والإنشاء والصوت والفحص والتصدير
│   └── src/
│       ├── shared/                 # محرك الـ 2.5D المشترك (شخصيات، كاميرا، انتقالات، مشاعر، صوت)
│       ├── projects/               # مشاريع الحلقات المعزولة (تشمل أمثلة حيّة جاهزة)
│       └── Root.tsx                # سجل التكوينات
├── .agent/rules/                   # قواعد الإخراج والابتكار والكتالوج + channel-profile.md التلقائي
├── 00_inbox/                       # ضع ملفات الصوت الخام هنا قبل audio:prep
└── GEMINI.md                       # التعليمات الدائمة لوكيل الإخراج الذكي
```

> **ملاحظة حول الأمثلة المرفقة:** يحتوي مجلد `remotion/src/projects/` على مشاريع حقيقية من إنتاج قناة «سبيل» كمرجع تطبيقي حيّ (مثل `sabeel-law-sahaba-jibrila` و`sabeel-annahu-yarak-v10` و`sabeel-la-tanzuru-arbab` و`sabeel-arbaa-mahabis` و`sabeel-abu-aziza`)، ويمكنك البدء بقناتك فوراً دون تعديلها أو حذفها.

---

## 📱 التشغيل على هاتف أندرويد (`Antigravity ARM64` — أوفلاين 100% + حفظ تلقائي كل 180 فريم)

الاستوديو يعمل بنفس المجلد مباشرةً على الهاتف عبر جسر `scripts/android-runtime.mjs` + `scripts/run-tool.mjs` (يستفيد تلقائياً من محرك `Remotion 4.0` المشترك في `$PREFIX/opt/remotion-engine` و`Chromium ARM64` و`FFmpeg` دون المساس بـ `node_modules` اللابتوب):

```bash
export PATH="/data/user/0/com.agy/files/usr/bin:$PATH"
cd "/storage/emulated/0/Sabeel Studio/remotion"

npm run new -- <slug> --title="<عنوان>" --speaker="<المتحدث>" --mood=serenity
node scripts/prepare-v4-audio.mjs "../00_inbox/<file>.mp3" <slug> --mood=serenity --clean --drops=15.0,32.5
npm run lint:policy -- <slug>
npm run typecheck && npm run test:physics
npm run qa:stills -- <slug> "<qa-dir>" 0,90,300,600 --safezones
npm run publish:pack -- <slug>   # يجهّز publish.md (يوتيوب/فيسبوك/تيك توك بدون غلاف) قبل الرندر الأوفلاين

# --- بعد هذه النقطة كل شيء جاهز أوفلاين 100% (يمكن إطفاء الإنترنت!) ---
npm run export -- <slug>         # عدّاد فريمات لحظي (Frame X / TOTAL) · نواتان معزولتان (2x) · حفظ تلقائي كل 180 فريم
npm run export:bg -- <slug>      # أو تشغيل مستقل في الخلفية مع إشعار أندرويد محلي أوفلاين (agy-notify)
npm run export:status -- <slug>  # فحص لحظي للفريمات المحفوظة وحالة الرندر
```
