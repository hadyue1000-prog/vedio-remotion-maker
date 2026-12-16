import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_TOOL_ALAMAL_CONFIG,
  TOOL_ALAMAL_PALETTES,
  V10_THOBE_STYLE,
  getToolAlamalRmsAtTime,
} from '../config';
import {
  MosqueForegroundColumns,
  ScholarAlcoveFarSky,
  ScholarAlcoveStage,
} from '../components/SceneBackdrops';
import {
  LivingBreathVapor,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 5 (34.47s – 46.27s · 354f):
 * «قال بعض العلماء، وسُئل عن أمله: ما تظن إن أنت... أملك إيه في الحياة؟
 *  قال: إذا خرج نفَسي، لا أضمن أن يعود! بشكّ فيه، هيرجع ولا لأ!»
 *
 * INTIMATE CANDLELIT SCHOLAR ALCOVE & THE SINGLE EXHALED BREATH PARABLE (`mediumTwoShot -> closeupHands / MCU`):
 *  - 0.00s–5.20s: In a hushed night mosque alcove with a warm brass oil lamp and starry arched lattice window,
 *    a Seeker (left, `facing=+1`, `emotion="doubt"`) leans forward asking the Elder Scholar (right, `facing=-1`, `serenity`)
 *    about his hope in life.
 *  - 5.20s–11.80s: Camera glides smoothly into an intimate **`mediumCloseUp (1.42x)`** on the Scholar's profile & hand!
 *    On «إذا خرج نفَسي» (`5.25s`), a luminous silver-gold breath ribbon (`LivingBreathVapor`) drifts gracefully RTL
 *    into the quiet night air! On «لا أضمن أن يعود!» (`7.35s`, biggest vocal peak!), the breath pauses in suspended
 *    fragility and its tip dissolves into drifting light-motes (`emotion="awe" -> "weeping"`), followed by a poignant
 *    head shake on «بشكّ فيه، هيرجع ولا لأ!» (`8.7s`)!
 */
export const Scene05TheSingleBreath: React.FC = () => {
  const sceneStartSec = SABEEL_TOOL_ALAMAL_CONFIG.starts.s5 / SABEEL_TOOL_ALAMAL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={sceneStartSec}
      getRms={getToolAlamalRmsAtTime}
      moodPreset="sorrow"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.56}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1522;
        const scholarScale = 2.06;
        const seekerScale = 1.94;

        // Exact synced narrative beats (`sceneStartSec = 34.47s`):
        // 0.0s–5.1s (34.47s–39.57s): "قال بعض العلماء وسُئل عن أمله: ما تظن إن أنت.. أملك إيه في الحياة؟"
        // 5.1s–7.3s (39.57s–41.77s): "قال: إذا خرج نفَسي..." -> LivingBreathVapor glides out RTL!
        // 7.3s–8.7s (41.77s–43.17s): "لا أضمن أن يعود!" (peak 0.887 at 41.9s!) -> breath tip dissolves!
        // 8.7s–11.8s (43.17s–46.27s): "بشكّ فيه، هيرجع ولا لأ!" -> quiet humble head shake & reverent silence
        const askBeat = smoothStep(localSec, 1.4, 2.4) * (1 - smoothStep(localSec, 4.9, 5.6));
        const exhaleStart = smoothStep(localSec, 5.1, 6.9);
        const noGuarantee = smoothStep(localSec, 7.25, 8.2);
        const doubtReturn = smoothStep(localSec, 8.65, 9.6);

        // 1. Seeker (Left): leans in questioning respectfully -> hushes in stunned quiet awe
        const seekerAskPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 9,
          headTilt: -4,
          rShoulder: 68,
          rElbow: 36,
          lShoulder: 36,
          lElbow: 52,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };
        const seekerHushedPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: 4,
          headTilt: 3,
          rShoulder: 28,
          rElbow: 92,
          lShoulder: 16,
          lElbow: 52,
          rHandGesture: 'heartRest',
          lHandGesture: 'relaxed',
        };
        const seekerPose = lerpV3Pose(seekerHushedPose, seekerAskPose, askBeat);

        // 2. Elder Scholar (Right): tranquil listener -> lifts hand gently beside breath -> poignant open-palm uncertainty
        const scholarListenPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: 1,
          headTilt: 2,
          rShoulder: 22,
          rElbow: 74,
          lShoulder: 16,
          lElbow: 54,
          rHandGesture: 'heartRest',
          lHandGesture: 'relaxed',
        };
        const scholarExhalePose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 5,
          spineCurve: 4,
          headTilt: -4,
          rShoulder: 62,
          rElbow: 72,
          lShoulder: 30,
          lElbow: 94,
          rHandGesture: 'openSpread',
          lHandGesture: 'heartRest',
        };
        const scholarUncertainPose: V3Pose = {
          ...V3_POSES.weepingContrition,
          torsoLean: 7,
          spineCurve: 6,
          headTilt: 8,
          rShoulder: 56,
          rElbow: 64,
          lShoulder: 38,
          lElbow: 88,
          rHandGesture: 'openSpread',
          lHandGesture: 'heartRest',
        };

        const sc1 = lerpV3Pose(scholarListenPose, scholarExhalePose, exhaleStart);
        const sc2 = lerpV3Pose(sc1, scholarUncertainPose, doubtReturn);
        const breathSigh = computeBreathSigh(localSec, 5.25, { durationSec: 1.85, strength: 0.9 });
        const uncertainShake = computeHeadShake(localSec, 8.75, { cycles: 2, durationSec: 1.35, intensity: 0.62 });
        const scholarPose = applyMicroActing(sc2, breathSigh, uncertainShake);

        const scholarEmotion: CharacterEmotionKind =
          doubtReturn > 0.35 ? 'weeping' : exhaleStart > 0.3 ? 'awe' : 'serenity';
        const scholarEmotionInt =
          doubtReturn > 0.35 ? 0.72 : exhaleStart > 0.3 ? 0.55 + noGuarantee * 0.42 : 0.58;

        // Camera: Smooth transition from Medium Two-Shot -> intimate MCU keeping feet STRICTLY inside bottomSafeY (`<= 1580`)!
        const mcuGlide = smoothStep(localSec, 4.6, 7.6);
        const punchNoReturn = computeQuickPunchIn(localSec, {
          atSec: 7.4,
          zoomBoost: 0.06,
          panX: -18,
          panY: -22,
          attackSec: 0.14,
          holdSec: 0.72,
          releaseSec: 1.25,
          vignetteBoost: 0.18,
          microShakePx: 1.5,
        });
        const punchDoubt = computeQuickPunchIn(localSec, {
          atSec: 9.05,
          zoomBoost: 0.04,
          panX: -10,
          panY: -12,
          attackSec: 0.2,
          holdSec: 0.65,
          releaseSec: 1.1,
          vignetteBoost: 0.1,
          microShakePx: 0.9,
        });

        const scholarX = 720;
        const seekerX = 326;
        const stageFloorY = 1498;

        return {
          camera: {
            zoom: 1.05 + mcuGlide * 0.21 + punchNoReturn.zoomDelta + punchDoubt.zoomDelta,
            panX: 6 - mcuGlide * 68 + punchNoReturn.panXDelta + punchDoubt.panXDelta,
            panY: -66 - mcuGlide * 116 + punchNoReturn.panYDelta + punchDoubt.panYDelta,
            shakeX: punchNoReturn.shakeX + punchDoubt.shakeX,
            shakeY: punchNoReturn.shakeY + punchDoubt.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchNoReturn.vignetteBoost, punchDoubt.vignetteBoost) + mcuGlide * 0.08,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ScholarAlcoveFarSky timeSec={localSec + 34.47} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ScholarAlcoveStage floorY={stageFloorY} timeSec={localSec + 34.47} />

              {/* LEFT CHARACTER — Seeker asking softly about life's hope (fades softly as MCU centers on breath) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.seeker}
                pose={seekerPose}
                x={seekerX}
                y={0}
                groundY={stageFloorY}
                scale={seekerScale}
                facing={1}
                opacity={1 - mcuGlide * 0.72}
                moodPreset="sorrow"
                emotion={askBeat > 0.25 ? 'doubt' : undefined}
                emotionIntensity={askBeat * 0.85}
                lightSide="right"
                timeSec={localSec}
              />

              {/* RIGHT HERO — Elder Scholar exhaling one fragile luminous breath into the quiet night air! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.maruf}
                pose={scholarPose}
                x={scholarX}
                y={0}
                groundY={stageFloorY}
                scale={scholarScale}
                facing={-1}
                moodPreset="sorrow"
                innerHeartGlow={0.35 + exhaleStart * 0.35}
                emotion={scholarEmotion}
                emotionIntensity={scholarEmotionInt}
                gazeBounceColor={exhaleStart > 0.25 ? '#D8EBFF' : '#FFE1A6'}
                gazeBounceIntensity={0.44}
                lightSide="right"
                timeSec={localSec + 0.3}
              />

              {/* VISUAL PARABLE: The Single Fragile Breath drifting cleanly at face level RTL into dark stillness! */}
              <LivingBreathVapor
                originX={scholarX - 46}
                originY={1028}
                exhaleProgress={exhaleStart}
                dissolveTip={Math.max(noGuarantee * 0.72, doubtReturn)}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={stageFloorY} color="#06080D" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MosqueForegroundColumns dark={true} />
            </svg>
          ),
        };
      }}
    />
  );
};
