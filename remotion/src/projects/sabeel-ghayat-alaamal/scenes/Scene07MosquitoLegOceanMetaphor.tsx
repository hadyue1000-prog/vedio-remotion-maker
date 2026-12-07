import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  computeWalkLocomotion,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_GHAYAT_ALAAMAL_CONFIG,
  STEADY_RAISED_THOBE_PROPS,
  getAamalRmsAtTime,
} from '../config';
import { MinimalInfiniteOceanMosquitoMetaphor } from '../components/StoryVisuals';

/**
 * Scene 7 (52.47s – 64.47s | 370f @ 30fps)
 * Spoken: «ما نقص ذلك من ملكي مثل ما ينقص قائم بعوضة! رِجل ناموسة! مثل ما ينقص قائم بعوضة!»
 * Expressive Two-Character Contemplation + Bespoke Ocean & Mosquito-Leg Metaphor:
 * - Left (`ivory` + `ghutra`) and Right (`sand` + `taqiyah`) seekers walk purposefully inward along the seaside terrace
 *   (`-0.25..3.35s`, crisp moving legs beneath steady raised thobes!) gazing out over the boundless glowing Ocean (`waterY = 1090`).
 * - At `3.4..6.5s`: Minimalist geometric mosquito needle-tip dips softly onto the vast golden-indigo sea, touching at `5.95s`
 *   to lift ONE microscopic droplet while the infinite ocean stays 100.00% untouched!
 * - At `7.43s` (global `59.90s`, right after the dramatic `58.6s..59.6s` silence drop — «رِجل ناموسة!»):
 *   Quick Punch-In + Optical Magnification Loupe Ring frames the microscopic droplet!
 * - Both seekers react dynamically: turning heads to look at each other in astonished realization (`headYaw +0.92 / -0.92` at `7.55s`),
 *   then stepping a pace closer inward (`9.1..10.55s`, visible moving legs!) and lifting open palms in profound awe (`sereneRida`)!
 */
