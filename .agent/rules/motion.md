# Sabeel (سبيل) Pure Visual Expressive Cinema Constitution — v10.0 (30fps Native · Zero Text · Faceless)

Mandatory art direction for **ALL Remotion videos** in `d:\Sabeel Studio\remotion`:
- **Canonical Engine:** Native `Remotion 4 + React/SVG 2.5D` (`sabeel-hukm-almusiqa` Veo hybrid run is an **archived experiment only** — do NOT build new videos on Veo).
- **100% Faceless / Aniconic:** ZERO human faces or facial features in characters OR generated background plates.
- **100% ZERO On-Screen Text:** Pure expressive visual storytelling only — NO captions, NO subtitles, NO hook title banners, NO kinetic keywords, NO background watermark words.

---

## 1. Strict Isolation & Zero Unapproved Installs
- **NEVER** run `npm install`, `npm uninstall`, or `npx skills add` without explicitly asking the user first.
- Isolate every new video cleanly inside:
  1. `remotion/src/projects/<slug>/` (`storyboard.md`, `config.ts`, `audioEnvelope.json`, `components/StoryVisuals.tsx`, `scenes/Scene01..N.tsx`, `Main.tsx`).
  2. `remotion/public/inputs/<slug>/` (`sermon.wav`, `bg/bg-01..03.jpg`, `sfx/halal-atmosphere-bed.wav`).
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
1. **100% ZERO On-Screen Text:** Strictly forbid `<HookTitleBanner />`, `<KineticKeywordOverlay />`, `watermarkText` / `<WatermarkTypography />`, subtitles/captions, or AI text in background plates. Only `<TopCornerSignature />` and `<SnappyStingOutro />` emblem appear.
2. **100% Faceless / Aniconic:** Never render eyes, mouths, noses, or realistic faces on characters or inside AI background plates. Tell emotion through hands, head tilt/yaw, shoulders, posture, breathing, lighting, and motion timing.
3. **Arabic RTL Visual Direction (`STUDIO_DEFAULTS.rtlVisualFlow` — Right → Left):**
   - Root container MUST declare `dir="rtl" lang="ar"` (`lint-policy.mjs` checks `Main.tsx`).
   - **Spatial Timeline & Progression:** **Right** = start / entry / past / cause / "before" / virtue scale side («أصحاب اليمين»); **Left** = progress / destination / future / result / "after". Default forward walk moves **Right → Left** (`fromX > toX`, `facing = -1`); walking Left → Right conveys hesitation, flashback, return, or moving against the crowd.
   - **Culturally Accurate Arabic Props & Motion:** `SculptedOpenMushaf` flips **Left → Right** (`readingDirection="rtl"` default; keep elevated on `showStand={true}`, never flat on the ground), `GlowingSmartphone` abstract feed bars align **right** with heart on the **left** (`dir="rtl"` default), `TopCornerSignature` progress bar (`270deg`) & `SnappyStingOutro` sheen sweep **Right → Left**, forward slide uses `rtlForwardSlideTransition()`, and `diagonalWipe` sweeps **Right → Left** (`direction: 'rtl'` default). Pass `facing={-1}` on `PrayerMatSanctuary` / `ModernWorkDesk`, `beamSide="left"` on `ModernWindowBlinds`, and `handleSide="left"` on `LockedRoomDoor` when staging from the right wall.
   - **Dual-UI Safe Zones (`x ∈ [176, 904]`, `y ∈ [188, 1420]`):** Arabic YouTube Shorts & TikTok mirror engagement buttons onto the **LEFT (`0..176px`)**, while English UI & some Reels place them on the **RIGHT (`904..1080px`)**. Keep hero faces, hands, and focal props inside `x = 176..904` and verify with `fast-qa-stills.mjs --safezones` (defaults to `--ui-dir=both`).
4. **Frame-0 Immediate Action:** Launch directly into unmistakable active motion within `0.5s` (`startSec < 0` on opening action) with audio onset `<= 0.05s`.
5. **Real Pattern Interrupt (`<= 3.0s` Rule):** Combine `computePatternInterruptCamera()` (`Slow Zoom-in` + vocal-beat `Quick Punch-in` + `vignetteBoost`) with meaningful acting beats or shot changes so the frame NEVER feels stagnant > `3.0s`.

---

