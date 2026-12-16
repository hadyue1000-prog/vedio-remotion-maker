import React from 'react';
import {
  CinemaCameraShell,
  MonumentalPortalGate,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  buildSujoodToStandingPose,
  computeBreathSigh,
  computeQuickPunchIn,
  computeWalkLocomotion,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelAnaSanaatukRmsAtTime } from '../config';
import {
  ForegroundArchPiers,
  ThresholdDoorFarSky,
  ThresholdDoorStage,
} from '../components/SceneBackdrops';
import { SubtleBottomGroundingFade, smoothStep } from '../components/StoryVisuals';

/**
 * Scene 5 (16.17s – 18.80s · 79f):
 * «وانطرحتُ على بابك يا سيدي»
 *
 * Monumental Surrender at the Door of Mercy (True 2.5D Stage-Lock · ZERO text · ZERO raster):
 *  1. `MonumentalPortalGate` (`x = 355, width = 300`, strictly inside `[176, 904]`) cracks open progressively,
 *     flooding warm golden mercy light across the sandstone threshold stones.
 *  2. Hero walks humbly RTL (`775 -> 655`, `startSec = -0.20..0.76`) then descends smoothly via biomechanical
 *     multi-stage `buildSujoodToStandingPose(1 - dropP)` into full grounded `prostrationSujood` at the door!
 */
export const Scene05ProstrateAtYourDoor: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={16.17}
      getRms={getSabeelAnaSanaatukRmsAtTime}
      moodPreset="serenity"
      particleCount={30}
      foregroundDustCount={10}
      particleSpeed={0.62}
      filmGrainOpacity={0.05}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1522;
        const gateX = 398;
        const heroScale = 1.94;

        // Portal cracks warmly wider as the servant falls prostrate at the threshold
        const openProgress = 0.08 + smoothStep(localSec, 0.15, 2.35) * 0.34;

        // 1. Humble hurried approach from right (`775 -> 670`)
        const approach = computeWalkLocomotion({
          localSec,
          startSec: -0.2,
          endSec: 0.76,
          fromX: rtl.entryX - 5, // 775
          toX: 670,
          scale: heroScale,
          weary: true,
          bobPercent: 0.036,
          restPose: V3_POSES.heavyTrudge,
        });

        // 2. Multi-stage biomechanical descent into full grounded Sujood (`0.72s -> 1.82s`)
        const sujoodDropP = smoothStep(localSec, 0.72, 1.82);
        const dropPose =
          sujoodDropP <= 0.005
            ? approach.pose
            : buildSujoodToStandingPose(1 - sujoodDropP, approach.pose);

        const surrenderSigh = computeBreathSigh(localSec, 1.85, {
          durationSec: 1.0,
          strength: 0.55,
        });
        const heroPose = applyMicroActing(dropPose, surrenderSigh);

        // 3. Reverent low camera keeping BOTH portal archway & prostrate servant 100% inside dual safe zones!
        const pushDown = smoothStep(localSec, 0.0, 2.55);
        const baseZoom = 1.04 + pushDown * 0.11;
        const basePanX = 4 - pushDown * 6;
        const basePanY = -74 - pushDown * 44;

        const doorBeat = computeQuickPunchIn(localSec, {
          atSec: 0.8, // Vocal emphasis peak `16.97s` («وانطرحتُ على بابك»)
          zoomBoost: 0.06,
          panX: 8,
          panY: -18,
          attackSec: 0.18,
          holdSec: 0.48,
          releaseSec: 1.15,
          vignetteBoost: 0.14,
          microShakePx: 2.0,
        });

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + doorBeat.zoomDelta),
            panX: basePanX + doorBeat.panXDelta,
            panY: basePanY + doorBeat.panYDelta,
            shakeX: doorBeat.shakeX,
            shakeY: doorBeat.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: doorBeat.vignetteBoost,
          contrastBoost: 0.03 + openProgress * 0.04,
          moodTint: `rgba(255, 214, 146, ${(openProgress * 0.14).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ThresholdDoorFarSky openProgress={openProgress} rms={rms} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Stage-Locked Sandstone Facade & Threshold Floor */}
              <ThresholdDoorStage floorY={floorY} gateX={gateX} openProgress={openProgress} />
              <SubtleBottomGroundingFade
                floorY={floorY + 12}
                topColor="#211710"
                bottomColor="#0A0705"
                opacity={0.76}
              />

              {/* Monumental Carved Portal Gate of Mercy cracking open inside center safe band */}
              <MonumentalPortalGate
                x={gateX}
                bottomY={floorY}
                width={274}
                height={540}
                openProgress={openProgress}
                lightColor="#FFE6A8"
              />

              {/* Faceless Hero falling into humble grounded Sujood right on the warm threshold spill */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset="ivory"
                moodPreset="serenity"
                pose={heroPose}
                x={approach.x}
                y={floorY}
                groundY={floorY}
                scale={heroScale}
                facing={-1}
                lightSide="left"
                gazeBounceColor="#FFF0C4"
                gazeBounceIntensity={0.48 + openProgress * 0.25 + rms * 0.12}
                innerHeartGlow={0.3 + sujoodDropP * 0.45}
                timeSec={localSec}
              />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#120C08" rimColor="#BA855E" opacity={0.68} />,
        };
      }}
    />
  );
};
