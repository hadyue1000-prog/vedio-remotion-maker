# الكتالوج الرسمي لانتقالات استوديو «سبيل» (Official 30 Transitions · `01–30` · v10.0)

هذا المستند هو **المرجع الرسمي المعتمد** لانتقالات المشاهد في جميع فيديوهات استوديو «سبيل» (`1080×1920` · `30fps Native` · `RTL` · `100% Pure Visual`).
جميع الانتقالات الثلاثين مبرمجة فعلياً داخل `remotion/src/shared/transitions/` ومُصدّرة عبر `remotion/src/shared` (`StudioTransitions.tsx`) بمعايير:
- **تركيب أحادي صارم (`1× single-mount`)** — لا تُكرّر `{children}` في الـ DOM إطلاقاً (أسرع في الرندر ولا تُبطّئ `Chromium`).
- **دعم أصيل لاتجاه السرد العربي `RTL` افتراضياً** (المسح يمين ← يسار، وتقليب الصفحة بكعب على اليمين `Left → Right`، وانقسام الشاشة يُبقي «قبل» يميناً و«بعد» يساراً).
- **هوية بصرية موحّدة** (`Matte Painterly Gouache / Flat Minimal Luminous` · صفر نصوص · صفر ملامح · صفر رموز HUD · معرّفات SVG ديناميكية عبر `useId()`).
- **صوتيات `100%` حلال** (ممنوع `ding.wav` وكل الآلات الموسيقية).

> **طريقة الاستخدام البرمجي المباشر:**
> ```tsx
> import { linearTiming, TransitionSeries } from '@remotion/transitions';
> import {
>   StudioSceneTransition,
>   createOfficialTransition,
>   doorwayTransition,
>   pageFlipTransition,
>   getOfficialTransitionMeta,
> } from '../../shared';
>
> // استدعاء بالاسم المباشر مع خيارات مخصصة
> <StudioSceneTransition
>   presentation={doorwayTransition({ archStyle: 'islamicPointed', centerX: 50 })}
>   timing={linearTiming({ durationInFrames: 16 })}
> />
>
> // أو استدعاء بالرقم ('01'..'30') أو الـ slug عبر الموزّع الرسمي
> <StudioSceneTransition
>   presentation={createOfficialTransition('27', { direction: 'rtl' })}
>   timing={linearTiming({ durationInFrames: getOfficialTransitionMeta('27').defaultDurationFrames })}
> />
> ```
> *ملاحظة:* تبقى انتقالات `v10` الأساسية (`dipToEspressoTransition`، `warmLightWashTransition`، `softPushSlideTransition`، `rtlForwardSlideTransition`، `rtlBackSlideTransition`، `irisSilhouetteTransition`) والقطع النظيف المباشر (`Hard Cut`) متاحة دائماً. ويظل استخدام الانتقالات القديمة متعددة التركيب (`staggerTransition` / `glitchTearTransition`) **ممنوعاً/مهجوراً** (`DEPRECATED_MULTI_MOUNT_TRANSITION`).

---

## قواعد اختيار الانتقالات والانضباط الإخراجي (Editing Discipline)

1. **اختر حسب معنى المشهد ونبرة الصوت — لا تستعرض عشوائياً:**
   - في مقطع `30–60s` (`4–7` مشاهد)، **نوّع بذكاء** بين **القطع النظيف (`Hard Cut`)** و**`2–4` انتقالات مختارة بعناية** من الكتالوج الرسمي تخدم القصة مباشرة (مثلاً: `Doorway` للتوبة، `Page Flip` لفتح صفحة جديدة، `Day to Night` لمرور الزمن، `Graphic Match Cut` لربط تشبيهين).
2. **التناسب مع المزاج (`moodPreset`):**
   - يمكن الاستعانة برمجياً بـ `recommendTransitionsForMood(mood, { intensity, category, limit })`.
   - **`serenity` / `hope`:** فضّل الانتقالات الهادئة/العضوية (`01`, `03`, `04`, `09`, `10`, `11`, `13`, `15`, `17`, `19`, `20`, `24`, `27`, `30`).
   - **`sorrow`:** فضّل الظلال والسكون والتراجع (`07`, `10`, `16`, `17`, `20 rain/mist`, `22`, `24`, `30`).
   - **`awe`:** فضّل الرهبة والاختراق والإيقاع الحاسم (`03`, `06`, `08`, `15`, `21 lightning/amber`, `22`, `26`, `28`, `29`).
   - **`comedic` / حوار خفيف:** فضّل الحدة الإيقاعية والرد السريع (`02`, `05`, `06`, `08`, `14`, `16`, `23`, `25`, `26`, `28`).
