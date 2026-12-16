import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  LivingBalanceScales,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeHeadNod,
  computeQuickPunchIn,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  JIBRILA_PALETTES,
  SABEEL_LAW_SAHABA_JIBRILA_CONFIG,
  V10_THOBE_STYLE,
  getLawSahabaJibrilaRmsAtTime,
} from '../config';
import {
  ArchitecturalForegroundPiers,
  FajrCloisterFarSky,
  FajrCloisterStage,
} from '../components/SceneBackdrops';
import {
  DissolvingWhisperSpecks,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (20.47s – 25.00s · 136f):
 * «هذي مقالتُهم في اللهِ خالقِهم»
 *
 * INTIMATE MCU OF COSMIC PERSPECTIVE & HEART RELEASE (`mediumCloseUp`):
 *  - High pointed Fajr cloister balcony overlooking layered pearl-rose twilight mountains.
 *  - On the left carved stone pedestal (`x = 365`), golden `LivingBalanceScales` settles decisively
 *    toward the luminous RIGHT pan («أصحاب اليمين» — Divine Majesty & Truth) while grey dust on the
 *    left pan lifts weightlessly empty!
 *  - Our Hero (`x = 636`, `facing = -1`) lifts his gaze toward the breaking Fajr light (`aweLookUp` ->
 *    `heartTouch` + `computeBreathSigh` + `computeHeadNod`), radiating **`emotion="awe"`** as warm
 *    golden dawn bathes his blank face plane (`gazeBounceColor="#FFE6A2"`) and lingering grey whispers
 *    behind his shoulders begin loosening into golden motes!
 */
export const Scene04PerspectiveAndRelease: React.FC = () => {
  const sceneStartSec = SABEEL_LAW_SAHABA_JIBRILA_CONFIG.starts.s4 / SABEEL_LAW_SAHABA_JIBRILA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStartSec}
      getRms={getLawSahabaJibrilaRmsAtTime}
      moodPreset="serenity"
      particleCount={26}
      foregroundDustCount={8}
      particleSpeed={0.54}
      filmGrainOpacity={0.044}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1525;

        // Exact vocal beat (`sceneStartSec = 20.47s`):
        // 0.48s–3.95s (20.95s–24.45s): "هذي مقالتهم في الله خالقهم" (peak at 2.40s on "في الله خالقهم")
        const dawnLift = smoothStep(localSec, 0.3, 4.1);
        const heartSettle = smoothStep(localSec, 1.85, 3.25);

        const gazePose: V3Pose = {
          ...V3_POSES.aweLookUp,
          torsoLean: -4,
          headTilt: -18,
          rShoulder: 26,
          rElbow: 64,
          lShoulder: 16,
          lElbow: 46,
          rHandGesture: 'openSpread',
          lHandGesture: 'relaxed',
        };
        const heartReleasePose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 2,
          spineCurve: 3,
          headTilt: -6,
          rShoulder: 36,
          rElbow: 112,
          lShoulder: 14,
          lElbow: 44,
          rHandGesture: 'heartRest',
          lHandGesture: 'openSpread',
        };

        const sigh = computeBreathSigh(localSec, 2.3, { durationSec: 1.55, strength: 0.95 });
        const nod = computeHeadNod(localSec, 1.4, { count: 1, durationSec: 0.9, depthDeg: 9 });
        const heroPose = applyMicroActing(
          lerpV3Pose(gazePose, heartReleasePose, heartSettle),
          sigh,
          nod
        );

        // Scales tip decisively RIGHT (+16° -> weighty glowing truth pan on the RIGHT per RTL virtue grammar!)
        const scaleTilt = 4 + smoothStep(localSec, 0.45, 2.35) * 14;

        // Intimate MCU slowly pushing closer as realization softens the chest
        const mcuGlide = smoothStep(localSec, 0.0, 4.3);
        const punchCreator = computeQuickPunchIn(localSec, {
          atSec: 2.38,
          zoomBoost: 0.055,
          panX: -12,
          panY: -14,
          attackSec: 0.2,
          holdSec: 0.65,
          releaseSec: 1.0,
          vignetteBoost: 0.12,
          microShakePx: 0.8,
        });

        return {
          camera: {
            zoom: 1.2 + mcuGlide * 0.1 + punchCreator.zoomDelta,
            panX: 14 + punchCreator.panXDelta,
            panY: -152 - mcuGlide * 24 + punchCreator.panYDelta,
            shakeX: punchCreator.shakeX,
            shakeY: punchCreator.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: 0.06 + punchCreator.vignetteBoost,
          contrastBoost: 0.03 + dawnLift * 0.03,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <FajrCloisterFarSky timeSec={localSec + 20.47} dawnLift={dawnLift} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <FajrCloisterStage floorY={floorY} timeSec={localSec + 20.47} />

              {/* Soft golden dawn shaft illuminating the hero's chest & the truth pan */}
              <ArchitecturalSkylightShaft
                x={545}
                topY={-40}
                floorY={floorY + 20}
                topWidth={165}
                bottomWidth={440}
                lightColor="#FFE8AE"
                openProgress={0.42 + dawnLift * 0.58}
                rms={rms}
                timeSec={localSec}
              />

              {/* Sculpted Golden Balance Scales anchored squarely on top of the carved stone pedestal (`x=392, y=1345`)! */}
              <LivingBalanceScales
                x={392}
                y={1232}
                scale={0.93}
                tiltDeg={scaleTilt}
                lightPan="right"
                timeSec={localSec}
              />

              {/* Lingering whisper specks beginning to loosen & glow gold behind the hero */}
              <DissolvingWhisperSpecks
                cx={645}
                cy={1185}
                timeSec={localSec}
                releaseProgress={heartSettle * 0.55}
              />

              {/* HERO — Intimate MCU awe & releasing sigh on «هذي مقالتُهم في اللهِ خالقِهم» */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...JIBRILA_PALETTES.hero}
                pose={heroPose}
                x={636}
                y={0}
                groundY={floorY}
                scale={2.02}
                facing={-1}
                moodPreset="serenity"
                gazeBounceColor="#FFE8AA"
                gazeBounceIntensity={0.42 + dawnLift * 0.22}
                innerHeartGlow={0.38 + heartSettle * 0.52}
                emotion="awe"
                emotionIntensity={0.68 + dawnLift * 0.28}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0F0B09" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ArchitecturalForegroundPiers tone="dawn" />
            </svg>
          ),
        };
      }}
    />
  );
};
