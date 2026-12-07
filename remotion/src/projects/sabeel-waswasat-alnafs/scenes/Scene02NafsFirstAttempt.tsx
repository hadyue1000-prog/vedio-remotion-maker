import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  ModernWallClock,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  computeWalkLocomotion,
  getProportionalPropScale,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_WASWASAT_ALNAFS_CONFIG,
  V9_THOBE_STYLE,
  getWaswasahRmsAtTime,
} from '../config';
import { MinimalFlatPhone, MinimalNightSideTable } from '../components/StoryVisuals';

/**
 * Scene 2 (7.20s – 16.43s | 287f @ 30fps) — 100% Pure Visual (ZERO Text!)
 * Spoken:
 *  - 0.00–2.73s (global 7.20–9.93s): «إنما النفس ليها هوى!»
 *  - 2.73–7.10s (global 9.93–14.30s): «بتفضل كل شوية تقولك إيه: ما تتصل بفلانة.. مش كانت صاحبتك زمان؟»
 *  - 7.10–9.23s (global 14.30–16.43s): «يا ستي تُبت! — طيب.»
 *
 * Contemporary Night-Room Mirror Story + Translucent Twin-Shadow Nafs Acting:
 * - Right (`x = 795`): Minimal walnut side table holding the glowing pulsing phone (`MinimalFlatPhone`).
 * - Hero (`ivory` thobe): Walks calmly into room (`-0.2..2.2s`, short dignified steps under steady raised thobe!).
 * - Behind him creeps his translucent **Inner Nafs Shadow-Twin** (`opacity: 0.44`, rose-violet tint), walking right up
 *   behind his shoulder (`1.8..3.8s`, short steps!) and leaning in whispering & pointing directly at the glowing phone (`pointingHorizon`)!
 * - Hero turns toward the phone, pauses briefly tempted (`5.6..6.8s`), then AT `7.05s` («يا ستي تُبت!» — Quick Punch-In!):
 *   Hero steps forward firmly, sweeps his hand to flip the glowing phone face-down dark (`7.25s`), and raises a sharp STOP palm!
 * - The translucent Nafs-Shadow recoils sheepishly backward (`7.4..8.8s`) bowing its head meekly («طيب»)!
 */
