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
3. **Frame-0 Immediate Action:** Launch directly into unmistakable active motion within `0.5s` (`startSec < 0` on opening action) with audio onset `<= 0.05s`.
4. **Real Pattern Interrupt (`<= 3.0s` Rule):** Combine `computePatternInterruptCamera()` (`Slow Zoom-in` + vocal-beat `Quick Punch-in` + `vignetteBoost`) with meaningful acting beats or shot changes so the frame NEVER feels stagnant > `3.0s`.

---

## 4. Character Engine (`SculptedSilhouetteRig` + `MotionPhysics.ts`)
1. **Steady Raised Arabic Thobe:** `garmentMode="thobe"`, `steadyThobe={true}`, `thobeHemLift={34}`, `scarfWind={0}`. Skirt stays dignified and steady while sculpted lower legs & feet step visibly underneath. ZERO `showCloak` / `showScarf`.
2. **Short Dignified Steps (`computeWalkLocomotion`):** `stride = 15.5°` normal / `12.5°` weary, phase-shifted natural knee flexion, locked via `strideCyclePx = (weary ? 68 : 82) * scale`, soft `bobPercent = 0.035`.
3. **2.5D Perspective Depth Walking (`computeDepthWalk`):** Move characters naturally toward (`viewAngle="front"`) or away into the horizon (`viewAngle="back"`) with perspective `scale` & `groundY` tracking and alternating foot lift.
4. **50+ Verified Poses (`V3_POSES`) & Multi-Stage Transitions:** Use interaction/parable poses (`comfortHandOnShoulder`, `pointingHorizon`, `dialogueListen`, `dialogueExplain`, `carryingHeavyBurden`, `dropBurdenRelief`, `mirrorReflectionGaze`, `protectiveEmbraceStand`) and biomechanical level transitions (`buildSujoodToStandingPose`, `buildKneelToStandingPose`).
5. **Real Physics & Anti-Clipping:** Enforce `STAGE_Z_LAYERS`, pass `obstacle` into `computeWalkLocomotion()`, and use `computeBallisticArc()` / `computeGravityDrop()` for all thrown/falling props.

---

## 5. Cohesive Visual Direction, Sacred Semiotics & 100% Halal Sound
- **Flat Minimal Luminous** (`1.8–2.8px` consistent strokes, cohesive matte painterly/illustrated backdrops — avoid hyper-real glossy 3D textures that clash with flat silhouettes, and avoid sci-fi HUD/radar crosshairs or dashed wireframe overlays in spiritual scenes).
- Head-relative prop scaling (`getProportionalPropScale`), fast layered radial `<SoftGroundShadow />` (`useGaussianBlur = false` default), CSS-blur-free volumetric light shafts, and mood-synced lighting (`MOOD_LIGHTING_PRESETS`).
- **100% Instrument-Free Halal Audio:** Real CC0 organic foley only (`public/sfx/halal/`, `public/sfx/studio/`). **NEVER** use `ding.wav` or musical instruments.
- **Top-Right Watermark & Fast Outro:** `<TopCornerSignature outroStartFrame={starts.outro} />` + `<SnappyStingOutro mode="overlay" />` (`30f`, unclipped glow, silky `logoSilkBloom`).

---

## 6. Canonical v10.0 30fps Pipeline
1. Adaptive Audio Prep (`30fps` + adaptive noise-floor valleys & `suggestedSceneCuts`):
   ```powershell
   node "d:\Sabeel Studio\remotion\scripts\prepare-v4-audio.mjs" "<raw-input-audio>" <slug> --drops=t1,t2
   ```
2. Typecheck + Isolated Fast Visual QA (set optional `SABEEL_CHROME_PATH` env var if overriding browser discovery):
   ```powershell
   Set-Location "d:\Sabeel Studio\remotion"; npm.cmd run typecheck
   node "d:\Sabeel Studio\remotion\scripts\fast-qa-stills.mjs" <slug> "<artifact-scratch-dir>" 0,f2,f3,f4,f5,f6
   ```
3. Single-Command Isolated Broadcast Export (`30fps` -> `yuv420p/bt709/+faststart` -> automated `ffprobe` & `ebur128` audit):
   ```powershell
   Set-Location "d:\Sabeel Studio\remotion"; npm.cmd run export -- <slug>
   ```
