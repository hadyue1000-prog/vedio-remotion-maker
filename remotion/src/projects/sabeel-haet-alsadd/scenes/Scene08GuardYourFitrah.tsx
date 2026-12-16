import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  MonumentalPortalGate,
  SculptedCompass,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeDepthWalk,
  computeHeadShake,
} from '../../../shared';
import {
  SABEEL_HAET_ALSADD_CONFIG,
  V10_THOBE_STYLE,
  getSabeelHaetAlsaddRmsAtTime,
} from '../config';
import {
  GouacheColonnadeBackdrop,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 8 (71.70s – 79.60s · 237f · localSec 0..7.90s):
 * «فأنا أخشى عليك إن فطرتك تنحرف..
 *  تلاقي نفسك تزوجت بقى دخلت في الحلال.. وما عادش الحلال يكفيك.»
 *
 * Entered via Official Transition `30 — Graphic Match Cut` (`motif: 'arch'`).
 * Solemn 2.5D Depth-Walk Finale (`computeDepthWalk` true `1/z` hyperbolic perspective!):
 *  - Hero walks slowly AWAY (`viewAngle="back"`) toward the warm open `MonumentalPortalGate` (`x = 540`) inside a calm colonnade.
 *  - Gives a poignant over-the-shoulder `headYaw` warning glance at `localSec 2.6..4.8s` («دخلت في الحلال..»).
 *  - Beside the horizon gateway threshold, the tiny brass `SculptedCompass` trembles slightly then softly centers to True North (`0°`) as a quiet prayer for steadfastness.
 *  - Upper negative space (`y = 22%..46%`) stays completely calm and uncluttered for `<SnappyStingOutro mode="luminous-float" anchorYPercent={34} />` during the final `1.00s` (`localSec 6.90..7.90s`).
 */
export const Scene08GuardYourFitrah: React.FC = () => {
  const sceneStart = SABEEL_HAET_ALSADD_CONFIG.starts.s8 / 30; // 71.70s

  return (
    <CinemaCameraShell
      sceneIndex={8}
      sceneStartSec={sceneStart}
      getRms={getSabeelHaetAlsaddRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_HAET_ALSADD_CONFIG.plates.corridor || undefined}
      bgImageOpacity={0.84}
      bgImageScale={1.14}
      bgImageFilter="brightness(0.62) contrast(1.06) saturate(0.92)"
      particleCount={32}
      foregroundDustCount={10}
      particleSpeed={0.42}
      filmGrainOpacity={0.05}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const horizonY = 1235;
        const nearFloorY = 1396;

        // Calm contemplative slow push-in toward the glowing sanctuary archway
        const pushU = smoothStep(localSec, 0, 7.9);
        const baseZoom = 1.02 + pushU * 0.1;
        const basePanY = -pushU * 48;

        // True 1/z hyperbolic perspective 2.5D depth walk receding toward the open portal!
        const depth = computeDepthWalk({
          localSec,
          startSec: 0.15,
          endSec: 6.25,
          fromX: 590,
          toX: 540,
          fromGroundY: nearFloorY,
          toGroundY: horizonY + 42,
          fromScale: 2.04,
          toScale: 1.24,
          restPose: V3_POSES.handsBehindBackWalk,
        });

        // Subtle over-the-shoulder glance back before crossing the threshold
        const glanceEnv =
          smoothStep(localSec, 2.6, 3.45) * (1 - smoothStep(localSec, 4.75, 5.65));
        const sigh = computeBreathSigh(localSec, 5.2, { durationSec: 1.4, strength: 0.9 });
        const softShake = computeHeadShake(localSec, 5.6, { cycles: 1, durationSec: 0.9, intensity: 0.35 });
        const heroPose = applyMicroActing(
          {
            ...depth.pose,
            headYaw: glanceEnv * 0.72,
            headTilt: 6 + smoothStep(localSec, 5.2, 7.2) * 8,
          },
          sigh,
          softShake
        );

        // Portal warmth dims subtly at the final warning sentence then softens calmly for outro
        const gateOpen = 0.78 + smoothStep(localSec, 0, 4.5) * 0.18;
        const compassLock = 0.45 + smoothStep(localSec, 3.2, 6.8) * 0.55;
        const compassAngle = -28 * (1 - smoothStep(localSec, 2.0, 6.5));
        const outroFade = 1 - smoothStep(localSec, 6.55, 7.45) * 0.45;

        return {
          camera: {
            zoom: baseZoom,
            panX: Math.sin(localSec * 0.55) * 3,
            panY: basePanY,
            hasOwnMotion: true,
          },
          vignetteBoost: smoothStep(localSec, 5.5, 7.6) * 0.16,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {!SABEEL_HAET_ALSADD_CONFIG.plates.corridor && (
                <GouacheColonnadeBackdrop
                  floorY={horizonY + 12}
                  warmRightStrength={0.65}
                  coolLeftStrength={0.42}
                />
              )}
              {/* Quiet volumetric skylight beam extending smoothly from top frame edge */}
              <ArchitecturalSkylightShaft
                x={540}
                topY={0}
                floorY={horizonY + 140}
                topWidth={200}
                bottomWidth={490}
                openProgress={0.78 * outroFade}
                lightColor="#FFE5A8"
                rms={rms}
                timeSec={localSec}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Calm subtle warm glow pouring out of the vanishing archway + subtle runner */}
              {!SABEEL_HAET_ALSADD_CONFIG.plates.corridor && (
                <polygon
                  points={`415,${horizonY + 16} 665,${horizonY + 16} 885,1920 195,1920`}
                  fill="#291E15"
                  opacity={0.72}
                />
              )}

              {/* Monumental Open Sanctuary Portal Gate aligning directly with the colonnade vanishing arch */}
              <MonumentalPortalGate
                x={540}
                bottomY={horizonY + 55}
                width={260}
                height={390}
                openProgress={gateOpen}
                lightColor="#FFE6A8"
              />

              {/* Subtle quiet Fitrah Compass medallion resting below the outro band -> gently fading */}
              <g opacity={0.82 * (1 - smoothStep(localSec, 6.1, 7.0))}>
                <SculptedCompass
                  x={540}
                  y={858}
                  scale={0.56}
                  lockProgress={compassLock}
                  targetAngleDeg={compassAngle}
                  timeSec={localSec}
                />
              </g>

              {/* Hero receding into 2.5D depth with true 1/z scaling, alternating foot lift & depthHaze */}
              <g opacity={1 - depth.depthHaze * 0.35}>
                <SculptedSilhouette
                  {...V10_THOBE_STYLE}
                  pose={heroPose}
                  viewAngle="back"
                  facing={1}
                  x={depth.x}
                  y={depth.groundY - Math.abs(Math.sin(depth.depthWalkPhase)) * 5 * depth.depthWalkBlend * depth.scale}
                  groundY={depth.groundY}
                  scale={depth.scale}
                  depthWalkPhase={depth.depthWalkPhase}
                  depthWalkBlend={depth.depthWalkBlend}
                  thobePreset="charcoal"
                  moodPreset="serenity"
                  lightSide="top"
                  gazeBounceColor="#FFE8AE"
                  gazeBounceIntensity={0.34}
                  timeSec={localSec}
                />
              </g>

              <SubtleBottomGroundingFade floorY={nearFloorY - 8} topColor="#17110C" bottomColor="#080605" opacity={0.86} />
            </svg>
          ),
        };
      }}
    />
  );
};
