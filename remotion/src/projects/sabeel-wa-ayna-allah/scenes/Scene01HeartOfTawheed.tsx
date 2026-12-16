import React from 'react';
import {
  CinemaCameraShell,
  LivingPulsingHeart,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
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
  TawheedCourtyardFarSky,
  TawheedCourtyardStage,
} from '../components/SceneBackdrops';
import {
  IdleChatterSmoke,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 9.47s · 284f):
 * «قلتلك إن أحياناً العباد من كتر ما في قلوبهم من توحيد، لما حد... لما حد يهيف في الكلام، تلاقيه ما يبصّلوش...»
 *
 * Opening Parable of Unshakable Tawheed:
 *  - Frame 0 active motion: Worshipper stands tall facing the sunlit left dawn (`facing=-1`) with a luminous pulsing Tawheed heart.
 *  - 2.2s–6.4s: Heedless speaker enters RTL (`fromX=835 -> 650`) leaning in with dark trivial chatter smoke (`doubt`).
 *  - 6.4s–9.47s: Worshipper refuses even a backward glance (`headYaw=0`), flashing dignified `indignation` then returning
 *    into serene stillness (`serenity`) as the idle smoke scatters against the heart's light!
 */
export const Scene01HeartOfTawheed: React.FC = () => {
  const sceneStartSec = SABEEL_WA_AYNA_ALLAH_CONFIG.starts.s1 / SABEEL_WA_AYNA_ALLAH_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelWaAynaAllahRmsAtTime}
      moodPreset="serenity"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.72}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const heroScale = 2.02;
        const talkerScale = 1.94;

        // Frame-0 immediate active entry for the heedless speaker walking RTL toward the worshipper
        const talkerWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 3.35,
          fromX: 775,
          toX: 642,
          scale: talkerScale,
          bobPercent: 0.036,
          restPose: V3_POSES.dialogueExplain,
        });

        const chatterStart = smoothStep(localSec, 3.1, 4.1); // "لما حد يهيف في الكلام"
        const ignoreTurn = smoothStep(localSec, 6.25, 7.15); // "تلاقيه ما يبصّلوش"
        const smokeFade = 1 - smoothStep(localSec, 7.3, 8.6);

        // Worshipper Pose: Standing serene -> hand gently over heart -> dignified turn of shoulder away (ZERO backward glance!)
        const heroBase1 = lerpV3Pose(V3_POSES.sereneRida, V3_POSES.heartTouch, smoothStep(localSec, 0.8, 2.6));
        const heroDismissPose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -3,
          headTilt: -10,
          headYaw: 0, // Strictly looks forward toward dawn — refuses to glance at trivial talk!
          lShoulder: 10,
          lElbow: 38,
          rShoulder: 26,
          rElbow: 96,
          lHandGesture: 'relaxed',
          rHandGesture: 'heartRest',
        };
        const heroSigh = computeBreathSigh(localSec, 6.45, { durationSec: 1.4, strength: 0.65 });
        const heroPose = applyMicroActing(lerpV3Pose(heroBase1, heroDismissPose, ignoreTurn), heroSigh);

        // Heedless speaker pose: walks in -> leans forward chattering frivolously -> recoils mildly when ignored
        const talkerChatterPose: V3Pose = {
          ...V3_POSES.whisperLeanIn,
          torsoLean: 18,
          headTilt: -4,
          lShoulder: 30,
          lElbow: 74,
          rShoulder: 64 + Math.sin(localSec * 10) * 9,
          rElbow: 46,
          lHandGesture: 'beckon',
          rHandGesture: 'openSpread',
        };
        const talkerAwkwardPose: V3Pose = {
          ...V3_POSES.dismissiveWave,
          torsoLean: -2,
          headTilt: 8,
          lShoulder: 12,
          lElbow: 42,
          rShoulder: 20,
          rElbow: 52,
          lHandGesture: 'relaxed',
          rHandGesture: 'chinReflect',
        };
        const t1 = lerpV3Pose(talkerWalk.pose, talkerChatterPose, chatterStart);
        const talkerPose = lerpV3Pose(t1, talkerAwkwardPose, smoothStep(localSec, 7.2, 8.4));

        // Official v10.2 Expressive Emotion Arc on Worshipper: Serenity -> brief dignified Indignation -> Serenity
        const indPeak = smoothStep(localSec, 6.2, 6.7) * (1 - smoothStep(localSec, 7.6, 8.3));
        const heroEmotion: CharacterEmotionKind = indPeak > 0.25 ? 'indignation' : 'serenity';
        const heroEmotionInt = indPeak > 0.25 ? indPeak * 0.85 : 0.65 + smoothStep(localSec, 1.0, 3.0) * 0.25;

        const talkerDoubtInt = smoothStep(localSec, 3.4, 4.3) * (1 - smoothStep(localSec, 8.4, 9.2)) * 0.86;

        // Camera: Smooth establishing push-in + pattern-interrupt punch-ins on "توحيد" (3.4s) & "ما يبصّلوش" (6.95s)
        const slowPush = smoothStep(localSec, 0, 9.2);
        const tawheedPunch = computeQuickPunchIn(localSec, {
          atSec: 3.35,
          zoomBoost: 0.08,
          panX: 42,
          panY: -24,
          attackSec: 0.16,
          holdSec: 0.6,
          releaseSec: 1.1,
          vignetteBoost: 0.12,
          microShakePx: 1.4,
        });
        const ignorePunch = computeQuickPunchIn(localSec, {
          atSec: 6.9,
          zoomBoost: 0.12,
          panX: 62,
          panY: -36,
          attackSec: 0.14,
          holdSec: 0.75,
          releaseSec: 1.25,
          vignetteBoost: 0.16,
          microShakePx: 2.2,
        });

        const heroX = 368 - ignoreTurn * 16;

        return {
          camera: {
            zoom: 1.06 + slowPush * 0.11 + tawheedPunch.zoomDelta + ignorePunch.zoomDelta,
            panX: 14 + slowPush * 16 + tawheedPunch.panXDelta + ignorePunch.panXDelta,
            panY: -78 - slowPush * 34 + tawheedPunch.panYDelta + ignorePunch.panYDelta,
            shakeX: tawheedPunch.shakeX + ignorePunch.shakeX,
            shakeY: tawheedPunch.shakeY + ignorePunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(tawheedPunch.vignetteBoost, ignorePunch.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <TawheedCourtyardFarSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <TawheedCourtyardStage floorY={floorY} timeSec={localSec} />

              {/* Trivial idle chatter smoke drifting from heedless speaker & stopping before Tawheed aura */}
              <IdleChatterSmoke
                fromX={talkerWalk.x - 44}
                fromY={floorY - 345}
                barrierX={heroX + 94}
                intensity={chatterStart * smokeFade}
                timeSec={localSec}
              />

              {/* Heedless Speaker (Right, facing left) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.idleTalker.thobePreset}
                hairColor={AYNA_ALLAH_PALETTES.idleTalker.hairColor}
                moodPreset="neutral"
                pose={talkerPose}
                x={talkerWalk.x}
                y={floorY - talkerWalk.bobOffsetPx}
                groundY={floorY}
                scale={talkerScale}
                facing={-1}
                emotion="doubt"
                emotionIntensity={talkerDoubtInt}
                timeSec={localSec}
              />

              {/* Serene Worshipper of Tawheed (Left, facing sunlit dawn left — never glances back!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.shepherd.thobePreset}
                hairColor={AYNA_ALLAH_PALETTES.shepherd.hairColor}
                moodPreset="serenity"
                pose={heroPose}
                x={heroX}
                y={floorY}
                groundY={floorY}
                scale={heroScale}
                facing={-1}
                gazeBounceColor="#FFE4A4"
                gazeBounceIntensity={0.46}
                innerHeartGlow={0.78}
                emotion={heroEmotion}
                emotionIntensity={heroEmotionInt}
                timeSec={localSec}
              />

              {/* Illuminated Living Tawheed Heart shimmering above the worshipper's chest */}
              <g opacity={0.88}>
                <LivingPulsingHeart
                  x={heroX - 24}
                  y={floorY - 318}
                  scale={0.44}
                  state="illuminated"
                  timeSec={localSec}
                />
              </g>

              <SubtleBottomGroundingFade floorY={floorY + 16} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertForegroundFraming color="#1C130C" accentColor="#B88E63" opacity={0.76} />
            </svg>
          ),
        };
      }}
    />
  );
};
