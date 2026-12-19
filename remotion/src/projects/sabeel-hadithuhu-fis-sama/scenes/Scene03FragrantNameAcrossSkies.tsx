import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeQuickPunchIn,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_HADITHUHU_FIS_SAMA_CONFIG,
  SAMA_PALETTES,
  V10_THOBE_STYLE,
  getSamaRmsAtTime,
} from '../config';
import {
  FragrantHorizonFarSky,
  FragrantHorizonTerraceStage,
  SpiritualForegroundPiers,
} from '../components/SceneBackdrops';
import {
  AndalusianFragranceCenser,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (13.10s – 17.30s · 126f):
 *  - «ده هو عليه الصلاة والسلام صِيتُهُ عِطرٌ ما بين سـ…» (peaks at global 15.37s & 16.63s!)
 */
export const Scene03FragrantNameAcrossSkies: React.FC = () => {
  const sceneStartSec =
    SABEEL_HADITHUHU_FIS_SAMA_CONFIG.starts.s3 / SABEEL_HADITHUHU_FIS_SAMA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStartSec}
      getRms={getSamaRmsAtTime}
      moodPreset="serenity"
      particleCount={26}
      foregroundDustCount={5}
      particleSpeed={0.62}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const slowDrift = smoothStep(localSec, 0, 4.1);

        const sereneGazePose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -5,
          headTilt: -18,
          rShoulder: 36,
          rElbow: 86,
          lShoulder: 30,
          lElbow: 84,
          rHandGesture: 'heartRest',
          lHandGesture: 'relaxed',
        };
        const breath = computeBreathSigh(localSec, 1.5, { durationSec: 1.6, strength: 0.6 });
        const believerPose = applyMicroActing(sereneGazePose, breath);

        // Peak at global 15.37s -> local 2.27s right on «صِيتُهُ عِطرٌ»
        const pFragrance = computeQuickPunchIn(localSec, {
          atSec: 2.27,
          zoomBoost: 0.065,
          panX: 16,
          panY: -18,
          attackSec: 0.18,
          holdSec: 0.5,
          releaseSec: 0.9,
          vignetteBoost: 0.1,
          microShakePx: 0.4,
        });

        return {
          camera: {
            zoom: 1.02 + slowDrift * 0.05 + pFragrance.zoomDelta,
            panX: 10 - slowDrift * 18 + pFragrance.panXDelta,
            panY: -12 - slowDrift * 14 + pFragrance.panYDelta,
            shakeX: pFragrance.shakeX,
            shakeY: pFragrance.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: pFragrance.vignetteBoost,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <FragrantHorizonFarSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <FragrantHorizonTerraceStage floorY={floorY} />

              {/* Hammered-brass Andalusian bukhoor censer filling the sky with golden-emerald fragrance ribbons */}
              <AndalusianFragranceCenser cx={426} floorY={floorY} timeSec={localSec} />

              {/* Tranquil believer gazing skyward at the ascending fragrance (`x = 738`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...SAMA_PALETTES.believer}
                pose={believerPose}
                x={738}
                y={0}
                groundY={floorY}
                scale={1.88}
                facing={-1}
                moodPreset="serenity"
                gazeBounceColor="#A5F0DE"
                gazeBounceIntensity={0.44}
                emotion="serenity"
                emotionIntensity={0.86}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0D191B" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SpiritualForegroundPiers color="#0D191B" />
            </svg>
          ),
          overlay: (
            <KineticCalloutBanner
              text="صِيتُهُ عِطرٌ ﷺ"
              subText="يملأ ما بين السماء والأرض"
              enterSec={0.22}
              exitSec={3.75}
              topPx={248}
              tiltDeg={1.6}
              tone="emerald"
              fontSize={62}
            />
          ),
        };
      }}
    />
  );
};
