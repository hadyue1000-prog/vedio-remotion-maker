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
import { ComicForegroundPiers, TowelKingdomStage } from '../components/SceneBackdrops';
import {
  FoldingPlanetEarth,
  SubtleBottomGroundingFade,
  TowelSkyscraperAvalanche,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (13.73s – 17.43s · 111f):
 *  - 0.00s–1.25s (global 13.73s–14.98s): «و500 فوطة!»
 *  - 1.25s–3.70s (global 14.98s–17.43s): «ليه؟ همّ هيطبّقوا الكرة الأرضية؟!»
 *
 * COMEDIC GAG #2: Giant colorful towel skyscrapers rain down from above with real gravity bounces,
 * then Planet Earth drops into center frame and gets wrapped & folded inside giant bath towels!
 */
export const Scene03FiveHundredTowelsEarth: React.FC = () => {
  const sceneStartSec =
    SABEEL_ARBAA_MAHABIS_CONFIG.starts.s3 / SABEEL_ARBAA_MAHABIS_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStartSec}
      getRms={getArbaaMahabisRmsAtTime}
      moodPreset="comedic"
      particleCount={24}
      foregroundDustCount={6}
      particleSpeed={0.8}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1492;
        const earthReveal = smoothStep(localSec, 1.15, 1.85);

        // Rapid comedic counter rolling up to 500!
        const towelCount = Math.min(500, Math.round(smoothStep(localSec, 0.05, 0.85) * 500));

        // Groom trapped between two towering skyscrapers of towels -> slapping head at Planet Earth!
        const overwhelmedPose: V3Pose = {
          ...V3_POSES.trappedPush,
          torsoLean: -4,
          headTilt: -14,
          rShoulder: 92,
          rElbow: 26,
          lShoulder: -82,
          lElbow: 28,
          rHandGesture: 'palmStop',
          lHandGesture: 'palmStop',
        };
        // Standing grounded on both feet while slapping both hands to his head in disbelief!
        const disbeliefPose: V3Pose = {
          ...V3_POSES.weepingHandsCover,
          pelvisDrop: 0,
          torsoLean: -4,
          spineCurve: -2,
          headTilt: -14,
          rShoulder: 102,
          rElbow: 112,
          lShoulder: 98,
          lElbow: 110,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };

        const recoil = computeStartleRecoil(localSec, 1.18, 1, {
          durationSec: 0.6,
          strength: 0.72,
        });
        const groomPose = applyMicroActing(
          lerpV3Pose(overwhelmedPose, disbeliefPose, earthReveal),
          recoil
        );

        // Punch-in synced directly to global 14.80s peak (`local 1.07s`!)
        const punchEarth = computeQuickPunchIn(localSec, {
          atSec: 1.08,
          zoomBoost: 0.09,
          panX: 0,
          panY: -12,
          attackSec: 0.12,
          holdSec: 0.45,
          releaseSec: 0.75,
          vignetteBoost: 0.16,
          microShakePx: 2.8,
        });

        return {
          camera: {
            zoom: 1.02 + earthReveal * 0.05 + punchEarth.zoomDelta,
            panX: punchEarth.panXDelta,
            panY: -16 + punchEarth.panYDelta,
            shakeX: punchEarth.shakeX,
            shakeY: punchEarth.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: punchEarth.vignetteBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <TowelKingdomStage floorY={floorY} earthProgress={earthReveal} />

              {/* Two towering wobbling skyscrapers of colorful folded bath towels raining down! */}
              <TowelSkyscraperAvalanche localSec={localSec} floorY={floorY} />

              {/* HILARIOUS PARABLE: Planet Earth floating right in center getting wrapped & folded in towels! */}
              <FoldingPlanetEarth
                cx={540}
                cy={825}
                progress={earthReveal}
                timeSec={localSec}
              />

              {/* POOR GROOM sandwiched between 500 towels looking up at folded Planet Earth! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...COMEDY_PALETTES.groom}
                pose={groomPose}
                x={540}
                y={0}
                groundY={floorY}
                scale={1.86}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor="#9BE6FF"
                gazeBounceIntensity={0.44}
                emotion={earthReveal > 0.35 ? 'surprise' : 'stress'}
                emotionIntensity={0.9}
                tremor={0.42}
                lightSide="top"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#10141F" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ComicForegroundPiers color="#0E1320" />
            </svg>
          ),
          overlay: (
            <>
              <ComicPunchlineBanner
                text={`${towelCount} فوطة!!`}
                subText="والطلب التاني.."
                enterSec={0.05}
                exitSec={1.25}
                topPx={246}
                tiltDeg={2.6}
                tone="coral"
                fontSize={70}
              />
              <ComicPunchlineBanner
                text="هيطبّقوا الكرة الأرضية؟!"
                subText="٥٠٠ فوطة ليه؟"
                enterSec={1.32}
                exitSec={3.55}
                topPx={246}
                tiltDeg={-2.2}
                tone="gold"
                fontSize={58}
              />
            </>
          ),
        };
      }}
    />
  );
};
