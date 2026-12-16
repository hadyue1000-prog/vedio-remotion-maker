import React from 'react';
import { Easing } from 'remotion';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  OrganicStoneCrack,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeHeadShake,
  computeQuickPunchIn,
  computeStartleRecoil,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_HAET_ALSADD_CONFIG,
  V10_THOBE_STYLE,
  getSabeelHaetAlsaddRmsAtTime,
} from '../config';
import {
  GouacheColonnadeBackdrop,
  MirageSparkCluster,
  ProtectiveBarrierWall,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 10.60s · 334f):
 * «اوعى النساء! ليكن بينك وبينهم.. حائط صد! لازم تكون بينك وبينهم مسافة، لازم.. إلا ما يحلّ لك!»
 *
 * Parable & Choreography (RTL Right -> Left):
 *  - Frame-0 immediate entry (`startSec = -0.35`): hero walks RTL (`795 -> 630`, `facing = -1`) toward cold mirage sparks on the LEFT (`x = 265`).
 *  - `0.57s` peak («اوعى النساء!»): halts firmly with raised `palmStop` hand (`shieldingStorm` / warning stop) + subtle recoil.
 *  - `4.15s – 5.25s` («حائط صد!»): carved travertine stone barrier wall rises decisively at `x = 458` between hero (`x = 688`) and sparks (`x = 258`), deflecting the mirage with gravity-dropped stone chips & floor fissure!
 *  - `6.60s – 9.20s` («لازم مسافة، لازم»): deliberate dignified step back (`630 -> 702`) widening the protective distance; warm dawn skylight opens on the right («إلا ما يحلّ لك»).
 */
