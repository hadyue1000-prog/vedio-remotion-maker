import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadShake,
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
  CanyonForegroundFrame,
  HourglassVaultStage,
} from '../components/SceneBackdrops';
import {
  ColossalHourglassOfLife,
  OverflowingGoldVaultAndFlungCoins,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (28.20s – 35.10s · 207f):
 *  - 0.00s–3.70s (global 28.20s–31.90s): «قل لي إنت لو عشت حياتك كلّها هتنفق الذهب ده؟»
 *  - 3.70s–6.90s (global 31.90s–35.10s): «مستحيل!!»
 */
export const Scene04HourglassImpossibleSpend: React.FC = () => {
  const sceneStartSec =
    SABEEL_WADIYAYN_DHAHAB_CONFIG.starts.s4 / SABEEL_WADIYAYN_DHAHAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStartSec}
      getRms={getWadiRmsAtTime}
      moodPreset="awe"
      particleCount={24}
      foregroundDustCount={5}
      particleSpeed={0.78}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const drainProgress = smoothStep(localSec, 0.2, 4.4);
        const impossibleHit = smoothStep(localSec, 3.65, 4.15);

        // Frantically scooping & tossing coins -> stunned hands-up surrender on «مستحيل!»
        const tossCycle = Math.sin(localSec * 11);
        const franticTossPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: 14 + tossCycle * 6,
          headTilt: 10,
          rShoulder: 68 + tossCycle * 26,
          rElbow: 48 - tossCycle * 16,
          lShoulder: 56 - tossCycle * 18,
          lElbow: 64,
          rHandGesture: 'openSpread',
          lHandGesture: 'gripProp',
        };
        const impossibleSurrenderPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -10,
          headTilt: -8,
          rShoulder: 88,
          rElbow: 52,
          lShoulder: 84,
          lElbow: 56,
          rHandGesture: 'palmStop',
          lHandGesture: 'palmStop',
        };

        const recoil = computeStartleRecoil(localSec, 3.72, 1, {
          durationSec: 0.85,
          strength: 0.9,
        });
        const shake = computeHeadShake(localSec, 4.2, { durationSec: 1.2, intensity: 0.82 });
        const believerPose = applyMicroActing(
          lerpV3Pose(franticTossPose, impossibleSurrenderPose, impossibleHit),
          recoil,
          shake
        );

        // Explosive punch-in right on «مستحيل!» (`localSec 3.72s` = global `31.92s`)
        const pImpossible = computeQuickPunchIn(localSec, {
          atSec: 3.72,
          zoomBoost: 0.11,
          panX: 0,
          panY: -16,
          attackSec: 0.12,
          holdSec: 0.55,
          releaseSec: 0.95,
          vignetteBoost: 0.24,
          microShakePx: 4.2,
        });

        return {
          camera: {
            zoom: 1.03 + drainProgress * 0.04 + pImpossible.zoomDelta,
            panX: pImpossible.panXDelta,
            panY: -14 + pImpossible.panYDelta,
            shakeX: pImpossible.shakeX,
            shakeY: pImpossible.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: pImpossible.vignetteBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <HourglassVaultStage floorY={floorY} alertBoost={impossibleHit} />

              {/* Left: Overflowing Gold Mountain Vault + 99.5% Gauge + Ballistic Flung Coins */}
              <OverflowingGoldVaultAndFlungCoins
                vaultCx={368}
                throwerX={568}
                floorY={floorY}
                localSec={localSec}
              />

              {/* Right: Colossal Antique Hourglass of Life draining down to its last grains! */}
              <ColossalHourglassOfLife
                cx={770}
                floorY={floorY}
                drainProgress={drainProgress}
                timeSec={localSec}
              />

              {/* Center-right believer throwing gold in vain as lifetime runs out (`x = 568`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...WADI_PALETTES.believer}
                pose={believerPose}
                x={568 + (recoil.xOffsetPx ?? 0)}
                y={0}
                groundY={floorY}
                scale={1.82}
                facing={-1}
                moodPreset="awe"
                gazeBounceColor={impossibleHit > 0.4 ? '#FF7F73' : '#FFE48F'}
                gazeBounceIntensity={0.48}
                emotion={impossibleHit > 0.35 ? 'surprise' : 'stress'}
                emotionIntensity={0.9}
                tremor={impossibleHit > 0.35 ? 0.5 : 0.16}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#120B08" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CanyonForegroundFrame
                color="#120B08"
                accentColor={impossibleHit > 0.4 ? '#FF7F73' : '#E3B155'}
              />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="لو عشت حياتك هتنفق الذهب ده؟"
                subText="عمرٌ واحد"
                enterSec={0.25}
                exitSec={3.6}
                topPx={248}
                tiltDeg={-1.6}
                tone="smoke"
                fontSize={46}
              />
              <KineticCalloutBanner
                text="مستحيل!!"
                subText="والكنز لا ينقص"
                enterSec={3.72}
                exitSec={6.5}
                topPx={248}
                tiltDeg={2.4}
                tone="crimson"
                fontSize={68}
              />
            </>
          ),
        };
      }}
    />
  );
};
