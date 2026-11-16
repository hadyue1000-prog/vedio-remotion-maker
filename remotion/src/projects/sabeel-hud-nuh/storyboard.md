# Storyboard — `sabeel-hud-nuh`

- **Title:** قِصَّةُ نُوحٍ وَابْنِهِ وَالطُّوفَان — سُورَةُ هُودٍ (٤٢ – ٤٤)
- **Canvas:** `1080 × 1920` (9:16 Vertical), `60 fps`, `4821 frames` (`80.35s`)
- **Channel Handle:** `@سبيل-10`
- **Audio:** `../01_archive/sabeel-hud-nuh.mp3` → Mastered to `public/inputs/sabeel-hud-nuh/recitation.wav` (`48 kHz`, stereo, `-14.0 LUFS`, `#بدون_موسيقى`)
- **Strict Visual Standard:** Zero Unicode emojis; **100% real vector icons (`lucide-react`) and layered animated SVG objects (`أجسام معبرة`)** with smooth continuous 60fps curves (`sin`/`cos`, Bezier easing, Remotion `spring()`).

---

## Vertical Layout Architecture (`1080 × 1920`)

| Zone | Y-Range | Role |
| :--- | :--- | :--- |
| **TopHud** | `y: 84..162` | Floating dark bronze header pill (`۞ سُورَةُ هُودٍ` · `الآيَاتُ ٤٢ - ٤٤`), voice-reactive 5-bar equalizer, `@سبيل-10`, Sabeel logo |
| **VisualStageCard** | `y: 182..1152` (`988 × 970 px`) | Large atmospheric 3D visual diorama stage hosting rich animated ocean waves, Ark, mountain, storm clouds, sunbeams, birds, and vector callouts |
| **BottomCaptionStage** | `y: 1174..1748` (`h: 574 px`) | Synced RTL Quranic Ayah dock in `Amiri` (`lineHeight: 1.85`), generous Tashkeel clearance, smooth champagne-gold word glow |
| **Progress & Attribution** | `y: 1770..1820` (`bottom: 100`) | Continuous progress bar + `تِلَاوَةٌ خَاشِعَةٌ · سُورَةُ هُودٍ · ٤٢ - ٤٤ · @سبيل-10` |

---

## Scene-by-Scene Breakdown (8 Content Scenes + BrandOutro)

1. **Scene 1 (`0..549f`, trans `531f` = `8.85s`):** *«وَهِيَ تَجْرِي بِهِمْ فِي مَوْجٍ كَالْجِبَالِ وَنَادَىٰ نُوحٌ ابْنَهُ»*
   - Multi-layer stormy night sky, drifting clouds, diagonal rain streaks, 3 parallax mountain-height undulating wave ranges (`Math.sin`), pitching wooden Ark with fluttering sail & glowing cabin portholes, plus acoustic concentric sound rings radiating out at `5.98s` toward a distant cliff silhouette.
2. **Scene 2 (`531..1218f`, trans `1200f` = `20.00s`):** *«وَنَادَىٰ نُوحٌ ابْنَهُ وَكَانَ فِي مَعْزِلٍ يَا بُنَيَّ ارْكَب مَّعَنَا»*
   - Split gulf panorama: glowing wooden Ark riding smoothly on the right while an illuminated rope-bridge / gangway of light stretches smoothly toward the isolated sea-stack crag (`فِي مَعْزِلٍ`) on the left, surrounded by swirling eddy currents.
3. **Scene 3 (`1200..1671f`, trans `1653f` = `27.55s`):** *«يَا بُنَيَّ ارْكَب مَّعَنَا وَلَا تَكُن مَّعَ الْكَافِرِينَ»*
   - Side-by-side destiny contrast: sunlit emerald-gold Ark sanctuary (`طَرِيقُ النَّجَاةِ`) on the right vs dark sinking vessel battered by crimson vortices and lightning bolts (`سَبِيلُ الهَلَاكِ`) on the left.
4. **Scene 4 (`1653..2352f`, trans `2334f` = `38.90s`):** *«قَالَ سَآوِي إِلَىٰ جَبَلٍ يَعْصِمُنِي مِنَ الْمَاءِ»*
   - Towering faceted mountain peak with winding trail, ascending climber marker reaching up the slope, shimmering but fracturing false shield aura at the peak, and rising ocean deluge climbing relentlessly up the lower cliffs.
5. **Scene 5 (`2334..3096f`, trans `3078f` = `51.30s`):** *«قَالَ لَا عَاصِمَ الْيَوْمَ ۚ قَالَ لَا عَاصِمَ الْيَوْمَ مِنْ أَمْرِ اللَّهِ إِلَّا مَن رَّحِمَ»*
   - Shattering protective sphere over the submerged mountain ridge (`39.7..49.3s`), contrasted at `49.34s` by golden-emerald mercy light beams breaking through the storm clouds to cradle the Ark safely.
6. **Scene 6 (`3078..3451f`, trans `3433f` = `57.22s`):** *«وَحَالَ بَيْنَهُمَا الْمَوْجُ فَكَانَ مِنَ الْمُغْرَقِينَ»*
   - Kinetic curling giant tidal wave surging upwards cleanly between the receding sunlit Ark on the upper right and the sinking silhouette descending into swirling deep-water bubbles on the lower left.
7. **Scene 7 (`3433..4158f`, trans `4140f` = `69.00s`):** *«وَقِيلَ يَا أَرْضُ ابْلَعِي مَاءَكِ وَيَا سَمَاءُ أَقْلِعِي»*
   - Heavy clouds parting smoothly outward left and right (`وَالسَّمَاءُ تَقْلِعُ`), stars emerging, downward absorption vortices pulling the floodwaters deep into earth strata (`وَالأَرْضُ تَبْلَعُ مَاءَهَا`).
8. **Scene 8 (`4140..4683f`, trans `4665f` = `77.75s`):** *«وَغِيضَ الْمَاءُ وَقُضِيَ الْأَمْرُ وَاسْتَوَتْ عَلَى الْجُودِيِّ»*
   - Tranquil golden dawn breaking behind the plateau of Mount Judi (`جَبَلُ الجُودِيّ`), receding calm mirror waters, gliding white doves overhead, and the great Wooden Ark settling horizontally and steadily atop the summit with anchor lines.
9. **Scene 9 (`4665..4821f`):** **`BrandOutro`** (`سبيل` + `محتوى ديني وتأملات إيمانية` + `@سبيل-10`).
