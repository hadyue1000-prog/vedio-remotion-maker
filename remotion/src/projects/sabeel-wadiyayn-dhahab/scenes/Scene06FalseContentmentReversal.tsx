import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_WADIYAYN_DHAHAB_CONFIG,
  V10_THOBE_STYLE,
  WADI_PALETTES,
  getWadiRmsAtTime,
} from '../config';
import {
  BullionCanyonSky,
  CanyonForegroundFrame,
  TwinGoldValleysStage,
} from '../components/SceneBackdrops';
import {
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 6 (46.73s – 51.63s · 147f):
 *  - 0.00s–3.05s (global 46.73s–49.78s): «لو ليك واديين من ذهب.. ها هتقول الحمد لله وكفى؟»
 *  - 3.05s–4.90s (global 49.78s–51.63s): «خالص!!»
 */
export const Scene06FalseContentmentReversal: React.FC = () => {
  const sceneStartSec =
    SABEEL_WADIYAYN_DHAHAB_CONFIG.starts.s6 / SABEEL_WADIYAYN_DHAHAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={sceneStartSec}
      getRms={getWadiRmsAtTime}
      moodPreset="awe"
      particleCount={24}
      foregroundDustCount={5}
      particleSpeed={0.74}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1495;
        // Sharp comedic/dramatic reversal right on «خالص!!» (`localSec 3.05s` = global `49.78s`)
        const nopeSnap = smoothStep(localSec, 3.05, 3.42);

        const calmEnoughPose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -2,
          headTilt: 4,
          rShoulder: 54,
          rElbow: 68,
          lShoulder: 36,
          lElbow: 86,
          rHandGesture: 'palmStop',
          lHandGesture: 'heartRest',
        };
        const greedySnapPose: V3Pose = {
          ...V3_POSES.accusingAnger,
          torsoLean: 16,
          headTilt: -8,
          rShoulder: 92,
          rElbow: 22,
          lShoulder: 78,
          lElbow: 32,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };

        const recoil = computeStartleRecoil(localSec, 3.08, -1, {
          durationSec: 0.65,
          strength: 0.9,
        });
        const believerPose = applyMicroActing(
          lerpV3Pose(calmEnoughPose, greedySnapPose, nopeSnap),
          recoil
        );

        const pNope = computeQuickPunchIn(localSec, {
          atSec: 3.08,
          zoomBoost: 0.12,
          panX: 14,
          panY: -18,
          attackSec: 0.1,
          holdSec: 0.45,
          releaseSec: 0.75,
          vignetteBoost: 0.24,
          microShakePx: 4.0,
        });

        return {
          camera: {
            zoom: 1.05 + nopeSnap * 0.05 + pNope.zoomDelta,
            panX: pNope.panXDelta,
            panY: -14 + pNope.panYDelta,
            shakeX: pNope.shakeX,
            shakeY: pNope.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: pNope.vignetteBoost,
          moodTint: nopeSnap > 0.1 ? `rgba(180, 32, 24, ${(nopeSnap * 0.24).toFixed(3)})` : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <BullionCanyonSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <TwinGoldValleysStage floorY={floorY} wadi2Reveal={1} timeSec={localSec} />

              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...WADI_PALETTES.believer}
                pose={believerPose}
                x={540 + (recoil.xOffsetPx ?? 0)}
                y={0}
                groundY={floorY}
                scale={1.74}
                facing={-1}
                moodPreset="awe"
                gazeBounceColor={nopeSnap > 0.35 ? '#FF7F73' : '#FFE894'}
                gazeBounceIntensity={0.54}
                emotion={nopeSnap > 0.3 ? 'indignation' : 'doubt'}
                emotionIntensity={0.9}
                tremor={nopeSnap > 0.3 ? 0.45 : 0}
                lightSide="top"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#120B07" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CanyonForegroundFrame
                color="#120B07"
                accentColor={nopeSnap > 0.35 ? '#FF7F73' : '#FFE27D'}
              />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="هتقول الحمد لله وكفى؟"
                subText="معاك واديين من ذهب"
                enterSec={0.22}
                exitSec={2.98}
                topPx={248}
                tiltDeg={-1.8}
                tone="gold"
                fontSize={52}
              />
              <KineticCalloutBanner
                text="خالص!!"
                subText="لا يكتفي أبداً"
                enterSec={3.06}
                exitSec={4.65}
                topPx={248}
                tiltDeg={2.6}
                tone="crimson"
                fontSize={72}
              />
            </>
          ),
        };
      }}
    />
  );
};
