# Expressive Cinema Studio Constitution — v10.4 (Multi-Channel · 30fps Native · Pure Code 2.5D Stage-Lock · Official Faceless Emotions · Offline Kinetic Callouts)

> **Multi-Channel Customization:** Always read [`remotion/studio.config.json`](../../remotion/studio.config.json) and [`.agent/rules/channel-profile.md`](channel-profile.md) first. Channel logo, colors, language (`rtl`/`ltr`), aspect ratio (`9:16`/`16:9`/`1:1`/`4:5`), garment style, text policy, and audio policy are driven dynamically by `STUDIO_CONFIG` (defaulting to Sabeel's strict Pure Visual Islamic Reflections profile).

Mandatory art direction for **ALL Remotion videos** in `remotion/`:
- **Canonical Engine:** Native `Remotion 4 + React/SVG 2.5D` (`sabeel-hukm-almusiqa` Veo hybrid run is an **archived experiment only** — do NOT build new videos on Veo).
- **100% Code-Built Procedural Architectural Backdrops (ZERO Raster Images):** Do NOT use raster background images (`bg-01..03.jpg` / `bgImage`). Build every scene's architectural & atmospheric world in procedural matte-gouache SVG code (`components/SceneBackdrops.tsx`) using **True 2.5D Stage-Lock Architecture** so floors, walls, arches, shelves, and props couple seamlessly to camera zoom/pan/centering with ZERO floating gaps!
- **100% Faceless / Aniconic:** ZERO human faces or facial features in characters or backdrops.
- **Official Offline Expressive Arabic Callout Text (`<KineticCalloutBanner />` — v10.3):** Bold RTL spring-popped pill stickers rendered via HTML `<div>` with local offline system Arabic font (`Noto Naskh Arabic` — ZERO internet font fetches), strictly inside Dual-UI safe zones (`x ∈ [184, 896]`, `top >= 235px`), exiting cleanly before `SnappyStingOutro`. Legacy pre-v10 `<HookTitleBanner />`, `<KineticKeywordOverlay />`, `<WatermarkTypography />`, `watermarkText`, and SVG `<text>` remain strictly forbidden.
- **100% Offline Render & Auto-Resume Checkpoints (`v10.4`):** Prepare EVERY asset, QA check, and `publish.md` BEFORE launching `export-sabeel.mjs` so the user can turn OFF internet during final rendering. `export-sabeel.mjs` saves atomic 180-frame checkpoints on Android (`--chunk-size=180`), supports detached offline mode (`--detach` / `--status`), logs live real-time frame counts (`Frame X / TOTAL`, never percentages), posts local offline `agy-notify` alerts, and exits immediately once the Arabic `.mp4` is written.

---

## 1. Strict Isolation & Zero Unapproved Installs
- **NEVER** run `npm install`, `npm uninstall`, or `npx skills add` without explicitly asking the user first.
- Isolate every new video cleanly inside:
  1. `remotion/src/projects/<slug>/` (`storyboard.md`, `source.json`, `config.ts`, `audioEnvelope.json`, `components/SceneBackdrops.tsx`, `components/StoryVisuals.tsx`, `scenes/Scene01..N.tsx`, `Main.tsx`).
  2. `remotion/public/inputs/<slug>/` (`sermon.wav`, `sfx/halal-atmosphere-bed.wav` — zero raster `bg/` plates!).
  3. Register `<Composition id="<slug>" fps={30} ... />` in `remotion/src/Root.tsx`.
  4. Export output to `remotion/out/<slug>.mp4` via `npm.cmd run export -- <slug>`.

---

## 2. Bespoke Scenario & Visual Parable Design (`storytelling-playbooks.md`)
- Read `.agent/rules/storytelling-playbooks.md` before designing scenes and write a concise `storyboard.md` inside `remotion/src/projects/<slug>/`.
- **NEVER recycle a generic walk-and-glow template!** Give every video its own tailored visual parable understood purely through body language, lighting, and physics.
- Mix at least **3 choreography modes** per film: short-step lateral walk (`computeWalkLocomotion`), 2.5D depth walk (`computeDepthWalk`), intimate close-up acting/dialogue/hands/props, and physics-driven parable visuals (`computeBallisticArc` / `computeGravityDrop`).
- Vary real **shot sizes** (`Wide` / `Medium` / `Close-Up` on hands or focal prop) so action uses the full vertical `9:16` frame instead of living only in the bottom 25%.

---

## 3. Pure Visual Storytelling (ZERO Text · ZERO Faces) & Frame-0 Hook
1. **Approved Offline Callouts Only (`<KineticCalloutBanner />`):** When punchy on-screen Arabic callouts enhance the story or comedy, use ONLY the official shared `<KineticCalloutBanner />` (`src/shared`, offline system Arabic font, Dual-UI safe zones `x ∈ [184, 896]`, `top >= 235px`, cleanly exited before Outro). Strictly forbid legacy `<HookTitleBanner />`, `<KineticKeywordOverlay />`, `watermarkText` / `<WatermarkTypography />`, full-screen subtitles, or SVG `<text>`.
2. **100% Faceless / Aniconic:** Never render eyes, mouths, noses, or realistic faces on characters or inside AI background plates. Tell emotion through hands, head tilt/yaw, shoulders, posture, breathing, lighting, and motion timing.
3. **Arabic RTL Visual Direction (`STUDIO_DEFAULTS.rtlVisualFlow` — Right → Left):**
   - Root container MUST declare `dir="rtl" lang="ar"` (`lint-policy.mjs` checks `Main.tsx`).
   - **Spatial Timeline & Progression:** **Right** = start / entry / past / cause / "before" / virtue scale side («أصحاب اليمين»); **Left** = progress / destination / future / result / "after". Default forward walk moves **Right → Left** (`fromX > toX`, `facing = -1`); walking Left → Right conveys hesitation, flashback, return, or moving against the crowd.
   - **Culturally Accurate Arabic Props & Motion:** `SculptedOpenMushaf` flips **Left → Right** (`readingDirection="rtl"` default; keep elevated on `showStand={true}`, never flat on the ground), `GlowingSmartphone` abstract feed bars align **right** with heart on the **left** (`dir="rtl"` default), `TopCornerSignature` progress bar (`270deg`) & `SnappyStingOutro` sheen sweep **Right → Left**, forward slide uses `rtlForwardSlideTransition()`, and `diagonalWipe` sweeps **Right → Left** (`direction: 'rtl'` default). Pass `facing={-1}` on `PrayerMatSanctuary` / `ModernWorkDesk`, `beamSide="left"` on `ModernWindowBlinds`, and `handleSide="left"` on `LockedRoomDoor` when staging from the right wall.
   - **Dual-UI Safe Zones (`x ∈ [176, 904]`, `y ∈ [188, 1580]`):** Arabic YouTube Shorts & TikTok mirror engagement buttons onto the **LEFT (`0..176px`)**, while English UI & some Reels place them on the **RIGHT (`904..1080px`)**. Keep hero heads, hands, and focal props inside `x = 176..904` and grounded feet cleanly above **`y = 1580`** (reduced official `bottomUiInset = 340` for generous vertical stage height), and verify with `fast-qa-stills.mjs --safezones` (defaults to `--ui-dir=both`).
4. **Frame-0 Immediate Action:** Launch directly into unmistakable active motion within `0.5s` (`startSec < 0` on opening action) with audio onset `<= 0.05s`.
5. **Real Pattern Interrupt (`<= 3.0s` Rule):** Combine `computePatternInterruptCamera()` (`Slow Zoom-in` + vocal-beat `Quick Punch-in` + `vignetteBoost`) with meaningful acting beats or shot changes so the frame NEVER feels stagnant > `3.0s`.

---

## 4. Character Engine (`SculptedSilhouetteRig` + `MotionPhysics.ts`)
1. **Steady Raised Arabic Thobe:** `garmentMode="thobe"`, `steadyThobe={true}`, `thobeHemLift={34}`, `scarfWind={0}`. Skirt stays dignified and steady while sculpted lower legs & feet step visibly underneath. ZERO `showCloak` / `showScarf`.
2. **Short Dignified Steps (`computeWalkLocomotion`):** `stride = 15.5°` normal / `12.5°` weary, phase-shifted natural knee flexion, locked via `strideCyclePx = (weary ? 68 : 82) * scale`, soft `bobPercent = 0.035`.
3. **2.5D Perspective Depth Walking (`computeDepthWalk`):** Move characters naturally toward (`viewAngle="front"`) or away into the horizon (`viewAngle="back"`) with perspective `scale` & `groundY` tracking and alternating foot lift.
4. **50+ Verified Poses (`V3_POSES`) & Multi-Stage Transitions:** Use interaction/parable poses (`comfortHandOnShoulder`, `pointingHorizon`, `dialogueListen`, `dialogueExplain`, `carryingHeavyBurden`, `dropBurdenRelief`, `mirrorReflectionGaze`, `protectiveEmbraceStand`) and biomechanical level transitions (`buildSujoodToStandingPose`, `buildKneelToStandingPose`).
5. **Real Physics & Anti-Clipping:** Enforce `STAGE_Z_LAYERS`, pass `obstacle` into `computeWalkLocomotion()`, and use `computeBallisticArc()` / `computeGravityDrop()` for all thrown/falling props.
6. **Smooth Organic Curved Sitting & Bending (`ZERO Sharp Angular Kinks`):** Whenever any character sits (`seatedChair`, `headInHands`, `phoneScrollSit`), kneels (`tashahhudKneel`, `humbleDuaKneel`), bows/prostrates (`rukooBow`, `prostrationSujood`), or leans forward/backward (`accusingAnger`, `carryingHeavyBurden`, tug-of-war), every garment contour across the waist, lower back, hip, knee, and hem MUST use **smooth $G^1$/$C^1$-continuous cubic/quadratic Bézier curves (`C`/`Q`)** with gentle rounded/tapered transitions — **NEVER sharp corners or abrupt `L` segments** (enforced in `SideThobeView.tsx` and mandatory in any bespoke character rig such as female/abaya silhouettes).
7. **Official Faceless Expressive Character Emotions (`CharacterEmotionAura` · v10.2 Studio Standard):** Whenever the spoken narrative calls for clear human emotion (anger, noble indignation, sadness/grief, weeping awe, spiritual reverence, shock/surprise, joy, playful doubt, earnest resolve, exhaustion/stress, or serenity), animate the character's emotional arc explicitly using BOTH expressive body language (`V3_POSES` + `Micro-Acting` + `tremor` + lighting shifts) AND the official matte-gouache `<CharacterEmotionAura />` (`src/shared/CharacterEmotionAura.tsx`) — passed directly via `<SculptedSilhouette emotion="anger|indignation|sadness|weeping|awe|surprise|joy|doubt|earnest|stress|serenity" emotionIntensity={0..1} />` (automatically anchored cleanly ABOVE the head/taqiyah/ghutra via `computeEmotionCrownAnchor()`, zero overlap, zero facial features, zero text!). Always match emotion peaks with subtle `moodTint` / `gazeBounceColor` shifts and calibrated camera punch-ins.

---

## 5. Cohesive Visual Direction (100% Code-Built Stage-Lock Backdrops), Sacred Semiotics & Audible Halal Sound
- **100% Code-Built Matte Painterly Gouache Backdrops + True 2.5D Stage-Lock Architecture (ZERO Raster Images!):**
  - Strictly avoid raster `bg-01..03.jpg` plates (`bgImage={undefined}`). Author bespoke scene-specific procedural matte-gouache architectural worlds in `components/SceneBackdrops.tsx` (always using React `useId()` on every SVG `<defs>` id).
  - **Enforce True 2.5D Stage-Lock (Eliminates Floating / Disconnected Characters on Camera Zoom & Centering!):**
    - `background` (`0.32×` parallax): Distant exterior sky, clouds, dawn/sunset glow, distant silhouettes visible live through true `fillRule="evenodd"` arch/window cutouts.
    - `midground` (`1.00×` hero camera plane): Unified room/courtyard architecture (`*Stage` painted BEFORE props & characters) — walls, arches, alcove shelves, bookshelves, tabletops, floors, carpets, puddles, plinths, props, and characters locked on the EXACT same `1.00×` transform so feet & props NEVER drift or float under any zoom, pan, or punch-in!
    - `foreground` (`1.55×` parallax): Optional soft out-of-focus foreground framing piers outside `x ∈ [176, 904]`.
  - Anchor every wall/floor prop physically using `<WallCastShadow />` and `<PropGroundShadow />`. Use `GlowingSmartphone placement="tabletopFlat" | "tabletopFaceDown"` on tables/rugs (NEVER float an upright phone vertically on its bottom edge!).
  - Leave `showReflection={false}` (default) on matte floors (wood, stone, carpet); enable `showReflection={true}` ONLY on wet/polished marble surfaces (auto-masked with vertical gradient fade).
- **Sacred / Organic Semiotics (ZERO Sci-Fi HUDs!):**
  - Strictly forbid radar crosshairs, concentric target reticles, dashed wireframe HUD ceilings, and red video-game lock-on chevrons in spiritual scenes.
  - Use `<ArchitecturalSkylightShaft />`, `<WaterRippleMirror />`, `<OrganicStoneCrack />`, and `<ShadowVeilCurtain />` (`SacredMetaphors.tsx`).
- **9:16 Vertical Shot Grammar, Official Transitions & Mandatory Audible Transition SFX:**
  - Never stay in `wideEstablishing` for every scene (wastes the upper 55% of mobile screens!). Mix at least **3 real shot sizes** per film using `SHOT_PRESETS` & `transitionBetweenShots()` (`wideEstablishing`, `mediumTwoShot`, `mediumHero`, `mediumCloseUp`, `closeupHands`, `lowAngleAwe`, `highAngleSolitude`).
  - **Official 30-Transition Catalog (`.agent/rules/transitions-catalog.md`):** Balance clean **Hard Cuts** with purpose-fit single-mount RTL-aware transitions selected from `OFFICIAL_TRANSITION_CATALOG` (`01–30`) via named factories or `createOfficialTransition('01'..'30', opts)` / `recommendTransitionsForMood(mood)`. Avoid legacy `staggerTransition` (`6×` mount) and `glitchTearTransition` (`8×` mount), and avoid chaining more than 2 high-intensity transitions back-to-back.
  - **Mandatory Audible Click-Free Transition SFX:** Every scene transition MUST be paired with its matched, clearly audible 100% halal sound effect via **`buildTransitionSfxCues()`** + `<FadedSfxTrack />` (calibrated mix `volume: 0.14` subtle / `0.17` medium / `0.20` dynamic, `preLapSec: 0.06`, gentle `duckStrength: 0.22`).
- **Calibrated Platform Safe Zones (Reduced Bottom Margin) & Retention-Friendly Branding:**
  - `safeZones`: `topWatermarkTop: 188` (clears YouTube Shorts / Reels / TikTok Search/`⋮` & Dynamic Island), **`bottomUiInset: 340`** (`bottomSafeY: 1580` — reduced official bottom margin reclaiming generous vertical stage space while clearing platform lower bars!).
  - `<TopCornerSignature outroStartFrame={starts.outro} />` (`logoHeight={60}` default, `top={188}` default).
  - **`<SnappyStingOutro mode="luminous-float" anchorYPercent={34} />`** (canonical): floats emblem gently in upper architectural negative space over a soft warm radial cushion (NO abrupt 94% black screen covering the final frame & NO overlapping character heads!), with widened non-colliding astrolabe rings (`r=188/214`), anti-banding grain dither, and silky halal `logoSilkBloom` (**NEVER `ding.wav`**).
  - When the script allows, design a **Seamless Loop** bridging the closing frame's mood/breeze softly back into Frame 0!
- **100% Instrument-Free Halal Audio:** Real CC0 organic foley only (`public/sfx/halal/`, `public/sfx/studio/`). **NEVER** use `ding.wav` or musical instruments.

---

## 6. Canonical v10.0 30fps Automated Pipeline
1. Configure Your Channel (once, or whenever switching channels/brands):
   ```bash
   cd remotion
   npm run setup:ui   # Visual browser wizard (drag-and-drop logo + live preview)
   # OR: npm run setup
   ```
2. Scaffold Isolated Project (`storyboard.md`, `source.json`, `config.ts`, `Main.tsx`, `Scene01Opening.tsx`, registered in `Root.tsx`):
   ```bash
   cd remotion
   npm run new -- <slug> --title="<title>" --speaker="<speaker-name>" --mood=serenity
   ```
2. Adaptive Audio Prep (`30fps` + `--clean` voice polish + mono-safe click-free `--mood` bed + `suggestedSceneCuts`):
   ```powershell
   node scripts/prepare-v4-audio.mjs "<raw-input-audio>" <slug> --mood=serenity --clean --drops=t1,t2
   ```
3. Automated Policy Lint + Typecheck + Unit Tests + Scoped Safe-Zone Visual QA:
   ```powershell
   npm.cmd run lint:policy -- <slug>
   npm.cmd run typecheck; npm.cmd run test:physics
   node scripts/fast-qa-stills.mjs <slug> "<artifact-scratch-dir>" 0,f2,f3,f4,f5 --safezones
   ```
4. Single-Command Scoped Broadcast Export (`CRF 12` intermediate -> explicit `bt709/tv` + post-mix `alimiter -1.5 dBFS` + `AAC 192k` + `exit(1)` on audit fail + `--pack` publishing kit):
   ```powershell
   npm.cmd run export -- <slug> --pack
   ```
5. Archive Heavy Completed Media (keeps TS source intact):
   ```powershell
   npm.cmd run archive -- <old-slug> --dry-run
   ```
