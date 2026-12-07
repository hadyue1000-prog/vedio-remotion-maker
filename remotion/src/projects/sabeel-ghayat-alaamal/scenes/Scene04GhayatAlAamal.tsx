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
import { MinimalGhayatAlAamalBeacon } from '../components/StoryVisuals';

/**
 * Scene 4 (28.30s – 38.80s | 325f @ 30fps)
 * Spoken: «أنا غاية الآمال، فكيف تنقطع الآمال دوني؟ كيف لا تسألونه وترجعون إليه؟ فكيف تنقطع الآمال دوني؟»
 * Triple-Character Returning Choreography (Raised Steady Thobes + Visible Moving Legs):
 * - Above center rises the luminous Celestial Beacon of All Hopes (`MinimalGhayatAlAamalBeacon`).
 * - Hero (`ivory` + `ghutra`): Starts walking wearily leftward away (`-0.25..2.05s`, visible stepping legs!),
 *   glances back upward (`headYaw` turning right `+0.88`), executes a smooth `computeSmoothPivot` (`2.65..3.45s`),
 *   and walks briskly BACK to center (`3.55..5.65s`, visible moving legs!) raising palms in hopeful Du'a (`dhikrPalms` -> `frontDua`).
 * - Traveler Left (`sand` + `taqiyah`): Strides in continuously from far left (`x = 90 -> 310`, `3.75..7.25s`, visible stepping legs!)
 *   and kneels into `humbleDuaKneel` facing the Beacon!
 * - Traveler Right (`charcoal` + `none`): Strides in continuously from far right (`x = 995 -> 770`, `4.25..7.75s`, visible stepping legs!)
 *   and raises cupped palms (`dhikrPalms`) as luminous Golden Hope-Threads reconnect ALL THREE hearts to the Celestial Beacon!
 */
