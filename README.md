# استوديو «سبيل» لإنتاج الفيديوهات — نظام العمل القياسي (`README.md`)

مساحة العمل منظّمة بالكامل لإنتاج مقاطع **«سبيل | @سبيل-10»** العمودية (`1080×1920`, `60fps`) عبر **Remotion** وفق قواعد الهوية والتحريك المعتمدة في [`.agent/rules/motion.md`](.agent/rules/motion.md).

---

## 📁 هيكل المجلدات في المشروع

```text
d:\vedio maker\
│
├── 00_inbox\                          # ضع هنا أي ملف صوتي جديد لم يُنتَج بعد (اسم نظيف بصيغة kebab-case)
│   └── sabeel-ibrahim-22.mp3          # مقطع قيد الانتظار: سورة إبراهيم (الآية ٢٢)
│
├── 01_archive\                        # أرشيف الصوتيات الخام التي تم إنتاج فيديوهاتها
│   ├── sabeel-maidah-32.mp3
│   ├── sabeel-ila-mata-taasi.mp3
│   ├── sabeel-hud-nuh.mp3
│   └── sabeel-hijr-49-52.mp3
│
├── remotion\                          # استوديو Remotion الرسمي لإنتاج وتحريك ورندرة المقاطع
│   ├── out\                           # المخرجات النهائية الجاهزة للنشر (.mp4)
│   │   ├── sabeel-demo.mp4            # قالب ومرجع الهوية البصرية السريع
│   │   ├── sabeel-maidah-32.mp4       # سورة المائدة (الآية ٣٢)
│   │   ├── sabeel-ila-mata-taasi.mp4  # موعظة: إلى متى تعصي وكم تتمرد
│   │   ├── sabeel-hud-nuh.mp4         # قصة نوح وابنه والطوفان — سورة هود (٤٢–٤٤)
│   │   └── sabeel-hijr-49-52.mp4      # سورة الحجر (٤٩–٥٢)
│   │
│   ├── public\
│   │   ├── inputs\<slug>\             # الصوت الماستر (.wav) والأصول الخاصة بكل فيديو
│   │   ├── sfx\                       # المؤثرات الصوتية المولّدة محلياً (whoosh.wav, pop.wav, impact.wav)
│   │   └── shared\sabeel-logo.png     # شعار قناة «سبيل» الرسمي
│   │
│   ├── scripts\
│   │   └── generate-sfx.mjs           # سكربت توليد مؤثرات SFX محلياً
│   │
│   └── src\
│       ├── Root.tsx                   # تسجيل جميع مشاريع الفيديو المستقلة
│       ├── shared\                    # الهوية والمكونات المشتركة (brandTheme, CameraRig, GlassCard, MaskedReveal, MediaShowcase, BrandOutro)
│       └── projects\<slug>\           # كل فيديو معزول بالكامل (storyboard.md, config.ts, Main.tsx, scenes/, components/)
│
├── .agent\rules\motion.md             # دستور التحريك والهوية البصرية والهندسة القياسي
└── .agents\skills\                    # المهارات المثبتة
```

---

## 🎬 قائمة المقاطع الحالية

| المعرّف (`slug`) | المحتوى | الملف الخام | المخرج النهائي |
|---|---|---|---|
| `sabeel-demo` | قالب ومرجع الهوية الرسمي | — | `remotion/out/sabeel-demo.mp4` |
| `sabeel-maidah-32` | سورة المائدة — الآية ٣٢ | `01_archive/sabeel-maidah-32.mp3` | `remotion/out/sabeel-maidah-32.mp4` |
| `sabeel-ila-mata-taasi` | موعظة الشيخ سمير مصطفى | `01_archive/sabeel-ila-mata-taasi.mp3` | `remotion/out/sabeel-ila-mata-taasi.mp4` |
| `sabeel-hud-nuh` | قصة نوح والطوفان — هود (٤٢–٤٤) | `01_archive/sabeel-hud-nuh.mp3` | `remotion/out/sabeel-hud-nuh.mp4` |
| `sabeel-hijr-49-52` | سورة الحجر (٤٩–٥٢) | `01_archive/sabeel-hijr-49-52.mp3` | `remotion/out/sabeel-hijr-49-52.mp4` |
| `sabeel-ibrahim-22` | *(قيد الانتظار)* سورة إبراهيم (٢٢) | `00_inbox/sabeel-ibrahim-22.mp3` | — |

---

## 🚀 طريقة العمل لإنتاج فيديو جديد

1. **إضافة الملف الصوتي:** ضع الملف الصوتي في `00_inbox/` باسم واضح بصيغة `kebab-case` (مثلاً `sabeel-ibrahim-22.mp3`).
2. **طلب الإنتاج:** اطلب إنتاج الفيديو في المحادثة لإنشاء المشروع المعزول في `remotion/src/projects/<slug>/` مع معايرته وتجهيز الصوت في `remotion/public/inputs/<slug>/`.
3. **أوامر الاستوديو والرندرة (من داخل مجلد `remotion/`):**
   ```powershell
   cd "d:\vedio maker\remotion"
   npm.cmd run dev          # فتح Remotion Studio للمعاينة
   npm.cmd run typecheck    # فحص TypeScript
   npx.cmd remotion render src/index.ts <slug> out/<slug>.mp4
   ```
4. **الأرشفة بعد الاعتماد:** يُنقل الملف الخام من `00_inbox/` إلى `01_archive/<slug>.mp3` بعد إتمام الرندرة النهائية.
