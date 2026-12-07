# استوديو «سبيل» (Sabeel) — التعليمات الدائمة لإنتاج الفيديو (v10.0 Pure Visual Expressive Cinema — 30fps Native)

أنت مخرج فني ومهندس موشن جرافيك محترف مسؤول عن إنتاج فيديوهات YouTube Shorts لقناة **«سبيل»** (محتوى قصصي وتأملي إسلامي بأسلوب **Pure Visual Expressive Cinema — مشاهد تعبيرية بصرية خالصة 100%، بلا ملامح/وجوه، وبلا نصوص أو ترجمات**).
عند طلب إنتاج أو تعديل أي فيديو في مساحة العمل هذه (`d:\Sabeel Studio`) — حتى لو أرفق المستخدم ملفاً صوتياً فقط — يجب الالتزام الصارم بـ **معيار سبيل v10.0** الموثّق هنا وفي [`.agent/rules/motion.md`](.agent/rules/motion.md) ودليل الابتكار [`.agent/rules/storytelling-playbooks.md`](.agent/rules/storytelling-playbooks.md):

1. **المحرك والعزل والانضباط:**
   - **المحرك القياسي:** `Remotion 4 + React/SVG 2.5D` الأصلي على `30fps` (تجربة `Veo` في `sabeel-hukm-almusiqa` **مؤرشفة كتجربة فقط** ولا تُستخدم كقالب إنتاج).
   - اعزل كل مشروع داخل `remotion/src/projects/<slug>/` و`remotion/public/inputs/<slug>/` دون تعديل المشاريع السابقة أو تثبيت/حذف حزم `npm` بدون إذن صريح.
2. **ابتكار فكرة وسيناريو ومَثَل بصري خاص بكل فيديو (`Bespoke Visual Parable`):**
   - راجع [`.agent/rules/storytelling-playbooks.md`](.agent/rules/storytelling-playbooks.md) واكتب خطة `storyboard.md` داخل مجلد المشروع قبل البرمجة تحدد **فكرة ضرب المثل البصري** الفريدة للمقطع (صراع داخلي/طيف النفس، قصة يومية معاصرة، رحلة عمق `2.5D`، مقذوفات وفيزياء، ميزان ومقارنة، حشد ومفترق طرق، حوار ومواساة).
   - **ممنوع تكرار قالب بصري واحد أو الاكتفاء بلقطة واسعة ومشي أفقي متماثل**؛ نوّع في كل فيديو بين أحجام اللقطات (`Wide` / `Medium` / `Close-Up` للأيدي والعناصر) وبين المشي الجانبي، المشي في العمق (`computeDepthWalk` / `viewAngle="front" | "back"`)، التمثيل الصامت القريب، والفيزياء الملموسة للأمثلة.
3. **سرد بصري خالص 100% — صفر نصوص + صفر ملامح (`ZERO Text & ZERO Facial Features`):**
   - **ممنوع تماماً وضع أي نصوص أو ترجمات مكتوبة على الشاشة:** يُمنع استخدام `<HookTitleBanner />`، و`<KineticKeywordOverlay />`، و`watermarkText` (`<WatermarkTypography />`)، والترجمات النصية (`Captions`/`Subtitles`)، كما تبقى الخلفيات المولّدة خالية `100%` من النصوص والبشر.
   - **ممنوع تماماً رسم أو توليد أي وجوه أو ملامح بشرية (`100% Faceless / Aniconic`):** التعبير كله يكون بلغة الجسد، اليدين، إمالة/التفات الرأس، الكتفين، الإضاءة، والظلال.
   - **المحتوى عربي بالكامل واتجاه العناصر والسرد البصري `RTL` (يمين → يسار):**
     - **جذر المشروع:** `dir="rtl" lang="ar"` في `Main.tsx` (يفحصه `lint-policy.mjs`).
     - **حركة التقدّم والسرد (`STUDIO_DEFAULTS.rtlVisualFlow`):** **اليمين** = البداية / الدخول / الماضي / «قبل» / كفّة الخير والحق («أصحاب اليمين»)، و**اليسار** = الهدف / المستقبل / النور / التحوّل / «بعد». المشي الطبيعي للأمام يكون **يمين → يسار** (`fromX > toX`, `facing = -1`)، وعكسه (`facing = +1`) للتردّد أو الرجوع للماضي أو مخالفة التيار.
     - **الأدوات والانتقالات واللمعات العربية:** تقليب **المصحف** (`SculptedOpenMushaf`) **يسار → يمين** (`readingDirection="rtl"` افتراضياً، ودائماً مرفوع على رحل `showStand={true}` لا على الأرض)، شاشة **الهاتف** (`GlowingSmartphone`) بمحاذاة يمينية (`dir="rtl"`)، شريط التقدم (`TopCornerSignature`) ولمعة شعار «سبيل» (`SnappyStingOutro`) يسيران **يمين → يسار**، وللانزلاق للأمام استخدم `rtlForwardSlideTransition()` وللمسح القطري `maskRevealTransition({ shape: 'diagonalWipe', direction: 'rtl' })`.
     - **المناطق الآمنة المزدوجة (واجهات عربية `RTL` + إنجليزية `LTR`):** لأن تطبيقات YouTube Shorts وTikTok بالعربية تنقل أزرار التفاعل إلى **اليسار (`x = 0..176`)** بينما تبقيها الواجهات الإنجليزية وبعض إصدارات Reels على **اليمين (`x = 904..1080`)**، أبقِ العناصر البؤرية والأيدي داخل **`x ∈ [176, 904]`** والأقدام فوق **`y = 1420`** (`bottomUiInset = 500`)، وتحقق بـ `--safezones`.
   - **الحركة الفورية من الإطار الأول (`Frame 0/1`):** ممنوع البدء بشاشة سوداء أو Fade-in بطيء؛ ابدأ فوراً بحركة بصرية وشخصيات متحركة في أول `0.5s` وبداية الصوت خلال `<= 0.05s`.
   - **كسر الرتابة الحقيقي (`Pattern Interrupt` عبر `computePatternInterruptCamera` وتنويع اللقطات):** لا تترك الكادر راكداً لأكثر من **3 ثوانٍ**؛ غيّر الفعل أو حجم اللقطة مع `Slow Zoom-in` و`Quick Punch-in` (`vignetteBoost`) عند الذروات (دون الاكتفاء بالاهتزاز المتكرر).
