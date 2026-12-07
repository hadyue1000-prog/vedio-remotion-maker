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
import { MinimalDivineOpenPortal, MinimalVictoryShieldBurst } from '../components/StoryVisuals';

/**
 * Scene 3 (16.87s – 28.30s | 353f @ 30fps)
 * Spoken:
 *  - Beat 3A (0.00–4.05s): «من ذا الذي سألني فلم أعطه؟»
 *  - Beat 3B (4.05–7.80s): «ومن ذا الذي طرق بابي فرددته؟» (peak @ 4.63s = global 21.50s)
 *  - Beat 3C (7.80–11.43s): «ومن الذي استنصرني فخذلته؟» (HUGE peak @ 8.66s = global 25.53s)
 *
 * Non-Stop Multi-Character Kinetic Acting (Raised Steady Thobes + Visible Moving Legs):
 * - Believer 1 (`ivory` + `taqiyah`): Strides in from left (`-0.25..1.45s`) -> kneels into `humbleDuaKneel` receiving golden shower
 *   of blessings (`1.5..3.5s`) -> rises smoothly (`3.55..4.15s`) -> strides purposefully right (`4.2..5.8s`, obstacle-guarded!) ->
 *   knocks gently once (`5.85s`) -> Massive Golden Sanctuary Portal swings WIDE OPEN (`5.9..6.65s`) -> walks right into the radiant threshold (`6.65..8.1s`)!
 * - Believer 2 (`sand` + `ghutra`): Enters swiftly from far left (`7.15..8.75s`, brisk stride with visible legs!) pressed by dark storm shards ->
 *   raises arms appealing for victory (`reachingUp` at `8.7s`) -> Blazing Victory Shield bursts (`8.9s`), shattering every shard away in true
 *   parabolic gravity arcs (`computeBallisticArc`) as BOTH believers stand radiant (`radiantRelease`)!
 */
