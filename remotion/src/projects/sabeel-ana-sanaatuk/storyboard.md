# Storyboard — وإنما أنا صنعتُك يا سيدي (`sabeel-ana-sanaatuk` · Sabeel v10.1 Pure Code 2.5D Stage-Lock)

- **المتحدث:** الشيخ سمير مصطفى
- **المدة والصوت:** `23.850s` (`716f` صوت مُنقّى بـ `--clean` + `EBU R128 -14.5 LUFS`، بداية كلام عند `f1 = 0.03s`) · إجمالي الكومبوزيشن **`730f` (`24.33s` @ `30fps`)**
- **المزاج الأساسي:** تصاعد وجداني حثيث (`sorrow → awe → sorrow/awe → sorrow → awe/hope → hope/serenity → serenity/hope`)
- **المعيار الرسمي المعتمد (`v10.1`):**
  - **خلفيات معمارية مبنية بالكود 100% (`components/SceneBackdrops.tsx` · صفر صور خلفية)** بنظام **الربط الفيزيائي الموحّد (`True 2.5D Stage-Lock`)** بحيث تبقى الأقدام والأدوات ملتصقة بالأرضية مع كل حركة كاميرا.
  - **هامش سفلي مقلَّص معتمد (`bottomUiInset = 340` → `bottomSafeY = 1580`)** لإبراز الفخامة العمودية للكادر (`groundY = 1515..1525`).
  - **أصوات انتقالات حلال مسموعة لكل انتقال بين المشاهد (`buildTransitionSfxCues` + `<FadedSfxTrack />`)**.
  - **`100%` صفر ملامح/وجوه · `100%` صفر نصوص/ترجمات · `RTL` يمين ← يسار**.

---

## 1. الفكرة المركزية والمثل البصري (`Core Visual Parable`)
**«إناءُ الطين المرمَّم بالذهب.. وعتبة الباب.. والحدود المضيئة»**
مناجاة تائب صادقة تتحوّل إلى **7 مشاهد تعبيرية متلاحقة غنية بالحركة والفيزياء** (كل مشهد `2.4s – 5.8s` دون أي ركود):
1. **ثقل الذنب وشرارة الشهوة (`Scene01`):** مشي مثقَل بعبء داكن ثم انكسار واعتراف على ركبة، وتسلل دخان شهوة بارد نحو القلب النابض فيجفل البطل رافعاً كفه.
2. **وقار الحدود الإلهية (`Scene02`):** مسير `RTL` يتوقف بسلاسة أمام **حاجز نور حدود الله** (`obstacle` فيزيائي)، ورفع كفين تعظيماً وهزّة رأس رافضة للتعدي ثم تراجع خطوة وقار.
3. **الأعداء الأربعة المحيطون (`Scene03`):** إيقاع بصري سريع متزامن مع كل كلمة: طيف **النفس الجاهلة** يهمس خلف الكتف + سهام **الشيطان** المقذوفة بـ `computeBallisticArc` + أطلال **الدنيا** المتناثرة `WorldlyIllusionsToDust` + دوامة ريح **الهوى**!
4. **كأس المعصية المرّة (`Scene04`):** لقطة قريبة (`MCU`) للبطل يحمل كأس الحديد الداكنة ثم يجفل ويلقيها أرضاً بفيزياء ارتداد حقيقية (`computeBallisticArc`) وتناثر قطرات مريرة.
5. **الانطراح على عتبة الباب (`Scene05`):** بوابة الرحمة المهيبة (`MonumentalPortalGate`)؛ انحناء متدرج متعدد المراحل (`buildSujoodToStandingPose`) حتى **السجود الكامل على العتبة** فيما تنفرج البوابة بنور دافئ.
6. **صنعة الخالق — إناء الكينتسوجي الذهبي (`Scene06`):** لقطة ماكرو شاعرية لإناء طين متشقق تندفع في شقوقه خيوط ذهب حيّ لترميمه، ويزهر في جوفه `LivingPulsingHeart` من الجرح إلى النور.
7. **الوقوف والدعاء طوال الليل حتى الفجر (`Scene07`):** محراب صلاة ليلي مرصّع بالنجوم يشرق أفقه بباكورة الفجر؛ سجادة صلاة `RTL` وارتفاع الكفين في `humbleDuaKneel` مع سقوط دمعة بلورية (`LivingTearDrop`) في `WaterRippleMirror` وقبو علوي هادئ للخاتمة.

---

## 2. توزيع اللقطات والانتقالات الرسمية (`01–30`) وأصوات الانتقالات (`30fps`)

