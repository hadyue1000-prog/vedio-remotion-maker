import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadShake,
  computeQuickPunchIn,
  computeSmoothPivot,
  computeStartleRecoil,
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
  MosquePrayerSunArc,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (16.20s – 25.60s · 282f):
 * «فراح قال لهم إيه؟ بصّ لهم كده، وقال لهم: طيب، أصلي لكم هذه الصلاة ولا أصلي التي تليها!
 *  أصلي بكم الظهر بس محدش يقول لي بقى العصر لو سمحتم!»
 *
 * Imam's Pivot & The Dhuhr-vs-Asr Sun-Arc Visual Parable (`mediumTwoShot -> MCU`):
 *  - 0.00s–2.10s: Standing on the Mihrab rug (left), the Imam smoothly pivots (`computeSmoothPivot`: `-1 -> +1`)
 *    to face Ma'ruf al-Karkhi & the congregation rows behind him ("بصّ لهم كده")!
 *  - 2.10s–5.80s: He lifts one finger ("هذه الصلاة") then gestures a firm stopping palm ("ولا أصلي التي تليها")
 *    as the golden `MosquePrayerSunArc` illuminates in the upper mosque vault!
 *  - 5.80s–9.40s: Afternoon amber rays lengthen (`asrShift`); he points warmly to the Noon Dhuhr Sun (right)
 *    and waves away the declining Asr Sun (left) — while **Ma'ruf al-Karkhi** recoils in stunned disbelief
 *    (`computeStartleRecoil` + **`emotion="surprise"`**) right before Scene 4's dramatic punch-zoom!
 */
