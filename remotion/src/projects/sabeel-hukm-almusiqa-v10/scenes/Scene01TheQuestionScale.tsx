import React from 'react';
import { Easing } from 'remotion';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  LivingBalanceScales,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelHukmAlmusiqaV10RmsAtTime } from '../config';
import {
  ForegroundArchPiers,
  SanctuaryFarSky,
  SanctuaryQuestionHallStage,
} from '../components/SceneBackdrops';
import {
  CarvedTravertinePlinth,
  OverEarHeadphones,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 5.07s · 152f):
 * «حكم سماع الموسيقى.. مكروهٌ ولا حرام؟ — [الحضور:] حرام.»
 *
 * True 2.5D Stage-Lock Architecture:
 *  - `background` (0.32×): Distant sanctuary dome oculus sky glow visible through open central pointed arch.
 *  - `midground` (1.00×): Complete plaster hall, arches, honed travertine floor, carved plinth, headphones,
 *    balance scale, and ivory-thobed hero ALL locked onto the exact same `groundY = 1356` plane!
 */
export const Scene01TheQuestionScale: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={0}
      getRms={getSabeelHukmAlmusiqaV10RmsAtTime}
      moodPreset="neutral"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.62}
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1356;
        const heroScale = 1.98;

        const rulingProgress = Easing.out(Easing.back(0.65))(
          Math.max(0, Math.min(1, (localSec - 2.94) / 0.58))
        );
        const questionWaver =
          (1 - smoothStep(localSec, 2.85, 3.25)) * Math.sin(localSec * 4.4) * 8.5;
        const scaleTiltDeg = questionWaver + rulingProgress * 18.5;

        const slowPush = smoothStep(localSec, 0.0, 2.85);
        const settleOut = smoothStep(localSec, 3.85, 5.05);
        const baseZoom = 1.12 + slowPush * 0.08 + rulingProgress * 0.05 - settleOut * 0.04;
        const basePanX = -16 * (1 - slowPush) + rulingProgress * 16;
        const basePanY = -98 - slowPush * 24;

        const openBeat = computeQuickPunchIn(localSec, {
          atSec: 0.18,
          zoomBoost: 0.04,
          panY: -8,
          attackSec: 0.14,
          holdSec: 0.22,
          releaseSec: 0.65,
          vignetteBoost: 0.08,
          microShakePx: 1.4,
        });

        const verdictPunch = computeQuickPunchIn(localSec, {
          atSec: 2.95,
          zoomBoost: 0.11,
          panX: 12,
          panY: -22,
          attackSec: 0.15,
          holdSec: 0.55,
          releaseSec: 1.15,
          vignetteBoost: 0.22,
          microShakePx: 4.0,
        });

        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 1.45,
          fromX: rtl.entryX + 12, // 792
          toX: 682,
          scale: heroScale,
          bobPercent: 0.035,
          restPose: V3_POSES.idle,
        });

        const questioningPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 5,
          headTilt: 4,
          headYaw: Math.sin(localSec * 3.1) * 0.35 * (1 - rulingProgress),
          rShoulder: 52,
          rElbow: 64,
          rHandGesture: 'openSpread',
          lShoulder: 18,
          lElbow: 52,
          lHandGesture: 'relaxed',
        };
        const verdictPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -2,
          headTilt: 2,
          rShoulder: 64,
          rElbow: 26,
          rHandGesture: 'palmStop',
          lShoulder: 12,
          lElbow: 46,
          lHandGesture: 'heartRest',
        };

        const askBlend = smoothStep(localSec, 1.35, 1.95);
        const ruleBlend = smoothStep(localSec, 2.92, 3.45);
        const midPose = lerpV3Pose(walk.pose, questioningPose, askBlend);
        const basePose = lerpV3Pose(midPose, verdictPose, ruleBlend);

        const verdictNod = computeHeadNod(localSec, 3.15, {
          count: 1,
          durationSec: 0.72,
          depthDeg: 13,
        });
        const heroPose = applyMicroActing(basePose, verdictNod);

        const plinthX = 426;
        const plinthHeight = 148;
        const plinthTopY = groundY - plinthHeight;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + openBeat.zoomDelta + verdictPunch.zoomDelta),
            panX: basePanX + openBeat.panXDelta + verdictPunch.panXDelta,
            panY: basePanY + openBeat.panYDelta + verdictPunch.panYDelta,
            shakeX: openBeat.shakeX + verdictPunch.shakeX,
            shakeY: openBeat.shakeY + verdictPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(openBeat.vignetteBoost, verdictPunch.vignetteBoost),
          contrastBoost: 0.03 + rulingProgress * 0.04,
          moodTint:
            rulingProgress > 0.05
              ? `rgba(28, 14, 12, ${(rulingProgress * 0.14).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SanctuaryFarSky decisionStrength={rulingProgress} rms={rms} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Unified Hall Walls, Open Central Arch & Honed Stone Floor */}
              <SanctuaryQuestionHallStage
                floorY={groundY}
                decisionStrength={rulingProgress}
                timeSec={localSec}
              />

              {/* Skylight Shaft locked directly onto the hall floor & plinth */}
              <ArchitecturalSkylightShaft
                x={540}
                floorY={groundY}
                topWidth={195}
                bottomWidth={475}
                openProgress={0.74 + rulingProgress * 0.22}
                lightColor="#FFE5A8"
                rms={rms}
                timeSec={localSec}
                angleOffsetX={-36}
              />

              {/* Carved travertine pedestal resting flush on the travertine floor */}
              <CarvedTravertinePlinth
                x={plinthX}
                floorY={groundY}
                width={284}
                height={plinthHeight}
                tone="warm"
              />

              {/* Matte charcoal headphones sitting solidly ON TOP of the plinth left surface */}
              <OverEarHeadphones
                x={plinthX - 96}
                y={plinthTopY - 38}
                scale={0.8}
                dimProgress={0.22 + rulingProgress * 0.72}
                rotateDeg={-6}
              />

              {/* Ornate brass justice scales: RIGHT pan («أصحاب اليمين») shines & decides cleanly */}
              <LivingBalanceScales
                x={plinthX + 34}
                y={plinthTopY - 118}
                scale={1.04}
                tiltDeg={scaleTiltDeg}
                lightPan="right"
                timeSec={localSec}
              />

              {/* Hero character grounded solidly on the honed travertine floor facing LEFT (-1) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={-1}
                x={walk.x}
                y={groundY - walk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                moodPreset="neutral"
                lightSide="top"
                gazeBounceColor="#FFE4A6"
                gazeBounceIntensity={0.34 + rulingProgress * 0.16 + rms * 0.12}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 12} topColor="#17110C" bottomColor="#080605" />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#0B0806" rimColor="#BA855E" opacity={0.68} />,
          foregroundBlurPx: 4,
        };
      }}
    />
  );
};
