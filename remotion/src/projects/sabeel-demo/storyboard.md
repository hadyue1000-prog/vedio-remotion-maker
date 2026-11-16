# Storyboard — `sabeel-demo`

- **Slug:** `sabeel-demo`
- **Format:** `1080x1920` (9:16 Vertical Showcase) · `60 fps` · `720 frames` (`12.00s`)
- **Theme:** Official **«سبيل | Sabeel»** palette (`#14110F` Deep Espresso, `#F6F1EA` Warm Parchment, `#BA855E` Bronze-Terracotta, `#E6C9A8` Champagne Glow).
- **Audio & SFX Plan:**
  - `sfx/impact.wav` on Quranic verse headline arrival (`Scene 1` f16), reflection claim (`Scene 3` f42), and `BrandOutro` lockup (`Scene 4` f0).
  - `sfx/pop.wav` via `GlassCard` & badge reveals (`Scene 1` f2 & f64, `Scene 2` f26, f88, f148, `Scene 3` f94).
  - `sfx/whoosh.wav` across every `<TransitionSeries.Transition>` (`f165`, `f390`, `f570`), `MediaShowcase` gleam (`Scene 3` f0), and `BrandOutro` sweep (`Scene 4` f16).

## Scene Breakdown (720 Frames Total @ 60fps)

| # | Scene | Duration | Out Transition | Visual & Motion Plan |
|---|-------|----------|----------------|----------------------|
| 1 | `Scene1` — الآية والمدخل | `180f` (`3.00s`) | `15f` `slide(from-left)` + `whoosh.wav` @ `f165` | `CameraRig(dark, 1.0 -> 1.055)` + badge (`f2`, `pop.wav`) + Quranic Verse *«وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ»* (`Amiri`, `f16`, `impact.wav`, `lineHeight: 1.85`) + Surah citation (`f64`, `pop.wav`) + ornamental divider (`f96`, leaving ~`38f` hold before transition while arch lattice keeps drifting). |
| 2 | `Scene2` — رسالتنا (بطاقتان متصلتان) | `240f` (`4.00s`) | `15f` `fade()` + `whoosh.wav` @ `f390` | `CameraRig(light, 1.0 -> 1.045)` Parchment `#F6F1EA` scene + `Cairo` heading + 2 elevated `GlassCard` pillars (`تَدَبُّرٌ هَادِئ` @ `f26` & `أَثَرٌ يَبْقَى` @ `f88` with `pop.wav`), linked by a symmetric vertical Bronze SVG connector (`f64`) anchored at exact bottom-center -> top-center card midpoints + closing badge (`f148`, leaving ~`44f` hold before fade). |
| 3 | `Scene3` — نافذة التأمل | `195f` (`3.25s`) | `15f` `fade()` + `whoosh.wav` @ `f570` | `CameraRig(dark, 1.01 -> 1.06)` + `MediaShowcase` 3D-tilted Islamic arch doorway motif (`whoosh.wav` @ `f0`) + `MaskedReveal` reflection (*«كُلُّ طَرِيقٍ إِلَى اللَّهِ / يُزْهِرُ بِالسَّكِينَةِ وَالنُّور»*, `f42` `impact.wav` + `f94` `pop.wav`, ~`48f` hold). |
| 4 | `Scene4` — الختام الرسمي (`BrandOutro`) | `150f` (`2.50s`) | — | Official `BrandOutro` with `staticFile('shared/sabeel-logo.png')`, rotating geometric rings, Champagne Gold gleam sweep (`f16` + `whoosh.wav`), `impact.wav` @ `f0`, and tagline. |

Total Duration Check: `(180 + 240 + 195 + 150) - (15 + 15 + 15) = 765 - 45 = 720 frames` (`12.00s` at `60fps`).