3. **قاعدة السقف للإيقاع الصاخب:** لا تضع أكثر من انتقالين ديناميكيين قويين (`Punch Zoom`, `Whip Pan`, `Flash`, `Motion Blur`, `Speed Ramp`, `Fly Through`, `3D Rotation`) متتاليين دون وقفة تنفس (`Hard Cut` أو انتقال هادئ).
4. **ربط الحركة في الانتقالات الهجينة (`hybrid`):** الانتقالات المُعلّمة بـ **`hybrid`** تعمل مباشرة داخل `<TransitionSeries>` وتُصبح سينمائية استثنائية عند مطابقة الحركة داخل المشهدين (مثل `headYaw` مع `05`, `computeWalkLocomotion` مع `01`, `buildV3SprintPose` مع `02`, `computeSpeedRampTime()` مع `28`, وموضع الرمز المشترك مع `30`).
5. **إلزامية أصوات الانتقالات الحلال المسموعة (`buildTransitionSfxCues`):** يجب إقران **كل انتقال بين المشاهد** بصوت انتقال حلال مسموع ونظيف بلا نقرات عبر الدالة الرسمية `buildTransitionSfxCues()` المصدَّرة من `src/shared` ودمجها داخل `<FadedSfxTrack />` (بمستوى مسموع افتراضي `0.14` للهادئ / `0.17` للمتوسط / `0.20` للديناميكي، وتقدمة `preLapSec = 0.06s` وخفض لطيف تحت الكلام `duckStrength = 0.22`):
   ```tsx
   const TRANSITION_SFX = buildTransitionSfxCues([
     { id: 't12', atFrame: starts.s2, transition: '22' },
     { id: 't23', atFrame: starts.s3, transition: '28' },
     { id: 't45', atFrame: starts.s5, transition: '17' },
   ], fps);
   ```
6. **توثيق الاختيار في `storyboard.md`:** سجّل في جدول اللقطات داخل كل مشروع جديد الانتقال المختار برقمه (`01–30`) وسبب اختياره ومدة إطاراته و`SFX` الحلال المصاحب له (`buildTransitionSfxCues` / `<FadedSfxTrack />`).

---

## الجدول الكامل للانتقالات الرسمية (`01` — `30`)

### المجموعة 1: استمرارية الشخصية والفعل (`character` · `01–05`)
| # | الاسم الرسمي | الاسم العربي | الدالة البرمجية (`shared`) | النوع | الشدة | المدة الافتراضية (`30fps`) | متى نستخدمه؟ | الصوت الحلال المقترح |
|---|---|---|---|---|---|---:|---|---|
| **`01`** | **Walk-In** | دخول بالمشي | `walkInTransition` | `hybrid` | هادئ | `14f` (`0.47s`) | بداية رحلة أو دخول البطل بهدوء إلى مكان جديد مع استمرار إيقاع الخطوات (يمين ← يسار). | `studioSfx.clothWhoosh` |
| **`02`** | **Running Match** | تطابق الركض | `runningMatchTransition` | `hybrid` | ديناميكي | `10f` (`0.33s`) | الفرار إلى الله، مطاردة الدنيا، العجلة، أو تسارع الزمن عبر أماكن متعددة (`buildV3SprintPose`). | `studioSfx.swooshShort` |
| **`03`** | **Doorway** | بوابة / مدخل | `doorwayTransition` | `hybrid` | متوسط | `16f` (`0.53s`) | عبور عتبة التوبة، دخول المسجد/الخلوة، الخروج من الضيق إلى الفرج (`islamicPointed` / `doubleLeaves`). | `halalFoley.sanctuaryDawnOpen` |
| **`04`** | **Story Reveal** | كشف القصة | `storyRevealTransition` | `presentation` | هادئ | `16f` (`0.53s`) | افتتاح فصل جديد من الحكاية، بدء ضرب المثل البصري، أو كشف العبرة الختامية. | `halalFoley.awakeningDawnBreeze` |
| **`05`** | **Look & Reveal** | التفاتة وكشف | `lookAndRevealTransition` | `hybrid` | هادئ | `12f` (`0.40s`) | انتقال مبرّر بالتفات الرأس (`headYaw`) نحو صوت أو نور أو طيف فتتبعه الكاميرا. | `studioSfx.clothWhoosh` |