export const Scene03ImamDhuhrCondition: React.FC = () => {
  const sceneStartSec = SABEEL_TOOL_ALAMAL_CONFIG.starts.s3 / SABEEL_TOOL_ALAMAL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStartSec}
      getRms={getToolAlamalRmsAtTime}
      moodPreset="neutral"
      particleCount={22}
      foregroundDustCount={8}
      particleSpeed={0.68}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1522;
        const row2Y = 1476;

        // Smooth anti-teleport pivot: Imam turns from Mihrab (`-1`) around to face congregation (`+1`) on "بصّ لهم كده!"
        const pivot = computeSmoothPivot(localSec, 0.55, 1.05, -1, 1);

        // Narrative phases synced to exact audio seconds (`sceneStartSec = 16.20s`):
        // 2.2s (18.4s): "طيب أصلي لكم هذه الصلاة" -> indexPoint up-right toward Dhuhr Sun
        // 4.1s (20.3s): "ولا أصلي التي تليها!" -> firm palmStop + headShake
        // 5.9s (22.1s): "أصلي بكم الظهر" -> points warmly to Dhuhr Sun
        // 7.1s (23.3s): "بس محدش يقول لي بقى العصر لو سمحتم!" -> dismissiveWave + pushes Asr Sun away
        // 8.0s (24.2s): Ma'ruf al-Karkhi reacts with stunned `surprise`!
        const explainThisPrayer = smoothStep(localSec, 2.0, 2.7);
        const denyNextPrayer = smoothStep(localSec, 3.95, 4.55);
        const pointDhuhr = smoothStep(localSec, 5.75, 6.25) * (1 - smoothStep(localSec, 6.85, 7.25));
        const rejectAsr = smoothStep(localSec, 6.95, 7.55);
        const marufShock = smoothStep(localSec, 7.85, 8.45);

        const sunArcReveal = smoothStep(localSec, 2.2, 3.15);
        const dhuhrGlow = Math.max(explainThisPrayer * (1 - denyNextPrayer * 0.4), pointDhuhr);
        const asrCrossOut = Math.max(denyNextPrayer * 0.55, rejectAsr);

        // Imam Poses
        const imamOneFingerPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 5,
          headTilt: -6,
          rShoulder: 108,
          rElbow: 36,
          lShoulder: 20,
          lElbow: 52,
          rHandGesture: 'indexPoint',
          lHandGesture: 'relaxed',
        };
        const imamConditionStopPose: V3Pose = {
          ...V3_POSES.dismissiveWave,
          torsoLean: -4,
          headTilt: -2,
          rShoulder: 82,
          rElbow: 34,
          lShoulder: 56,
          lElbow: 46,
          rHandGesture: 'palmStop',
          lHandGesture: 'openSpread',
        };

        const p1 = lerpV3Pose(V3_POSES.idle, imamOneFingerPose, explainThisPrayer);
        const p2 = lerpV3Pose(p1, imamConditionStopPose, Math.max(denyNextPrayer * (1 - pointDhuhr), rejectAsr));
        const imamShake1 = computeHeadShake(localSec, 4.05, { cycles: 2, durationSec: 0.85, intensity: 0.7 });
        const imamShake2 = computeHeadShake(localSec, 7.1, { cycles: 2, durationSec: 0.95, intensity: 0.85 });
        const imamPose = applyMicroActing(p2, { headYawDelta: pivot.headYaw }, imamShake1, imamShake2);

        const imamEmotion: CharacterEmotionKind = rejectAsr > 0.35 ? 'doubt' : 'earnest';
        const imamEmotionInt = smoothStep(localSec, 2.3, 3.0) * 0.82;

        // Ma'ruf al-Karkhi Poses: Attentive calm listening -> sudden stunned recoil (`surprise`)!
        const marufListenPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: 2,
          headTilt: -2,
          lShoulder: 18,
          lElbow: 64,
          rShoulder: 28,
          rElbow: 74,
          lHandGesture: 'heartRest',
          rHandGesture: 'chinReflect',
        };
        const marufRecoilPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -7,
          spineCurve: -4,
          headTilt: -9,
          rShoulder: 58,
          rElbow: 62,
          lShoulder: 36,
          lElbow: 86,
          rHandGesture: 'openSpread',
          lHandGesture: 'heartRest',
        };
        const marufStartle = computeStartleRecoil(localSec, 7.9, -1, { durationSec: 0.72, strength: 0.85 });
        const marufPose = applyMicroActing(lerpV3Pose(marufListenPose, marufRecoilPose, marufShock), marufStartle);

        const marufEmotion: CharacterEmotionKind = marufShock > 0.25 ? 'surprise' : 'serenity';
        const marufEmotionInt = marufShock > 0.25 ? 0.5 + marufShock * 0.5 : 0.52 * (1 - marufShock);

        // Congregation Row 2 stands respectfully behind Ma'ruf with calm folded hands (clean unobstructed gap between Imam & Ma'ruf!)
        const calmRow2Pose: V3Pose = {
          ...V3_POSES.qiyamPrayer,
          torsoLean: 1,
          headTilt: 1,
          lShoulder: 10,
          lElbow: 30,
          rShoulder: 14,
          rElbow: 64,
          lHandGesture: 'relaxed',
          rHandGesture: 'heartRest',
        };
        const row2Pose = lerpV3Pose(
          calmRow2Pose,
          { ...calmRow2Pose, torsoLean: -3, headTilt: -5 },
          marufShock * 0.7
        );

        // Camera: Medium Two-Shot -> progressive MCU tightening keeping BOTH feet & Mihrab rug strictly inside bottomSafeY (`y <= 1580`)!
        const slowTighten = smoothStep(localSec, 0.2, 9.0);
        const punchDeny = computeQuickPunchIn(localSec, {
          atSec: 4.15,
          zoomBoost: 0.06,
          panX: 22,
          panY: -12,
          attackSec: 0.14,
          holdSec: 0.52,
          releaseSec: 0.9,
          vignetteBoost: 0.12,
          microShakePx: 1.5,
        });
        const punchAsr = computeQuickPunchIn(localSec, {
          atSec: 7.25,
          zoomBoost: 0.07,
          panX: 14,
          panY: -14,
          attackSec: 0.14,
          holdSec: 0.55,
          releaseSec: 0.85,
          vignetteBoost: 0.14,
          microShakePx: 1.8,
        });
        const punchShock = computeQuickPunchIn(localSec, {
          atSec: 8.25,
          zoomBoost: 0.08,
          panX: -36,
          panY: -14,
          attackSec: 0.12,
          holdSec: 0.65,
          releaseSec: 0.8,
          vignetteBoost: 0.18,
          microShakePx: 2.0,
        });

        const imamX = 336;
        const marufX = 678;

        return {
          camera: {
            zoom: 1.08 + slowTighten * 0.1 + punchDeny.zoomDelta + punchAsr.zoomDelta + punchShock.zoomDelta,
            panX: 8 - slowTighten * 14 + punchDeny.panXDelta + punchAsr.panXDelta + punchShock.panXDelta,
            panY: -72 - slowTighten * 24 + punchDeny.panYDelta + punchAsr.panYDelta + punchShock.panYDelta,
            shakeX: punchDeny.shakeX + punchAsr.shakeX + punchShock.shakeX,
            shakeY: punchDeny.shakeY + punchAsr.shakeY + punchShock.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchDeny.vignetteBoost, punchAsr.vignetteBoost, punchShock.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <GrandMosqueFarSky
                timeSec={localSec + 16.2}
                timeOfDay={localSec > 5.4 ? 'asrShift' : 'dhuhr'}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <GrandMosqueHallStage
                floorY={floorY}
                timeSec={localSec + 16.2}
                timeOfDay={localSec > 5.4 ? 'asrShift' : 'dhuhr'}
                sunbeamIntensity={0.95}
              />
              <HangingMosqueLanterns
                timeSec={localSec + 16.2}
                darkMood={false}
                lanterns={[
                  { x: 268, dropY: 360, scale: 0.84 },
                  { x: 836, dropY: 365, scale: 0.84 },
                ]}
              />

              {/* Visual Parable in Upper Mosque Vault: Radiant Dhuhr Noon Sun (Right) vs Rejected Asr Sun (Left) */}
              <MosquePrayerSunArc
                cx={542}
                cy={672}
                reveal={sunArcReveal}
                dhuhrHighlight={dhuhrGlow}
                asrReject={asrCrossOut}
                timeSec={localSec}
              />

              {/* Background Congregation Rows standing cleanly behind Ma'ruf */}
              {[
                { x: 604, preset: TOOL_ALAMAL_PALETTES.worshipperA },
                { x: 774, preset: TOOL_ALAMAL_PALETTES.worshipperB },
                { x: 868, preset: TOOL_ALAMAL_PALETTES.worshipperC },
              ].map((w, idx) => (
                <SculptedSilhouette
                  key={idx}
                  {...V10_THOBE_STYLE}
                  {...w.preset}
                  pose={row2Pose}
                  x={w.x}
                  y={0}
                  groundY={row2Y - 4}
                  scale={1.52}
                  facing={-1}
                  depthHaze={0.28}
                  depthHazeColor="#3A2D22"
                  moodPreset="neutral"
                  lightSide="top"
                  timeSec={localSec + idx * 0.3}
                />
              ))}

              {/* LEFT HERO — Imam inside the Mihrab pivoting cleanly (`turnScaleX`) to set his condition */}
              <g transform={`translate(${imamX}, 0) scale(${pivot.turnScaleX.toFixed(3)}, 1) translate(${-imamX}, 0)`}>
                <SculptedSilhouette
                  {...V10_THOBE_STYLE}
                  {...TOOL_ALAMAL_PALETTES.imam}
                  pose={imamPose}
                  x={imamX}
                  y={0}
                  groundY={floorY}
                  scale={1.98}
                  facing={pivot.facing}
                  moodPreset="neutral"
                  emotion={imamEmotion}
                  emotionIntensity={imamEmotionInt}
                  lightSide="right"
                  timeSec={localSec}
                />
              </g>

              {/* RIGHT HERO — Ma'ruf al-Karkhi reacting with stunned `surprise` to the Imam's condition! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.maruf}
                pose={marufPose}
                x={marufX}
                y={0}
                groundY={floorY}
                scale={2.04}
                facing={-1}
                moodPreset={marufShock > 0.35 ? 'awe' : 'serenity'}
                innerHeartGlow={0.48 + marufShock * 0.25}
                emotion={marufEmotion}
                emotionIntensity={marufEmotionInt}
                lightSide="left"
                timeSec={localSec + 0.3}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0A1311" />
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
