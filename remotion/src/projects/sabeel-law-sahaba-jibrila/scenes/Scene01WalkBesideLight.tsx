import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeQuickPunchIn,
  computeStartleRecoil,
  computeWalkLocomotion,
  lerpV3Pose,
  type CharacterEmotionKind,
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
  StoneColonnadeFarSky,
  StoneColonnadeStage,
} from '../components/SceneBackdrops';
import {
  CelestialCompanionLight,
  GossipWhisperStreams,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 7.17s · 215f):
 * «واللهِ لو صاحَبَ الإنسانُ جبريلا / لم يَخلُصِ المرءُ من قالٍ ومن قيلا»
 *
 * FRAME-0 IMMEDIATE ACTION (`wideEstablishing -> mediumTwoShot`):
 *  - 0.00s–3.15s: Our righteous hero walks gracefully RTL (`x: 785 -> 495`, `facing = -1`) along a
 *    sun-warmed stone colonnade at dusk, accompanied beside his front-left by a pure, reverent,
 *    aniconic Celestial Pillar of Light (`CelestialCompanionLight`), radiating serene **`emotion="earnest"`**.
 *  - 3.20s–7.17s: Right on «لم يَخلُصِ المرءُ من قالٍ ومن قيلا», two dark shadowy gossipers lean out
 *    from the recessed right colonnade arches (`whisperLeanIn` & `accusingAnger`) launching curving
 *    rumor-wisps & ballistic thorn darts (`GossipWhisperStreams`). The hero pauses, recoils subtly,
 *    glances over his shoulder (`headYaw = 0.72`), and shifts **`stress -> sadness`**!
 */