### المجموعة 2: حركات الكاميرا والعدسة (`camera` · `06–10`)
| # | الاسم الرسمي | الاسم العربي | الدالة البرمجية (`shared`) | النوع | الشدة | المدة الافتراضية (`30fps`) | متى نستخدمه؟ | الصوت الحلال المقترح |
|---|---|---|---|---|---|---:|---|---|
| **`06`** | **Punch Zoom** | تقريب خاطف | `punchZoomTransition` | `presentation` | ديناميكي | `8f` (`0.27s`) | قفشات الحوار، لحظات الصدمة والإنذار، صحوة الضمير، أو كلمة ذروة صوتية (`emphasisPeaks`). | `studioSfx.impactSoft` |
| **`07`** | **Zoom Out** | تراجع العدسة | `zoomOutTransition` | `presentation` | متوسط | `14f` (`0.47s`) | الابتعاد من همّ صغير أو لقطة يد قريبة (`closeupHands`) لإظهار سعة الرحمة أو الكون أو العزلة. | `studioSfx.swooshShort` |
| **`08`** | **Whip Pan** | انحراف سريع | `whipPanOfficialTransition` | `presentation` | ديناميكي | `9f` (`0.30s`) | حوار سريع بين شخصيتين (النفس والبطل)، مقارنة خاطفة، أو نقل مفاجئ عالي الطاقة (`RTL` افتراضياً). | `studioSfx.whipPan` |
| **`09`** | **Tracking** | تتبّع سينمائي | `trackingTransition` | `hybrid` | هادئ | `16f` (`0.53s`) | مرافقة البطل في مسير مستمر تتبدل خلفه البيئات أو الفصول بسلاسة وبلا ضبابية. | `studioSfx.swipe` |
| **`10`** | **Tilt Reveal** | إمالة عمودية | `tiltRevealTransition` | `presentation` | هادئ | `14f` (`0.47s`) | الدعاء ورفع البصر للسماء (`tiltDirection="up"`) أو السجود والخشوع والأرض (`"down"`). | `halalFoley.awakeningDawnBreeze` |

### المجموعة 3: الأشكال والخامات البصرية (`material` · `11–15`)
| # | الاسم الرسمي | الاسم العربي | الدالة البرمجية (`shared`) | النوع | الشدة | المدة الافتراضية (`30fps`) | متى نستخدمه؟ | الصوت الحلال المقترح |
|---|---|---|---|---|---|---:|---|---|
| **`11`** | **Morph** | تحوّل عضوي | `morphTransition` | `hybrid` | متوسط | `15f` (`0.50s`) | تبدّل حال إلى حال (`organic` / `archToCircle` / `seedToBloom`: دمعة ← رحمة، بذرة ← زهرة). | `studioSfx.waterDrop` |
| **`12`** | **Shape Wipe** | مسح هندسي | `shapeWipeTransition` | `presentation` | متوسط | `12f` (`0.40s`) | مسح هندسي إسلامي/تحريري بحافة مضيئة (`diagonal`, `diamond`, `octagon`, `arch`, `chevron`, `crescent`). | `studioSfx.swipe` |
| **`13`** | **Draw-On** | رسم بالفرشاة | `drawOnTransition` | `presentation` | متوسط | `16f` (`0.53s`) | الحكايات الرمزية والتأملات المرسومة بأسلوب الجواش الدافئ وبدايات الأمثال (`RTL` افتراضياً). | `studioSfx.clothWhoosh` |
| **`14`** | **Paper Cut** | قصّ ورقي طبقي | `paperCutTransition` | `presentation` | متوسط | `14f` (`0.47s`) | التشبيهات المعاصرة والذكريات التحريرية بأسلوب طبقات الورق الممزّق (`Paper-Cinema`). | `studioSfx.swipe` |
| **`15`** | **Particle Transformation** | تحوّل بالذرات | `particleTransformationTransition` | `presentation` | متوسط | `18f` (`0.60s`) | تبدّد الدنيا هباءً، محو الذنب بالنور، تحطّم العبء إلى ذرات فجر، والأثر الباقي. | `halalFoley.stonesDustCrumble` |

