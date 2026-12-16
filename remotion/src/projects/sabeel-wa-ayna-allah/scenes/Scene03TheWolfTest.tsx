import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeQuickPunchIn,
  computeStartleRecoil,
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
  DesertWolfShadow,
  SculptedSheep,
  ShepherdWoodenStaff,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (17.40s – 27.87s · 314f):
 * «قال: فما عساك أن تذبح لنا شاةً فنجتزرها، فإذا سألك صاحبها... بعد ما ناكلها... فإذا سألك صاحبها قل: أكلها الذئب.»
 *
 * Medium Close-Up Tension & The Wolf Excuse:
 *  - 0.00s–5.40s: Ibn Umar leans gently forward proposing the test; Shepherd reacts with growing puzzled `doubt`.
 *  - 6.40s–10.47s: On "قل: أكلها الذئب", a dramatic matte-gouache `DesertWolfShadow` materializes prowling along
 *    the sandstone outcrop! Shepherd jolts back in `startledRecoil` as `doubt` ignites into noble `indignation`!
 */
export const Scene03TheWolfTest: React.FC = () => {
  const sceneStartSec = SABEEL_WA_AYNA_ALLAH_CONFIG.starts.s3 / SABEEL_WA_AYNA_ALLAH_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelWaAynaAllahRmsAtTime}
      moodPreset="awe"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.78}
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const ibnScale = 2.05;
        const boyScale = 1.9;

        const proposeTest = smoothStep(localSec, 0.35, 1.8); // "فما عساك أن تذبح لنا شاة"
        const afterWeEat = smoothStep(localSec, 4.6, 5.6); // "بعد ما ناكلها..."
        const wolfMention = smoothStep(localSec, 6.75, 7.65); // ~24.2s–25.1s "قل: أكلها الذئب"
        const tensionHeat = wolfMention * 0.62;

        // Ibn Umar: Calm persuasive testing gestures pointing toward sheep then sweeping toward ridge
        const ibnProposePose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 10,
          headTilt: 3,
          lShoulder: 26,
          lElbow: 64,
          rShoulder: 64 + Math.sin(localSec * 5.2) * 5,
          rElbow: 40,
          lHandGesture: 'openSpread',
          rHandGesture: 'openSpread',
        };
        const ibnWolfPose: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: 8,
          headTilt: -4,
          lShoulder: 20,
          lElbow: 52,
          rShoulder: 86,
          rElbow: 18,
          lHandGesture: 'relaxed',
          rHandGesture: 'indexPoint',
        };
        const ibnPose = lerpV3Pose(
          lerpV3Pose(V3_POSES.dialogueListen, ibnProposePose, proposeTest),
          ibnWolfPose,
          wolfMention
        );

        // Shepherd Boy: Listening -> stunned puzzlement (`doubt`) -> shocked moral recoil (`indignation`) on "أكلها الذئب"!
        const boyDoubtPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: -4,
          headTilt: -6,
          lShoulder: 16,
          lElbow: 54,
          rShoulder: 36,
          rElbow: 102,
          lHandGesture: 'gripProp',
          rHandGesture: 'chinReflect',
        };
        const boyIndignantPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -8,
          spineCurve: -4,
          headTilt: -8,
          lShoulder: 24,
          lElbow: 74,
          rShoulder: 62,
          rElbow: 56,
          lHandGesture: 'fist',
          rHandGesture: 'palmStop',
        };
        const recoil = computeStartleRecoil(localSec, 7.25, 1, { durationSec: 1.3, strength: 0.95 });
        const b1 = lerpV3Pose(V3_POSES.idle, boyDoubtPose, smoothStep(localSec, 1.4, 2.8));
        const boyPose = applyMicroActing(lerpV3Pose(b1, boyIndignantPose, wolfMention), recoil);

        const boyX = 398 - wolfMention * 20 + (recoil.xOffsetPx ?? 0);
        const ibnX = 682 - proposeTest * 16;

        // Expressive Emotion transition on Shepherd: Puzzled `doubt` -> Blazing noble `indignation`!
        const boyEmotion: CharacterEmotionKind = wolfMention > 0.42 ? 'indignation' : 'doubt';
        const boyEmotionInt =
          wolfMention > 0.42
            ? smoothStep(localSec, 7.15, 8.15) * 0.96
            : smoothStep(localSec, 1.9, 3.0) * (1 - smoothStep(localSec, 6.7, 7.25)) * 0.88;

        // Camera: Medium-Two-Shot tightening smoothly into intense MCU + punch-in on "أكلها الذئب"
        const zoomGlide = smoothStep(localSec, 0, 9.8);
        const eatPunch = computeQuickPunchIn(localSec, {
          atSec: 5.15,
          zoomBoost: 0.08,
          panX: -22,
          panY: -24,
          attackSec: 0.15,
          holdSec: 0.55,
          releaseSec: 1.0,
          vignetteBoost: 0.12,
          microShakePx: 1.5,
        });
        const wolfPunch = computeQuickPunchIn(localSec, {
          atSec: 7.45,
          zoomBoost: 0.14,
          panX: 34,
          panY: -38,
          attackSec: 0.12,
          holdSec: 0.85,
          releaseSec: 1.35,
          vignetteBoost: 0.22,
          microShakePx: 3.4,
        });

        return {
          camera: {
            zoom: 1.15 + zoomGlide * 0.14 + eatPunch.zoomDelta + wolfPunch.zoomDelta,
            panX: 2 + afterWeEat * 6 + eatPunch.panXDelta + wolfPunch.panXDelta,
            panY: -132 - zoomGlide * 42 + eatPunch.panYDelta + wolfPunch.panYDelta,
            shakeX: eatPunch.shakeX + wolfPunch.shakeX,
            shakeY: eatPunch.shakeY + wolfPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(eatPunch.vignetteBoost, wolfPunch.vignetteBoost),
          contrastBoost: 0.02 + tensionHeat * 0.08,
          moodTint: tensionHeat > 0.05 ? `rgba(142, 46, 36, ${(tensionHeat * 0.15).toFixed(3)})` : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureFarSky
                timeSec={localSec + 17.4}
                timeOfDay="emberDusk"
                tensionHeat={tensionHeat}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureStage
                floorY={floorY}
                timeSec={localSec + 17.4}
                timeOfDay="emberDusk"
                tensionHeat={tensionHeat}
                acaciaSide="right"
                showSandstoneRidge={true}
              />

              {/* Dramatic Desert Wolf Shadow prowling on sandstone outcrop when "أكلها الذئب" is spoken! */}
              <DesertWolfShadow
                x={276 + wolfMention * 24}
                y={floorY - 262}
                scale={0.94}
                opacity={wolfMention * 0.94}
                timeSec={localSec}
              />

              {/* Two nearby sheep gazing quietly behind the shepherd */}
              <SculptedSheep x={256} floorY={floorY - 8} scale={0.86} facing={1} grazing={false} timeSec={localSec + 17.4} phase={0.8} tint="warmSand" />
              <SculptedSheep x={822} floorY={floorY - 12} scale={0.78} facing={-1} grazing={true} timeSec={localSec + 17.4} phase={2.1} tint="warmSand" />

              <ShepherdWoodenStaff x={boyX - 54} bottomY={floorY - 4} height={306} tiltDeg={-7 - wolfMention * 5} />

              {/* Young Shepherd Boy (Left): Doubt -> Blazing Noble Indignation! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.shepherd.thobePreset}
                hairColor={AYNA_ALLAH_PALETTES.shepherd.hairColor}
                moodPreset="awe"
                pose={boyPose}
                x={boyX}
                y={floorY}
                groundY={floorY}
                scale={boyScale}
                facing={1}
                emotion={boyEmotion}
                emotionIntensity={boyEmotionInt}
                tremor={wolfMention * 0.36}
                timeSec={localSec + 17.4}
              />

              {/* Abdullah ibn Umar (Right): Calm deliberate test */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.ibnUmar.thobePreset}
                headwear={AYNA_ALLAH_PALETTES.ibnUmar.headwear}
                collarAccent={AYNA_ALLAH_PALETTES.ibnUmar.collarAccent}
                hairColor={AYNA_ALLAH_PALETTES.ibnUmar.hairColor}
                moodPreset="awe"
                pose={ibnPose}
                x={ibnX}
                y={floorY}
                groundY={floorY}
                scale={ibnScale}
                facing={-1}
                gazeBounceColor="#F7C77D"
                gazeBounceIntensity={0.34}
                timeSec={localSec + 17.4}
              />

              <SubtleBottomGroundingFade floorY={floorY + 16} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertForegroundFraming color="#1A100D" accentColor="#B86E4A" opacity={0.78} />
            </svg>
          ),
        };
      }}
    />
  );
};
