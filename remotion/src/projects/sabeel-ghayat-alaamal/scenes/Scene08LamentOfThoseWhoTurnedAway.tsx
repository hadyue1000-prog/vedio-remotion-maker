import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  computeSmoothPivot,
  computeWalkLocomotion,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_GHAYAT_ALAAMAL_CONFIG,
  STEADY_RAISED_THOBE_PROPS,
  getAamalRmsAtTime,
} from '../config';
import { MinimalDivineOpenPortal } from '../components/StoryVisuals';

/**
 * Scene 8 (64.47s – 76.50s | 361f @ 30fps; final 30f overlapped by SnappyStingOutro mode="overlay")
 * Spoken: «فيا خيبة العاصين! يا خيبة الذين رجعوا عني! يا خيبة العاصين، الذين لم يؤملوه سبحانه وبحمده!»
 * Poignant Multi-Character Contrast Choreography (Raised Steady Thobes + Visible Moving Legs):
 * - Right (`x = 835`): The Wide-Open Golden Sanctuary Portal radiates warm beckoning light leftward across the stone terrace.
 * - Heedless Figures 1 & 2 (`midnight` & `charcoal`): Walk steadily AWAY leftward into cold indigo shadows
 *   (`-0.25..6.8s`, heavy bowed stride with clearly visible moving legs under steady raised thobes!) — embodying «الذين رجعوا عني!».
 * - Hero Believer (`ivory` + `taqiyah`): Starts walking leftward with them (`-0.15..3.35s`), halts at the shadow border (`3.35..4.65s`),
 *   turns his head back rightward toward the warm Golden Portal (`headYaw: +0.94`, `4.65..5.55s`), executes a smooth
 *   `computeSmoothPivot` (`5.55..6.35s`, zero teleporting!), and strides decisively BACK RIGHTWARD INTO THE LIGHT (`6.45..10.05s`,
 *   brisk purposeful stride with crystal-clear moving legs!), raising cupped palms in hopeful serenity (`dhikrPalms` -> `sereneRida`)
 *   right on «سبحانه وبحمده!» as the fast 1.00s Sabeel outro blooms smoothly over the final tail!
 */
