# Storyboard — `sabeel-maidah-32`

- **Slug:** `sabeel-maidah-32`
- **Title:** سورة المائدة (الآية ٣٢) — حرمة النفس البشرية
- **Channel Handle:** `@سبيل-10` (`BRAND_THEME.handle`)
- **Format:** `1080×1920` (9:16 Vertical Shorts / Reels) · `60 fps` · `3160 frames` (`52.67s`)
- **Theme:** Official **«سبيل | Sabeel»** palette (`#14110F` Deep Warm Espresso, `#1F1A16` Elevated Charcoal, `#BA855E` Warm Bronze-Terracotta, `#E6C9A8` Champagne Gold, `#F6F1EA` Warm Parchment, plus subtle atmospheric ember/emerald accents harmonized per verse meaning).
- **Audio Source:** `../01_archive/sabeel-maidah-32.mp3` (`50.18s`), mastered to `public/inputs/sabeel-maidah-32/recitation.wav` (`48 kHz` stereo, `-13.9 LUFS`, `-2.5 dBFS` true peak, zero arbitrary cutting to preserve the reciter's natural waqf, ibtida, and reverb tails).
- **Audio Reactivity:** Frame-accurate 60fps RMS envelope (`src/projects/sabeel-maidah-32/audioEnvelope.json`) driving the Top HUD equalizer bars and breathing celestial glow.
- **SFX Plan:** Recitation remains 100% pure and unmasked (`#بدون_موسيقى`); ultra-gentle `whoosh.wav` (`volume: 0.08`) only on visual scene crossfades during breath pauses, plus official `BrandOutro` closing `impact.wav` (`0.34`) and `whoosh.wav` (`0.24`) after the recitation concludes.

## Exact Recitation Phrases & Frame Budget (`60 fps`, `18f` transitions)

| # | Scene | Global Window | Local Duration | Out Transition | Arabic Quranic Text & Visual Motif |
|---|---|---|---|---|---|
| 1 | `Scene1` — الميثاق والكتاب | `f0 – f626` (`0.00s – 10.43s`) | `626f` (`10.43s`) | `18f` `fade()` @ `f608` | **Text:** ﴿مِنْ أَجْلِ ذَٰلِكَ كَتَبْنَا عَلَىٰ بَنِي إِسْرَائِيلَ أَنَّهُ مَن قَتَلَ نَفْسًا﴾<br>**Visual:** `CameraRig(dark, 1.0 -> 1.055)` + Islamic Mihrab arch drawing in + celestial radial glow + floating golden dust motes + word-by-word gold karaoke sync. |
| 2 | `Scene2` — حرمة الدم والفساد | `f608 – f1224` (`10.13s – 20.40s`) | `616f` (`10.27s`) | `18f` `fade()` @ `f1206` | **Text:** ﴿أَنَّهُ مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا﴾<br>**Visual:** Warm obsidian-crimson ember aura + balancing golden scales SVG motif subtly stabilizing + solemn framed stage reflecting the weight of injustice. |
| 3 | `Scene3` — ثِقَل النفس الواحدة | `f1206 – f1640` (`20.10s – 27.33s`) | `434f` (`7.23s`) | `18f` `fade()` @ `f1622` | **Text:** ﴿فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا﴾<br>**Visual:** Interconnected human constellation network inside a geometric circle; central ripple dims & tints outer nodes to deep ember as «النَّاسَ جَمِيعًا» resonates. |
| 4 | `Scene4` — نور الإحياء والرحمة | `f1622 – f2084` (`27.03s – 34.73s`) | `462f` (`7.70s`) | `18f` `slide(from-bottom)` / `fade()` @ `f2066` | **Text:** ﴿وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾<br>**Visual:** Luminous emerald-teal & Champagne Gold dawn atmosphere; blooming 8-pointed Islamic star rosette & brightening constellation nodes radiating outward. |
| 5 | `Scene5` — البيّنات والرسالة | `f2066 – f2483` (`34.43s – 41.38s`) | `417f` (`6.95s`) | `18f` `fade()` @ `f2465` | **Text:** ﴿وَلَقَدْ جَاءَتْهُمْ رُسُلُنَا بِالْبَيِّنَاتِ﴾<br>**Visual:** Descending volumetric golden light rays piercing through a pointed Islamic arch onto a serene horizon. |
| 6 | `Scene6` — عاقبة الإسراف والختام | `f2465 – f3026` (`41.08s – 50.43s`) | `561f` (`9.35s`) | `18f` `fade()` @ `f3008` | **Text:** ﴿ثُمَّ إِنَّ كَثِيرًا مِّنْهُم بَعْدَ ذَٰلِكَ فِي الْأَرْضِ لَمُسْرِفُونَ ۝٣٢﴾<br>**Visual:** Amber dusk horizon with ornate golden Ayah medallion `۝٣٢` revealing on the closing cadence. |
| 7 | `Scene7` — `BrandOutro` | `f3008 – f3160` (`50.13s – 52.67s`) | `152f` (`2.53s`) | — | Official `BrandOutro` (`sabeel-logo.png`, tagline `محتوى ديني وتأملات إيمانية`, handle `BRAND_THEME.handle` = `@سبيل-10`). |

**Duration Verification:**
`(626 + 616 + 434 + 462 + 417 + 561 + 152) - (6 × 18) = 3268 - 108 = 3160 frames` (`52.67s` at `60 fps`).