## 4. Character Engine (`SculptedSilhouetteRig` + `MotionPhysics.ts`)
1. **Steady Raised Arabic Thobe:** `garmentMode="thobe"`, `steadyThobe={true}`, `thobeHemLift={34}`, `scarfWind={0}`. Skirt stays dignified and steady while sculpted lower legs & feet step visibly underneath. ZERO `showCloak` / `showScarf`.
2. **Short Dignified Steps (`computeWalkLocomotion`):** `stride = 15.5°` normal / `12.5°` weary, phase-shifted natural knee flexion, locked via `strideCyclePx = (weary ? 68 : 82) * scale`, soft `bobPercent = 0.035`.
3. **2.5D Perspective Depth Walking (`computeDepthWalk`):** Move characters naturally toward (`viewAngle="front"`) or away into the horizon (`viewAngle="back"`) with perspective `scale` & `groundY` tracking and alternating foot lift.
4. **50+ Verified Poses (`V3_POSES`) & Multi-Stage Transitions:** Use interaction/parable poses (`comfortHandOnShoulder`, `pointingHorizon`, `dialogueListen`, `dialogueExplain`, `carryingHeavyBurden`, `dropBurdenRelief`, `mirrorReflectionGaze`, `protectiveEmbraceStand`) and biomechanical level transitions (`buildSujoodToStandingPose`, `buildKneelToStandingPose`).
5. **Real Physics & Anti-Clipping:** Enforce `STAGE_Z_LAYERS`, pass `obstacle` into `computeWalkLocomotion()`, and use `computeBallisticArc()` / `computeGravityDrop()` for all thrown/falling props.

---

## 5. Cohesive Visual Direction, Sacred Semiotics & 100% Halal Sound
- **Unified Matte Painterly Gouache Style (Eliminates "Paper Cutout on 3D Photo" Clash!):**
  - Generate `bg-01..03.jpg` as **minimalist matte architectural gouache / soft editorial paper-cinema illustrations** (use `BRAND_THEME.visualStyle.backdropPromptAnchor`). Strictly avoid glossy photorealistic 3D floors/walls that clash with flat SVG characters.
  - Anchor every wall/floor prop physically using `<WallCastShadow />` and `<PropGroundShadow />`. Use `GlowingSmartphone placement="tabletopFlat" | "tabletopFaceDown"` on tables/rugs (NEVER float an upright phone vertically on its bottom edge!).
  - Leave `showReflection={false}` (v10 default) on matte floors (wood, stone, carpet); enable `showReflection={true}` ONLY on wet/polished marble surfaces (auto-masked with vertical gradient fade).
- **Sacred / Organic Semiotics (ZERO Sci-Fi HUDs!):**
  - Strictly forbid radar crosshairs, concentric target reticles, dashed wireframe HUD ceilings, and red video-game lock-on chevrons in spiritual scenes.
  - Use `<ArchitecturalSkylightShaft />`, `<WaterRippleMirror />`, `<OrganicStoneCrack />`, and `<ShadowVeilCurtain />` (`SacredMetaphors.tsx`).
- **9:16 Vertical Shot Grammar & Editing Discipline:**
  - Never stay in `wideEstablishing` for every scene (wastes the upper 55% of mobile screens!). Mix at least **3 real shot sizes** per film using `SHOT_PRESETS` & `transitionBetweenShots()` (`wideEstablishing`, `mediumTwoShot`, `mediumHero`, `mediumCloseUp`, `closeupHands`, `lowAngleAwe`, `highAngleSolitude`).
  - Prefer **clean hard cuts** or fast single-mount v10 transitions (`dipToEspressoTransition`, `warmLightWashTransition`, `softPushSlideTransition`, `irisSilhouetteTransition`). Avoid legacy `staggerTransition` (`6×` mount) and `glitchTearTransition` (`8×` mount).
- **Calibrated Platform Safe Zones & Retention-Friendly Branding:**
  - `safeZones`: `topWatermarkTop: 188` (clears YouTube Shorts / Reels / TikTok Search/`⋮` & Dynamic Island), `bottomUiInset: 500` (clears descriptions, subscribe button & audio pill).
  - `<TopCornerSignature outroStartFrame={starts.outro} />` (`logoHeight={60}` default, `top={188}` default).
  - **`<SnappyStingOutro mode="luminous-float" anchorYPercent={38} />`** (v10 canonical): floats emblem gently in upper architectural negative space over a soft warm radial cushion (NO abrupt 94% black screen covering the final frame & NO overlapping character heads!), with widened non-colliding astrolabe rings (`r=188/214`), anti-banding grain dither, and silky halal `logoSilkBloom` (**NEVER `ding.wav`**).
  - When the script allows, design a **Seamless Loop** bridging the closing frame's mood/breeze softly back into Frame 0!
- **100% Instrument-Free Halal Audio:** Real CC0 organic foley only (`public/sfx/halal/`, `public/sfx/studio/`). **NEVER** use `ding.wav` or musical instruments.

---

## 6. Canonical v10.0 30fps Automated Pipeline
1. Scaffold Isolated Project (`storyboard.md`, `source.json`, `config.ts`, `Main.tsx`, `Scene01Opening.tsx`, registered in `Root.tsx`):
   ```powershell
   Set-Location "d:\Sabeel Studio\remotion"
   npm.cmd run new -- <slug> --title="<ar-title>" --speaker="<speaker-name>" --mood=serenity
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