export const Scene04GhayatAlAamal: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_GHAYAT_ALAAMAL_CONFIG.starts.s4 / SABEEL_GHAYAT_ALAAMAL_CONFIG.fps}
      getRms={getAamalRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_GHAYAT_ALAAMAL_CONFIG.plates.sanctuaryTreasures}
      bgImageOpacity={0.88}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#E6C9A8"
      particleCount={32}
      particleSpeed={0.9}
      filmGrainOpacity={0.05}
      renderScene={({ localSec }) => {
        const groundY = 1555;
        const beaconY = 675;

        // Pattern Interrupt Camera: slow rise & zoom + punches on "أنا غاية الآمال" (0.75s) and "وترجعون إليه" (4.95s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 10.5,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.1,
          panYFrom: 16,
          panYTo: -22,
          interruptCadenceSec: 2.5,
          punches: [
            {
              atSec: 0.75,
              zoomBoost: 0.06,
              panY: -14,
              attackSec: 0.18,
              holdSec: 0.45,
              releaseSec: 0.95,
              vignetteBoost: 0.12,
              microShakePx: 1.5,
            },
            {
              atSec: 4.95, // «كيف لا تسألونه وترجعون إليه؟»
              zoomBoost: 0.09,
              panY: -18,
              attackSec: 0.17,
              holdSec: 0.55,
              releaseSec: 1.15,
              vignetteBoost: 0.16,
              microShakePx: 2.0,
            },
          ],
        });

        // 1. Center Hero (`ivory` + `ghutra`): Weary steps away left -> Head look back -> Smooth Pivot -> Confident stride back center -> Front Du'a!
        const heroScale = 1.98;
        const hWalkAway = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 2.15,
          fromX: 590,
          toX: 430,
          scale: heroScale,
          weary: true,
          bobPercent: 0.041,
          restPose: V3_POSES.heavyTrudge,
        });
        const hPivot = computeSmoothPivot(localSec, 2.65, 0.78, -1, 1);
        const hWalkReturn = computeWalkLocomotion({
          localSec,
          startSec: 3.55,
          endSec: 5.75,
          fromX: 430,
          toX: 540,
          scale: heroScale,
          weary: false,
          bobPercent: 0.043,
          phaseOffset: hWalkAway.walkPhase,
          restPose: V3_POSES.dhikrPalms,
        });

        const hX = localSec < 3.55 ? hWalkAway.x : hWalkReturn.x;
        const hBob = localSec < 3.55 ? hWalkAway.bobOffsetPx : hWalkReturn.bobOffsetPx;
        const hFacing = localSec < 2.65 ? -1 : localSec < 3.55 ? hPivot.facing : 1;
        const hTurnScale = localSec >= 2.65 && localSec < 3.55 ? hPivot.turnScaleX : 1;

        const hSwitchFront = localSec >= 6.85;
        const hLiftT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.75, 7.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        let hPose = hWalkAway.pose;
        if (localSec >= 2.65 && localSec < 3.55) {
          hPose = lerpV3Pose(V3_POSES.heavyTrudge, V3_POSES.aweLookUp, hPivot.progress);
        } else if (localSec >= 3.55 && localSec < 5.75) {
          hPose = hWalkReturn.pose;
        } else if (localSec >= 5.75) {
          hPose = lerpV3Pose(V3_POSES.dhikrPalms, V3_POSES.frontDua, hLiftT);
        }

        // 2. Traveler Left (`sand` + `taqiyah`): Strides in from far left -> Kneels in humble Du'a!
        const leftScale = 1.84;
        const leftWalk = computeWalkLocomotion({
          localSec,
          startSec: 3.65,
          endSec: 7.2,
          fromX: 70,
          toX: 300,
          scale: leftScale,
          bobPercent: 0.043,
          restPose: V3_POSES.idle,
        });
        const leftKneelT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [7.2, 8.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const leftPose = localSec < 7.2 ? leftWalk.pose : lerpV3Pose(V3_POSES.idle, V3_POSES.humbleDuaKneel, leftKneelT);

        // 3. Traveler Right (`charcoal` + `none`): Strides in from far right -> Raises palms to Beacon!
        const rightScale = 1.84;
        const rightWalk = computeWalkLocomotion({
          localSec,
          startSec: 4.15,
          endSec: 7.7,
          fromX: 1015,
          toX: 780,
          scale: rightScale,
          bobPercent: 0.043,
          restPose: V3_POSES.idle,
        });
        const rightDuaT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [7.7, 8.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const rightPose = localSec < 7.7 ? rightWalk.pose : lerpV3Pose(V3_POSES.idle, V3_POSES.dhikrPalms, rightDuaT);

        // Hope-thread connections reconnecting smoothly to each seeker
        const connHero = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.75, 5.4], [0.22, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const connLeft = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.6, 8.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const connRight = Easing.out(Easing.cubic)(
          interpolate(localSec, [6.0, 8.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Celestial Beacon & Reconnecting Golden Hope-Threads ("أنا غاية الآمال") */}
              <MinimalGhayatAlAamalBeacon
                cx={540}
                beaconY={beaconY}
                targets={[
                  { x: hX, y: groundY - 335, connected: connHero },
                  { x: leftWalk.x, y: groundY - 265, connected: connLeft },
                  { x: rightWalk.x, y: groundY - 315, connected: connRight },
                ]}
                timeSec={localSec}
              />

              {/* Traveler Left (`sand` thobe): Strides in visibly -> Kneels in humble Du'a */}
              {localSec >= 3.5 && (
                <SculptedSilhouette
                  {...STEADY_RAISED_THOBE_PROPS}
                  pose={leftPose}
                  viewAngle="threeQuarter"
                  facing={1}
                  x={leftWalk.x}
                  y={groundY - 16 - leftWalk.bobOffsetPx}
                  groundY={groundY - 16}
                  scale={leftScale}
                  thobePreset="sand"
                  headwear="taqiyah"
                  moodPreset="serenity"
                  rimHighlight="#FFE49C"
                  innerHeartGlow={0.14 + connLeft * 0.32}
                  timeSec={localSec + 0.35}
                />
              )}

              {/* Traveler Right (`charcoal` thobe): Strides in visibly -> Lifts cupped palms */}
              {localSec >= 4.0 && (
                <SculptedSilhouette
                  {...STEADY_RAISED_THOBE_PROPS}
                  pose={rightPose}
                  viewAngle="threeQuarter"
                  facing={-1}
                  x={rightWalk.x}
                  y={groundY - 16 - rightWalk.bobOffsetPx}
                  groundY={groundY - 16}
                  scale={rightScale}
                  thobePreset="charcoal"
                  headwear="none"
                  moodPreset="serenity"
                  rimHighlight="#FFE49C"
                  innerHeartGlow={0.14 + connRight * 0.32}
                  timeSec={localSec + 0.9}
                />
              )}

              {/* Hero Center (`ivory` + `ghutra`): Weary walk away -> Smooth Pivot -> Confident return -> Front Du'a */}
              <g
                transform={`translate(${hX.toFixed(1)}, 0) scale(${hTurnScale.toFixed(3)}, 1) translate(${(-hX).toFixed(1)}, 0)`}
              >
                <SculptedSilhouette
                  {...STEADY_RAISED_THOBE_PROPS}
                  pose={hPose}
                  viewAngle={hSwitchFront ? 'front' : 'threeQuarter'}
                  facing={hFacing}
                  headYaw={
                    localSec >= 2.15 && localSec < 2.65
                      ? 0.85
                      : localSec >= 2.65 && localSec < 3.55
                        ? hPivot.headYaw
                        : 0
                  }
                  x={hX}
                  y={groundY + 8 - hBob}
                  groundY={groundY + 8}
                  scale={heroScale}
                  thobePreset="ivory"
                  headwear="ghutra"
                  moodPreset="serenity"
                  rimHighlight="#FFFDF2"
                  innerHeartGlow={0.18 + connHero * 0.38}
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