### المجموعة 4: الأجواء والضوء والطبيعة (`atmosphere` · `16–24`)
| # | الاسم الرسمي | الاسم العربي | الدالة البرمجية (`shared`) | النوع | الشدة | المدة الافتراضية (`30fps`) | متى نستخدمه؟ | الصوت الحلال المقترح |
|---|---|---|---|---|---|---:|---|---|
| **`16`** | **Foreground Wipe** | مسح بعنصر أمامي | `foregroundWipeTransition` | `presentation` | هادئ | `11f` (`0.37s`) | قطع سينمائي خفي خلف عنصر عابر (`pillar`, `curtain`, `silhouette`, `archBeam`). | `studioSfx.clothWhoosh` |
| **`17`** | **Day to Night** | ليل ونهار | `dayToNightTransition` | `presentation` | هادئ | `20f` (`0.67s`) | مرور الأيام، الخلوة الليلية (`dayToNight`)، أو انبلاج الفجر بعد العسر (`nightToDay`). | `halalFoley.awakeningDawnBreeze` |
| **`18`** | **Parallax** | تفاوت العمق | `parallaxTransition` | `presentation` | متوسط | `15f` (`0.50s`) | رحلات `2.5D` العميقة وتبديل المشاهد المعمارية والطبيعية الغنية بالطبقات. | `studioSfx.swooshShort` |
| **`19`** | **Iris** | حدقة ضوئية | `irisTransition` | `presentation` | هادئ | `14f` (`0.47s`) | التركيز على نقطة نور/قلب/فانوس (`mode="open"` أو إغلاق وفتح `mode="closeOpen"`). | `studioSfx.swooshShort` |
| **`20`** | **Environmental Sweep** | موجة طبيعية | `environmentalSweepTransition` | `presentation` | متوسط | `16f` (`0.53s`) | الصحراء والريح (`sandWind`)، الفجر (`mist`)، الحزن والمطر (`rain`)، تقلب الفصول (`leaves`). | `halalFoley.awakeningDawnBreeze` |
| **`21`** | **Flash** | وميض نور | `flashTransition` | `presentation` | ديناميكي | `10f` (`0.33s`) | لحظة هداية وإشراق (`warmDawn`/`ivory`/`amber`) أو برق تحذيري (`lightning`) بلا ومض مزعج. | `halalFoley.sanctuaryDawnOpen` |
| **`22`** | **Shadow Reveal** | كشف الظل | `shadowRevealTransition` | `presentation` | هادئ | `15f` (`0.50s`) | ذنوب الخلوات، الهمّ، الوسوسة، أو انقشاع الغفلة وبزوغ حافة النور من خلف الظل. | `studioSfx.clothWhoosh` |
| **`23`** | **Motion Blur** | انسياب ضبابي | `motionBlurTransition` | `presentation` | ديناميكي | `10f` (`0.33s`) | دوامة التشتّت والانشغال، اضطراب النفس، أو تسارع خاطف للأفكار (`horizontal`/`vertical`/`radial`). | `studioSfx.swooshShort` |
| **`24`** | **Silhouette Fade** | تلاشي الظلال | `silhouetteFadeTransition` | `presentation` | هادئ | `18f` (`0.60s`) | وقفة خشوع وتأمل عميقة؛ يذوب المشهد إلى ظل مضاء بهالة أفق دافئة دون سواد قاسٍ. | `halalFoley.logoSilkBloom` |

### المجموعة 5: المونتاج التحريري و`3D` والمطابقة (`editorial` · `25–30`)
| # | الاسم الرسمي | الاسم العربي | الدالة البرمجية (`shared`) | النوع | الشدة | المدة الافتراضية (`30fps`) | متى نستخدمه؟ | الصوت الحلال المقترح |
|---|---|---|---|---|---|---:|---|---|
| **`25`** | **Split Screen** | انقسام الشاشة | `splitScreenTransition` | `presentation` | متوسط | `18f` (`0.60s`) | المقارنات الحسية (قبل/بعد، الظاهر/الباطن، الدنيا/الآخرة) مع توقّف لطيف عند `50/50` (`RTL`). | `studioSfx.swipe` |
| **`26`** | **3D Rotation** | دوران ثلاثي الأبعاد | `rotation3dTransition` | `presentation` | ديناميكي | `15f` (`0.50s`) | كشف «الوجه الآخر» للحقيقة (`variant="cubeTurn"` أو `"cardFlip"`, محور `y` أو `x`). | `studioSfx.swipe` |
| **`27`** | **Page Flip** | تقليب صفحة عربية | `pageFlipTransition` | `presentation` | هادئ | `16f` (`0.53s`) | فتح صفحة جديدة مع الله (التوبة)، صحيفة الأعمال، قصص السلف، والمصحف (كعب يمين `RTL`). | `studioSfx.clothWhoosh` |
| **`28`** | **Speed Ramp** | تسارع وتباطؤ زمني | `speedRampTransition` | `hybrid` | ديناميكي | `12f` (`0.40s`) | صخب الحياة المتسارع ثم سكون مفاجئ عند الصلاة/الذكر (+ دالة `computeSpeedRampTime()`). | `studioSfx.shortRiser` |
| **`29`** | **Fly Through** | اختراق في العمق | `flyThroughTransition` | `presentation` | ديناميكي | `13f` (`0.43s`) | الغوص داخل شاشة هاتف، ثقب مفتاح، نافذة، نور فانوس، أو أعماق القلب (`focalX/Y`). | `studioSfx.zoomThrough` |
| **`30`** | **Graphic Match Cut** | مطابقة شكلية | `graphicMatchCutTransition` | `hybrid` | هادئ | `10f` (`0.33s`) | ربط رمزي بلا نص: ساعة↔شمس، هاتف↔باب، دمعة↔بذرة، قبة↔سجادة (`circle`/`arch`/`diamond`/`frame`/`teardrop`/`line`). | `studioSfx.impactSoft` |
