import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeHeadShake,
  computeQuickPunchIn,
  computeWalkLocomotion,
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
  GrandMosqueFarSky,
  GrandMosqueHallStage,
  MosqueForegroundColumns,
} from '../components/SceneBackdrops';
import {
  HangingMosqueLanterns,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (5.70s – 16.60s · 327f):
 * «مرة معروف الكرخي رحمه الله بيصلي بالناس، فواقف إمام، فقالوا له: لازم تصلي أنت بينا! بلاش!
 *  قالوا له: لازم تصلي أنت بينا! مش عايز أصلي! طب صلي أنت بينا! فدخّلوه يصلّي، فدخّلوا واحد يصلّي ومعروف الكرخي واقف!»
 *
 * GRAND CONGREGATIONAL MOSQUE SCENARIO (Imam + Ma'ruf al-Karkhi + Multi-Row Worshippers):
 *  - Sunlit Dhuhr Baghdad Mosque Hall with ornate Mihrab (left Qibla wall), carved Minbar, swaying lanterns,
 *    high arched windows, and multi-row woven saff prayer carpets.
 *  - Row 2 (depth worshippers, `floorY=1474`, `scale=1.54`, `depthHaze=0.24`): 3 congregation men aligned toward Qibla.
 *  - Row 1.5 (encouraging worshipper, `floorY=1496`, `scale=1.78`, `depthHaze=0.10`): warmly insists & ushers the Imam forward!
 *  - Row 1 Hero Foreground (`floorY=1522`):
 *      * Reluctant Imam (`sand + taqiyah`) starts at `x=502`, politely refuses twice (`dismissiveWave` + `computeHeadShake`,
 *        `emotion="doubt" -> "stress"`), then walks short dignified steps RTL (`computeWalkLocomotion` -> `x=312`) onto the Mihrab rug!
 *      * Imam Ma'ruf al-Karkhi (`ivory + ghutra`, `scale=2.02`) stands serenely in the front row (`x=756 -> 686`, `serenity`),
 *        aligned behind the newly ushered Imam as the whole mosque congregation settles into prayer rows!
 */
export const Scene02MosqueCongregation: React.FC = () => {
  const sceneStartSec = SABEEL_TOOL_ALAMAL_CONFIG.starts.s2 / SABEEL_TOOL_ALAMAL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStartSec}
      getRms={getToolAlamalRmsAtTime}
      moodPreset="comedic"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.68}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1522;
        const row15Y = 1496;
        const row2Y = 1474;

        // Beat progression synced to audio (`sceneStartSec = 5.70s`):
        // 0.0s–3.6s (5.7s–9.3s): Grand sunlit Mosque Hall establishing; Imam stands hesitant near front row
        // 3.6s–5.3s (9.3s–11.0s): Round 1 insistence ("لازم تصلي أنت بينا! — بلاش!")
        // 5.3s–7.7s (11.0s–13.4s): Round 2 & 3 insistence ("لازم تصلي أنت بينا! — مش عايز أصلي! — طب صلي أنت بينا!")
        // 7.7s–10.9s (13.4s–16.6s): Gently ushered into Mihrab ("فدخّلوه يصلي.. ومعروف الكرخي واقف!")
        const insist1 = smoothStep(localSec, 3.55, 4.15);
        const refuse1 = smoothStep(localSec, 4.65, 5.15);
        const insist2 = smoothStep(localSec, 5.45, 6.05);
        const refuse2 = smoothStep(localSec, 6.45, 6.95);
        const usherForward = smoothStep(localSec, 7.65, 8.35);

        // 1. Reluctant Imam walks RTL onto the Mihrab Prayer Rug after yielding (`7.85s -> 9.85s`)
        const imamWalk = computeWalkLocomotion({
          localSec,
          startSec: 7.85,
          endSec: 9.85,
          fromX: 468,
          toX: 314,
          scale: 1.94,
          bobPercent: 0.034,
          restPose: V3_POSES.qiyamPrayer,
        });

        const imamOpeningPose: V3Pose = {
          ...V3_POSES.qiyamPrayer,
          torsoLean: 1,
          headTilt: 1,
          lShoulder: 10,
          lElbow: 30,
          rShoulder: 14,
          rElbow: 36,
          lHandGesture: 'relaxed',
          rHandGesture: 'relaxed',
        };
        const imamRefusePose: V3Pose = {
          ...V3_POSES.dismissiveWave,
          torsoLean: -6,
          spineCurve: -3,
          headTilt: -4,
          lShoulder: 42,
          lElbow: 64,
          rShoulder: 68,
          rElbow: 46,
          lHandGesture: 'palmStop',
          rHandGesture: 'palmStop',
        };
        const imamYieldPose: V3Pose = {
          ...V3_POSES.qiyamPrayer,
          torsoLean: 2,
          headTilt: 3,
          lShoulder: 14,
          lElbow: 74,
          rShoulder: 16,
          rElbow: 78,
          lHandGesture: 'heartRest',
          rHandGesture: 'heartRest',
        };

        const refusalPulse =
          Math.max(
            refuse1 * (1 - smoothStep(localSec, 5.2, 5.65)),
            refuse2 * (1 - smoothStep(localSec, 7.35, 7.8))
          );

        const imamShake1 = computeHeadShake(localSec, 4.7, { cycles: 2, durationSec: 0.72, intensity: 0.72 });
        const imamShake2 = computeHeadShake(localSec, 6.45, { cycles: 2, durationSec: 0.85, intensity: 0.85 });

        let imamBasePose: V3Pose;
        if (localSec < 7.85) {
          imamBasePose = lerpV3Pose(imamOpeningPose, imamRefusePose, refusalPulse);
        } else {
          imamBasePose = lerpV3Pose(imamWalk.pose, imamYieldPose, smoothStep(localSec, 9.55, 10.25));
        }

        const imamPose = applyMicroActing(
          imamBasePose,
          { headYawDelta: refusalPulse > 0.12 ? 0.85 * refusalPulse : 0 },
          imamShake1,
          imamShake2
        );

        // Temporarily turn toward the insisting congregation during the two refusal beats so his protest is unmistakable!
        const imamFacing: 1 | -1 = refusalPulse > 0.42 && localSec < 7.65 ? 1 : -1;

        const imamEmotion: CharacterEmotionKind | undefined =
          localSec > 9.4
            ? 'serenity'
            : refuse2 > 0.25
              ? 'stress'
              : refuse1 > 0.2
                ? 'doubt'
                : undefined;
        const imamEmotionInt =
          localSec > 9.4
            ? 0.48 * smoothStep(localSec, 9.4, 10.2)
            : refuse2 > 0.25
              ? 0.88 * (1 - smoothStep(localSec, 7.85, 8.6))
              : 0.78 * (1 - smoothStep(localSec, 5.3, 5.7));

        // 2. Encouraging Front-Row Worshipper (clearly separated at x=622 -> 574, gesturing toward Mihrab!)
        const usherWalk = computeWalkLocomotion({
          localSec,
          startSec: 7.45,
          endSec: 8.65,
          fromX: 622,
          toX: 574,
          scale: 1.82,
          bobPercent: 0.032,
          restPose: V3_POSES.qiyamPrayer,
        });
        const calmStandPose: V3Pose = {
          ...V3_POSES.qiyamPrayer,
          torsoLean: 1,
          headTilt: 0,
          lShoulder: 10,
          lElbow: 28,
          rShoulder: 14,
          rElbow: 36,
          lHandGesture: 'relaxed',
          rHandGesture: 'relaxed',
        };
        const urgePose: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: 9,
          headTilt: -2,
          rShoulder: 74,
          rElbow: 26,
          lShoulder: 36,
          lElbow: 48,
          rHandGesture: 'beckon',
          lHandGesture: 'openSpread',
        };
        const shoulderGuidePose: V3Pose = {
          ...V3_POSES.comfortHandOnShoulder,
          torsoLean: 8,
          rShoulder: 64,
          rElbow: 32,
          lShoulder: 22,
          lElbow: 44,
          rHandGesture: 'openSpread',
          lHandGesture: 'relaxed',
        };
        const urgeIntensity =
          Math.max(
            insist1 * (1 - smoothStep(localSec, 4.75, 5.2)),
            insist2 * (1 - smoothStep(localSec, 6.4, 6.85)),
            smoothStep(localSec, 7.05, 7.55) * (1 - smoothStep(localSec, 8.85, 9.45))
          );
        const w1PrePose = lerpV3Pose(
          lerpV3Pose(calmStandPose, urgePose, urgeIntensity),
          shoulderGuidePose,
          usherForward * (1 - smoothStep(localSec, 8.6, 9.3))
        );
        const w1Pose = localSec < 7.45
          ? w1PrePose
          : lerpV3Pose(
              lerpV3Pose(usherWalk.pose, shoulderGuidePose, 1 - smoothStep(localSec, 8.45, 9.1)),
              imamYieldPose,
              smoothStep(localSec, 9.1, 10.0)
            );
        const w1Nod = computeHeadNod(localSec, 3.7, { count: 2, durationSec: 0.9, depthDeg: 9 });
        const w1FinalPose = applyMicroActing(w1Pose, w1Nod);

        // 3. Imam Ma'ruf al-Karkhi (Luminous Ivory + Ghutra in Row 1 with serene composed posture!)
        const marufWalk = computeWalkLocomotion({
          localSec,
          startSec: 8.3,
          endSec: 9.95,
          fromX: 774,
          toX: 702,
          scale: 2.02,
          bobPercent: 0.032,
          restPose: imamYieldPose,
        });
        const marufWaitPose: V3Pose = {
          ...V3_POSES.qiyamPrayer,
          torsoLean: 1,
          headTilt: -2,
          lShoulder: 10,
          lElbow: 26,
          rShoulder: 16,
          rElbow: 78,
          lHandGesture: 'relaxed',
          rHandGesture: 'heartRest',
        };
        const marufPose =
          localSec < 8.3
            ? marufWaitPose
            : lerpV3Pose(marufWalk.pose, imamYieldPose, smoothStep(localSec, 9.75, 10.45));

        // 4. Depth Congregation Row 2 (3 neatly staggered worshippers with clean tucked-in arms — ZERO arm tangle!)
        const row2Align = smoothStep(localSec, 8.9, 10.1);
        const row2NodPose: V3Pose = {
          ...calmStandPose,
          torsoLean: 5,
          headTilt: 4,
          rShoulder: 36,
          rElbow: 48,
          rHandGesture: 'openSpread',
        };
        const row2BasePose = lerpV3Pose(
          lerpV3Pose(calmStandPose, row2NodPose, urgeIntensity * 0.65),
          imamYieldPose,
          row2Align
        );

        // Camera: Wide Grand Mosque Hall establishing -> lively gentle push-in + playful beat punch-ins
        const pushIn = smoothStep(localSec, 0.2, 10.5);
        const punchInsist1 = computeQuickPunchIn(localSec, {
          atSec: 3.95,
          zoomBoost: 0.06,
          panX: 16,
          panY: -18,
          attackSec: 0.14,
          holdSec: 0.45,
          releaseSec: 0.85,
          vignetteBoost: 0.08,
          microShakePx: 1.3,
        });
        const punchRefuse = computeQuickPunchIn(localSec, {
          atSec: 6.65,
          zoomBoost: 0.08,
          panX: 34,
          panY: -22,
          attackSec: 0.12,
          holdSec: 0.55,
          releaseSec: 0.9,
          vignetteBoost: 0.11,
          microShakePx: 1.8,
        });
        const punchMihrab = computeQuickPunchIn(localSec, {
          atSec: 9.25,
          zoomBoost: 0.07,
          panX: 28,
          panY: -14,
          attackSec: 0.2,
          holdSec: 0.65,
          releaseSec: 1.0,
          vignetteBoost: 0.09,
          microShakePx: 1.0,
        });

        return {
          camera: {
            zoom: 1.02 + pushIn * 0.12 + punchInsist1.zoomDelta + punchRefuse.zoomDelta + punchMihrab.zoomDelta,
            panX: -6 + pushIn * 14 + punchInsist1.panXDelta + punchRefuse.panXDelta + punchMihrab.panXDelta,
            panY: -62 - pushIn * 36 + punchInsist1.panYDelta + punchRefuse.panYDelta + punchMihrab.panYDelta,
            shakeX: punchInsist1.shakeX + punchRefuse.shakeX + punchMihrab.shakeX,
            shakeY: punchInsist1.shakeY + punchRefuse.shakeY + punchMihrab.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchInsist1.vignetteBoost, punchRefuse.vignetteBoost, punchMihrab.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <GrandMosqueFarSky timeSec={localSec + 5.7} timeOfDay="dhuhr" />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <GrandMosqueHallStage
                floorY={floorY}
                timeSec={localSec + 5.7}
                timeOfDay="dhuhr"
                sunbeamIntensity={1.0}
              />
              <HangingMosqueLanterns timeSec={localSec + 5.7} darkMood={false} />

              {/* ROW 2 — Deeper Congregation Worshippers staggered cleanly facing Qibla (RTL) */}
              {[
                { x: 552, preset: TOOL_ALAMAL_PALETTES.worshipperC, delay: 0.0 },
                { x: 698, preset: TOOL_ALAMAL_PALETTES.worshipperB, delay: 0.35 },
                { x: 842, preset: TOOL_ALAMAL_PALETTES.worshipperA, delay: 0.7 },
              ].map((w, idx) => (
                <SculptedSilhouette
                  key={idx}
                  {...V10_THOBE_STYLE}
                  {...w.preset}
                  pose={row2BasePose}
                  x={w.x}
                  y={0}
                  groundY={row2Y - 6}
                  scale={1.48}
                  facing={-1}
                  depthHaze={0.28}
                  depthHazeColor="#3A2D22"
                  moodPreset="serenity"
                  lightSide="top"
                  timeSec={localSec + w.delay}
                />
              ))}

              {/* ROW 1.5 — Encouraging Front Worshipper urging & guiding the Imam into the Mihrab */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.worshipperA}
                pose={w1FinalPose}
                x={usherWalk.x}
                y={0}
                groundY={row15Y + 4}
                scale={1.82}
                facing={-1}
                depthHaze={0.08}
                depthHazeColor="#3A2D22"
                moodPreset="comedic"
                emotion={urgeIntensity > 0.35 ? 'earnest' : undefined}
                emotionIntensity={urgeIntensity * 0.85}
                lightSide="top"
                timeSec={localSec + 0.2}
              />

              {/* ROW 1 HERO LEFT — The Reluctant Imam (politely protests to the crowd, then walks RTL onto the Mihrab rug!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.imam}
                pose={imamPose}
                x={imamWalk.x}
                y={0}
                groundY={floorY}
                scale={1.94}
                facing={imamFacing}
                moodPreset="comedic"
                emotion={imamEmotion}
                emotionIntensity={imamEmotionInt}
                lightSide="left"
                timeSec={localSec}
              />

              {/* ROW 1 HERO RIGHT — Imam Ma'ruf al-Karkhi (Luminous Ivory + Ghutra standing serenely in the front row!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.maruf}
                pose={marufPose}
                x={marufWalk.x}
                y={0}
                groundY={floorY}
                scale={2.02}
                facing={-1}
                moodPreset="serenity"
                innerHeartGlow={0.42}
                emotion="serenity"
                emotionIntensity={0.62}
                lightSide="left"
                timeSec={localSec + 0.4}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#091210" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MosqueForegroundColumns dark={false} />
            </svg>
          ),
        };
      }}
    />
  );
};
