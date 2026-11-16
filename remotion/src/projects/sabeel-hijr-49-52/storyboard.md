# Storyboard — `sabeel-hijr-49-52`

- **Slug:** `sabeel-hijr-49-52`
- **Title:** سورة الحجر (الآيات ٤٩ – ٥٢) — نبئ عبادي أني أنا الغفور الرحيم
- **Channel Handle:** `@سبيل-10` (`BRAND_THEME.handle`)
- **Format:** `1080×1920` (9:16 Vertical Shorts / Reels) · `60 fps` · `2639 frames` (`43.98s`)
- **Visual Style:** Exact refined Clip-1 (**`sabeel-maidah-32`**) celestial sacred-geometry style — deep warm espresso backdrop (`CameraRig`), luminous floating sacred SVG emblem above (`top: 240`, no boxy borders), gentle `ParticleField`, serene open `AyahStage` below (`top: 660..230`) with `Amiri` calligraphy, complete Tashkeel clearance, and ornate `۝` Ayah medallions. Strictly zero emojis (real `lucide-react` vectors only).
- **Audio Source:** `../01_archive/sabeel-hijr-49-52.mp3` (`41.46s`), mastered to `public/inputs/sabeel-hijr-49-52/recitation.wav` (`48 kHz` stereo, `-14.0 LUFS`, `-1.5 dBFS` true peak, `#بدون_موسيقى`).
- **Audio Reactivity & SFX:** 60fps RMS envelope (`audioEnvelope.json`) driving HUD equalizer bars and radial mercy glow; ultra-soft `whoosh.wav` (`volume: 0.07`) on breath-pause crossfades plus `whoosh.wav` (`0.18`) entering `BrandOutro`.

## Exact Phrase & Frame Budget (`60 fps`, `18f` transitions)

| # | Scene | Global Window | Local Duration | Out Transition | Text & Floating Sacred Emblem |
|---|---|---|---|---|---|
| 1 | `Scene1` — المغفرة والرحمة | `f0 – f855` (`0.00s – 14.25s`) | `855f` (`14.25s`) | `18f` `fade()` @ `f837` | **Text:** ﴿نَبِّئْ عِبَادِي أَنِّي أَنَا الْغَفُورُ الرَّحِيمُ ۝٤٩﴾<br>**Emblem:** Emerald-teal & gold blooming 8-pointed Rub el Hizb star + mercy waves + dawn rays. |
| 2 | `Scene2` — هيبة العدل والوعيد | `f837 – f1497` (`13.95s – 24.95s`) | `660f` (`11.00s`) | `18f` `fade()` @ `f1479` | **Text:** ﴿وَأَنَّ عَذَابِي هُوَ الْعَذَابُ الْأَلِيمُ ۝٥٠﴾<br>**Emblem:** Crimson-bronze astrolabe seal & balancing Scales of Justice. |
| 3 | `Scene3` — ضيف إبراهيم الكرام | `f1479 – f1848` (`24.65s – 30.80s`) | `369f` (`6.15s`) | `18f` `fade()` @ `f1830` | **Text:** ﴿وَنَبِّئْهُمْ عَن ضَيْفِ إِبْرَاهِيمَ ۝٥١﴾<br>**Emblem:** Pointed Islamic Mihrab portal + glowing hospitality sanctuary lantern + three celestial lights. |
| 4 | `Scene4` — تحية السلام والرهبة | `f1830 – f2505` (`30.50s – 41.75s`) | `675f` (`11.25s`) | `18f` `fade()` @ `f2487` | **Text:** ﴿إِذْ دَخَلُوا عَلَيْهِ فَقَالُوا سَلَامًا قَالَ إِنَّا مِنكُمْ وَجِلُونَ ۝٥٢﴾<br>**Emblem:** Open threshold rays, tranquil crescent astrolabe, and descending peace ripples. |
| 5 | `Scene5` — `BrandOutro` | `f2487 – f2639` (`41.45s – 43.98s`) | `152f` (`2.53s`) | — | Official `BrandOutro` (`sabeel-logo.png`, tagline `محتوى ديني وتأملات إيمانية`, `@سبيل-10`). |

**Duration Check:** `(855 + 660 + 369 + 675 + 152) - (4 × 18) = 2711 - 72 = 2639 frames` (`43.98s` @ `60fps`).
