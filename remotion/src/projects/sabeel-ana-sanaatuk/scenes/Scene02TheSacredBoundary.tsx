import React from 'react';
import {
  CinemaCameraShell,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadShake,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelAnaSanaatukRmsAtTime } from '../config';
import {
  ForegroundArchPiers,
  SacredBoundaryFarSky,
  SacredBoundaryHallStage,
} from '../components/SceneBackdrops';
import {
  SacredBoundaryThreshold,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (5.80s – 10.57s · 143f):
 * «وعزّتك ما أفتئتُ على أحكامك.. ولا أتعدى حدودك»
 *
 * 3-Act Expressive Choreography (True 2.5D Stage-Lock · ZERO text · ZERO raster):
 *  1. Hero walks RTL (`788 -> 500`) using `computeWalkLocomotion` with solid `obstacle` at `x = 456`
 *     so he smoothly decelerates right before Allah's luminous golden boundary with ZERO clipping!
 *  2. Raises open palms in awe (`aweLookUp`) and places right hand on heart in solemn oath (`1.60s – 3.15s`)
 *  3. Vocal peak `3.17s` («ولا أتعدى حدودك»): crisp `computeHeadShake` refusal + dignified step back right
 *     while maintaining respectful gaze (`facing = -1`) toward the sacred threshold!
 */
export const Scene02TheSacredBoundary: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={5.8}
      getRms={getSabeelAnaSanaatukRmsAtTime}
      moodPreset="serenity"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.58}
      filmGrainOpacity={0.05}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1522;
        const boundaryX = 456;
        const heroScale = 2.0;

        // 1. RTL walk halted smoothly well before the luminous sacred boundary (`openProgress = 0` -> never crosses!)
        const approach = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 1.75,
          fromX: rtl.entryX + 8, // 788
          toX: 430, // Intentionally past boundary so obstacle solver halts smoothly at stopEdge = 594!
          scale: heroScale,
          bobPercent: 0.035,
          restPose: V3_POSES.idle,
          obstacle: {
            x: boundaryX,
            halfWidth: 26,
            openProgress: 0,
            clearanceMargin: 112,
          },
        });

        // 2. Respectful step back on «ولا أتعدى حدودك» (`3.18s – 4.35s`) keeping facing = -1 toward light!
        const stepBackP = smoothStep(localSec, 3.18, 4.32);
        const stepBackX = approach.x + stepBackP * 76;
        const stepBackBob = Math.sin(stepBackP * Math.PI * 2) * 8 * Math.sin(stepBackP * Math.PI);

        // 3. Reverent poses: walk -> aweLookUp -> sincere oath -> dignified refusal step-back
        const aweBlend = smoothStep(localSec, 1.38, 2.05);
        const oathBlend = smoothStep(localSec, 2.32, 2.92);
        const refuseBlend = smoothStep(localSec, 3.12, 3.65);

        const reverentOathPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: -2,
          headTilt: -10,
          lShoulder: 56,
          lElbow: 38,
          lHandGesture: 'palmStop',
          rShoulder: 34,
          rElbow: 112,
          rHandGesture: 'heartRest',
          lHip: -6,
          rHip: 8,
        };
        const refuseStepPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -5,
          headTilt: -4,
          lShoulder: 64,
          lElbow: 26,
          lHandGesture: 'palmStop',
          rShoulder: 54,
          rElbow: 46,
          rHandGesture: 'palmStop',
          lHip: -10 + stepBackP * 4,
          rHip: 12 - stepBackP * 4,
        };

        const p1 = lerpV3Pose(approach.pose, V3_POSES.aweLookUp, aweBlend);
        const p2 = lerpV3Pose(p1, reverentOathPose, oathBlend);
        const basePose = lerpV3Pose(p2, refuseStepPose, refuseBlend);

        const refuseShake = computeHeadShake(localSec, 3.14, {
          cycles: 2,
          durationSec: 0.92,
          intensity: 0.62,
        });
        const heroPose = applyMicroActing(basePose, refuseShake);

        // 4. Camera moves with reverence: slow push in, punch on «وعزّتك» (1.17s) & «حدودك» (3.17s)
        const slowPush = smoothStep(localSec, 0.0, 2.9);
        const settleBack = smoothStep(localSec, 3.25, 4.75);
        const baseZoom = 1.07 + slowPush * 0.13 - settleBack * 0.04;
        const basePanX = -10 + slowPush * 24 - settleBack * 12;
        const basePanY = -92 - slowPush * 56 + settleBack * 16;

        const oathBeat = computeQuickPunchIn(localSec, {
          atSec: 1.17,
          zoomBoost: 0.07,
          panX: 16,
          panY: -18,
          attackSec: 0.16,
          holdSec: 0.42,
          releaseSec: 0.9,
          vignetteBoost: 0.14,
          microShakePx: 2.2,
        });
        const limitsBeat = computeQuickPunchIn(localSec, {
          atSec: 3.17,
          zoomBoost: 0.1,
          panX: 20,
          panY: -22,
          attackSec: 0.15,
          holdSec: 0.5,
          releaseSec: 1.0,
          vignetteBoost: 0.18,
          microShakePx: 3.2,
        });

        const boundaryIntensity = 0.68 + smoothStep(localSec, 0.25, 1.35) * 0.32;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + oathBeat.zoomDelta + limitsBeat.zoomDelta),
            panX: basePanX + oathBeat.panXDelta + limitsBeat.panXDelta,
            panY: basePanY + oathBeat.panYDelta + limitsBeat.panYDelta,
            shakeX: oathBeat.shakeX + limitsBeat.shakeX,
            shakeY: oathBeat.shakeY + limitsBeat.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(oathBeat.vignetteBoost, limitsBeat.vignetteBoost),
          contrastBoost: 0.03 + rms * 0.04,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SacredBoundaryFarSky rms={rms} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Stage-Locked Sandstone Sanctuary Corridor */}
              <SacredBoundaryHallStage floorY={floorY} boundaryX={boundaryX} />
              <SubtleBottomGroundingFade
                floorY={floorY + 12}
                topColor="#211710"
                bottomColor="#0A0705"
                opacity={0.76}
              />

              {/* Luminous Sacred Boundary Pillar & Threshold Medallion at x = 456 */}
              <SacredBoundaryThreshold
                x={boundaryX}
                floorY={floorY}
                intensity={boundaryIntensity}
                timeSec={localSec}
                rms={rms}
              />

              {/* Faceless Hero halting reverently before Allah's limits */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset="ivory"
                moodPreset="serenity"
                pose={heroPose}
                x={stepBackX}
                y={floorY}
                groundY={floorY}
                airLift={Math.max(0, stepBackBob)}
                scale={heroScale}
                facing={-1}
                lightSide="left"
                gazeBounceColor="#FFE49C"
                gazeBounceIntensity={0.46 + rms * 0.16}
                innerHeartGlow={0.32 + oathBlend * 0.35}
                timeSec={localSec}
              />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#120C08" rimColor="#BA855E" opacity={0.68} />,
        };
      }}
    />
  );
};
