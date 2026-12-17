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
- **`StudioTransitions.tsx` + `transitions/`**: **الكتالوج الرسمي المعتمد لـ `30` انتقالاً سينمائياً (`01–30`)** أحادية التركيب (`1× mount`) وداعمة لـ `RTL` افتراضياً فوق `@remotion/transitions` (انظر [`.agent/rules/transitions-catalog.md`](.agent/rules/transitions-catalog.md)) مع `OFFICIAL_TRANSITION_CATALOG` و`createOfficialTransition()` و`recommendTransitionsForMood()`.
- **`TopCornerSignature.tsx` + `SnappyStingOutro.tsx`**: العلامة المائية النظيفة لشعار «سبيل» أعلى اليمين + الخاتمة الخاطفة (`1.00s` = `30f` متداخلة مع نهاية المشهد) بصوت `sfx/halal/logo-silk-bloom.wav` (يُمنع `ding.wav`).
- **`KineticTypography.tsx`** *(مؤرشف للمشاريع القديمة فقط — ممنوع استخدامه في فيديوهات `v10.0` الجديدة)*.

---

## 🛠️ السكربتات (`remotion/scripts/`)

- **`new-project.mjs` (`npm run new -- <slug>`):** مولّد مشروع `v10.0` نظيف ومعزول (يشمل `storyboard.md`, `source.json` لتوثيق المتحدث والحقوق، `config.ts`, `Main.tsx`, `Scene01Opening.tsx` وتسجيل تلقائي في `Root.tsx`).
- **`prepare-v4-audio.mjs` (`npm run audio:prep`):** قص صمت البداية (يدعم تأخير MP3 السالب) + خيار `--clean` لتنظيف تسجيلات المساجد + ماسترنغ EBU R128 (`-14.5 LUFS`) + `audioEnvelope.json` (`30fps`) + فرشة جوية حلال بلا طقطقة (`raised-cosine --drops`) وبـ `sub-bass` أحادي الطور (`--mood=serenity|sorrow|awe|hope|night|warm`).
- **`lint-policy.mjs` (`npm run lint:policy -- <slug>`):** مدقّق برمجي صارم يمنع النصوص، الملامح، `ding.wav`، `showCloak/showScarf`، و`id` الثابت داخل SVG.
- **`test-physics.mjs` (`npm run test:physics`):** اختبارات وحدة فورية بلا حزم إضافية (`node:test`) للفيزياء، الكاميرا، `1/z`، اتجاه الرأس، والصوت.
- **`fast-qa-stills.mjs` (`npm run qa:stills`):** لقطات QA سريعة بحزمة **أحادية المشروع** (`createSingleProjectEntry`) + خيار **`--safezones`** لرسم مناطق أمان Shorts / Reels / TikTok.
- **`export-sabeel.mjs` (`npm run export -- <slug>`):** التصدير القياسي (`30fps`، وسيط `CRF 12`، تمريرة بث نهائية بـ `scale bt709/tv` + `alimiter -1.5 dBFS` + `AAC 192k` + `+faststart` + `exit(1)` عند الفشل + خيار `--pack`).
- **`publish-pack.mjs` (`npm run publish:pack -- <slug>`):** يولّد داخل نفس مجلد الفيديو العربي `out/<العنوان بالعربي>/` ملف `publish.md` الشامل بوصف وإعدادات مخصصة لكل منصة (**YouTube Shorts** · **Facebook Reels** · **TikTok**) بدون صورة غلاف.
- **`archive-project.mjs` (`npm run archive -- <slug>`):** ينقل ملفات الوسائط الثقيلة إلى `01_archive/projects/<slug>/` دون المساس بالكود.
- **`browser-detect.mjs`:** اكتشاف ديناميكي عابر للأنظمة للمتصفح (`SABEEL_CHROME_PATH`) + عزل `publicDir` + مولّد الـ `entry` الأحادي وتنظيف الملفات المؤقتة.

---

## 🚀 أوامر الإنتاج السريع (`v10.0 — 30fps Native`)

```powershell
Set-Location "d:\Sabeel Studio\remotion"

# 1. إنشاء مشروع جديد معزول بـ source.json و storyboard.md
npm.cmd run new -- <slug> --title="<عنوان الحلقة>" --speaker="<اسم المتحدث>" --mood=serenity

# 2. تجهيز الصوت واستخراج الوقفات والفرشة الجوية الحلال
node scripts/prepare-v4-audio.mjs "d:\Sabeel Studio\00_inbox\<file>.mp3" <slug> --mood=serenity --clean --drops=15.0,32.5

# 3. تدقيق السياسة + فحص الأنواع + اختبارات المحرك + لقطات QA مع شبكة مناطق الأمان
npm.cmd run lint:policy -- <slug>
npm.cmd run typecheck; npm.cmd run test:physics
node scripts/fast-qa-stills.mjs <slug> "<qa-dir>" 0,90,300,600 --safezones

# 4. التصدير النهائي + حزمة النشر (cover.png + publish.md)
npm.cmd run export -- <slug> --pack

# معاينة تفاعلية / أرشفة ملفات مشروع قديم
npm.cmd run dev
npm.cmd run archive -- <old-slug> --dry-run
```

---

## 📱 التشغيل على هاتف أندرويد (`Antigravity ARM64` — أوفلاين 100%)

الاستوديو يعمل بنفس المجلد مباشرة على الهاتف عبر جسر `scripts/android-runtime.mjs` + `scripts/run-tool.mjs` (يستفيد تلقائياً من محرك `Remotion 4.0` المشترك في `$PREFIX/opt/remotion-engine` و`Chromium ARM64` و`FFmpeg` دون المساس بـ `node_modules` اللابتوب):

```bash
export PATH="/data/user/0/com.agy/files/usr/bin:$PATH"
cd "/storage/emulated/0/Sabeel Studio/remotion"

npm run new -- <slug> --title="<عنوان الحلقة>" --speaker="<اسم المتحدث>" --mood=serenity
node scripts/prepare-v4-audio.mjs "/storage/emulated/0/Sabeel Studio/00_inbox/<file>.mp3" <slug> --mood=serenity --clean --drops=15.0,32.5
npm run lint:policy -- <slug>
npm run typecheck && npm run test:physics
npm run qa:stills -- <slug> "<qa-dir>" 0,90,300,600 --safezones
npm run publish:pack -- <slug>   # يجهّز publish.md (يوتيوب/فيسبوك/تيك توك بدون غلاف) قبل الرندر الأوفلاين
# --- الآن يمكن إطفاء الإنترنت تماماً وتشغيل الرندر النهائي ---
npm run export -- <slug>   # عدّاد فريمات لحظي (Frame X / TOTAL) · نواتان معزولتان (2x) · صفر عمليات بعد التصدير
npm run dev   # ثم افتح http://127.0.0.1:3100
```
