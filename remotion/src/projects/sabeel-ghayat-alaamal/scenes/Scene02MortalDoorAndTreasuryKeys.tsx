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
import { MinimalClosedMortalDoor, MinimalTreasuryKeysArray } from '../components/StoryVisuals';

/**
 * Scene 2 (9.47s – 16.87s | 232f @ 30fps)
 * Spoken: «ويُرجى باب غيري ويُطرق بالبكرات، وبيدي مفاتيح الخزائن؟»
 * Multi-Character Active Choreography (Raised Steady Thobes + Visible Moving Legs):
 * - Left (`x = 205`): Heavy bolted mortal door (`MinimalClosedMortalDoor`) staying stubbornly shut.
 * - Seeker 1 (`sand` thobe): Strides swiftly right-to-left (`x = 695 -> 390`, `startSec: -0.25 -> 1.85s`) with obstacle anti-clipping,
 *   then knocks THREE times on the cold locked door (`doorKnock` oscillating elbow/fist at `2.05s, 2.55s, 3.05s`).
 * - Seeker 2 (`midnight` thobe, `taqiyah`): Walks in from right (`x = 935 -> 580`, `0.35s -> 3.25s`, visible stepping legs!),
 *   leaning forward anxiously toward the locked door.
 * - At 4.05s (global `13.52s`, peak `13.83s` «وبيدي مفاتيح الخزائن»): Radiant golden Treasury Keys descend on the right (`x = 760`)!
 *   BOTH seekers smoothly pivot (`computeSmoothPivot`, zero teleporting!) and walk eagerly rightward (`5.0s -> 6.9s`, visible stepping legs!)
 *   lifting hands in awe toward the golden Keys!
 */
