# Sabeel (سبيل) Pure Visual Minimalist Cinematic Shorts Constitution — v9.0 (30fps Native + 2.5D Depth + Bespoke Parables)

Mandatory art direction, bespoke visual-parable storytelling (100% ZERO on-screen text), raised steady Arabic Thobe with short natural steps, 2.5D depth walking (`front`/`back`), 50 expressive poses, real physics, fast zero-blur shadows & volumetric shafts, silky halal sound design, and isolated single-command 30fps broadcast export for **ALL Remotion videos** in `d:\Sabeel Studio\remotion`.

---

## 1. Strict Isolation & Zero Unapproved Installs
- **NEVER** run `npm install` or `npx skills add` without explicitly asking the user first.
- Isolate every new video cleanly inside:
  1. `remotion/src/projects/<slug>/` (`storyboard.md`, `config.ts`, `audioEnvelope.json`, `components/StoryVisuals.tsx`, `scenes/Scene01..N.tsx`, `Main.tsx`).
  2. `remotion/public/inputs/<slug>/` (`sermon.wav`, `bg/bg-01..03.jpg`, `sfx/halal-atmosphere-bed.wav`).
  3. Register `<Composition id="<slug>" fps={30} ... />` in `remotion/src/Root.tsx`.
  4. Export output to `remotion/out/<slug>.mp4` via `npm.cmd run export -- <slug>`.

---

## 2. Bespoke Scenario & Visual Parable Design (`storytelling-playbooks.md`)
- Read `.agent/rules/storytelling-playbooks.md` before designing scenes and write a concise `storyboard.md` inside `remotion/src/projects/<slug>/`.
- **NEVER recycle a generic walk-and-glow template!** Give every video its own tailored visual parable (e.g., Twin-Shadow inner Nafs vs. scattered Shaytan traps, Contemporary Everyday room/phone mirror, 2.5D corridor journey, ballistic rock/bait physics, scale/ocean contrast, crowd vs. awakening, mentor dialogue).
- Mix at least **3 choreography modes** per film: short-step lateral walk (`computeWalkLocomotion`), 2.5D depth walk (`computeDepthWalk`), intimate close-up acting/dialogue/props, and physics-driven parable visuals (`computeBallisticArc` / `computeGravityDrop`).

---

## 3. Pure Visual Storytelling (100% ZERO On-Screen Text) & Frame-0 Hook
1. **100% ZERO On-Screen Text:** Strictly forbid `<HookTitleBanner />`, `<KineticKeywordOverlay />`, `watermarkText` / `<WatermarkTypography />`, subtitles, or AI text in background plates. Only `<TopCornerSignature />` (top-right emblem) and `<SnappyStingOutro />` (`1.00s` overlay logo) appear.
2. **Frame-0 Immediate Action:** Launch directly into unmistakable active motion within `0.5s` (`startSec < 0` on opening action) with audio onset `<= 0.05s`.
3. **Pattern Interrupt (`<= 3.0s` Rule):** Use `computePatternInterruptCamera()` (`Slow Zoom-in` + vocal-beat `Quick Punch-in` + `vignetteBoost`) so the camera NEVER sits static > `3.0s`.

---

## 4. Character Engine v9.0 (`SculptedSilhouetteRig` + `MotionPhysics.ts`)
1. **Steady Raised Arabic Thobe (v9.0 Default):** `garmentMode="thobe"`, `steadyThobe={true}`, `thobeHemLift={34}`, `scarfWind={0}`. Skirt stays rock-steady while sculpted lower legs & feet step visibly underneath. ZERO `showCloak` / `showScarf`.
2. **Short Dignified Steps (`computeWalkLocomotion`):** `stride = 15.5°` normal / `12.5°` weary, phase-shifted natural knee flexion, locked via `strideCyclePx = (weary ? 68 : 82) * scale`, soft `bobPercent = 0.035`.
3. **2.5D Perspective Depth Walking (`computeDepthWalk`):** Move characters naturally toward (`viewAngle="front"`) or away into the horizon (`viewAngle="back"`) with automatic perspective `scale` & `groundY` tracking and alternating foot lift!
4. **50 Verified Poses (`V3_POSES`) & Multi-Stage Transitions:** Use the expanded interaction/parable poses (`comfortHandOnShoulder`, `pointingHorizon`, `dialogueListen`, `dialogueExplain`, `carryingHeavyBurden`, `dropBurdenRelief`, `mirrorReflectionGaze`, `protectiveEmbraceStand`) and biomechanical level transitions (`buildSujoodToStandingPose`, `buildKneelToStandingPose`).
5. **Real Physics & Anti-Clipping:** Enforce `STAGE_Z_LAYERS`, pass `obstacle` into `computeWalkLocomotion()`, and use `computeBallisticArc()` / `computeGravityDrop()` for all thrown/falling props.

---

## 5. Fast Visual Polish, Unified Style & Silky Halal Sound
- **Flat Minimal Luminous** (`1.8–2.8px` consistent strokes, zero mixed 3D icons), head-relative prop scaling (`getProportionalPropScale`), fast layered radial `<SoftGroundShadow />` (`useGaussianBlur = false` default), CSS-blur-free volumetric light shafts, and mood-synced lighting (`MOOD_LIGHTING_PRESETS`).
- **Top-Right Watermark & 1.00s Overlay Outro:** `<TopCornerSignature top={136} outroStartFrame={starts.outro} />` + `<SnappyStingOutro mode="overlay" />` (`30f`, unclipped glow, silky `logoSilkBloom` — NEVER `ding.wav`).

---

## 6. Canonical v9.0 30fps Pipeline
1. Adaptive Audio Prep (`30fps` + adaptive noise-floor valleys & `suggestedSceneCuts`):
   ```powershell
   node "d:\Sabeel Studio\remotion\scripts\prepare-v4-audio.mjs" "<raw-input-audio>" <slug> --drops=t1,t2
   ```
2. Typecheck + Isolated Fast Visual QA:
   ```powershell
   Set-Location "d:\Sabeel Studio\remotion"; npm.cmd run typecheck
   node "d:\Sabeel Studio\remotion\scripts\fast-qa-stills.mjs" <slug> "<artifact-scratch-dir>" 0,f2,f3,f4,f5,f6
   ```
3. Single-Command Isolated Broadcast Export (`30fps` -> `yuv420p/bt709/+faststart` -> automated `ffprobe` & `ebur128` audit):
   ```powershell
   Set-Location "d:\Sabeel Studio\remotion"; npm.cmd run export -- <slug>
   ```