export const Scene07MosquitoLegOceanMetaphor: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={7}
      sceneStartSec={SABEEL_GHAYAT_ALAAMAL_CONFIG.starts.s7 / SABEEL_GHAYAT_ALAAMAL_CONFIG.fps}
      getRms={getAamalRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_GHAYAT_ALAAMAL_CONFIG.plates.cosmicHorizonDawn}
      bgImageOpacity={0.88}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={26}
      particleSpeed={0.85}
      filmGrainOpacity={0.05}
      renderScene={({ localSec }) => {
        const groundY = 1575;
        const waterY = 1085;

        // Pattern Interrupt Camera: slow push-in toward horizon -> crisp punch at 7.43s ("رِجل ناموسة!") & 10.1s
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 12.0,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.1,
          panYFrom: 14,
          panYTo: -22,
          interruptCadenceSec: 2.6,
          punches: [
            {
              atSec: 3.0, // «ما نقص ذلك من ملكي»
              zoomBoost: 0.06,
              panY: -10,
              attackSec: 0.18,
              holdSec: 0.4,
              releaseSec: 0.9,
              vignetteBoost: 0.12,
              microShakePx: 1.4,
            },
            {
              atSec: 7.43, // Global 59.90s right after dramatic silence: «رِجل ناموسة!»
              zoomBoost: 0.12,
              panY: -26,
              attackSec: 0.15,
              holdSec: 0.75,
              releaseSec: 1.35,
              vignetteBoost: 0.22,
              microShakePx: 2.6,
            },
          ],
        });

        // 1. Left Seeker (`ivory` + `ghutra`): Strides inward -> Watches droplet -> Turns head in wonder -> Steps closer in awe!
        const sLeftScale = 1.92;
        const lWalk1 = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 3.3,
          fromX: 135,
          toX: 305,
          scale: sLeftScale,
          bobPercent: 0.043,
          restPose: V3_POSES.aweLookUp,
        });
        const lWalk2 = computeWalkLocomotion({
          localSec,
          startSec: 9.05,
          endSec: 10.55,
          fromX: 305,
          toX: 395,
          scale: sLeftScale,
          bobPercent: 0.041,
          phaseOffset: lWalk1.walkPhase,
          restPose: V3_POSES.sereneRida,
        });
        const lX = localSec < 9.05 ? lWalk1.x : lWalk2.x;
        const lBob = localSec < 9.05 ? lWalk1.bobOffsetPx : lWalk2.bobOffsetPx;

        // 2. Right Seeker (`sand` + `taqiyah`): Strides inward symmetrically -> Reacts -> Steps closer in awe!
        const sRightScale = 1.92;
        const rWalk1 = computeWalkLocomotion({
          localSec,
          startSec: -0.1,
          endSec: 3.45,
          fromX: 945,
          toX: 775,
          scale: sRightScale,
          bobPercent: 0.043,
          phaseOffset: 1.4,
          restPose: V3_POSES.aweLookUp,
        });
        const rWalk2 = computeWalkLocomotion({
          localSec,
          startSec: 9.15,
          endSec: 10.65,
          fromX: 775,
          toX: 685,
          scale: sRightScale,
          bobPercent: 0.041,
          phaseOffset: rWalk1.walkPhase,
          restPose: V3_POSES.sereneRida,
        });
        const rX = localSec < 9.15 ? rWalk1.x : rWalk2.x;
        const rBob = localSec < 9.15 ? rWalk1.bobOffsetPx : rWalk2.bobOffsetPx;

        // Expressive acting transitions for both seekers
        const pointWonderT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.85, 7.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const aweSettleT = Easing.out(Easing.cubic)(
          interpolate(localSec, [10.45, 11.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const lPose =
          localSec < 3.3
            ? lWalk1.pose
            : localSec < 9.05
              ? lerpV3Pose(
                  V3_POSES.aweLookUp,
                  { ...V3_POSES.givingCharity, headTilt: -16, rShoulder: 64, rElbow: 46 },
                  pointWonderT
                )
              : localSec < 10.55
                ? lWalk2.pose
                : lerpV3Pose(lWalk2.pose, V3_POSES.sereneRida, aweSettleT);

        const rPose =
          localSec < 3.45
            ? rWalk1.pose
            : localSec < 9.15
              ? lerpV3Pose(
                  V3_POSES.aweLookUp,
                  { ...V3_POSES.heartTouch, headTilt: -14 },
                  pointWonderT
                )
              : localSec < 10.65
                ? rWalk2.pose
                : lerpV3Pose(rWalk2.pose, V3_POSES.dhikrPalms, aweSettleT);

        // Head-turn glance toward each other on "رِجل ناموسة!" (7.4s..9.0s)
        const glanceT =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [7.4, 7.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.cubic)(
              interpolate(localSec, [8.6, 9.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        // Mosquito leg dip animation (3.35s..8.2s) & magnification loupe reveal (7.35s..11.8s)
        const dipProgress = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.35, 8.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const loupeReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [7.35, 8.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Infinite Ocean + Delicate Mosquito Needle-Tip + Optical Magnification Loupe */}
              <MinimalInfiniteOceanMosquitoMetaphor
                waterY={waterY}
                dipProgress={dipProgress}
                loupeReveal={loupeReveal}
                timeSec={localSec}
              />

              {/* Left Seeker (`ivory` + `ghutra`): Raised Steady Thobe + Visible Stepping Legs */}
              <SculptedSilhouette
                {...STEADY_RAISED_THOBE_PROPS}
                pose={lPose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={glanceT * 0.86}
                x={lX}
                y={groundY - lBob}
                groundY={groundY}
                scale={sLeftScale}
                thobePreset="ivory"
                headwear="ghutra"
                moodPreset="serenity"
                rimHighlight="#FFF4D2"
                innerHeartGlow={0.14 + loupeReveal * 0.34}
                timeSec={localSec}
              />

              {/* Right Seeker (`sand` + `taqiyah`): Raised Steady Thobe + Visible Stepping Legs */}
              <SculptedSilhouette
                {...STEADY_RAISED_THOBE_PROPS}
                pose={rPose}
                viewAngle="threeQuarter"
                facing={-1}
                headYaw={-glanceT * 0.86}
                x={rX}
                y={groundY - rBob}
                groundY={groundY}
                scale={sRightScale}
                thobePreset="sand"
                headwear="taqiyah"
                moodPreset="serenity"
                rimHighlight="#FFE49C"
                innerHeartGlow={0.14 + loupeReveal * 0.34}
                timeSec={localSec + 0.65}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