export const Scene03ThreeDivinePromises: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_GHAYAT_ALAAMAL_CONFIG.starts.s3 / SABEEL_GHAYAT_ALAAMAL_CONFIG.fps}
      getRms={getAamalRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_GHAYAT_ALAAMAL_CONFIG.plates.sanctuaryTreasures}
      bgImageOpacity={0.88}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={30}
      particleSpeed={0.96}
      filmGrainOpacity={0.05}
      renderScene={({ localSec }) => {
        const groundY = 1555;
        const portalX = 815;

        // Pattern Interrupt Camera: follows all 3 beats with crisp punches at 2.2s, 4.63s (peak), and 8.66s (0.841 peak!)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 11.43,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.1,
          panXFrom: 18,
          panXTo: -16,
          panYFrom: 12,
          panYTo: -18,
          interruptCadenceSec: 2.5,
          punches: [
            {
              atSec: 4.63, // Global 21.50s peak: «ومن ذا الذي طرق بابي فرددته؟»
              zoomBoost: 0.08,
              panX: -18,
              panY: -10,
              attackSec: 0.16,
              holdSec: 0.45,
              releaseSec: 0.9,
              vignetteBoost: 0.14,
              microShakePx: 2.0,
            },
            {
              atSec: 8.66, // Global 25.53s HUGE peak (0.841): «ومن الذي استنصرني فخذلته؟»
              zoomBoost: 0.12,
              panX: 14,
              panY: -20,
              attackSec: 0.15,
              holdSec: 0.55,
              releaseSec: 1.2,
              vignetteBoost: 0.22,
              microShakePx: 3.2,
            },
          ],
        });

        // Portal opens WIDE right upon Believer 1's gentle knock at 5.85s!
        const portalOpen = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.85, 6.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 1. Believer 1 (`ivory` thobe): Walk in -> Kneel Du'a -> Rise -> Stride to Portal -> Knock -> Enter glowing threshold!
        const b1Scale = 1.92;
        const b1Walk1 = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 1.45,
          fromX: 215,
          toX: 430,
          scale: b1Scale,
          bobPercent: 0.043,
          restPose: V3_POSES.idle,
        });
        const b1Walk2 = computeWalkLocomotion({
          localSec,
          startSec: 4.15,
          endSec: 5.75,
          fromX: 430,
          toX: 655,
          scale: b1Scale,
          bobPercent: 0.043,
          phaseOffset: b1Walk1.walkPhase,
          restPose: V3_POSES.doorKnock,
          obstacle: {
            x: portalX - 115,
            halfWidth: 20,
            openProgress: portalOpen,
            clearanceMargin: 28,
          },
        });
        const b1Walk3 = computeWalkLocomotion({
          localSec,
          startSec: 6.45,
          endSec: 8.15,
          fromX: 655,
          toX: 792,
          scale: b1Scale,
          bobPercent: 0.041,
          phaseOffset: b1Walk2.walkPhase,
          restPose: V3_POSES.sereneRida,
          obstacle: {
            x: portalX - 115,
            halfWidth: 20,
            openProgress: portalOpen,
            clearanceMargin: 28,
          },
        });

        const b1X = localSec < 4.15 ? b1Walk1.x : localSec < 6.45 ? b1Walk2.x : b1Walk3.x;
        const b1Bob = localSec < 4.15 ? b1Walk1.bobOffsetPx : localSec < 6.45 ? b1Walk2.bobOffsetPx : b1Walk3.bobOffsetPx;

        let b1Pose = b1Walk1.pose;
        if (localSec >= 1.45 && localSec < 3.45) {
          const kneelT = Easing.inOut(Easing.cubic)(
            interpolate(localSec, [1.45, 2.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          );
          b1Pose = lerpV3Pose(b1Walk1.pose, V3_POSES.humbleDuaKneel, kneelT);
        } else if (localSec >= 3.45 && localSec < 4.15) {
          const riseT = Easing.inOut(Easing.cubic)(
            interpolate(localSec, [3.45, 4.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          );
          b1Pose = lerpV3Pose(V3_POSES.humbleDuaKneel, V3_POSES.idle, riseT);
        } else if (localSec >= 4.15 && localSec < 5.75) {
          b1Pose = b1Walk2.pose;
        } else if (localSec >= 5.75 && localSec < 6.45) {
          const knockT = Math.sin(
            clamp((localSec - 5.75) / 0.35, 0, 1) * Math.PI
          );
          b1Pose = {
            ...V3_POSES.doorKnock,
            rShoulder: 54 + knockT * 22,
            rElbow: 74 - knockT * 28,
          };
        } else if (localSec >= 6.45 && localSec < 8.15) {
          b1Pose = b1Walk3.pose;
        } else if (localSec >= 8.15) {
          const joyT = Easing.out(Easing.cubic)(
            interpolate(localSec, [8.15, 9.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          );
          b1Pose = lerpV3Pose(V3_POSES.sereneRida, V3_POSES.radiantRelease, joyT);
        }

        // Golden shower of answered Du'a into Believer 1's cupped palms during Beat 3A (2.1s..3.75s)
        const duaAnswer = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.05, 2.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        ) * (1 - Easing.in(Easing.quad)(
          interpolate(localSec, [3.4, 4.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        ));

        // 2. Believer 2 (`sand` thobe + `ghutra`): Enters swiftly from left in Beat 3C (`7.1s..8.75s`) -> Victory Shield Burst!
        const b2Scale = 1.98;
        const b2Walk = computeWalkLocomotion({
          localSec,
          startSec: 7.05,
          endSec: 8.7,
          fromX: 85,
          toX: 385,
          scale: b2Scale,
          bobPercent: 0.044,
          restPose: V3_POSES.shieldingStorm,
        });
        const b2Presence = Easing.out(Easing.quad)(
          interpolate(localSec, [7.0, 7.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const b2CallT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.55, 9.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const b2VictoryT = Easing.out(Easing.cubic)(
          interpolate(localSec, [9.15, 10.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const b2Pose =
          localSec < 8.55
            ? b2Walk.pose
            : localSec < 9.15
              ? lerpV3Pose(b2Walk.pose, V3_POSES.reachingUp, b2CallT)
              : lerpV3Pose(V3_POSES.reachingUp, V3_POSES.radiantRelease, b2VictoryT);

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          moodTint: `rgba(255, 224, 148, ${(0.06 + portalOpen * 0.08 + b2VictoryT * 0.06).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Rear Architecture Right: Majestic Golden Sanctuary Portal */}
              <MinimalDivineOpenPortal
                x={portalX}
                groundY={groundY - 14}
                width={254}
                height={555}
                openProgress={portalOpen}
                timeSec={localSec}
              />

              {/* Beat 3A: Luminous Golden Shower pouring cleanly into kneeling Believer 1's cupped palms */}
              {duaAnswer > 0.02 && (
                <g opacity={duaAnswer}>
                  <ellipse cx={b1X + 46} cy={groundY - 215} rx={72} ry={28} fill="#FFE49C" opacity={0.28} />
                  {[-32, -12, 8, 28, 46].map((dx, i) => {
                    const p = (localSec * 1.45 + i * 0.19) % 1;
                    const sy = groundY - 490 + p * 270;
                    const sx = b1X + 36 + dx * (1 - p * 0.55);
                    return (
                      <g key={i} opacity={Math.sin(p * Math.PI)}>
                        <line x1={sx} y1={sy - 36} x2={sx} y2={sy} stroke="#FFE49C" strokeWidth="2.2" strokeLinecap="round" />
                        <circle cx={sx} cy={sy} r="4.5" fill="#FFFDF5" />
                      </g>
                    );
                  })}
                </g>
              )}

              {/* Believer 1 (`ivory` thobe): Walk -> Kneel Du'a -> Rise -> Walk to Portal -> Knock -> Enter! */}
              <SculptedSilhouette
                {...STEADY_RAISED_THOBE_PROPS}
                pose={b1Pose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={localSec > 8.6 ? -0.45 : 0}
                x={b1X}
                y={groundY - 8 - b1Bob}
                groundY={groundY - 8}
                scale={b1Scale}
                thobePreset="ivory"
                headwear="taqiyah"
                moodPreset="serenity"
                rimHighlight="#FFFDF2"
                innerHeartGlow={0.22 + duaAnswer * 0.34 + portalOpen * 0.25}
                timeSec={localSec}
              />

              {/* Beat 3C: Victory Shield Burst & Shattering Shards (`computeBallisticArc` physics!) */}
              {b2Presence > 0.02 && (
                <MinimalVictoryShieldBurst cx={b2Walk.x} groundY={groundY} burstSec={8.95} localSec={localSec} />
              )}

              {/* Believer 2 (`sand` thobe + `ghutra`): Brisk stride in -> Appeals for help -> Victorious! */}
              {b2Presence > 0.02 && (
                <g opacity={b2Presence}>
                  <SculptedSilhouette
                    {...STEADY_RAISED_THOBE_PROPS}
                    pose={b2Pose}
                    viewAngle="threeQuarter"
                    facing={1}
                    x={b2Walk.x}
                    y={groundY + 12 - b2Walk.bobOffsetPx}
                    groundY={groundY + 12}
                    scale={b2Scale}
                    thobePreset="sand"
                    headwear="ghutra"
                    moodPreset="serenity"
                    rimHighlight="#FFE49C"
                    innerHeartGlow={0.14 + b2VictoryT * 0.44}
                    timeSec={localSec + 0.4}
                  />
                </g>
              )}
            </svg>
          ),
        };
      }}
    />
  );
};

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
