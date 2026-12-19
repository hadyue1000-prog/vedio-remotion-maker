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
  CelestialVaultFarSky,
  CelestialVaultOverEarthStage,
  SpiritualForegroundPiers,
} from '../components/SceneBackdrops';
import {
  CelestialAscentOrbits,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (16.97s – 22.37s · 162f):
 *  - 0.00s–4.13s (global 16.97s–21.10s): «ده هو عليه الصلاة والسلام حديثُهُ في السماء أكثرُ من الأرض!»
 *  - 4.40s–5.40s (global 21.37s–22.37s): Calm celestial upper dome open for Luminous-Float Sabeel Outro!
 */
export const Scene04MentionInHeavenOverEarth: React.FC = () => {
  const sceneStartSec =
    SABEEL_HADITHUHU_FIS_SAMA_CONFIG.starts.s4 / SABEEL_HADITHUHU_FIS_SAMA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStartSec}
      getRms={getSamaRmsAtTime}
      moodPreset="awe"
      particleCount={32}
      foregroundDustCount={6}
      particleSpeed={0.58}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const slowAscent = smoothStep(localSec, 0, 4.4);
        // Calm upper dome cleanly ahead of Outro (`starts.outro = 641` = local `4.40s`)
        const outroClear = smoothStep(localSec, 3.92, 4.45);

        const cosmicAwePose: V3Pose = {
          ...V3_POSES.dhikrPalms,
          torsoLean: -6,
          headTilt: -22,
          rShoulder: 62,
          rElbow: 74,
          lShoulder: 54,
          lElbow: 78,
          rHandGesture: 'duaCup',
          lHandGesture: 'duaCup',
        };
        const sigh = computeBreathSigh(localSec, 1.4, { durationSec: 1.8, strength: 0.65 });
        const believerPose = applyMicroActing(cosmicAwePose, sigh);

        // Majestic punch-in on global 17.83s (`local 0.86s`) & 19.13s (`local 2.16s`)
        const pHeaven = computeQuickPunchIn(localSec, {
          atSec: 2.16,
          zoomBoost: 0.07,
          panX: 8,
          panY: -22,
          attackSec: 0.2,
          holdSec: 0.6,
          releaseSec: 1.1,
          vignetteBoost: 0.14,
          microShakePx: 0.5,
        });

        return {
          camera: {
            zoom: 1.02 + slowAscent * 0.045 * (1 - outroClear * 0.5) + pHeaven.zoomDelta,
            panX: pHeaven.panXDelta,
            panY: 8 - slowAscent * 28 + pHeaven.panYDelta,
            shakeX: pHeaven.shakeX,
            shakeY: pHeaven.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: pHeaven.vignetteBoost * (1 - outroClear * 0.6),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CelestialVaultFarSky timeSec={localSec} outroClear={outroClear} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CelestialVaultOverEarthStage floorY={floorY} timeSec={localSec} />

              {/* Vast rotating golden & silver celestial orbits symmetrically framed inside the celestial arch */}
              <CelestialAscentOrbits
                cx={522}
                cy={785}
                timeSec={localSec}
                outroClear={outroClear}
              />

              {/* Humble believer standing on terrace edge gazing skyward into the Heavens (`x = 758`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...SAMA_PALETTES.believer}
                pose={believerPose}
                x={758}
                y={0}
                groundY={floorY}
                scale={1.68}
                facing={-1}
                moodPreset="awe"
                gazeBounceColor="#FFEBA6"
                gazeBounceIntensity={0.54}
                emotion="awe"
                emotionIntensity={0.9 * (1 - outroClear * 0.65)}
                lightSide="top"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#070A14" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SpiritualForegroundPiers color="#070A14" />
            </svg>
          ),
          overlay: (
            /* Exits cleanly at local 3.92s (global 20.89s) — 0.48s BEFORE Outro enters at 21.37s! */
            <KineticCalloutBanner
              text="حديثُهُ في السماء أكثرُ من الأرض ﷺ"
              subText="صلّوا عليه وسلّموا تسليما"
              enterSec={0.22}
              exitSec={3.92}
              topPx={246}
              tiltDeg={-1.4}
              tone="gold"
              fontSize={46}
            />
          ),
        };
      }}
    />
  );
};
