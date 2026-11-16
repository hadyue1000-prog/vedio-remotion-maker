# Storyboard — `sabeel-ila-mata-taasi`

- **Title:** إِلَىٰ مَتَىٰ تَعْصِي، وَكَمْ تَتَمَرَّدُ — الشَّيْخُ سَمِير مُصْطَفَى
- **Canvas:** `1080 × 1920` (9:16 Vertical), `60 fps`, `2246 frames` (`37.43s`)
- **Channel Handle:** `@سبيل-10`
- **Source Audio:** `../01_archive/sabeel-ila-mata-taasi.mp3` → Mastered to `public/inputs/sabeel-ila-mata-taasi/sermon.wav` (`48 kHz`, stereo, `-14 LUFS`)

---

## Vertical Layout Zones (`1080 × 1920`)

| Zone | Coordinates (`Y`) | Purpose |
| :--- | :--- | :--- |
| **TopHud Header** | `y: 86..164` (`h: 78`) | Floating bar: `۞ مَوْعِظَةٌ وَتَذْكِير` + `الشَّيْخُ سَمِير مُصْطَفَى` + voice-reactive equalizer + `@سبيل-10` + Sabeel logo |
| **Large Visual Theater (`VisualStageCard`)** | `y: 186..1210` (`h: 1024`) | Elevated 3D dark glass stage (`984 × 1024 px`, >53% of screen) hosting large `880 × 860 px` illustrated metaphors & 2-stage transformations |
| **Bottom Caption Dock (`BottomCaptionStage`)** | `y: 1232..1742` (`h: 510`) | Synchronized RTL Arabic lines in `Amiri` (`lineHeight: 1.85`, generous Tashkeel clearance) with word-by-word gold highlight pills |
| **Bottom Progress & Attribution Track** | `y: 1765..1815` (`bottom: 105`) | Glowing progress bar + `مَوْعِظَةٌ مُؤَثِّرَةٌ · الشَّيْخُ سَمِير مُصْطَفَى · @سبيل-10` |

---

## Scene-by-Scene Breakdown (7 Content Scenes + BrandOutro)

1. **Scene 1 (`0..232f`, trans `216f` = `3.60s`):** *«إِلَىٰ مَتَىٰ تَعْصِي، وَكَمْ تَتَمَرَّدُ؟!»*
   - **Theme:** `الغَفْلَةُ وَطُولُ التَّمَرُّد`
   - **Visual:** Giant bronze-gold astronomical clock (`r = 250`) + pouring sand hourglass (`عُمْرٌ يَنْقَضِي`). At `1.20s` (`وكم تتمرد`), crimson-amber shockwave rings expand, heavy iron barriers fracture outward with sparks, and bold `؟!` pulses above `تَمَرُّدٌ وَطُغْيَان`.
   - **SFX:** `pop.wav` (`0.11`) at `frame 72` (`1.20s`), `whoosh.wav` (`0.10`) at `frame 216`.

2. **Scene 2 (`216..517f`, trans `501f` = `8.35s`):** *«وَأَقْبَحُ مِنْ قَبِيحِكَ أَنَّكَ تَتَعَمَّدُ!»*
   - **Theme:** `قُبْحُ الإِصْرَارِ وَالتَّعَمُّد`
   - **Visual:** Warning triangle shield (`!`) above cracked forbidden barrier (`الحَدُّ المَحْظُور`). At `6.10s` (`أنك تتعمد`), a massive wide-open Eye with glowing crosshair locks onto the barrier as a bold arrow pierces straight through (`قَصْدٌ وَإِصْرَارٌ عَمْدًا` vs `زَلَّةٌ عَابِرَة ✕`).
   - **SFX:** `pop.wav` (`0.11`) at `frame 366` (`6.10s`), `whoosh.wav` (`0.10`) at `frame 501`.

3. **Scene 3 (`501..799f`, trans `783f` = `13.05s`):** *«يَا رَدِيءَ الْعَزْمِ.. يَا سَيِّئَ الْمَقْصَدِ!»*
   - **Theme:** `ضَعْفُ العَزِيمَةِ وَفَسَادُ القَصْد`
   - **Visual:** Dual stacked illustrated panels: Upper **Cracked Stone Pillar & Broken Sword** + collapsing strength gauge (`عَزِيمَةٌ مُتَهَالِكَة`); Lower (lighting at `11.00s`) **Corrupted Brass Compass** swerving away from top beacon `طَرِيقُ الهُدَى` onto dark target `مَقْصَدٌ سَيِّئ`.
   - **SFX:** `pop.wav` (`0.11`) at `frame 660` (`11.00s`), `whoosh.wav` (`0.10`) at `frame 783`.

