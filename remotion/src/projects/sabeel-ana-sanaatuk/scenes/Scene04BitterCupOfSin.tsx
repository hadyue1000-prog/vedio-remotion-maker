import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  buildKneelToStandingPose,
  computeAnticipation,
  computeHeadShake,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelAnaSanaatukRmsAtTime } from '../config';
import {
  BitterAlcoveFarSky,
  BitterAlcoveStage,
  ForegroundArchPiers,
} from '../components/SceneBackdrops';
import {
  BitterChaliceProp,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (13.33s – 16.50s · 95f):
 * «وها قد كرعتُ مُرَّها يا سيدي»
 *
 * Intimate Medium Close-Up (`1.24x -> 1.36x`) — Tactile Ballistic Storytelling:
 *  1. Hero holds dark hammered iron bitter chalice near bowed face, trembling (`0.00s – 0.78s`)
 *  2. Crisp anticipation -> violent recoil & hurls bitter chalice down to stone floor left (`throwStartSec = 0.78`,
 *     exact impact & splash at `1.24s` = vocal emphasis peak `14.57s`!)
 *  3. Sinks smoothly into grief-stricken `weepingContrition` kneeling remorse bathed in cool skylight (`1.55s – 3.17s`)
 */
export const Scene04BitterCupOfSin: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={13.33}
      getRms={getSabeelAnaSanaatukRmsAtTime}
      moodPreset="sorrow"
      particleCount={22}
      foregroundDustCount={8}
      particleSpeed={0.55}
      filmGrainOpacity={0.056}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1522;
        const heroScale = 2.02;
        const heroBaseX = 632;

        // 1. Throw anticipation + release synced to exact `throwStartSec = 0.78` -> floor impact at `1.24s`!
        const throwStartSec = 0.78;
        const windupU = Math.max(0, Math.min(1, (localSec - 0.5) / 0.36));
        const throwCurve = computeAnticipation(windupU, 0.22);
        const throwReleaseBlend = smoothStep(localSec, 0.74, 1.02);
        const collapseKneelP = smoothStep(localSec, 1.52, 2.55);

        const holdingBitterPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: 14 - throwCurve * 10,
          spineCurve: 11,
          headTilt: 18 - throwCurve * 8,
          lShoulder: 36 + throwCurve * 16,
          lElbow: 96 - throwCurve * 24,
          rShoulder: 54 + throwCurve * 28,
          rElbow: 102 - throwCurve * 44,
          lHip: -6,
          rHip: 8,
          lHandGesture: 'relaxed',
          rHandGesture: 'gripProp',
        };
        const flungRecoilPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -8,
          headTilt: 10,
          lShoulder: 34,
          lElbow: 88,
          rShoulder: 82,
          rElbow: 18,
          lHip: -9,
          rHip: 11,
          lHandGesture: 'palmStop',
          rHandGesture: 'openSpread',
        };

        const thrownPhasePose = lerpV3Pose(holdingBitterPose, flungRecoilPose, throwReleaseBlend);
        // Smooth multi-stage descent from standing recoil into kneeling weeping contrition!
        const kneeDropPose = buildKneelToStandingPose(
          1 - collapseKneelP,
          V3_POSES.weepingContrition,
          thrownPhasePose
        );

        const bitterRecoil = computeStartleRecoil(localSec, 0.82, -1, {
          durationSec: 0.62,
          strength: 0.9,
        });
        const bitterShake = computeHeadShake(localSec, 1.28, {
          cycles: 2,
          durationSec: 0.88,
          intensity: 0.56,
        });
        const heroPose = applyMicroActing(kneeDropPose, bitterRecoil, bitterShake);
        const heroX = heroBaseX + (bitterRecoil.xOffsetPx ?? 0);

        // 2. Intimate Medium Close-Up pushing in gently onto hero & thrown chalice
        const pushIn = smoothStep(localSec, 0.0, 2.75);
        const baseZoom = 1.22 + pushIn * 0.12;
        const basePanX = -16 + smoothStep(localSec, 0.8, 1.8) * 32;
        const basePanY = -172 - pushIn * 44;

        const impactPunch = computeQuickPunchIn(localSec, {
          atSec: 1.24, // Exact goblet floor strike & vocal emphasis peak `14.57s`!
          zoomBoost: 0.1,
          panX: 22,
          panY: -22,
          attackSec: 0.12,
          holdSec: 0.36,
          releaseSec: 0.85,
          vignetteBoost: 0.22,
          microShakePx: 4.8,
        });
        const remorsePunch = computeQuickPunchIn(localSec, {
          atSec: 2.44, // Vocal peak «يا سيدي» (`15.77s`)
          zoomBoost: 0.06,
          panX: -12,
          panY: -18,
          attackSec: 0.16,
          holdSec: 0.34,
          releaseSec: 0.65,
          vignetteBoost: 0.14,
          microShakePx: 1.8,
        });

        // Chalice follows hand cleanly right before throwStartSec
        const handX = heroX - 74 - throwCurve * 26;
        const handY = floorY - 324 - throwCurve * 18;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + impactPunch.zoomDelta + remorsePunch.zoomDelta),
            panX: basePanX + impactPunch.panXDelta + remorsePunch.panXDelta,
            panY: basePanY + impactPunch.panYDelta + remorsePunch.panYDelta,
            shakeX: impactPunch.shakeX + remorsePunch.shakeX,
            shakeY: impactPunch.shakeY + remorsePunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(impactPunch.vignetteBoost, remorsePunch.vignetteBoost),
          contrastBoost: 0.04 + rms * 0.04,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <BitterAlcoveFarSky />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Stage-Locked Shadowed Stone Alcove */}
              <BitterAlcoveStage floorY={floorY} />
              <SubtleBottomGroundingFade
                floorY={floorY + 12}
                topColor="#101015"
                bottomColor="#050507"
                opacity={0.8}
              />

              {/* Faceless Hero in intimate close-up */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset="sand"
                moodPreset="sorrow"
                pose={heroPose}
                x={heroX}
                y={floorY}
                groundY={floorY}
                scale={heroScale}
                facing={-1}
                lightSide="right"
                gazeBounceColor="#9EC5F8"
                gazeBounceIntensity={0.42 + rms * 0.12}
                tremor={0.28 * (1 - collapseKneelP * 0.4)}
                timeSec={localSec}
              />

              {/* Hammered Iron Bitter Chalice hurled with real ballistic bounce & dark spill */}
              <BitterChaliceProp
                localSec={localSec}
                throwStartSec={throwStartSec}
                handX={handX}
                handY={handY}
                landX={398}
                floorY={floorY}
              />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#060609" rimColor="#5E6980" opacity={0.7} />,
        };
      }}
    />
  );
};
