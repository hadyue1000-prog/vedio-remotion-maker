import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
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
  CanyonForegroundFrame,
  MidnightMirageSky,
} from '../components/SceneBackdrops';
import {
  PhantomThirdValleyMirage,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 7 (51.30s – 60.80s · 285f):
 *  - 0.00s–4.20s (global 51.30s–55.50s): «لتمنى لهما ثالثاً..»
 *  - 4.20s–8.00s (global 55.50s–59.30s): «يجي الثالث.. عاوز الثالث!!» (peak global 56.97s -> local 5.67s!)
 *  - 8.50s–9.50s (global 59.80s–60.80s): Calm midnight dome open for Luminous-Float Sabeel Outro!
 */
export const Scene07PhantomThirdValleyFinale: React.FC = () => {
  const sceneStartSec =
    SABEEL_WADIYAYN_DHAHAB_CONFIG.starts.s7 / SABEEL_WADIYAYN_DHAHAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={7}
      sceneStartSec={sceneStartSec}
      getRms={getWadiRmsAtTime}
      moodPreset="awe"
      particleCount={30}
      foregroundDustCount={6}
      particleSpeed={0.62}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const phantomAppear = smoothStep(localSec, 0.35, 2.4);
        const cravePeak = smoothStep(localSec, 4.4, 5.8);
        // Calm upper dome cleanly ahead of Outro (`starts.outro = 1794` = local `8.50s`)
        const outroClear = smoothStep(localSec, 7.95, 8.55);

        // Standing directly in front of TWO SOLID VALLEYS OF GOLD, yet reaching desperately left for the hollow PHANTOM 3rd valley!
        const longingReachPose: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: 14,
          headTilt: -8,
          rShoulder: 84,
          rElbow: 24,
          lShoulder: 72,
          lElbow: 30,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };
        const desperateCravePose: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: 22,
          headTilt: -10,
          rShoulder: 102 + Math.sin(localSec * 10) * 5,
          rElbow: 16,
          lShoulder: 96 - Math.sin(localSec * 10) * 5,
          lElbow: 18,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };

        const believerPose = applyMicroActing(
          lerpV3Pose(longingReachPose, desperateCravePose, cravePeak * (1 - outroClear * 0.4))
        );

        // Final resonant emphasis punch-in on `global 56.97s` -> `local 5.67s` («عاوز الثالث!!»)
        const pThird = computeQuickPunchIn(localSec, {
          atSec: 5.67,
          zoomBoost: 0.095,
          panX: 24,
          panY: -12,
          attackSec: 0.12,
          holdSec: 0.55,
          releaseSec: 1.15,
          vignetteBoost: 0.18,
          microShakePx: 2.8,
        });

        // Subtle camera pull-back revealing the grand irony before Outro
        const pullBack = smoothStep(localSec, 6.2, 8.6);

        return {
          camera: {
            zoom: 1.05 - pullBack * 0.04 + pThird.zoomDelta,
            panX: 8 - pullBack * 8 + pThird.panXDelta,
            panY: -14 + pThird.panYDelta,
            shakeX: pThird.shakeX,
            shakeY: pThird.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: pThird.vignetteBoost * (1 - outroClear * 0.6),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MidnightMirageSky timeSec={localSec} outroClear={outroClear} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Right: TWO real solid gold valleys | Left: hollow pulsing WIREFRAME PHANTOM 3rd valley! */}
              <PhantomThirdValleyMirage
                floorY={floorY}
                appearProgress={phantomAppear}
                timeSec={localSec}
                outroClear={outroClear}
              />

              {/* Believer standing between his two full gold valleys, reaching desperately left toward the empty mirage (`x = 574`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...WADI_PALETTES.believer}
                pose={believerPose}
                x={574}
                y={0}
                groundY={floorY}
                scale={1.82}
                facing={-1}
                moodPreset="awe"
                gazeBounceColor="#FFE79A"
                gazeBounceIntensity={0.54}
                emotion={cravePeak > 0.3 ? 'stress' : 'doubt'}
                emotionIntensity={0.88 * (1 - outroClear * 0.65)}
                tremor={cravePeak > 0.35 ? 0.32 * (1 - outroClear) : 0}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#070914" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CanyonForegroundFrame color="#070914" accentColor="#FFE58F" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="لتمنى لهما ثالثاً!!"
                subText="حديث النبي ﷺ"
                enterSec={0.28}
                exitSec={4.25}
                topPx={248}
                tiltDeg={-1.8}
                tone="gold"
                fontSize={58}
              />
              {/* Exits cleanly at local 7.98s (global 59.28s) — 0.52s BEFORE Outro enters at 59.80s! */}
              <KineticCalloutBanner
                text="يجي الثالث.. عاوز الثالث!!"
                subText="لا يُشبع العين إلا القناعة"
                enterSec={4.45}
                exitSec={7.98}
                topPx={248}
                tiltDeg={2.2}
                tone="crimson"
                fontSize={54}
              />
            </>
          ),
        };
      }}
    />
  );
};