4. **Scene 4 (`783..1126f`, trans `1110f` = `18.50s`):** *«يَا نَقِيَّ الثَّوْبِ.. وَالْقَلْبُ أَسْوَدُ!»*
   - **Theme:** `بَيَاضُ الظَّاهِرِ وَسَوَادُ البَاطِن`
   - **Visual:** Towering radiant pure-white Islamic garment (`الظَّاهِرُ: ثَوْبٌ أَبْيَضُ نَقِيّ`) gleaming with stars. At `16.05s` (`والقلب أسود`), an X-ray portal zooms open over the chest revealing a pitch-black, crimson-cracked beating heart (`البَاطِنُ: قَلْبٌ أَسْوَدُ مُظْلِم`).
   - **SFX:** `impact.wav` (`0.14`) at `frame 966` (`16.10s`), `whoosh.wav` (`0.10`) at `frame 1110`.

5. **Scene 5 (`1110..1438f`, trans `1422f` = `23.70s`):** *«مَا هَٰذَا الْأَمَلُ.. وَأَنْتَ لَسْتَ بِمُخَلَّدٍ؟!»*
   - **Theme:** `سَرَابُ الأَمَلِ وَحَتْمِيَّةُ الأَجَل`
   - **Visual:** Upper shimmering golden mirage palace & `∞` loop (`طُولُ الأَمَلِ الزَّائِف`). At `21.15s` (`وأنت لست بمخلد`), a bold slash severs `∞` while a giant Hourglass and ECG pulse monitor flatline in the foreground (`لَسْتَ بِمُخَلَّدٍ فِي الدُّنْيَا`).
   - **SFX:** `pop.wav` (`0.11`) at `frame 1269` (`21.15s`), `whoosh.wav` (`0.10`) at `frame 1422`.

6. **Scene 6 (`1422..1684f`, trans `1668f` = `27.80s`):** *«أَمَا تَخَافُ مَنْ أَوْعَدَكَ وَهَدَّدَ؟!»*
   - **Theme:** `هَيْبَةُ الوَعِيدِ وَالحِسَاب`
   - **Visual:** Colossal bronze-and-crimson **Scales of Reckoning (`مِيزَانُ الحِسَابِ وَالوَعِيد`)** beneath an arch with descending light rays and concentric awe shockwaves pulsing at `24.05s` and `26.15s`, framed by `مَقَامُ الحِسَاب` and `وَعِيدٌ شَدِيد`.
   - **SFX:** `impact.wav` (`0.14`) at `frame 1440` (`24.00s`), `whoosh.wav` (`0.10`) at `frame 1668`.

7. **Scene 7 (`1668..2116f`, trans `2100f` = `35.00s`):** *«يَا مَسْتُورًا عَلَى الْقَبِيحِ.. أَتُقِرُّ بِذَنْبِكَ الْآنَ أَمْ تَجْحَدُ؟!»*
   - **Theme:** `بَيْنَ سِتْرِ اللهِ وَالإِقْرَارِ بِالذَّنْب`
   - **Visual:** Grand golden-bronze veil/curtains (`سِتْرُ اللهِ الجَمِيل`) parting wide at `30.95s` to reveal **Two Monumental Doors**: Radiant Emerald-Gold Door of Repentance (`بَابُ الإِقْرَارِ وَالتَّوْبَة — ✓`, lit at `31.00s`) vs. Dark Locked Iron-Crimson Gate of Denial (`بَابُ الجُحُودِ وَالإِنْكَار — ✕`, lit at `32.95s`).
   - **SFX:** `impact.wav` (`0.14`) at `frame 1857` (`30.95s`), `whoosh.wav` (`0.10`) at `frame 2100`.

8. **Scene 8 (`2100..2246f`):** **`BrandOutro`** (`سبيل` + `محتوى ديني وتأملات إيمانية` + `@سبيل-10`).
