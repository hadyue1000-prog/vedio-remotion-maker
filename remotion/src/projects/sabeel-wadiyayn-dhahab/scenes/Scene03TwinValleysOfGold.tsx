import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeQuickPunchIn,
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
 * Scene 3 (18.53s – 28.50s · 299f):
 *  - 0.00s–5.40s (global 18.53s–23.93s): «لو ليك واديين من ذهب.. وادي بين جبلين كده..»
 *  - 5.40s–9.97s (global 23.93s–28.50s): «والتاني كلّه ذهب!!»
 */
export const Scene03TwinValleysOfGold: React.FC = () => {
  const sceneStartSec =
    SABEEL_WADIYAYN_DHAHAB_CONFIG.starts.s3 / SABEEL_WADIYAYN_DHAHAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStartSec}
      getRms={getWadiRmsAtTime}
      moodPreset="hope"
      particleCount={32}
      foregroundDustCount={6}
      particleSpeed={0.68}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1495;
        // Wadi 2 blazes into full brilliance right on «والتاني كلّه ذهب!» (`localSec 5.4..6.6`)
        const wadi2Reveal = smoothStep(localSec, 5.25, 6.55);

        const aweLookPose: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: -4,
          headTilt: -14,
          rShoulder: 64,
          rElbow: 36,
          lShoulder: 36,
          lElbow: 74,
          rHandGesture: 'openSpread',
          lHandGesture: 'relaxed',
        };
        const overwhelmedArmsPose: V3Pose = {
          ...V3_POSES.radiantRelease,
          torsoLean: -8,
          headTilt: -18,
          rShoulder: 98,
          rElbow: 38,
          lShoulder: 92,
          lElbow: 40,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };

        const nod = computeHeadNod(localSec, 2.8, { durationSec: 1.0, depthDeg: 9 });
        const believerPose = applyMicroActing(
          lerpV3Pose(aweLookPose, overwhelmedArmsPose, wadi2Reveal),
          nod
        );

        const pWadi1 = computeQuickPunchIn(localSec, {
          atSec: 1.45,
          zoomBoost: 0.06,
          panX: 28,
          panY: -12,
          attackSec: 0.18,
          holdSec: 0.5,
          releaseSec: 0.9,
          vignetteBoost: 0.12,
          microShakePx: 1.0,
        });
        const pWadi2 = computeQuickPunchIn(localSec, {
          atSec: 6.15,
          zoomBoost: 0.08,
          panX: -24,
          panY: -16,
          attackSec: 0.14,
          holdSec: 0.55,
          releaseSec: 0.95,
          vignetteBoost: 0.16,
          microShakePx: 1.8,
        });

        const panSweep = smoothStep(localSec, 0.5, 9.4);

        return {
          camera: {
            zoom: 1.02 + panSweep * 0.055 + pWadi1.zoomDelta + pWadi2.zoomDelta,
            panX: 26 - panSweep * 52 + pWadi1.panXDelta + pWadi2.panXDelta,
            panY: -10 + pWadi1.panYDelta + pWadi2.panYDelta,
            shakeX: pWadi1.shakeX + pWadi2.shakeX,
            shakeY: pWadi1.shakeY + pWadi2.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(pWadi1.vignetteBoost, pWadi2.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <BullionCanyonSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <TwinGoldValleysStage
                floorY={floorY}
                wadi2Reveal={wadi2Reveal}
                timeSec={localSec}
              />

              {/* Believer standing tiny-to-heroic on the foreground cliff overlooking BOTH monumental gold valleys! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...WADI_PALETTES.believer}
                pose={believerPose}
                x={540}
                y={0}
                groundY={floorY}
                scale={1.58}
                facing={wadi2Reveal > 0.45 ? 1 : -1}
                moodPreset="hope"
                gazeBounceColor="#FFF0A6"
                gazeBounceIntensity={0.56}
                emotion={wadi2Reveal > 0.45 ? 'joy' : 'awe'}
                emotionIntensity={0.88}
                lightSide="top"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#120B07" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CanyonForegroundFrame color="#120B07" accentColor="#FFE27D" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="لو ليك واديين من ذهب.."
                subText="وادي بين جبلين"
                enterSec={0.35}
                exitSec={5.2}
                topPx={248}
                tiltDeg={-1.8}
                tone="gold"
                fontSize={56}
              />
              <KineticCalloutBanner
                text="والتاني كلّه ذهب!!"
                subText="ثروة لا تُحصى"
                enterSec={5.45}
                exitSec={9.5}
                topPx={248}
                tiltDeg={2.2}
                tone="gold"
                fontSize={60}
              />
            </>
          ),
        };
      }}
    />
  );
};
