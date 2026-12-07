# استوديو «سبيل» لإنتاج الفيديوهات — نظام العمل القياسي (`v8.0 Minimalist Cinematic — 30fps Native`)

مساحة العمل مهيّأة لإنتاج فيديوهات **YouTube Shorts** لقناة **«سبيل»** (`1080×1920`, `30fps`) عبر **Remotion** وفق **معيار سبيل v8.0 (`Minimalist Cinematic`)** الموثّق في [`GEMINI.md`](GEMINI.md) و[`.agent/rules/motion.md`](.agent/rules/motion.md).

---

## 📁 هيكل المحرك المشترك (`remotion/src/shared/`)

- **`brandTheme.ts`**: الألوان، `STUDIO_DEFAULTS` (`30fps`، `fastOutroFrames: 30`، مناطق الأمان `safeZones`، الخط العربي `'Dubai'`)، باليتات الإضاءة المتزامنة مع نبرة الصوت (`MOOD_LIGHTING_PRESETS`: `serenity` / `sorrow` / `awe` / `hope` / `comedic` / `neutral`)، توحيد الأسلوب (`VISUAL_STYLE_TOKENS`: `Flat Minimal Luminous`)، والتناسب الحجمي المرجعي بالرأس (`getProportionalPropScale`).
- **`KineticTypography.tsx`**:
  - `<HookTitleBanner />`: عنوان خطاف قصير (`3–5` كلمات مشكّلة) في الثلث العلوي الآمن لأول ثانيتين.
  - `<KineticKeywordOverlay />`: كلمات مفتاحية متزامنة مع ذروات الصوت (`emphasisPeaks`) فقط.
  - `<WatermarkTypography />`: نص خلفي خفيف وشفاف لعمق بصري في المشاهد الدرامية.
- **`CameraChoreography.ts` + `CinemaCameraShell.tsx`**:
  - كاميرا 3D ثلاثية الطبقات (`Parallax`) + إضاءة متزامنة مع نبرة الصوت (`moodPreset`) + محرك كسر الرتابة `computePatternInterruptCamera()` (لا ثبات > `3` ثوانٍ، `Slow Zoom-in` للتأمل، و`Quick Punch-in` مع `Vignette` ديناميكي للصدمة والرهبة والقفلات الكوميدية).
- **`SculptedSilhouetteRig.tsx`**:
  - شخصية الثوب العربي الموحّد بلا ملامح (42 وضعية مطابقة للحدث منها التشهد بيدين على الفخذين، الدعاء، السجود، والتفات الرأس الواضح `headYaw`).
  - دعم زوايا الكاميرا المكانية **`viewAngle`: `'side' | 'threeQuarter' | 'front'`** لوضوح الاتجاهات (يمين/يسار، أمام/خلف).
  - **`<SoftGroundShadow />`**: ظل أرضي ناعم بتدرج دائري وتمويه (`Soft Radial Gradient + Gaussian Blur`) يتأثر بلون وشدة إضاءة المشهد بدلاً من الدائرة السوداء الحادة.
- **`MotionPhysics.ts`**:
  - `computeWalkLocomotion()`: دورة مشي مربوطة بالمسافة لمنع التزلج (`No Sliding`) مع ارتداد عمودي `3%–5%` ومنع اختراق العوائق والجدران.
  - `computeBallisticArc()` و`computeGravityDrop()`: مسارات مقوسة + تسارع جاذبية (`Ease-in`) + ارتداد واقعي خفيف.
  - `computeSmoothPivot()` + `STAGE_Z_LAYERS`: منع الانتقال المفاجئ وضبط ترتيب العمق.
- **`TopCornerSignature.tsx` + `SnappyStingOutro.tsx`**:
  - علامة مائية نظيفة وصغيرة لشعار «سبيل» في **أعلى اليمين** من الإطار الأول.
  - خاتمة خاطفة **ثانية واحدة (`30f`)** متداخلة مع آخر كلمة (`mode="overlay"`), بحاوية واسعة (`overflow: 'visible'`) تمنع قص التوهج الذهبي نهائياً، مع صوت سلس 100% حلال (`sfx/halal/logo-silk-bloom.wav`).

---

## 🚀 أوامر الإنتاج السريع (v8.0 — 30fps Native)

```powershell
# 1. تجهيز الصوت واستخراج خريطة القمم وفواصل النفس والفرشة الجوية الحلال
cd "d:\Sabeel Studio\remotion"
node scripts/prepare-v4-audio.mjs "d:\Sabeel Studio\00_inbox\<file>.mp3" <slug> --drops=15.0,32.5

# 2. فحص TypeScript + لقطات QA سريعة بحزمة واحدة (~15 ثانية)
npm.cmd run typecheck
node scripts/fast-qa-stills.mjs <slug> "<qa-dir>" 0,90,300,600,900

# 3. الرندرة النهائية السريعة على 30fps
.\node_modules\.bin\remotion.cmd render src/index.ts <slug> out/<slug>.mp4 --timeout=90000
```