export const Scene01WalkBesideLight: React.FC = () => {
  const sceneStartSec = SABEEL_LAW_SAHABA_JIBRILA_CONFIG.starts.s1 / SABEEL_LAW_SAHABA_JIBRILA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={sceneStartSec}
      getRms={getLawSahabaJibrilaRmsAtTime}
      moodPreset="awe"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.68}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1522;
        const gossipFloorY = 1492;

        // Exact vocal beats:
        // 0.03s–2.75s: "والله لو صاحب الإنسان جبريلا" (peak at 1.83s on "جبريلا")
        // 3.30s–6.60s: "لم يخلص المرء من قال ومن قيلا" (peaks at 3.83s & 5.93s)
        const gossipOnset = smoothStep(localSec, 3.05, 3.95);
        const glanceBack = smoothStep(localSec, 3.85, 4.75);
        const wearySettle = smoothStep(localSec, 5.25, 6.25);

        // Hero walks immediately from Frame 0 (`startSec = -0.35`) RTL across the colonnade
        const heroWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 4.1,
          fromX: 805,
          toX: 472,
          scale: 2.02,
          bobPercent: 0.036,
          restPose: V3_POSES.idle,
        });

        const heroGlancePose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: -2,
          spineCurve: 4,
          headTilt: 5,
          headYaw: 0.72,
          lShoulder: 10,
          lElbow: 36,
          rShoulder: 34,
          rElbow: 108,
          lHandGesture: 'relaxed',
          rHandGesture: 'heartRest',
        };
        const heroSaddenedPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 9,
          spineCurve: 9,
          headTilt: 14,
          headYaw: 0.42,
          rShoulder: 34,
          rElbow: 110,
          lShoulder: 14,
          lElbow: 48,
          rHandGesture: 'heartRest',
          lHandGesture: 'relaxed',
        };

        const h1 = lerpV3Pose(heroWalk.pose, heroGlancePose, glanceBack);
        const h2 = lerpV3Pose(h1, heroSaddenedPose, wearySettle);
        const startle = computeStartleRecoil(localSec, 3.82, -1, { durationSec: 0.72, strength: 0.65 });
        const heroPose = applyMicroActing(h2, startle);

        const heroEmotion: CharacterEmotionKind =
          wearySettle > 0.35 ? 'sadness' : gossipOnset > 0.45 ? 'stress' : 'earnest';
        const heroEmotionInt =
          wearySettle > 0.35
            ? 0.62 + wearySettle * 0.3
            : gossipOnset > 0.45
              ? 0.65 + gossipOnset * 0.25
              : 0.62 * (1 - gossipOnset * 0.6);

        // Gossipers emerging smoothly out of the shadowed right colonnade bay on "من قال ومن قيلا"
        const gossiperAShift = (1 - gossipOnset) * 78;
        const gossiperBShift = (1 - smoothStep(localSec, 3.35, 4.35)) * 92;

        const gossiperAPose: V3Pose = {
          ...V3_POSES.whisperLeanIn,
          torsoLean: 24 + Math.sin(localSec * 5.2) * 3.5,
          rShoulder: 64 + Math.sin(localSec * 6.5) * 8,
          rElbow: 38,
          rHandGesture: 'indexPoint',
        };
        const gossiperBPose: V3Pose = {
          ...V3_POSES.accusingAnger,
          torsoLean: 20 + Math.cos(localSec * 4.6) * 3,
          rShoulder: 82 + Math.sin(localSec * 5.8 + 1.1) * 7,
          rElbow: 20,
          rHandGesture: 'indexPoint',
        };

        // Pure Celestial Companion Light gliding calmly ahead-left of the hero (`x ∈ [295, 620]`)
        const companionLightX = heroWalk.x - 162;

        // Pattern Interrupt Camera: slow establishing glide + 2 rhythmic vocal punch-ins!
        const glide = smoothStep(localSec, 0.0, 6.9);
        const punchJibril = computeQuickPunchIn(localSec, {
          atSec: 1.82,
          zoomBoost: 0.05,
          panX: 18,
          panY: -12,
          attackSec: 0.16,
          holdSec: 0.55,
          releaseSec: 0.95,
          vignetteBoost: 0.1,
          microShakePx: 1.0,
        });
        const punchQala = computeQuickPunchIn(localSec, {
          atSec: 3.85,
          zoomBoost: 0.07,
          panX: -12,
          panY: -16,
          attackSec: 0.14,
          holdSec: 0.65,
          releaseSec: 1.0,
          vignetteBoost: 0.16,
          microShakePx: 1.8,
        });

        return {
          camera: {
            zoom: 1.02 + glide * 0.08 + punchJibril.zoomDelta + punchQala.zoomDelta,
            panX: -12 + glide * 24 + punchJibril.panXDelta + punchQala.panXDelta,
            panY: -26 - glide * 28 + punchJibril.panYDelta + punchQala.panYDelta,
            shakeX: punchJibril.shakeX + punchQala.shakeX,
            shakeY: punchJibril.shakeY + punchQala.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchJibril.vignetteBoost, punchQala.vignetteBoost),
          moodTint: gossipOnset > 0.05 ? `rgba(14, 12, 26, ${(gossipOnset * 0.14).toFixed(3)})` : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StoneColonnadeFarSky timeSec={localSec} gossipTension={gossipOnset} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StoneColonnadeStage floorY={floorY} timeSec={localSec} gossipTension={gossipOnset} />

              {/* Pure Aniconic Celestial Companion Light walking alongside the Hero */}
              <CelestialCompanionLight
                x={companionLightX}
                floorY={floorY}
                timeSec={localSec}
                intensity={0.94}
              />

              {/* Shadowy Gossipers emerging cleanly inside dual-UI safe zones (`x <= 904`) on «لم يخلص المرء من قال ومن قيلا» */}
              {gossipOnset > 0.02 && (
                <g opacity={gossipOnset}>
                  <SculptedSilhouette
                    {...V10_THOBE_STYLE}
                    {...JIBRILA_PALETTES.gossiperB}
                    pose={gossiperBPose}
                    x={776 + gossiperBShift * 0.65}
                    y={0}
                    groundY={gossipFloorY - 8}
                    scale={1.7}
                    facing={-1}
                    depthHaze={0.28}
                    depthHazeColor="#1B1622"
                    moodPreset="sorrow"
                    lightSide="left"
                    timeSec={localSec + 0.4}
                  />
                  <SculptedSilhouette
                    {...V10_THOBE_STYLE}
                    {...JIBRILA_PALETTES.gossiperA}
                    pose={gossiperAPose}
                    x={702 + gossiperAShift * 0.65}
                    y={0}
                    groundY={gossipFloorY}
                    scale={1.78}
                    facing={-1}
                    depthHaze={0.2}
                    depthHazeColor="#1B1622"
                    moodPreset="sorrow"
                    lightSide="left"
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Curving dark rumor wisps & ballistic thorn darts flying RTL from gossipers toward the Hero */}
              <GossipWhisperStreams
                fromX={682}
                targetX={heroWalk.x}
                floorY={floorY}
                localSec={localSec}
                startSec={3.35}
                intensity={gossipOnset}
              />

              {/* HERO — Dignified believer in Ivory Thobe walking RTL beside the pure light */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...JIBRILA_PALETTES.hero}
                pose={heroPose}
                x={heroWalk.x + (startle.xOffsetPx ?? 0)}
                y={-heroWalk.bobOffsetPx}
                groundY={floorY}
                scale={2.02}
                facing={-1}
                moodPreset={gossipOnset > 0.5 ? 'sorrow' : 'serenity'}
                gazeBounceColor={gossipOnset > 0.5 ? '#96B2E6' : '#FFE7A8'}
                gazeBounceIntensity={0.42}
                innerHeartGlow={0.34}
                emotion={heroEmotion}
                emotionIntensity={heroEmotionInt}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0D0A0B" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ArchitecturalForegroundPiers tone="dusk" />
            </svg>
          ),
        };
      }}
    />
  );
};
