import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  AYNA_ALLAH_PALETTES,
  SABEEL_WA_AYNA_ALLAH_CONFIG,
  V10_THOBE_STYLE,
  getSabeelWaAynaAllahRmsAtTime,
} from '../config';
import {
  DesertForegroundFraming,
  DesertPastureFarSky,
  DesertPastureStage,
} from '../components/SceneBackdrops';
import {
  HeavenlySkyRipples,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 6 (49.40s – 56.33s · 208f):
 * «راح مولّي ضهره، وأشار إلى السماء وهو مولٍّ وقال: «وأين الله؟! وأين الله؟!»»
 *
 * Climax Low-Angle Awe Masterpiece (`indignation` -> transcendent golden `awe`):
 *  - Shepherd walks resolutely RTL with his back turned to temptation (`facing=-1`), lifting his right hand
 *    straight up toward the open starry twilight heaven (`reachingUp` + `indexPoint`!).
 *  - A majestic golden `ArchitecturalSkylightShaft` parts the twilight sky while `HeavenlySkyRipples`
 *    bloom overhead on BOTH cries of «وأين الله؟! وأين الله؟!» (at localSec 3.4s & 4.7s)!
 */
export const Scene06WhereIsAllah: React.FC = () => {
  const sceneStartSec = SABEEL_WA_AYNA_ALLAH_CONFIG.starts.s6 / SABEEL_WA_AYNA_ALLAH_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelWaAynaAllahRmsAtTime}
      moodPreset="awe"
      particleCount={34}
      foregroundDustCount={10}
      particleSpeed={0.76}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const boyScale = 2.12;

        // Resolute dignified RTL stride forward while raising his hand skyward ("وهو مولٍّ")
        const walkForward = computeWalkLocomotion({
          localSec,
          startSec: -0.15,
          endSec: 4.2,
          fromX: 650,
          toX: 472,
          scale: boyScale,
          bobPercent: 0.034,
          restPose: V3_POSES.reachingUp,
        });

        const armRaise = smoothStep(localSec, 1.35, 2.55); // "وأشار إلى السماء"
        const cry1 = smoothStep(localSec, 3.15, 3.85); // ~52.8s "وأين الله؟!"
        const cry2 = smoothStep(localSec, 4.45, 5.15); // ~54.1s "وأين الله؟!"
        const heavenGlow = 0.24 + armRaise * 0.36 + cry1 * 0.28 + cry2 * 0.12;

        // Custom sky-pointing pose blending seamlessly on top of walking legs so he literally points UP while striding!
        const skyPointPose: V3Pose = {
          ...walkForward.pose,
          torsoLean: -4 * armRaise + walkForward.pose.torsoLean * (1 - armRaise * 0.7),
          spineCurve: -3 * armRaise,
          headTilt: -26 * armRaise,
          rShoulder: walkForward.pose.rShoulder * (1 - armRaise) + 164 * armRaise,
          rElbow: walkForward.pose.rElbow * (1 - armRaise) + 10 * armRaise,
          lShoulder: walkForward.pose.lShoulder * (1 - armRaise * 0.4) + 18 * armRaise,
          lElbow: walkForward.pose.lElbow * (1 - armRaise * 0.4) + 64 * armRaise,
          lHandGesture: armRaise > 0.3 ? 'heartRest' : 'relaxed',
          rHandGesture: armRaise > 0.35 ? 'indexPoint' : 'openSpread',
        };
        const finalHoldPose: V3Pose = {
          ...V3_POSES.reachingUp,
          torsoLean: -6,
          spineCurve: -4,
          headTilt: -28,
          rShoulder: 166,
          rElbow: 8,
          lShoulder: 22,
          lElbow: 94,
          lHandGesture: 'heartRest',
          rHandGesture: 'indexPoint',
        };
        const boyPose = lerpV3Pose(skyPointPose, finalHoldPose, smoothStep(localSec, 3.7, 4.6));

        // Emotion Alchemy: Dignified `indignation` (0–2.4s) transforms instantaneously into transcendent golden `awe`!
        const boyEmotion: CharacterEmotionKind = armRaise > 0.55 ? 'awe' : 'indignation';
        const boyEmotionInt = armRaise > 0.55 ? 0.55 + cry1 * 0.45 : (1 - armRaise * 0.6) * 0.85;

        // Dramatic Low-Angle Awe Camera keeping grounded feet strictly inside bottomSafeY (`y <= 1580`) while honoring the sky!
        const skyTilt = smoothStep(localSec, 0.2, 6.5);
        const punch1 = computeQuickPunchIn(localSec, {
          atSec: 3.4,
          zoomBoost: 0.08,
          panX: 12,
          panY: -14,
          attackSec: 0.16,
          holdSec: 0.65,
          releaseSec: 1.0,
          vignetteBoost: 0.16,
          microShakePx: 2.0,
        });
        const punch2 = computeQuickPunchIn(localSec, {
          atSec: 4.75,
          zoomBoost: 0.09,
          panX: 14,
          panY: -16,
          attackSec: 0.14,
          holdSec: 0.85,
          releaseSec: 1.2,
          vignetteBoost: 0.18,
          microShakePx: 2.4,
        });

        const boyX = walkForward.x;

        return {
          camera: {
            zoom: 1.06 + skyTilt * 0.1 + punch1.zoomDelta + punch2.zoomDelta,
            panX: -8 + skyTilt * 24 + punch1.panXDelta + punch2.panXDelta,
            panY: -98 - skyTilt * 36 + punch1.panYDelta + punch2.panYDelta,
            shakeX: punch1.shakeX + punch2.shakeX,
            shakeY: punch1.shakeY + punch2.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punch1.vignetteBoost, punch2.vignetteBoost),
          contrastBoost: 0.04 + cry1 * 0.04,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureFarSky
                timeSec={localSec + 49.4}
                timeOfDay="twilight"
                heavenGlow={heavenGlow}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureStage
                floorY={floorY}
                timeSec={localSec + 49.4}
                timeOfDay="twilight"
                acaciaSide="none"
                showSandstoneRidge={true}
              />

              {/* Sacred Heavenly Light Shaft descending from zenith onto the boy's raised hand */}
              <ArchitecturalSkylightShaft
                x={boyX - 58}
                topY={-40}
                floorY={floorY + 20}
                topWidth={165 + cry1 * 65}
                bottomWidth={440 + cry1 * 120}
                lightColor="#FFE8A8"
                openProgress={0.5 + heavenGlow * 0.5}
                timeSec={localSec}
              />

              {/* Expanding Golden Celestial Ripples high above the pointing hand on "وأين الله؟!" */}
              <HeavenlySkyRipples
                cx={boyX - 58}
                cy={515}
                intensity={cry1 * 0.95}
                timeSec={localSec}
              />

              {/* Young Shepherd Boy walking away from sin & pointing straight up to Allah! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.shepherd.thobePreset}
                hairColor={AYNA_ALLAH_PALETTES.shepherd.hairColor}
                moodPreset="hope"
                pose={boyPose}
                x={boyX}
                y={floorY - walkForward.bobOffsetPx}
                groundY={floorY}
                scale={boyScale}
                facing={-1}
                gazeBounceColor="#FFF0BA"
                gazeBounceIntensity={0.44 + cry1 * 0.36}
                innerHeartGlow={0.45 + cry1 * 0.55}
                emotion={boyEmotion}
                emotionIntensity={boyEmotionInt}
                emotionOffsetX={28}
                emotionOffsetY={-20}
                timeSec={localSec + 49.4}
              />

              <SubtleBottomGroundingFade floorY={floorY + 16} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertForegroundFraming color="#0B111C" accentColor="#E5C078" opacity={0.72} />
            </svg>
          ),
        };
      }}
    />
  );
};
