import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadShake,
  computeQuickPunchIn,
  computeWalkLocomotion,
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
  MirageCausewayStage,
  MirageDuskSky,
} from '../components/SceneBackdrops';
import {
  ShiftingMirageGoalArch,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 7.80s · 234f):
 *  - 0.00s–3.20s: «شباب.. اوعى تفتكر..» (peak 1.23s!)
 *  - 3.20s–7.80s: «إنك هتوصل لحاجة في الدنيا تقول بس الحمد لله بقى نبص على آخرتنا!» (peak 4.10s!)
 */
export const Scene01MirageFinishLine: React.FC = () => {
  const sceneStartSec =
    SABEEL_WADIYAYN_DHAHAB_CONFIG.starts.s1 / SABEEL_WADIYAYN_DHAHAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={sceneStartSec}
      getRms={getWadiRmsAtTime}
      moodPreset="awe"
      particleCount={24}
      foregroundDustCount={5}
      particleSpeed={0.65}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;

        // Immediate Frame-0 active RTL walk toward the golden finish arch (`startSec: -0.6`)!
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.6,
          endSec: 4.15,
          fromX: 830,
          toX: 552,
          scale: 1.88,
          restPose: V3_POSES.pointingHorizon,
        });

        // Right when he nears the golden arch (`localSec 3.8..5.2`), it SHIFTS AWAY further left while staying 100% in safe zone!
        const mirageShift = smoothStep(localSec, 3.85, 5.15);
        const archX = 382 - mirageShift * 80;
        const hereafterGlow = smoothStep(localSec, 4.9, 6.4);

        const reachMiragePose: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: 10,
          headTilt: -4,
          rShoulder: 76,
          rElbow: 26,
          lShoulder: 36,
          lElbow: 74,
          rHandGesture: 'openSpread',
          lHandGesture: 'relaxed',
        };
        const glanceBackHereafterPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -4,
          headTilt: -8,
          headYaw: -0.65, // Glancing over shoulder toward the emerald Hereafter arch on the right!
          rShoulder: 44,
          rElbow: 88,
          lShoulder: 28,
          lElbow: 74,
          rHandGesture: 'palmStop',
          lHandGesture: 'heartRest',
        };

        const postWalkPose = lerpV3Pose(
          reachMiragePose,
          glanceBackHereafterPose,
          smoothStep(localSec, 5.15, 6.1)
        );
        const shake = computeHeadShake(localSec, 4.45, { durationSec: 1.0, intensity: 0.65 });
        const believerPose = applyMicroActing(
          lerpV3Pose(postWalkPose, walk.pose, walk.walkBlend),
          shake
        );

        // Sharp vocal punch-ins on exact peaks: `1.23s` («اوعى تفتكر!») & `4.10s` («هتوصل لحاجة»)
        const pWarn = computeQuickPunchIn(localSec, {
          atSec: 1.23,
          zoomBoost: 0.085,
          panX: -12,
          panY: -12,
          attackSec: 0.12,
          holdSec: 0.42,
          releaseSec: 0.75,
          vignetteBoost: 0.18,
          microShakePx: 2.2,
        });
        const pMirage = computeQuickPunchIn(localSec, {
          atSec: 4.1,
          zoomBoost: 0.065,
          panX: 22,
          panY: -10,
          attackSec: 0.15,
          holdSec: 0.48,
          releaseSec: 0.85,
          vignetteBoost: 0.14,
          microShakePx: 1.2,
        });

        const slowDrift = smoothStep(localSec, 0, 7.6);

        return {
          camera: {
            zoom: 1.02 + slowDrift * 0.055 + pWarn.zoomDelta + pMirage.zoomDelta,
            panX: -10 + mirageShift * 18 + pWarn.panXDelta + pMirage.panXDelta,
            panY: -16 + pWarn.panYDelta + pMirage.panYDelta,
            shakeX: pWarn.shakeX + pMirage.shakeX,
            shakeY: pWarn.shakeY + pMirage.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(pWarn.vignetteBoost, pMirage.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MirageDuskSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MirageCausewayStage
                floorY={floorY}
                timeSec={localSec}
                hereafterFade={hereafterGlow}
              />

              {/* Elusive Golden Finish Arch sliding further left just as he nears it! */}
              <ShiftingMirageGoalArch
                cx={archX}
                floorY={floorY}
                timeSec={localSec}
                mirageShift={mirageShift}
              />

              {/* Eager youth walking RTL toward the shifting worldly goal */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...WADI_PALETTES.believer}
                pose={believerPose}
                x={walk.x}
                y={walk.bobOffsetPx}
                groundY={floorY}
                scale={1.88}
                facing={-1}
                moodPreset="awe"
                gazeBounceColor={hereafterGlow > 0.45 ? '#8EF2D4' : '#FFE494'}
                gazeBounceIntensity={0.48}
                emotion={mirageShift > 0.3 ? 'doubt' : 'earnest'}
                emotionIntensity={0.86}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#120B0A" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CanyonForegroundFrame color="#110B0A" accentColor="#E8B25D" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="شباب.. اوعى تفتكر!!"
                subText="تنبيه مهم جداً"
                enterSec={0.25}
                exitSec={3.25}
                topPx={248}
                tiltDeg={-2.0}
                tone="crimson"
                fontSize={58}
              />
              <KineticCalloutBanner
                text="هتوصل وتقول كفاية.. ونبص لآخرتنا؟!"
                subText="سراب الدنيا"
                enterSec={3.45}
                exitSec={7.35}
                topPx={248}
                tiltDeg={1.6}
                tone="gold"
                fontSize={44}
              />
            </>
          ),
        };
      }}
    />
  );
};