export const Scene02MortalDoorAndTreasuryKeys: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_GHAYAT_ALAAMAL_CONFIG.starts.s2 / SABEEL_GHAYAT_ALAAMAL_CONFIG.fps}
      getRms={getAamalRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_GHAYAT_ALAAMAL_CONFIG.plates.stormCorridor}
      bgImageOpacity={0.86}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={26}
      particleSpeed={0.92}
      filmGrainOpacity={0.052}
      renderScene={({ localSec }) => {
        const groundY = 1555;
        const doorX = 205;

        // Pattern Interrupt Camera: starts focused left toward locked door, punches right onto Golden Keys at 4.36s (global 13.83s peak!)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 7.4,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.01,
          zoomTo: 1.1,
          panXFrom: 28,
          panXTo: -24,
          panYFrom: 10,
          panYTo: -16,
          interruptCadenceSec: 2.35,
          punches: [
            {
              atSec: 2.05, // First knock on mortal door
              zoomBoost: 0.05,
              panX: 16,
              attackSec: 0.14,
              holdSec: 0.25,
              releaseSec: 0.65,
              vignetteBoost: 0.12,
              microShakePx: 2.0,
            },
            {
              atSec: 4.36, // Global 13.83s vocal climax: «وبيدي مفاتيح الخزائن!»
              zoomBoost: 0.12,
              panX: -26,
              panY: -22,
              attackSec: 0.16,
              holdSec: 0.65,
              releaseSec: 1.25,
              vignetteBoost: 0.22,
              microShakePx: 3.0,
            },
          ],
        });

        // 1. Seeker 1: Approach locked door (obstacle stops safely outside door!) -> 3 animated knocks -> smooth pivot -> stride toward Golden Keys
        const s1Scale = 1.98;
        const s1ToDoor = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 1.85,
          fromX: 695,
          toX: 392,
          scale: s1Scale,
          bobPercent: 0.043,
          restPose: V3_POSES.doorKnock,
          obstacle: {
            x: doorX,
            halfWidth: 112,
            openProgress: 0, // Locked shut!
            clearanceMargin: 72,
          },
        });
        const s1Pivot = computeSmoothPivot(localSec, 4.1, 0.72, -1, 1);
        const s1ToKeys = computeWalkLocomotion({
          localSec,
          startSec: 4.85,
          endSec: 6.75,
          fromX: s1ToDoor.x,
          toX: 525,
          scale: s1Scale,
          bobPercent: 0.043,
          phaseOffset: s1ToDoor.walkPhase,
          restPose: V3_POSES.reachingUp,
        });

        // Animated knocking stroke pulse at 2.05s, 2.60s, 3.15s
        const knockPulse = (tAt: number) => {
          const d = localSec - tAt;
          if (d < 0 || d > 0.36) return 0;
          return Math.sin((d / 0.36) * Math.PI);
        };
        const knockHit = Math.max(knockPulse(2.05), knockPulse(2.6), knockPulse(3.15));

        const s1KnockPose = {
          ...V3_POSES.doorKnock,
          rShoulder: 52 + knockHit * 24,
          rElbow: 74 - knockHit * 32,
          torsoLean: 7 + knockHit * 5,
        };

        const s1X = localSec < 4.85 ? s1ToDoor.x : s1ToKeys.x;
        const s1Bob = localSec < 4.85 ? s1ToDoor.bobOffsetPx : s1ToKeys.bobOffsetPx;
        const s1Facing = localSec < 4.1 ? -1 : localSec < 4.85 ? s1Pivot.facing : 1;
        const s1TurnScale = localSec >= 4.1 && localSec < 4.85 ? s1Pivot.turnScaleX : 1;

        let s1Pose = s1ToDoor.pose;
        if (localSec >= 1.85 && localSec < 4.1) {
          s1Pose = lerpV3Pose(V3_POSES.doorKnock, s1KnockPose, 1);
        } else if (localSec >= 4.1 && localSec < 4.85) {
          s1Pose = lerpV3Pose(V3_POSES.doorKnock, V3_POSES.aweLookUp, s1Pivot.progress);
        } else if (localSec >= 4.85 && localSec < 6.75) {
          s1Pose = s1ToKeys.pose;
        } else if (localSec >= 6.75) {
          const liftT = Easing.out(Easing.cubic)(
            interpolate(localSec, [6.75, 7.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          );
          s1Pose = lerpV3Pose(s1ToKeys.pose, V3_POSES.reachingUp, liftT);
        }

        // 2. Seeker 2 (`midnight` thobe): Walks in right-to-left -> watches anxiously -> pivots & strides toward Golden Keys!
        const s2Scale = 1.9;
        const s2WalkIn = computeWalkLocomotion({
          localSec,
          startSec: 0.3,
          endSec: 3.35,
          fromX: 960,
          toX: 660,
          scale: s2Scale,
          weary: true,
          bobPercent: 0.041,
          restPose: V3_POSES.heavyTrudge,
        });
        const s2Pivot = computeSmoothPivot(localSec, 4.15, 0.68, -1, 1);
        const s2ToKeys = computeWalkLocomotion({
          localSec,
          startSec: 4.85,
          endSec: 6.95,
          fromX: 660,
          toX: 845,
          scale: s2Scale,
          bobPercent: 0.042,
          phaseOffset: s2WalkIn.walkPhase,
          restPose: V3_POSES.aweLookUp,
        });

        const s2X = localSec < 4.85 ? s2WalkIn.x : s2ToKeys.x;
        const s2Bob = localSec < 4.85 ? s2WalkIn.bobOffsetPx : s2ToKeys.bobOffsetPx;
        const s2Facing = localSec < 4.15 ? -1 : localSec < 4.85 ? s2Pivot.facing : 1;
        const s2TurnScale = localSec >= 4.15 && localSec < 4.85 ? s2Pivot.turnScaleX : 1;
        const s2Pose =
          localSec < 4.15
            ? s2WalkIn.pose
            : localSec < 4.85
              ? lerpV3Pose(V3_POSES.heavyTrudge, V3_POSES.aweLookUp, s2Pivot.progress)
              : s2ToKeys.pose;

        // 3. Golden Treasury Keys Reveal ("وبيدي مفاتيح الخزائن")
        const keysReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.0, 5.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          moodTint:
            keysReveal > 0.15
              ? `rgba(255, 218, 138, ${(keysReveal * 0.16).toFixed(3)})`
              : 'rgba(10, 16, 30, 0.18)',
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Rear Architecture Left: Stubborn Locked Mortal Door */}
              <MinimalClosedMortalDoor
                x={doorX}
                groundY={groundY - 10}
                knockImpact={knockHit}
                dimOut={keysReveal * 0.45}
              />

              {/* Focal Right-Upper: Radiant Golden Treasury Keys ("وبيدي مفاتيح الخزائن") */}
              <MinimalTreasuryKeysArray cx={765} cy={835} reveal={keysReveal} timeSec={localSec} />

              {/* Secondary Seeker (`midnight` thobe): Walking in -> Pivoting -> Striding to Keys */}
              <g
                transform={`translate(${s2X.toFixed(1)}, 0) scale(${s2TurnScale.toFixed(3)}, 1) translate(${(-s2X).toFixed(1)}, 0)`}
              >
                <SculptedSilhouette
                  {...STEADY_RAISED_THOBE_PROPS}
                  pose={s2Pose}
                  viewAngle="threeQuarter"
                  facing={s2Facing}
                  headYaw={localSec >= 4.35 && localSec < 5.1 ? s2Pivot.headYaw : 0}
                  x={s2X}
                  y={groundY - 14 - s2Bob}
                  groundY={groundY - 14}
                  scale={s2Scale}
                  thobePreset="midnight"
                  headwear="taqiyah"
                  moodPreset={keysReveal > 0.4 ? 'serenity' : 'sorrow'}
                  rimHighlight={keysReveal > 0.35 ? '#FFE49C' : '#8CB6F0'}
                  innerHeartGlow={keysReveal * 0.28}
                  timeSec={localSec + 0.8}
                />
              </g>

              {/* Hero Seeker (`sand` thobe): Strides to door -> Knocks 3x -> Smooth Pivot -> Strides toward Keys */}
              <g
                transform={`translate(${s1X.toFixed(1)}, 0) scale(${s1TurnScale.toFixed(3)}, 1) translate(${(-s1X).toFixed(1)}, 0)`}
              >
                <SculptedSilhouette
                  {...STEADY_RAISED_THOBE_PROPS}
                  pose={s1Pose}
                  viewAngle="threeQuarter"
                  facing={s1Facing}
                  headYaw={localSec >= 4.1 && localSec < 4.85 ? s1Pivot.headYaw : 0}
                  x={s1X}
                  y={groundY - s1Bob}
                  groundY={groundY}
                  scale={s1Scale}
                  thobePreset={keysReveal > 0.55 ? 'ivory' : 'sand'}
                  headwear="none"
                  moodPreset={keysReveal > 0.4 ? 'serenity' : 'awe'}
                  rimHighlight={keysReveal > 0.35 ? '#FFF4D2' : '#B8D2F5'}
                  innerHeartGlow={0.08 + keysReveal * 0.38}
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
