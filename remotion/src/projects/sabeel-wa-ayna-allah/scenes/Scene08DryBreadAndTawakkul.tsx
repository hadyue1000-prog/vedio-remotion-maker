import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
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
  DesertPastureFarSky,
  DesertPastureStage,
} from '../components/SceneBackdrops';
import {
  HumbleBreadParable,
  SculptedSheepFlock,
  ShepherdWoodenStaff,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 8 (66.20s – 81.13s · 448f):
 * «ماشي رافع إيده في السما ويقول «وأين الله»؟ ومش عايز ياكل لحمة، وممكن يروح لصاحبه يأكله عيش ناشف... «وكفى بالله وكيلا».»
 *
 * Moving Contrast Parable (`awe` -> tender `sadness` -> radiant `serenity`) & Golden Dawn Finale:
 *  - 0.00s–4.80s: Shepherd boy walks RTL across the dawn pasture with his right hand lifted softly skyward (`awe`).
 *  - 4.80s–10.20s: Visual parable `HumbleBreadParable` appears in mid-sky: ornate meat feast dissolves into dust
 *    while humble dry flatbread glows with Barakah; shepherd feels brief tender `sadness` of humble hardship
 *    then rises into radiant contentment (`serenity`)!
 *  - 10.20s–14.93s («وكفى بالله وكيلا»): Parable fades gently away leaving the UPPER DAWN SKY (`24%–44%`)
 *    100% open, calm & luminous to cradle `<SnappyStingOutro mode="luminous-float" anchorYPercent={34} />`!
 */
export const Scene08DryBreadAndTawakkul: React.FC = () => {
  const sceneStartSec = SABEEL_WA_AYNA_ALLAH_CONFIG.starts.s8 / SABEEL_WA_AYNA_ALLAH_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={8}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelWaAynaAllahRmsAtTime}
      moodPreset="hope"
      particleCount={30}
      foregroundDustCount={8}
      particleSpeed={0.68}
      filmGrainOpacity={0.045}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const boyScale = 2.02;

        // 1. Shepherd walks RTL peacefully from right toward center-stage with hand raised to Heaven!
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.2,
          endSec: 4.9,
          fromX: 735,
          toX: 540,
          scale: boyScale,
          bobPercent: 0.035,
          restPose: V3_POSES.heartTouch,
        });

        const skyWalkHold = 1 - smoothStep(localSec, 4.3, 5.2); // "ماشي رافع إيده في السما"
        const breadParableIn = smoothStep(localSec, 5.0, 6.0); // ~71.2s "ومش عايز ياكل لحمة... عيش ناشف"
        const dryBreadPeak = smoothStep(localSec, 7.2, 8.6); // ~73.5s "عيش ناشف..."
        const breadParableOut = 1 - smoothStep(localSec, 9.6, 10.7); // Clears upper sky cleanly before Outro!
        const tawakkulDawn = smoothStep(localSec, 9.8, 11.4); // ~76.0s–77.6s "وكفى بالله وكيلا"

        // Pose progression: Walking with hand raised -> Humble heartfelt stillness -> Radiant serene Rida!
        const walkWithSkyHand: V3Pose = {
          ...walk.pose,
          headTilt: walk.pose.headTilt * (1 - skyWalkHold) + -20 * skyWalkHold,
          rShoulder: walk.pose.rShoulder * (1 - skyWalkHold) + 158 * skyWalkHold,
          rElbow: walk.pose.rElbow * (1 - skyWalkHold) + 14 * skyWalkHold,
          rHandGesture: skyWalkHold > 0.35 ? 'indexPoint' : 'heartRest',
        };
        const humbleHeartPose: V3Pose = {
          ...V3_POSES.sincereYearning,
          torsoLean: 8,
          spineCurve: 8,
          headTilt: 14,
          lHandGesture: 'heartRest',
          rHandGesture: 'heartRest',
        };
        const sereneDawnPose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -3,
          spineCurve: -2,
          headTilt: -14,
          lShoulder: 16,
          lElbow: 48,
          rShoulder: 28,
          rElbow: 54,
          lHandGesture: 'openSpread',
          rHandGesture: 'openSpread',
        };

        const b1 = lerpV3Pose(walkWithSkyHand, humbleHeartPose, breadParableIn * (1 - tawakkulDawn));
        const b2 = lerpV3Pose(b1, sereneDawnPose, tawakkulDawn);
        const sigh = computeBreathSigh(localSec, 7.6, { durationSec: 1.6, strength: 0.72 });
        const boyPose = applyMicroActing(b2, sigh);

        // Official v10.2 Expressive Emotion Arc:
        // `awe` (0–5.2s) -> brief empathetic `sadness` over humble dry bread (5.2–9.4s) -> pure golden `serenity` (9.4–14.93s)!
        const sadPhase = smoothStep(localSec, 5.2, 6.2) * (1 - smoothStep(localSec, 8.8, 9.7));
        const boyEmotion: CharacterEmotionKind =
          tawakkulDawn > 0.35 ? 'serenity' : sadPhase > 0.35 ? 'sadness' : 'awe';
        const boyEmotionInt =
          tawakkulDawn > 0.35
            ? (0.65 + tawakkulDawn * 0.3) * (1 - smoothStep(localSec, 13.5, 14.3))
            : sadPhase > 0.35
              ? sadPhase * 0.88
              : (1 - smoothStep(localSec, 4.6, 5.4)) * 0.9;

        const parableVisible = breadParableIn * breadParableOut;
        const heavenGlow = 0.26 + tawakkulDawn * 0.72;

        // Camera: Medium tracking walk -> gentle pullback to wide golden dawn sanctuary leaving upper 34% airy for Outro!
        const pullBack = smoothStep(localSec, 9.2, 13.6);
        const breadPunch = computeQuickPunchIn(localSec, {
          atSec: 7.8,
          zoomBoost: 0.08,
          panX: 0,
          panY: 28,
          attackSec: 0.18,
          holdSec: 0.65,
          releaseSec: 1.15,
          vignetteBoost: 0.12,
          microShakePx: 1.2,
        });
        const wakilaPunch = computeQuickPunchIn(localSec, {
          atSec: 11.2,
          zoomBoost: 0.06,
          panX: 0,
          panY: 16,
          attackSec: 0.25,
          holdSec: 0.7,
          releaseSec: 1.5,
          vignetteBoost: 0.06,
          microShakePx: 0,
        });

        const boyX = walk.x;

        return {
          camera: {
            zoom: 1.14 - pullBack * 0.12 + breadPunch.zoomDelta + wakilaPunch.zoomDelta,
            panX: (1 - pullBack) * 10 + breadPunch.panXDelta + wakilaPunch.panXDelta,
            panY: -86 + pullBack * 54 + breadPunch.panYDelta + wakilaPunch.panYDelta,
            shakeX: breadPunch.shakeX + wakilaPunch.shakeX,
            shakeY: breadPunch.shakeY + wakilaPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(breadPunch.vignetteBoost, wakilaPunch.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureFarSky
                timeSec={localSec + 66.2}
                timeOfDay="dawn"
                heavenGlow={heavenGlow}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureStage
                floorY={floorY}
                timeSec={localSec + 66.2}
                timeOfDay="dawn"
                acaciaSide="right"
                showSandstoneRidge={false}
              />

              {/* Warm Dawn Light Shaft descending softly on "وكفى بالله وكيلا" */}
              <ArchitecturalSkylightShaft
                x={540}
                topY={-40}
                floorY={floorY + 24}
                topWidth={220 + tawakkulDawn * 110}
                bottomWidth={560 + tawakkulDawn * 160}
                lightColor="#FFF2CC"
                openProgress={0.42 + tawakkulDawn * 0.58}
                timeSec={localSec}
              />

              {/* Moving Contrast Parable: Fading Meat Feast vs Radiant Humble Dry Flatbread */}
              {parableVisible > 0.02 && (
                <g opacity={parableVisible}>
                  <HumbleBreadParable
                    x={540}
                    y={748}
                    scale={0.96}
                    dissolveFeast={smoothStep(localSec, 5.2, 8.2)}
                    breadGlow={0.45 + dryBreadPeak * 0.55}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Peaceful Resting Sheep Flock flanking the contented shepherd in the golden dawn */}
              <SculptedSheepFlock
                floorY={floorY}
                timeSec={localSec + 66.2}
                tint="cream"
                resting={tawakkulDawn > 0.4}
              />

              {/* Shepherd's staff resting quietly beside him once he settles in contentment */}
              <ShepherdWoodenStaff
                x={boyX + 68}
                bottomY={floorY - 4}
                height={304}
                tiltDeg={11}
                opacity={smoothStep(localSec, 4.5, 5.6)}
              />

              {/* Young Shepherd Boy: Awe -> Tender Sadness over humble dry bread -> Pure Dawn Serenity! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.shepherd.thobePreset}
                hairColor={AYNA_ALLAH_PALETTES.shepherd.hairColor}
                moodPreset={sadPhase > 0.45 ? 'sorrow' : 'hope'}
                pose={boyPose}
                x={boyX}
                y={floorY - walk.bobOffsetPx}
                groundY={floorY}
                scale={boyScale}
                facing={-1}
                gazeBounceColor={sadPhase > 0.45 ? '#8FB6E8' : '#FFF1C2'}
                gazeBounceIntensity={0.38 + tawakkulDawn * 0.34}
                innerHeartGlow={0.45 + tawakkulDawn * 0.52}
                emotion={boyEmotion}
                emotionIntensity={boyEmotionInt}
                timeSec={localSec + 66.2}
              />

              <SubtleBottomGroundingFade floorY={floorY + 16} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertForegroundFraming color="#1A130D" accentColor="#E2B978" opacity={0.68} />
            </svg>
          ),
        };
      }}
    />
  );
};
