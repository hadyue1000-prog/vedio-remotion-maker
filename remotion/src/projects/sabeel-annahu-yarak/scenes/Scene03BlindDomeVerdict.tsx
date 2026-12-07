import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeDepthWalk,
  computePatternInterruptCamera,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_ANNAHU_YARAK_CONFIG,
  V9_THOBE_STYLE,
  getAnnahuYarakRmsAtTime,
} from '../config';
import { CelestialWitnessBeam, IllusionBlindDomeAndSnap } from '../components/StoryVisuals';

/**
 * Scene 3 (16.00s – 22.00s | 190f @ 30fps, +10f transition) — 100% Pure Visual (ZERO Text!)
 * Spoken:
 *  - local 0.50–3.50s (global 16.50–19.50s): «ولئن كنتَ تظنُّ أنه لا يراك» (peaks 16.90s=0.90s, 18.27s=2.27s)
 *  - local 3.50–4.33s (global 19.50–20.33s): Dramatic Silence Drop (`20.25s = 4.25s`)!
 *  - local 4.33–5.00s (global 20.33–21.00s): «فقد كفرت.» (solemn resonance tap at 5.33s)
 *
 * 2.5D Depth Walk + Blind Dome Shatter Parable:
 * - Hero walks straight TOWARD camera down the monumental dark basalt colonnade (`computeDepthWalk`,
 *   `viewAngle="front"`, `scale: 1.34 -> 2.04`, `groundY: 1375 -> 1585`) under an infinite starry sky & bright zenith beam.
 * - As he advances (`0.45..3.2s`), 3 dark opaque slate-iron shutter shells (`IllusionBlindDomeAndSnap`) close tight
 *   over his own head — absurdly pretending to hide from the entire luminous sky while raising hands to shield his eyes!
 * - Meanwhile, the glowing golden vertical `FaithTetherCord` linking his chest to the heavens vibrates taut (`3.1..4.32s`).
 * - At `local 4.32s` («فقد كفرت.» — MASSIVE Quick Punch-In + micro-shake + silence drop!):
 *   The golden tether SNAPS in two, the dark illusion dome SHATTERS into 6 ballistic obsidian-crimson shards
 *   bouncing realistically onto the basalt stone (`computeBallisticArc`), and his inner heart-light drops to ZERO!
 */