export const Scene01TheBarrier: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={0}
      getRms={getSabeelHaetAlsaddRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_HAET_ALSADD_CONFIG.plates.corridor || undefined}
      bgImageOpacity={0.86}
      bgImageScale={1.16}
      bgImageFilter="brightness(0.68) contrast(1.06) saturate(0.92)"
      particleCount={26}
      foregroundDustCount={8}
      particleSpeed={0.68}
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1356;
        const heroScale = 1.98;

        // Genuine shot progression (never stagnant > 3s!): Medium Hero -> Tense Push-In -> Monumental Wide Pull-Back
        const introPush = smoothStep(localSec, 0.0, 2.5);
        const wallTension = smoothStep(localSec, 2.7, 4.1);
        const wideReveal = smoothStep(localSec, 5.4, 8.6);
        const closingHold = smoothStep(localSec, 8.8, 10.6);

        const baseZoom =
          1.14 + introPush * 0.08 + wallTension * 0.1 - wideReveal * 0.29 + closingHold * 0.05;
        const basePanX =
          -65 * (1 - wideReveal) + Math.sin(localSec * 1.15) * 4;
        const basePanY =
          -145 * (1 - wideReveal * 0.65) + Math.cos(localSec * 0.9) * 3;

        // Peak 1: «اوعى النساء!» (0.57s)
        const hookPunch = computeQuickPunchIn(localSec, {
          atSec: 0.52,
          zoomBoost: 0.09,
          panX: -12,
          panY: -18,
          attackSec: 0.14,
          holdSec: 0.35,
          releaseSec: 0.95,
          vignetteBoost: 0.18,
          microShakePx: 4.2,
        });

        // Peak 2: «حائط صد!» (4.20s impact rise)
        const wallPunch = computeQuickPunchIn(localSec, {
          atSec: 4.25,
          zoomBoost: 0.11,
          panX: 16,
          panY: -22,
          attackSec: 0.16,
          holdSec: 0.55,
          releaseSec: 1.35,
          vignetteBoost: 0.22,
          microShakePx: 6.0,
        });

        // Peak 3: «لازم!» (7.50s)
        const distPunch = computeQuickPunchIn(localSec, {
          atSec: 7.5,
          zoomBoost: 0.05,
          panY: -10,
          attackSec: 0.14,
          holdSec: 0.3,
          releaseSec: 0.8,
          vignetteBoost: 0.1,
          microShakePx: 2.2,
        });

        // Stone barrier emergence («حائط صد»)
        const wallRise = Easing.out(Easing.back(0.55))(
          Math.max(0, Math.min(1, (localSec - 4.12) / 0.78))
        );
        const floorCrack = Easing.out(Easing.cubic)(
          Math.max(0, Math.min(1, (localSec - 4.18) / 0.65))
        );
        const halalWarmth = smoothStep(localSec, 8.9, 10.5);

        // Hero locomotion: Frame-0 RTL approach -> sharp grounded halt -> protective step back right!
        const walkIn = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 0.95,
          fromX: rtl.entryX + 20, // 800
          toX: 668,
          scale: heroScale,
          bobPercent: 0.035,
          restPose: V3_POSES.idle,
        });

        const stepBackT = smoothStep(localSec, 6.0, 8.0);
        const heroBaseX = walkIn.x + stepBackT * 58; // widens gap 668 -> 726 (inside dual safe [176, 904])

        // Firm grounded boundary gesture (`palmStop` facing barrier, BOTH feet planted cleanly on stone floor!)
        const stopPalmPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -3,
          headTilt: -2,
          rShoulder: 66,
          rElbow: 24,
          rHandGesture: 'palmStop',
          lShoulder: 18,
          lElbow: 38,
          lHandGesture: 'relaxed',
          lHip: -7,
          lKnee: 6,
          rHip: 9,
          rKnee: 6,
        };
        const calmGuardPose: V3Pose = {
          ...V3_POSES.handsBehindBackWalk,
          torsoLean: 0,
          headTilt: -4,
          headYaw: -0.22,
        };
        const hopeLookPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: -2,
          headTilt: -10,
          rHandGesture: 'openSpread',
        };

        const haltBlend = smoothStep(localSec, 0.55, 1.15);
        const calmBlend = smoothStep(localSec, 5.5, 6.7);
        const activeStop = lerpV3Pose(walkIn.pose, stopPalmPose, haltBlend);
        const behindWall = lerpV3Pose(activeStop, calmGuardPose, calmBlend);
        const finalBase = lerpV3Pose(behindWall, hopeLookPose, halalWarmth * 0.85);

        // Faceless micro-acting
        const hookRecoil = computeStartleRecoil(localSec, 0.55, -1, { durationSec: 0.72, strength: 0.9 });
        const firmShake = computeHeadShake(localSec, 2.35, { cycles: 2, durationSec: 0.95, intensity: 0.55 });
        const wallBreath = computeBreathSigh(localSec, 5.95, { durationSec: 1.1, strength: 0.85 });
        const distShake = computeHeadShake(localSec, 7.55, { cycles: 1, durationSec: 0.65, intensity: 0.4 });
        const heroPose = applyMicroActing(finalBase, hookRecoil, firmShake, wallBreath, distShake);

        const wallX = 418;
        const mirageDim = 1 - wallRise * 0.36;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + hookPunch.zoomDelta + wallPunch.zoomDelta + distPunch.zoomDelta),
            panX: basePanX + hookPunch.panXDelta + wallPunch.panXDelta + distPunch.panXDelta,
            panY: basePanY + hookPunch.panYDelta + wallPunch.panYDelta + distPunch.panYDelta,
            shakeX: hookPunch.shakeX + wallPunch.shakeX + distPunch.shakeX,
            shakeY: hookPunch.shakeY + wallPunch.shakeY + distPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(hookPunch.vignetteBoost, wallPunch.vignetteBoost, distPunch.vignetteBoost),
          contrastBoost: 0.04 + wallRise * 0.03,
          moodTint:
            halalWarmth > 0.02
              ? `rgba(255, 218, 148, ${(halalWarmth * 0.1).toFixed(3)})`
              : `rgba(18, 12, 16, ${(0.12 * (1 - wallRise * 0.5)).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {!SABEEL_HAET_ALSADD_CONFIG.plates.corridor && (
                <GouacheColonnadeBackdrop
                  floorY={groundY}
                  warmRightStrength={0.62 + halalWarmth * 0.28}
                  coolLeftStrength={0.66 - halalWarmth * 0.18}
                />
              )}
              {/* Warm golden skylight illuminating ONLY the safe RIGHT sanctuary side */}
              <ArchitecturalSkylightShaft
                x={720}
                floorY={groundY}
                topWidth={190}
                bottomWidth={440}
                openProgress={0.58 + wallRise * 0.24 + halalWarmth * 0.18}
                lightColor="#FFE4A4"
                rms={rms}
                timeSec={localSec}
                angleOffsetX={-30}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Subtle distance boundary line etched on floor («لازم مسافة») */}
              {stepBackT > 0.02 && (
                <g opacity={stepBackT * 0.65} pointerEvents="none">
                  <line
                    x1={wallX + 62}
                    y1={groundY + 26}
                    x2={heroBaseX - 36}
                    y2={groundY + 26}
                    stroke="#E6C9A8"
                    strokeWidth={3}
                    strokeDasharray="10 8"
                    strokeLinecap="round"
                  />
                  <circle cx={wallX + 62} cy={groundY + 26} r={5} fill="#E6C9A8" />
                  <circle cx={heroBaseX - 36} cy={groundY + 26} r={5} fill="#FFE4A4" />
                </g>
              )}

              {/* Chaste symbolic cold mirage wisps hovering on the far LEFT */}
              <MirageSparkCluster
                cx={276}
                cy={1130}
                timeSec={localSec}
                intensity={mirageDim}
                blockedAtX={wallRise > 0.25 ? wallX - 48 : undefined}
              />

              {/* Floor fissure where the monumental stone barrier erupts */}
              <OrganicStoneCrack
                x={wallX}
                y={groundY}
                scale={0.92}
                progress={floorCrack}
                crackColor="#0A0706"
                innerLight={0.35 * (1 - smoothStep(localSec, 5.2, 7.2))}
                lightColor="#FFD88A"
              />

              {/* Centerpiece Parable: Carved Travertine Barrier Wall («حائط صد») */}
              <ProtectiveBarrierWall
                x={wallX}
                floorY={groundY}
                riseProgress={wallRise}
                localSec={localSec}
                impactSec={4.15}
                wallWidth={94}
                maxHeight={680}
              />

              {/* Hero character grounded on the RIGHT safe side facing LEFT (-1) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="side"
                facing={-1}
                x={heroBaseX + (hookRecoil.xOffsetPx ?? 0)}
                y={groundY - walkIn.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                moodPreset={halalWarmth > 0.5 ? 'serenity' : 'neutral'}
                lightSide="right"
                gazeBounceColor={wallRise > 0.4 ? '#FFE4A4' : '#8CB6F0'}
                gazeBounceIntensity={0.28 + rms * 0.14}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 6} topColor="#150F0B" bottomColor="#080605" />
            </svg>
          ),
        };
      }}
    />
  );
};
