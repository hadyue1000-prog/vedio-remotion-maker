import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeQuickPunchIn,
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
import { ComicForegroundPiers, KitchenDisasterStage } from '../components/SceneBackdrops';
import {
  BurntSmokingKitchenStove,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 5 (21.23s – 24.50s · 98f):
 *  - 0.00s–2.59s (global 21.23s–23.82s, peak 22.17s = local 0.94s): «وفي الآخر تلاقي محدّش بيعرف يطبخ!»
 *  - 2.27s–3.27s (global 23.50s–24.50s): Calm upper smoky ceiling open for Luminous-Float Outro!
 *
 * KNOCKOUT COMEDY FINALE: Wildly smoking charred black pot on the kitchen stove with jumping lid &
 * burnt food popping out onto the floor while the poor groom collapses in total comic despair!
 */
export const Scene05NobodyCanCookFinale: React.FC = () => {
  const sceneStartSec =
    SABEEL_ARBAA_MAHABIS_CONFIG.starts.s5 / SABEEL_ARBAA_MAHABIS_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={sceneStartSec}
      getRms={getArbaaMahabisRmsAtTime}
      moodPreset="comedic"
      particleCount={20}
      foregroundDustCount={5}
      particleSpeed={0.55}
      filmGrainOpacity={0.045}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1492;
        const collapseProgress = smoothStep(localSec, 0.52, 1.38);
        const outroClear = smoothStep(localSec, 2.08, 2.42);

        // Groom goes from stunned staring -> collapsing to knees holding head in hilarious defeat!
        const stunnedStandPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -6,
          headTilt: 10,
          rShoulder: 62,
          rElbow: 96,
          lShoulder: 54,
          lElbow: 92,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };
        // Grounded kneeling despair (knees firmly on the kitchen floor, hands clutching head!)
        const comicDespairKneel: V3Pose = {
          ...V3_POSES.burdenedKneel,
          torsoLean: 24,
          spineCurve: 18,
          headTilt: 30,
          rShoulder: 76,
          rElbow: 118,
          lShoulder: 72,
          lElbow: 116,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };

        const sigh = computeBreathSigh(localSec, 1.35, { durationSec: 1.4, strength: 1.0 });
        const groomPose = applyMicroActing(
          lerpV3Pose(stunnedStandPose, comicDespairKneel, collapseProgress),
          sigh
        );

        // Knockout punch-in right on global 22.17s (`local 0.94s` «محدّش بيعرف يطبخ!»)
        const punchFinale = computeQuickPunchIn(localSec, {
          atSec: 0.92,
          zoomBoost: 0.09,
          panX: 14,
          panY: -12,
          attackSec: 0.12,
          holdSec: 0.48,
          releaseSec: 0.72,
          vignetteBoost: 0.2,
          microShakePx: 3.4,
        });

        return {
          camera: {
            zoom: 1.02 + collapseProgress * 0.04 + punchFinale.zoomDelta,
            panX: punchFinale.panXDelta,
            panY: -18 + punchFinale.panYDelta,
            shakeX: punchFinale.shakeX,
            shakeY: punchFinale.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: punchFinale.vignetteBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <KitchenDisasterStage
                floorY={floorY}
                smokeIntensity={0.85 * (1 - outroClear * 0.35)}
              />

              {/* WILDLY SMOKING BURNT CHARRED POT ON THE KITCHEN STOVE! */}
              <BurntSmokingKitchenStove
                cx={386}
                floorY={floorY}
                localSec={localSec}
                popOutSec={0.82}
              />

              {/* POOR GROOM collapsing in hilarious defeat (`x = 716`, `facing = -1`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...COMEDY_PALETTES.groom}
                pose={groomPose}
                x={716}
                y={0}
                groundY={floorY}
                scale={1.92}
                facing={-1}
                moodPreset="sorrow"
                gazeBounceColor="#FF8D4D"
                gazeBounceIntensity={0.44}
                emotion={collapseProgress > 0.3 ? 'sadness' : 'surprise'}
                emotionIntensity={0.88 * (1 - outroClear * 0.55)}
                tremor={collapseProgress > 0.3 ? 0.5 : 0.2}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0D0C0E" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ComicForegroundPiers color="#0E1015" />
            </svg>
          ),
          overlay: (
            /* Punchline exits cleanly at local 2.08s (global 23.31s) BEFORE Outro enters at 23.50s! */
            <ComicPunchlineBanner
              text="محدّش بيعرف يطبخ!!"
              subText="وفي الآخر.."
              enterSec={0.28}
              exitSec={2.05}
              topPx={246}
              tiltDeg={-2.4}
              tone="smoke"
              fontSize={62}
            />
          ),
        };
      }}
    />
  );
};