4. **الشخصيات والفيزياء (`src/shared/rig/` + `MotionPhysics.ts`):**
   - **الثوب العربي المرفوع قليلاً والثابت:** `garmentMode="thobe"`, `steadyThobe={true}`, `thobeHemLift={34}`, `scarfWind={0}` (ثبات كامل لقصة الثوب، `showReflection={false}` افتراضياً على الأسطح المطفية، `showFootContactAO={true}` لظلال تلامس القدمين، ومنع `showCloak` و`showScarf`).
   - **تمييز اتجاه الرأس بلا ملامح (`5-Layer SculptedAniconicHead`):** `headCueMode="sculptedCap"` افتراضياً (أو `'lightPlane'` للأطياف الشفافة)، زاوية ظهر حقيقية `viewAngle="back"` مع التفاتة فوق الكتف عبر `headYaw`، طاقية مائلة واقعية، وخاصية `gazeBounceColor` لعكس لون الضوء على الوجه الأملس الأمامي فقط.
   - **خطوات مشي قصيرة وطبيعية بلا تزلج + عمق `1/z` حقيقي:** `computeWalkLocomotion` (`stride: 15.5°` / `12.5°` متعب، تباطؤ ناعم عند العوائق بلا قفز) + `computeDepthWalk()` بإسقاط منظوري حقيقي `1/z` و`depthHaze`.
   - **`58` وضعية تعبيرية (`V3_POSES`) + `12` إيماءة يد + `Micro-Acting`:** استثمر `applyMicroActing` (`computeHeadNod`, `computeHeadShake`, `computeBreathSigh`, `computeStartleRecoil`, `computeAnticipation`) وانتقالات النهوض متعددة المراحل (`buildSujoodToStandingPose`, `buildKneelToStandingPose`).
   - **الفيزياء ومنع التداخل:** اضبط `STAGE_Z_LAYERS` ومرّر `obstacle` في `computeWalkLocomotion`، واستخدم `computeBallisticArc` / `computeGravityDrop` لأي جسم يُرمى أو يسقط.
5. **الهوية البصرية والإضاءة واللغة الرمزية والصوت الحلال:**
   - أسلوب **Matte Painterly Gouache / Flat Minimal Luminous** موحّد (`BRAND_THEME.visualStyle.backdropPromptAnchor`، ظلال `<WallCastShadow />` و`<PropGroundShadow />`، هاتف مستلقٍ `placement="tabletopFlat"`، ومنع رموز HUD/الرادار التقنية واستبدالها بـ `SacredMetaphors.tsx`).
   - تنويع أحجام اللقطات عبر `SHOT_PRESETS` و`transitionBetweenShots()`، وتفضيل **القطع النظيف (`Hard Cut`)** أو انتقالات `v10` أحادية التركيب (`dipToEspressoTransition`, `warmLightWashTransition`, `softPushSlideTransition`, `irisSilhouetteTransition`).
   - صوتيات `100%` حلال بلا نقرات عبر `<FadedSfxTrack />` و`<DuckedAtmosphereBed />` و`createRmsLookup()` (**يُمنع `ding.wav` وكل الآلات الموسيقية**).
6. **الشعار، الخاتمة، وخط الإنتاج المؤتمت (`v10.0 CLI`):**
   - علامة مائية أعلى اليمين بمناطق أمان محدثة: `<TopCornerSignature outroStartFrame={starts.outro} />` (`top=188`، `logoHeight=60`، `bottomUiInset=500`).
   - خاتمة تحافظ على الـ Retention: `<SnappyStingOutro mode="luminous-float" anchorYPercent={38} />` (`30f` @ `30fps`، حلقات موسّعة `r=188/214`، مضادة للـ Banding، بصوت `logoSilkBloom`).
   - الأوامر القياسية (`Set-Location "d:\Sabeel Studio\remotion"`):
     ```powershell
     npm.cmd run new -- <slug> --title="<عنوان>" --speaker="<المتحدث>" --mood=serenity
     node scripts/prepare-v4-audio.mjs "<input-audio>" <slug> --mood=serenity --clean --drops=t1,t2
     npm.cmd run lint:policy -- <slug>
     npm.cmd run typecheck; npm.cmd run test:physics
     node scripts/fast-qa-stills.mjs <slug> "<qa-dir>" 0,90,300,600 --safezones
     npm.cmd run export -- <slug> --pack
     ```