export const Scene08LamentOfThoseWhoTurnedAway: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={8}
      sceneStartSec={SABEEL_GHAYAT_ALAAMAL_CONFIG.starts.s8 / SABEEL_GHAYAT_ALAAMAL_CONFIG.fps}
      getRms={getAamalRmsAtTime}
      moodPreset="sorrow"
      bgImage={SABEEL_GHAYAT_ALAAMAL_CONFIG.plates.cosmicHorizonDawn}
      bgImageOpacity={0.88}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={30}
      particleSpeed={0.92}
      filmGrainOpacity={0.052}
      renderScene={({ localSec }) => {
        const groundY = 1565;
        const portalX = 845;

        // Pattern Interrupt Camera: slow zoom-in + emotional punches on "فيا خيبة العاصين" (0.35s), "رجعوا عني" (3.55s), and Hero's return (6.45s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 12.03,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.1,
          panXFrom: 16,
          panXTo: -26,
          panYFrom: 10,
          panYTo: -16,
          interruptCadenceSec: 2.55,
          punches: [
            {
              atSec: 3.55, // Global 68.02s: «يا خيبة الذين رجعوا عني!»
              zoomBoost: 0.08,
              panX: 16,
              attackSec: 0.16,
              holdSec: 0.45,
              releaseSec: 0.95,
              vignetteBoost: 0.18,
              microShakePx: 2.2,
            },
            {
              atSec: 6.45, // Hero turns back & walks into the Golden Sanctuary Light
              zoomBoost: 0.09,
              panX: -22,
              panY: -14,
              attackSec: 0.18,
              holdSec: 0.55,
              releaseSec: 1.2,
              vignetteBoost: 0.14,
              microShakePx: 1.8,
            },
          ],
        });

        // 1. Two Heedless Figures (`midnight` & `charcoal`): Walk steadily AWAY leftward into cold shadow ("رجعوا عني!")
        const away1 = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 6.1,
          fromX: 590,
          toX: -65,
          scale: 1.82,
          weary: true,
          bobPercent: 0.041,
          phaseOffset: 0.5,
          restPose: V3_POSES.heavyTrudge,
        });
        const away1Alpha = 1 - Easing.in(Easing.quad)(
          interpolate(localSec, [4.6, 6.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const away2 = computeWalkLocomotion({
          localSec,
          startSec: 0.25,
          endSec: 7.45,
          fromX: 660,
          toX: -75,
          scale: 1.74,
          weary: true,
          bobPercent: 0.04,
          phaseOffset: 2.1,
          restPose: V3_POSES.heavyTrudge,
        });
        const away2Alpha = 1 - Easing.in(Easing.quad)(
          interpolate(localSec, [5.8, 7.3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 2. Hero Believer (`ivory` + `taqiyah`): Starts walking away left -> Halts -> Glances back right -> Smooth Pivot -> Walks BACK INTO GOLDEN LIGHT!
        const heroScale = 1.98;
        const hWalkLeft = computeWalkLocomotion({
          localSec,
          startSec: -0.15,
          endSec: 3.35,
          fromX: 530,
          toX: 355,
          scale: heroScale,
          weary: true,
          bobPercent: 0.042,
          restPose: V3_POSES.heavyTrudge,
        });
        const hPivot = computeSmoothPivot(localSec, 5.45, 0.82, -1, 1);
        const hWalkBackToLight = computeWalkLocomotion({
          localSec,
          startSec: 6.35,
          endSec: 9.85,
          fromX: 355,
          toX: 695,
          scale: heroScale,
          weary: false,
          bobPercent: 0.044,
          phaseOffset: hWalkLeft.walkPhase,
          restPose: V3_POSES.dhikrPalms,
          obstacle: {
            x: portalX - 110,
            halfWidth: 16,
            openProgress: 1, // Portal is wide open!
            clearanceMargin: 28,
          },
        });

        const hX = localSec < 6.35 ? hWalkLeft.x : hWalkBackToLight.x;
        const hBob = localSec < 6.35 ? hWalkLeft.bobOffsetPx : hWalkBackToLight.bobOffsetPx;
        const hFacing = localSec < 5.45 ? -1 : localSec < 6.35 ? hPivot.facing : 1;
        const hTurnScale = localSec >= 5.45 && localSec < 6.35 ? hPivot.turnScaleX : 1;

        // Glancing back over shoulder right toward the Golden Light before pivoting!
        const glanceBackT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.35, 5.3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const finalSereneT = Easing.out(Easing.cubic)(
          interpolate(localSec, [9.85, 11.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let hPose = hWalkLeft.pose;
        if (localSec >= 3.35 && localSec < 5.45) {
          hPose = lerpV3Pose(V3_POSES.heavyTrudge, V3_POSES.idle, glanceBackT * 0.72);
        } else if (localSec >= 5.45 && localSec < 6.35) {
          hPose = lerpV3Pose(V3_POSES.idle, V3_POSES.aweLookUp, hPivot.progress);
        } else if (localSec >= 6.35 && localSec < 9.85) {
          hPose = hWalkBackToLight.pose;
        } else if (localSec >= 9.85) {
          hPose = lerpV3Pose(V3_POSES.dhikrPalms, V3_POSES.sereneRida, finalSereneT);
        }

        // Lighting shifts gradually from poignant cool sorrow -> radiant warm golden hope as Hero returns to the Sanctuary!
        const warmthProgress = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.2, 10.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost * (1 - warmthProgress * 0.35),
          contrastBoost: cam.contrastBoost,
          moodTint:
            warmthProgress < 0.45
              ? `rgba(10, 18, 38, ${(0.22 * (1 - warmthProgress * 2)).toFixed(3)})`
              : `rgba(255, 224, 150, ${((warmthProgress - 0.45) * 0.24).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Wide-Open Beckoning Golden Sanctuary Portal on Right */}
              <MinimalDivineOpenPortal
                x={portalX}
                groundY={groundY - 12}
                width={260}
                height={570}
                openProgress={1}
                timeSec={localSec}
              />

              {/* Heedless Figure 2 (`charcoal`): Walking away into cold blue shadow */}
              {away2Alpha > 0.02 && (
                <g opacity={away2Alpha}>
                  <SculptedSilhouette
                    {...STEADY_RAISED_THOBE_PROPS}
                    pose={away2.pose}
                    viewAngle="threeQuarter"
                    facing={-1}
                    x={away2.x}
                    y={groundY - 26 - away2.bobOffsetPx}
                    groundY={groundY - 26}
                    scale={1.74}
                    thobePreset="charcoal"
                    headwear="none"
                    moodPreset="sorrow"
                    rimHighlight="#7A9ECA"
                    timeSec={localSec + 0.9}
                  />
                </g>
              )}

              {/* Heedless Figure 1 (`midnight`): Walking away into cold blue shadow */}
              {away1Alpha > 0.02 && (
                <g opacity={away1Alpha}>
                  <SculptedSilhouette
                    {...STEADY_RAISED_THOBE_PROPS}
                    pose={away1.pose}
                    viewAngle="threeQuarter"
                    facing={-1}
                    x={away1.x}
                    y={groundY - 12 - away1.bobOffsetPx}
                    groundY={groundY - 12}
                    scale={1.82}
                    thobePreset="midnight"
                    headwear="taqiyah"
                    moodPreset="sorrow"
                    rimHighlight="#8CB6F0"
                    timeSec={localSec + 0.3}
                  />
                </g>
              )}

              {/* Hero Believer (`ivory` + `taqiyah`): Pauses -> Glances back -> Pivots -> Strides BACK INTO GOLDEN LIGHT! */}
              <g
                transform={`translate(${hX.toFixed(1)}, 0) scale(${hTurnScale.toFixed(3)}, 1) translate(${(-hX).toFixed(1)}, 0)`}
              >
                <SculptedSilhouette
                  {...STEADY_RAISED_THOBE_PROPS}
                  pose={hPose}
                  viewAngle="threeQuarter"
                  facing={hFacing}
                  headYaw={
                    localSec >= 4.2 && localSec < 5.45
                      ? glanceBackT * 0.94
                      : localSec >= 5.45 && localSec < 6.35
                        ? hPivot.headYaw
                        : 0
                  }
                  x={hX}
                  y={groundY + 12 - hBob}
                  groundY={groundY + 12}
                  scale={heroScale}
                  thobePreset="ivory"
                  headwear="taqiyah"
                  moodPreset={warmthProgress > 0.45 ? 'serenity' : 'sorrow'}
                  rimHighlight={warmthProgress > 0.35 ? '#FFFDF2' : '#FFE49C'}
                  innerHeartGlow={0.14 + warmthProgress * 0.48}
                  timeSec={localSec}
                />
              </g>
            </svg>
          ),
        };
      }}
    />
  );
};
