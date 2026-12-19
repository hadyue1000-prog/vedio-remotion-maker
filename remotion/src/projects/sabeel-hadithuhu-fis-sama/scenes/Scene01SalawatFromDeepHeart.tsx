import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeHeadNod,
  computeQuickPunchIn,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_HADITHUHU_FIS_SAMA_CONFIG,
  SAMA_PALETTES,
  V10_THOBE_STYLE,
  getSamaRmsAtTime,
} from '../config';
import {
  MihrabHeartCourtyardStage,
  SpiritualForegroundPiers,
  TwilightSkyBackdrop,
} from '../components/SceneBackdrops';
import {
  DeepHeartRippleHalo,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 5.20s · 156f):
 *  - 0.00s–3.90s: «يا سيدي صلِّ عليه.. من أعماقِ عمقِك!»
 *  - 3.90s–5.20s: «شوف عليه الصلاة والسلام..»
 */
export const Scene01SalawatFromDeepHeart: React.FC = () => {
  const sceneStartSec =
    SABEEL_HADITHUHU_FIS_SAMA_CONFIG.starts.s1 / SABEEL_HADITHUHU_FIS_SAMA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={sceneStartSec}
      getRms={getSamaRmsAtTime}
      moodPreset="awe"
      particleCount={24}
      foregroundDustCount={5}
      particleSpeed={0.55}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const heartOpen = smoothStep(localSec, 0.9, 3.1);

        const heartHoldPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: 5,
          headTilt: 8,
          rShoulder: 30,
          rElbow: 96,
          lShoulder: 26,
          lElbow: 92,
          rHandGesture: 'heartRest',
          lHandGesture: 'heartRest',
        };
        const salawatPalmsPose: V3Pose = {
          ...V3_POSES.dhikrPalms,
          torsoLean: -4,
          headTilt: -10,
          rShoulder: 54,
          rElbow: 84,
          lShoulder: 48,
          lElbow: 82,
          rHandGesture: 'duaCup',
          lHandGesture: 'duaCup',
        };

        const nod1 = computeHeadNod(localSec, 0.85, { durationSec: 1.0, depthDeg: 9 });
        const sigh = computeBreathSigh(localSec, 2.75, { durationSec: 1.4, strength: 0.72 });
        const believerPose = applyMicroActing(
          lerpV3Pose(heartHoldPose, salawatPalmsPose, heartOpen),
          nod1,
          sigh
        );

        const p1 = computeQuickPunchIn(localSec, {
          atSec: 0.87,
          zoomBoost: 0.055,
          panX: -12,
          panY: -10,
          attackSec: 0.16,
          holdSec: 0.45,
          releaseSec: 0.9,
          vignetteBoost: 0.12,
          microShakePx: 0.6,
        });
        const p2 = computeQuickPunchIn(localSec, {
          atSec: 3.0,
          zoomBoost: 0.06,
          panX: -16,
          panY: -14,
          attackSec: 0.18,
          holdSec: 0.45,
          releaseSec: 0.85,
          vignetteBoost: 0.14,
          microShakePx: 0.6,
        });

        const slowZoom = smoothStep(localSec, 0, 5.1);

        return {
          camera: {
            zoom: 1.02 + slowZoom * 0.055 + p1.zoomDelta + p2.zoomDelta,
            panX: -8 + p1.panXDelta + p2.panXDelta,
            panY: -16 + p1.panYDelta + p2.panYDelta,
            shakeX: p1.shakeX + p2.shakeX,
            shakeY: p1.shakeY + p2.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(p1.vignetteBoost, p2.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <TwilightSkyBackdrop timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MihrabHeartCourtyardStage floorY={floorY} timeSec={localSec} />

              {/* Golden ripples & rising light motes emanating from the depths of the heart */}
              <DeepHeartRippleHalo cx={638} cy={1175} timeSec={localSec} />

              {/* Humble believer sending Salawat from the depths of his heart (`x = 674`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...SAMA_PALETTES.believer}
                pose={believerPose}
                x={674}
                y={0}
                groundY={floorY}
                scale={1.92}
                facing={-1}
                moodPreset="awe"
                gazeBounceColor="#FFE8A3"
                gazeBounceIntensity={0.48}
                emotion="awe"
                emotionIntensity={0.86}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0A0D19" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SpiritualForegroundPiers color="#0B0E1A" />
            </svg>
          ),
          overlay: (
            <KineticCalloutBanner
              text="يا سيّدي صلِّ عليه ﷺ"
              subText="من أعماقِ عمقِك"
              enterSec={0.22}
              exitSec={4.72}
              topPx={248}
              tiltDeg={-1.6}
              tone="gold"
              fontSize={58}
            />
          ),
        };
      }}
    />
  );
};
