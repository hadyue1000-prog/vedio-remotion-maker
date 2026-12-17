import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  COMEDY_PALETTES,
  SABEEL_ARBAA_MAHABIS_CONFIG,
  V10_THOBE_STYLE,
  getArbaaMahabisRmsAtTime,
} from '../config';
import { ComicPunchlineBanner } from '../components/ComicPunchlineBanner';
import { ComicForegroundPiers, NeeshCafeStage } from '../components/SceneBackdrops';
import {
  MonumentalNeeshAndCafeAwning,
  SubtleBottomGroundingFade,
  WaiterServingTray,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (17.10s – 21.57s · 134f):
 *  - 0.00s–1.85s (global 17.10s–18.95s): «ونيش مليان أطباق.. كوبايات!»
 *  - 1.85s–4.47s (global 18.95s–21.57s): «ليه؟ هيفتح كافيه ولا إيه؟!»
 *
 * COMEDIC GAG #3: Towering Egyptian Glass Neesh stuffed with crystal glasses & locked with a giant
 * padlock -> rolls down a Red & Cream Café Awning + festive lights + poor groom balancing a waiter's
 * tray piled high with steaming espresso cups!
 */
export const Scene04NicheGrandCafe: React.FC = () => {
  const sceneStartSec =
    SABEEL_ARBAA_MAHABIS_CONFIG.starts.s4 / SABEEL_ARBAA_MAHABIS_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStartSec}
      getRms={getArbaaMahabisRmsAtTime}
      moodPreset="comedic"
      particleCount={24}
      foregroundDustCount={6}
      particleSpeed={0.68}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1492;
        const cafeTransform = smoothStep(localSec, 1.82, 2.48);

        // Groom staring skeptically up at the giant Neesh -> suddenly balancing a teetering café waiter tray!
        const inspectNeeshPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: -4,
          headTilt: -18,
          rShoulder: 36,
          rElbow: 104,
          lShoulder: 20,
          lElbow: 52,
          rHandGesture: 'chinReflect',
          lHandGesture: 'relaxed',
        };
        const waiterBalancePose: V3Pose = {
          ...V3_POSES.givingCharity,
          torsoLean: -4 + Math.sin(localSec * 12) * 2.8,
          headTilt: -6,
          rShoulder: 54,
          rElbow: 64,
          lShoulder: 46,
          lElbow: 74,
          rHandGesture: 'floorFlat',
          lHandGesture: 'openSpread',
        };

        const recoil = computeStartleRecoil(localSec, 1.9, 1, {
          durationSec: 0.55,
          strength: 0.65,
        });
        const groomPose = applyMicroActing(
          lerpV3Pose(inspectNeeshPose, waiterBalancePose, cafeTransform),
          recoil
        );

        // Punch-ins synced to exact vocal peaks: global 17.30s (`local 0.20s`) & global 19.43s (`local 2.33s`)!
        const punchNeesh = computeQuickPunchIn(localSec, {
          atSec: 0.22,
          zoomBoost: 0.06,
          panX: 16,
          panY: -10,
          attackSec: 0.12,
          holdSec: 0.35,
          releaseSec: 0.6,
          vignetteBoost: 0.1,
          microShakePx: 1.4,
        });
        const punchCafe = computeQuickPunchIn(localSec, {
          atSec: 2.3,
          zoomBoost: 0.085,
          panX: -14,
          panY: -12,
          attackSec: 0.12,
          holdSec: 0.48,
          releaseSec: 0.72,
          vignetteBoost: 0.16,
          microShakePx: 2.4,
        });

        const trayTilt = Math.sin(localSec * 11) * 7.5;

        return {
          camera: {
            zoom: 1.02 + cafeTransform * 0.06 + punchNeesh.zoomDelta + punchCafe.zoomDelta,
            panX: punchNeesh.panXDelta + punchCafe.panXDelta,
            panY: -16 + punchNeesh.panYDelta + punchCafe.panYDelta,
            shakeX: punchNeesh.shakeX + punchCafe.shakeX,
            shakeY: punchNeesh.shakeY + punchCafe.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchNeesh.vignetteBoost, punchCafe.vignetteBoost),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <NeeshCafeStage
                floorY={floorY}
                timeSec={localSec}
                cafeProgress={cafeTransform}
              />

              {/* Towering Egyptian Glass Neesh transforming into a striped Grand Espresso Café! */}
              <MonumentalNeeshAndCafeAwning
                cx={404}
                floorY={floorY}
                cafeProgress={cafeTransform}
                timeSec={localSec}
              />

              {/* POOR GROOM turned reluctant Café Waiter (`x = 742`)! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...COMEDY_PALETTES.groom}
                pose={groomPose}
                x={742}
                y={0}
                groundY={floorY}
                scale={1.86}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor="#FFE4A3"
                gazeBounceIntensity={0.46}
                emotion={cafeTransform > 0.35 ? 'stress' : 'doubt'}
                emotionIntensity={0.86}
                tremor={cafeTransform > 0.3 ? 0.45 : 0.08}
                lightSide="left"
                timeSec={localSec}
              />

              {/* Teetering Silver Waiter Tray resting cleanly ON TOP of the groom's flat palm! */}
              <WaiterServingTray
                x={618}
                y={1126}
                tiltDeg={trayTilt}
                timeSec={localSec}
                opacity={cafeTransform}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#160E0D" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ComicForegroundPiers color="#170F0E" />
            </svg>
          ),
          overlay: (
            <>
              <ComicPunchlineBanner
                text="نيش أطباق وكوبايات!"
                subText="متحف ممنوع اللمس"
                enterSec={0.14}
                exitSec={1.85}
                topPx={246}
                tiltDeg={-2.0}
                tone="gold"
                fontSize={58}
              />
              <ComicPunchlineBanner
                text="هيفتح كافيه ولا إيه؟!"
                subText="كوبايات بالهبل"
                enterSec={1.92}
                exitSec={4.25}
                topPx={246}
                tiltDeg={2.4}
                tone="cafe"
                fontSize={62}
              />
            </>
          ),
        };
      }}
    />
  );
};