export const Scene03BlindDomeVerdict: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_ANNAHU_YARAK_CONFIG.starts.s3 / SABEEL_ANNAHU_YARAK_CONFIG.fps}
      getRms={getAnnahuYarakRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_ANNAHU_YARAK_CONFIG.plates.obsidianHorizon}
      bgImageOpacity={0.93}
      bgImageScale={1.15}
      particleColor="#FFE49C"
      particleSecondary="#FF6B63"
      particleCount={26}
      particleSpeed={0.85}
      filmGrainOpacity={0.055}
      renderScene={({ localSec, rms }) => {
        const snapSec = 4.32; // Exact match to global 20.32s ("فقد كفرت.")!

        // Pattern Interrupt Camera: taut slow push-in -> huge dramatic punch-in on "فقد كفرت." + echo tremor at 5.33s!
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 6.0,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.11,
          panYFrom: 20,
          panYTo: -10,
          interruptCadenceSec: 2.2,
          punches: [
            {
              atSec: 2.25, // Global 18.25s: "أنه لا يراك" — shutters slam shut
              zoomBoost: 0.055,
              attackSec: 0.16,
              holdSec: 0.4,
              releaseSec: 0.85,
              vignetteBoost: 0.14,
              microShakePx: 1.8,
            },
            {
              atSec: snapSec, // Global 20.32s: "فقد كفرت." — tether snaps & dome shatters!
              zoomBoost: 0.135,
              panY: -18,
              attackSec: 0.12,
              holdSec: 0.65,
              releaseSec: 1.3,
              vignetteBoost: 0.34,
              microShakePx: 4.8,
            },
            {
              atSec: 5.33, // Global 21.33s: subtle reverberating solemn pulse matching speaker tap
              zoomBoost: 0.03,
              attackSec: 0.1,
              holdSec: 0.18,
              releaseSec: 0.45,
              vignetteBoost: 0.08,
              microShakePx: 1.6,
            },
          ],
        });

        // 1. 2.5D Perspective Depth Walk straight toward camera from Frame 0 (`startSec = -0.45`!)
        const depthWalk = computeDepthWalk({
          localSec,
          startSec: -0.45,
          endSec: 2.95,
          fromX: 540,
          toX: 540,
          fromGroundY: 1375,
          toGroundY: 1585,
          fromScale: 1.34,
          toScale: 2.04,
          direction: 'toward',
          stepsPerSec: 2.25,
          restPose: V3_POSES.frontStanding,
        });

        // 2. Hero tucks arms tightly inward with bowed head as the blind dome encloses him (ZERO wall clipping!)
        const coverEyesT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.55, 2.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const slumpT = Easing.out(Easing.cubic)(
          interpolate(localSec, [snapSec, snapSec + 0.48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const frontShieldPose = {
          ...V3_POSES.frontStanding,
          lShoulder: 20,
          lElbow: 42,
          rShoulder: 20,
          rElbow: 42,
          headTilt: 18,
        };
        const frontHollowSlump = {
          ...V3_POSES.frontStanding,
          lShoulder: 10,
          lElbow: 14,
          rShoulder: 10,
          rElbow: 14,
          headTilt: 28,
          torsoLean: 6,
        };

        const activePose =
          localSec < snapSec
            ? lerpV3Pose(V3_POSES.frontStanding, frontShieldPose, coverEyesT)
            : lerpV3Pose(frontShieldPose, frontHollowSlump, slumpT);

        // 3. Blind shutter enclosure progress + pre-snap cord tension
        const domeClose = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.45, 3.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const tension = Easing.in(Easing.quad)(
          interpolate(localSec, [3.05, snapSec], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const snapped = localSec >= snapSec;
        const postSnapFlash =
          snapped && localSec < snapSec + 0.28
            ? Math.sin(((localSec - snapSec) / 0.28) * Math.PI)
            : 0;

        // Track head & chest Y calibrated to exact 2.5D stature (`scale=2.0 -> head center ~468px above floor`)!
        const scaleRatio = depthWalk.scale / 2.0;
        const headY = depthWalk.groundY - 468 * scaleRatio;
        const chestY = depthWalk.groundY - 335 * scaleRatio;

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost + (snapped ? 0.14 : 0),
          contrastBoost: cam.contrastBoost + (snapped ? 0.08 : tension * 0.04),
          moodTint:
            postSnapFlash > 0.02
              ? `rgba(255, 107, 99, ${(postSnapFlash * 0.22).toFixed(3)})`
              : snapped
                ? 'rgba(28, 5, 8, 0.22)'
                : undefined,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Vast Luminous Cosmic Zenith Canopy shining cleanly over the entire open colonnade */}
              <CelestialWitnessBeam
                cx={540}
                topY={0}
                groundY={depthWalk.groundY}
                topWidth={270}
                bottomWidth={640}
                intensity={snapped ? 0.62 : 0.88}
                tint={snapped ? 'crimsonGold' : 'starkWhite'}
                showAstrolabe={true}
                astrolabeY={385}
                astrolabeRadius={164}
                rms={rms}
                timeSec={localSec}
              />

              {/* BACK LAYER: Golden vertical Faith Tether + crimson post-snap rim aura (NEVER slices across hero's face!) */}
              <IllusionBlindDomeAndSnap
                layer="back"
                cx={depthWalk.x}
                chestY={chestY}
                headY={headY}
                topY={385}
                groundY={depthWalk.groundY}
                closeProgress={domeClose}
                tension={tension}
                snapSec={snapSec}
                localSec={localSec}
              />

              {/* Hero advancing in 2.5D depth — ivory dims to stark slate-obsidian when the tether snaps! */}
              <SculptedSilhouette
                {...V9_THOBE_STYLE}
                pose={activePose}
                viewAngle={depthWalk.viewAngle}
                depthWalkPhase={depthWalk.depthWalkPhase}
                depthWalkBlend={depthWalk.depthWalkBlend}
                headYaw={!snapped && localSec > 1.8 ? Math.sin(localSec * 3.5) * 0.22 : 0}
                x={depthWalk.x}
                y={depthWalk.groundY}
                groundY={depthWalk.groundY}
                scale={depthWalk.scale}
                thobePreset={snapped ? 'slate' : 'ivory'}
                color={snapped ? '#2F3442' : undefined}
                backColor={snapped ? '#181B24' : undefined}
                headwear="none"
                moodPreset="awe"
                rimHighlight={snapped ? '#FF9A90' : '#FFF4D4'}
                innerHeartGlow={snapped ? 0 : Math.max(0.06, 0.34 * (1 - domeClose * 0.72))}
                timeSec={localSec}
              />

              {/* FRONT LAYER: Wide Opaque Blind Dome -> SHATTERS into 6 ballistic shards bouncing on stone! */}
              <IllusionBlindDomeAndSnap
                layer="front"
                cx={depthWalk.x}
                chestY={chestY}
                headY={headY}
                topY={385}
                groundY={depthWalk.groundY}
                closeProgress={domeClose}
                tension={tension}
                snapSec={snapSec}
                localSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