export const Scene02NafsFirstAttempt: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_WASWASAT_ALNAFS_CONFIG.starts.s2 / SABEEL_WASWASAT_ALNAFS_CONFIG.fps}
      getRms={getWaswasahRmsAtTime}
      moodPreset="comedic"
      bgImage={SABEEL_WASWASAT_ALNAFS_CONFIG.plates.nightDeskRoom}
      bgImageOpacity={0.9}
      bgImageScale={1.15}
      particleColor="#FFE49C"
      particleSecondary="#F3A2BA"
      particleCount={20}
      particleSpeed={0.72}
      filmGrainOpacity={0.05}
      renderScene={({ localSec }) => {
        const groundY = 1565;
        const heroScale = 2.02;
        const tableX = 800;

        // Pattern Interrupt Camera: slow push-in + sharp comedic Quick Punch-In on "يا ستي تُبت!" (7.05s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 9.23,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.09,
          panXFrom: 12,
          panXTo: -18,
          panYFrom: 8,
          panYTo: -12,
          interruptCadenceSec: 2.5,
          punches: [
            {
              atSec: 2.85, // Phone lights up & Nafs leans in whispering
              zoomBoost: 0.05,
              panX: -14,
              attackSec: 0.16,
              holdSec: 0.35,
              releaseSec: 0.85,
              vignetteBoost: 0.1,
              microShakePx: 1.4,
            },
            {
              atSec: 7.05, // Global 14.25s: «يا ستي تُبت!»
              zoomBoost: 0.11,
              panX: -12,
              panY: -16,
              attackSec: 0.14,
              holdSec: 0.45,
              releaseSec: 0.95,
              vignetteBoost: 0.18,
              microShakePx: 2.8,
            },
          ],
        });

        // 1. Hero Believer (`ivory` thobe): Enters room -> pauses tempted -> steps sharply & rejects phone ("يا ستي تُبت!")!
        const heroWalkIn = computeWalkLocomotion({
          localSec,
          startSec: -0.2,
          endSec: 2.35,
          fromX: 300,
          toX: 525,
          scale: heroScale,
          bobPercent: 0.035,
          restPose: V3_POSES.idle,
        });
        const heroStepPush = computeWalkLocomotion({
          localSec,
          startSec: 6.75,
          endSec: 7.45,
          fromX: 525,
          toX: 605,
          scale: heroScale,
          bobPercent: 0.035,
          phaseOffset: heroWalkIn.walkPhase,
          restPose: V3_POSES.protectiveEmbraceStand,
        });

        const hX = localSec < 6.75 ? heroWalkIn.x : heroStepPush.x;
        const hBob = localSec < 6.75 ? heroWalkIn.bobOffsetPx : heroStepPush.bobOffsetPx;

        // Expressive acting beats for Hero
        const temptT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.3, 5.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const rejectT = Easing.out(Easing.cubic)(
          interpolate(localSec, [7.0, 7.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const calmBackT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.1, 9.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let heroPose = heroWalkIn.pose;
        if (localSec >= 2.35 && localSec < 6.75) {
          heroPose = lerpV3Pose(
            V3_POSES.idle,
            { ...V3_POSES.dialogueListen, headTilt: 10, rShoulder: 28, rElbow: 52 },
            temptT
          );
        } else if (localSec >= 6.75 && localSec < 7.45) {
          heroPose = lerpV3Pose(heroStepPush.pose, V3_POSES.protectiveEmbraceStand, rejectT * 0.75);
        } else if (localSec >= 7.45) {
          const firmReject = {
            ...V3_POSES.protectiveEmbraceStand,
            rShoulder: 76,
            rElbow: 18,
            lShoulder: -10,
            lElbow: 30,
            headTilt: -6,
          };
          heroPose = lerpV3Pose(firmReject, V3_POSES.idle, calmBackT);
        }

        // 2. Translucent Inner Nafs Shadow-Twin: Creeps up behind Hero -> points insistently at phone -> recoils meekly on "طيب"!
        const nafsCreep = computeWalkLocomotion({
          localSec,
          startSec: 1.55,
          endSec: 3.65,
          fromX: 165,
          toX: 365,
          scale: 1.94,
          bobPercent: 0.033,
          restPose: V3_POSES.dialogueExplain,
        });
        const nafsRecoil = computeWalkLocomotion({
          localSec,
          startSec: 7.45,
          endSec: 8.85,
          fromX: 365,
          toX: 255,
          scale: 1.94,
          weary: true,
          bobPercent: 0.032,
          phaseOffset: nafsCreep.walkPhase,
          restPose: V3_POSES.heavyTrudge,
        });
        const nafsX = localSec < 7.45 ? nafsCreep.x : nafsRecoil.x;
        const nafsBob = localSec < 7.45 ? nafsCreep.bobOffsetPx : nafsRecoil.bobOffsetPx;
        const nafsAlpha =
          Easing.out(Easing.quad)(
            interpolate(localSec, [1.45, 2.3], [0, 0.48], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [7.7, 9.0], [0, 0.55], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        const pointPhoneT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.65, 4.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const meekBowT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [7.25, 8.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const nafsPose =
          localSec < 3.65
            ? nafsCreep.pose
            : localSec < 7.25
              ? lerpV3Pose(V3_POSES.dialogueExplain, V3_POSES.pointingHorizon, pointPhoneT)
              : lerpV3Pose(V3_POSES.pointingHorizon, V3_POSES.heavyTrudge, meekBowT);

        // 3. Phone glows & pulses insistently (2.8s..7.25s) -> Hero flips it dark face-down at 7.3s!
        const phoneLit =
          Easing.out(Easing.quad)(
            interpolate(localSec, [2.75, 3.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.out(Easing.cubic)(
              interpolate(localSec, [7.2, 7.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));
        const phoneFlatFlip = Easing.out(Easing.cubic)(
          interpolate(localSec, [7.2, 7.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const clockScale = getProportionalPropScale(heroScale, 'wallClock') * 1.12;

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Subtle Proportional Wall Clock in upper-right room wall */}
              <ModernWallClock
                x={820}
                y={690}
                scale={clockScale}
                speedMultiplier={1}
                timeSec={localSec}
              />

              {/* Contemporary Side Table + Glowing Temptation Phone */}
              <MinimalNightSideTable x={tableX} groundY={groundY - 4} moodPreset="comedic" />
              <MinimalFlatPhone
                x={tableX}
                y={groundY - 228 + phoneFlatFlip * 16}
                scale={1.15}
                rotationDeg={phoneFlatFlip * 82}
                glowIntensity={0.12 + phoneLit * 0.88}
                ringing={phoneLit}
                timeSec={localSec}
              />

              {/* Translucent Inner Nafs Shadow-Twin whispering & pointing right at the phone -> shrinks back on "طيب"! */}
              {nafsAlpha > 0.02 && (
                <g opacity={nafsAlpha}>
                  <SculptedSilhouette
                    {...V9_THOBE_STYLE}
                    pose={nafsPose}
                    viewAngle="threeQuarter"
                    facing={1}
                    x={nafsX}
                    y={groundY - 12 - nafsBob}
                    groundY={groundY - 12}
                    scale={1.94}
                    color="#6B4258"
                    backColor="#3D2233"
                    rimHighlight="#F6B8C8"
                    glowColor="#F3A2BA"
                    headwear="none"
                    moodPreset="sorrow"
                    showReflection={false}
                    timeSec={localSec + 0.4}
                  />
                </g>
              )}

              {/* Hero Believer: Raised Steady Ivory Thobe + Crisp Short Stepping Legs */}
              <SculptedSilhouette
                {...V9_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={localSec >= 7.1 && localSec < 8.4 ? -0.78 : localSec >= 3.8 && localSec < 7.1 ? 0.25 : 0}
                x={hX}
                y={groundY - hBob}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                headwear="none"
                moodPreset="comedic"
                rimHighlight="#FFF4D2"
                innerHeartGlow={0.12 + rejectT * 0.28}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
