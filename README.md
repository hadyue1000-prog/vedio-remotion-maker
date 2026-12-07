# استوديو «سبيل» لإنتاج الفيديوهات — `v10.0 Pure Visual Expressive Cinema (30fps Native)`

مساحة العمل مهيّأة لإنتاج فيديوهات **YouTube Shorts** لقناة **«سبيل»** (`1080×1920`, `30fps`) عبر **Remotion 4 + React/SVG 2.5D** وفق **معيار سبيل v10.0** الموثّق في [`GEMINI.md`](GEMINI.md) و[`.agent/rules/motion.md`](.agent/rules/motion.md) ودليل الابتكار [`.agent/rules/storytelling-playbooks.md`](.agent/rules/storytelling-playbooks.md).

> **ثوابت القناة:** سرد بصري تعبيري خالص **`100%` بلا نصوص أو ترجمات** · شخصيات **`100%` بلا ملامح أو وجوه** · صوتيات **`100%` حلال بلا آلات موسيقية** · محرك `Remotion / SVG 2.5D` أصلي *(تجربة `Veo` في `sabeel-hukm-almusiqa` مؤرشفة كتجربة فقط)*.

---

## 📁 هيكل المحرك المشترك (`remotion/src/shared/`)

- **`brandTheme.ts`**: باليتة الألوان، `STUDIO_DEFAULTS` (`30fps`، `fastOutroFrames: 30`، مناطق الأمان `safeZones`)، إضاءات المزاج المتزامنة مع نبرة الصوت (`MOOD_LIGHTING_PRESETS`: `serenity` / `sorrow` / `awe` / `hope` / `comedic` / `neutral`)، توحيد الأسلوب (`VISUAL_STYLE_TOKENS`: `Flat Minimal Luminous`)، والتناسب الحجمي المرجعي بالرأس (`getProportionalPropScale`).
- **`CameraChoreography.ts` + `CinemaCameraShell.tsx`**: كاميرا 3D ثلاثية الطبقات (`Parallax`) + إضاءة متزامنة مع المزاج والصوت (`RMS`) + محرك `computePatternInterruptCamera()` (`Slow Zoom-in` + `Quick Punch-in` + `Vignette` ديناميكي).
- **`SculptedSilhouetteRig.tsx`**: محرك الشخصية العربية المنحوتة بلا ملامح (ثوب عربي ثابت ومرفوع قليلاً `steadyThobe`، `50+` وضعية في `V3_POSES`، `4` زوايا رؤية `'side' | 'threeQuarter' | 'front' | 'back'`، التفات الرأس `headYaw`، وظلال `<SoftGroundShadow />` ناعمة سريعة).
- **`MotionPhysics.ts`**: `computeWalkLocomotion()` (مشي قصير الخطوات مربوط بالمسافة بلا تزلج مع كشف العوائق)، `computeDepthWalk()` (مشي في العمق `2.5D` نحو الكاميرا أو نحو الأفق)، `computeBallisticArc()` و`computeGravityDrop()`، `computeSmoothPivot()`، `buildSujoodToStandingPose()` و`buildKneelToStandingPose()`، وطبقات العمق `STAGE_Z_LAYERS`.
- **`VisualMetaphors.tsx` + `LivingArtisanProps.tsx` + `ContemporaryLifeProps.tsx`**: مكتبات الاستعارات والعناصر التعبيرية المنسجمة مع هوية «سبيل».
- **`StudioTransitions.tsx`**: انتقالات المشاهد المبنية فوق `@remotion/transitions`.
- **`TopCornerSignature.tsx` + `SnappyStingOutro.tsx`**: العلامة المائية النظيفة لشعار «سبيل» أعلى اليمين + الخاتمة الخاطفة (`1.00s` = `30f` متداخلة مع نهاية المشهد) بصوت `sfx/halal/logo-silk-bloom.wav` (يُمنع `ding.wav`).
- **`KineticTypography.tsx`** *(مؤرشف للمشاريع القديمة فقط — ممنوع استخدامه في فيديوهات `v10.0` الجديدة)*.

---

## 🛠️ السكربتات (`remotion/scripts/`)

- **`browser-detect.mjs`**: اكتشاف ديناميكي عابر للأنظمة لمتصفح Chrome / `chrome-headless-shell` (يدعم `SABEEL_CHROME_PATH` بلا مسارات صلبة) + عزل `publicDir` تلقائياً (`junction` على Windows / `symlink` على POSIX) لتفادي نسخ مئات الميجابايتات من الأرشيف.
- **`prepare-v4-audio.mjs`**: قص صمت البداية + ماسترنغ EBU R128 ثنائي التمرير (`-14.5 LUFS`, `TP=-1.5 dBFS`) + توليد `audioEnvelope.json` (`30fps` مع `breathValleys`, `suggestedSceneCuts`, `emphasisPeaks`) + فرشة جوية حلال `halal-atmosphere-bed.wav`.
- **`fast-qa-stills.mjs`**: تصدير سريع للقطات QA بحزمة واحدة معزولة.
- **`export-sabeel.mjs`**: أمر التصدير القياسي الموحّد (`30fps` + عزل تلقائي + تطبيع `yuv420p / bt709 / tv / +faststart` + فحص `ffprobe` و`ebur128`).

---

## 🚀 أوامر الإنتاج السريع (`v10.0 — 30fps Native`)

```powershell
# 1. تجهيز الصوت واستخراج خريطة الوقفات والقمم والفرشة الجوية الحلال
Set-Location "d:\Sabeel Studio\remotion"
node scripts/prepare-v4-audio.mjs "d:\Sabeel Studio\00_inbox\<file>.mp3" <slug> --drops=15.0,32.5

# 2. فحص TypeScript + لقطات QA سريعة بحزمة معزولة
npm.cmd run typecheck
node scripts/fast-qa-stills.mjs <slug> "<qa-dir>" 0,90,300,600,900

# 3. التصدير النهائي القياسي وفحص البث التلقائي (ffprobe + ebur128)
npm.cmd run export -- <slug>

# معاينة تفاعلية في Remotion Studio
npm.cmd run dev
```