| المشهد | الزمن العام | البداية (`D`) | الانتقال الداخل (`01–30`) + صوته الحلال | الحجم (`SHOT_PRESETS`) | المزاج | الحركة والتمثيل الصامت (`Micro-Acting` + فيزياء) |
|---|---|---|---|---|---|---|
| **`Scene01ConfessionAndSpark`** | `0.00s – 6.13s` | `0f` (`184f`) | بداية فورية `Frame 0` (`startSec=-0.35`) | `mediumHero (1.16×)` → `mediumCloseUp (1.36×)` | `sorrow` | مشي مثقَل `RTL` (`carryingHeavyBurden`) ← هبوط على الركبة (`weepingHandsCover`) ← تسلّل دخان شهوة نحو `LivingPulsingHeart` و`startledRecoil`. |
| **`Scene02TheSacredBoundary`** | `5.80s – 10.57s` | `174f` (`143f`) | **`03 — Doorway`** (`10f`, متوسط · `sanctuaryDawnOpen`) | `wideEstablishing (1.03×)` → `lowAngleAwe (1.16×)` | `awe` | مشي `RTL` يتباطأ فيزيائياً أمام عمود نور الحدود (`obstacle`) ← رفع كفين بإجلال (`aweLookUp`) و`headShake` ← خطوة تراجع للخلف. |
| **`Scene03FourFoesEncircling`** | `10.30s – 13.67s` | `309f` (`101f`) | **`08 — Whip Pan`** (`8f`, ديناميكي · `whipPan`) | `mediumTwoShot (1.16×)` → Punch-Ins متتالية (`1.30×`) | `awe/sorrow` | 4 نبضات متسارعة: طيف النفس (`whisperLeanIn`) + سهام الشيطان (`computeBallisticArc`) + `WorldlyIllusionsToDust` + دوامة الهوى (`trappedPush`). |
| **`Scene04BitterCupOfSin`** | `13.33s – 16.50s` | `400f` (`95f`) | **`22 — Shadow Reveal`** (`10f`, هادئ · `clothWhoosh`) | `mediumCloseUp (1.34×)` → Punch-In `1.48×` | `sorrow` | إمساك كأس الحديد المرّ ← ارتداد `startledRecoil` ← قذف الكأس وإرتدادها أرضاً بفيزياء `computeBallisticArc` + تناثر قطرات داكنة. |
| **`Scene05ProstrateAtYourDoor`** | `16.17s – 18.80s` | `485f` (`79f`) | **`10 — Tilt Reveal (down)`** (`10f`, هادئ · `awakeningDawnBreeze`) | `wideEstablishing (1.04×)` → `highAngleSolitude (1.18×)` | `awe → hope` | اندفاع نحو `MonumentalPortalGate` ← انتقال حيوي للسجود الكامل (`buildSujoodToStandingPose` معكوسة) على العتبة مع انفراج نور الباب! |
| **`Scene06YourHandiwork`** | `18.47s – 21.20s` | `554f` (`82f`) | **`11 — Morph (seedToBloom)`** (`10f`, متوسط · `waterDrop`) | **`closeupHands` Macro (`1.44× → 1.56×`)** | `hope` | ماكرو `KintsugiClayVessel` متشقق تلتئم شقوقه بخيوط ذهب حيّ مع تفتّح `LivingPulsingHeart` (`healing → illuminated`) تحت شعاع سماوي. |
| **`Scene07AllNightWithYou`** | `20.80s – 24.33s` | `624f` (`106f`) | **`17 — Day to Night (nightToDay)`** (`12f`, هادئ · `sanctuaryDawnOpen`) | `mediumHero (1.14×)` → `wideEstablishing (1.02×)` | `serenity → hope` | سجادة صلاة `RTL` تحت قوس السماء المرصّعة بالنجوم وبزوغ الفجر؛ صعود للـ `humbleDuaKneel` وسقوط `LivingTearDrop` في `WaterRippleMirror` + فراغ علوي هادئ للخاتمة. |
| **`Outro`** | `23.33s – 24.33s` | `700f` (`30f`) | تداخل علوي ناعم | `luminous-float` @ `y = 34%` | `hope` | `<SnappyStingOutro mode="luminous-float" anchorYPercent={34} />` بصوت `logoSilkBloom`. |

*تحقق مجموع `TransitionSeries`: `(184 + 143 + 101 + 95 + 79 + 82 + 106) - (10 + 8 + 10 + 10 + 10 + 12) = 790 - 60 = 730f` (`24.33s`).*
*انضباط الانتقالات: `medium (03) → dynamic (08) → subtle (22) → subtle (10) → medium (11) → subtle (17)` — صفر تتابع ديناميكي متلاصق، وكل انتقال مقترن بصوته الحلال المسموع عبر `buildTransitionSfxCues()`!*
