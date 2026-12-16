import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeHeadShake,
  computeQuickPunchIn,
  computeStartleRecoil,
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
  ShatteringLongHopeBridge,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (25.27s – 35.00s · 292f):
 * «فقال له معروف: وتظن أنك تحيا إلى الصلاة التي تليها؟! نعوذ بالله من طول الأمل! ... ده طول أمل ده!»
 *
 * CLIMAX — Prophetic Awakening inside the Grand Mosque (`MCU -> lowAngleAwe`):
 *  - The Mosque hall transforms instantaneously into solemn sapphire-gold twilight awe (`twilightAwe`),
 *    with warm brass lanterns burning vividly against deep indigo stone.
 *  - 0.00s–4.25s: Ma'ruf al-Karkhi strides resolutely half a step forward RTL (`x: 682 -> 604`)
 *    with noble **`emotion="indignation"`**, questioning the Imam with piercing gravitas (`dialogueExplain` / `pointingHorizon`)!
 *    The Imam recoils deeply (`startledRecoil` + **`emotion="surprise"`**).
 *  - 4.25s–9.73s: Right on «نعوذ بالله من طول الأمل!» (`4.30s`), the golden mirage arc of assumed future hours
 *    (`ShatteringLongHopeBridge`) SHATTERS & falls under real gravity physics (`computeGravityDrop`), a radiant
 *    `ArchitecturalSkylightShaft` descends from the mosque vault onto Ma'ruf as he raises both palms in refuge
 *    (`aweLookUp` + `duaCup` + **`emotion="awe"`**), while the Imam lowers his head & clutches his chest in contrition
 *    (`heartTouch` + **`emotion="sadness"`**)!
 */
export const Scene04MarufRebukeAwe: React.FC = () => {
  const sceneStartSec = SABEEL_TOOL_ALAMAL_CONFIG.starts.s4 / SABEEL_TOOL_ALAMAL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStartSec}
      getRms={getToolAlamalRmsAtTime}
      moodPreset="awe"
      particleCount={34}
      foregroundDustCount={10}
      particleSpeed={0.76}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1522;
        const row2Y = 1476;

        // Narrative milestones (`sceneStartSec = 25.27s`):
        // 0.0s–4.1s (25.27s–29.37s): "فقال له معروف: وتظن أنك تحيا إلى الصلاة التي تليها؟!"
        // 4.2s–6.9s (29.47s–32.17s): "نعوذ بالله من طول الأمل!" (mirage shatters + dome skylight!)
        // 7.3s–9.7s (32.57s–35.00s): "ده طول أمل ده!" (solemn lingering head shake & contrition)
        const rebukePeak = smoothStep(localSec, 0.9, 1.85);
        const refugeClimax = smoothStep(localSec, 4.1, 4.95);
        const echoBeat = smoothStep(localSec, 7.25, 8.05);

        // 1. Ma'ruf al-Karkhi steps half a stride forward RTL into commanding center-right gravitas
        const marufStep = computeWalkLocomotion({
          localSec,
          startSec: -0.1,
          endSec: 1.35,
          fromX: 688,
          toX: 620,
          scale: 2.06,
          bobPercent: 0.032,
          restPose: V3_POSES.dialogueExplain,
        });

        const marufRebukePose: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: 8,
          spineCurve: 3,
          headTilt: -8,
          rShoulder: 108,
          rElbow: 22,
          lShoulder: 36,
          lElbow: 88,
          rHandGesture: 'indexPoint',
          lHandGesture: 'heartRest',
        };
        const marufRefugePose: V3Pose = {
          ...V3_POSES.aweLookUp,
          torsoLean: -5,
          spineCurve: -4,
          headTilt: -22,
          rShoulder: 118,
          rElbow: 46,
          lShoulder: 108,
          lElbow: 52,
          rHandGesture: 'duaCup',
          lHandGesture: 'duaCup',
        };
        const marufEchoPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 4,
          headTilt: -4,
          rShoulder: 82,
          rElbow: 48,
          lShoulder: 32,
          lElbow: 86,
          rHandGesture: 'openSpread',
          lHandGesture: 'heartRest',
        };

        const m1 = lerpV3Pose(marufStep.pose, marufRebukePose, rebukePeak);
        const m2 = lerpV3Pose(m1, marufRefugePose, refugeClimax);
        const m3 = lerpV3Pose(m2, marufEchoPose, echoBeat);
        const marufEchoShake = computeHeadShake(localSec, 7.35, { cycles: 2, durationSec: 1.05, intensity: 0.65 });
        const marufPose = applyMicroActing(m3, marufEchoShake);

        const marufEmotion: CharacterEmotionKind = refugeClimax > 0.35 ? 'awe' : 'indignation';
        const marufEmotionInt = refugeClimax > 0.35 ? 0.65 + refugeClimax * 0.35 : 0.72 + rebukePeak * 0.28;

        // 2. The Imam on the left (Mihrab rug) jolts in startled shock -> lowers head in humble contrition!
        const imamShockPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -9,
          spineCurve: -5,
          headTilt: -8,
          rShoulder: 62,
          rElbow: 54,
          lShoulder: 46,
          lElbow: 64,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };
        const imamContritionPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 12,
          spineCurve: 10,
          headTilt: 18,
          rShoulder: 44,
          rElbow: 116,
          lShoulder: 30,
          lElbow: 96,
          rHandGesture: 'heartRest',
          lHandGesture: 'relaxed',
        };
        const imamStartle = computeStartleRecoil(localSec, 0.85, 1, { durationSec: 0.78, strength: 0.92 });
        const imamSigh = computeBreathSigh(localSec, 4.7, { durationSec: 1.3, strength: 0.95 });
        const imamPose = applyMicroActing(
          lerpV3Pose(imamShockPose, imamContritionPose, refugeClimax),
          imamStartle,
          imamSigh
        );

        const imamEmotion: CharacterEmotionKind = refugeClimax > 0.45 ? 'sadness' : 'surprise';
        const imamEmotionInt = refugeClimax > 0.45 ? 0.68 + refugeClimax * 0.28 : 0.85;

        // 3. Congregation Row 2 stands humbly with folded hands & bowed heads (clean zero-collision arms!)
        const calmHumbleBase: V3Pose = {
          ...V3_POSES.qiyamPrayer,
          torsoLean: 2,
          headTilt: 3,
          lShoulder: 10,
          lElbow: 30,
          rShoulder: 16,
          rElbow: 68,
          lHandGesture: 'relaxed',
          rHandGesture: 'heartRest',
        };
        const row2HumbledPose = lerpV3Pose(
          calmHumbleBase,
          { ...calmHumbleBase, torsoLean: 9, headTilt: 16, rShoulder: 22, rElbow: 88 },
          refugeClimax * 0.9
        );

        // Camera: Tight intense MCU -> dramatic Low-Angle Awe lift keeping Imam feet strictly inside dual-UI safe zones!
        const aweDrift = smoothStep(localSec, 0.2, 9.2);
        const punchRebuke = computeQuickPunchIn(localSec, {
          atSec: 1.25,
          zoomBoost: 0.06,
          panX: -18,
          panY: -12,
          attackSec: 0.14,
          holdSec: 0.55,
          releaseSec: 0.95,
          vignetteBoost: 0.14,
          microShakePx: 1.9,
        });
        const punchRefuge = computeQuickPunchIn(localSec, {
          atSec: 4.35,
          zoomBoost: 0.09,
          panX: -10,
          panY: -18,
          attackSec: 0.14,
          holdSec: 0.85,
          releaseSec: 1.25,
          vignetteBoost: 0.2,
          microShakePx: 2.3,
        });
        const punchEcho = computeQuickPunchIn(localSec, {
          atSec: 7.45,
          zoomBoost: 0.05,
          panX: -14,
          panY: -12,
          attackSec: 0.18,
          holdSec: 0.6,
          releaseSec: 0.95,
          vignetteBoost: 0.12,
          microShakePx: 1.2,
        });

        const shatterProgress = smoothStep(localSec, 4.15, 5.55);

        return {
          camera: {
            zoom: 1.09 + aweDrift * 0.08 + punchRebuke.zoomDelta + punchRefuge.zoomDelta + punchEcho.zoomDelta,
            panX: -8 + punchRebuke.panXDelta + punchRefuge.panXDelta + punchEcho.panXDelta,
            panY: -78 - aweDrift * 22 + punchRebuke.panYDelta + punchRefuge.panYDelta + punchEcho.panYDelta,
            shakeX: punchRebuke.shakeX + punchRefuge.shakeX + punchEcho.shakeX,
            shakeY: punchRebuke.shakeY + punchRefuge.shakeY + punchEcho.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchRebuke.vignetteBoost, punchRefuge.vignetteBoost, punchEcho.vignetteBoost),
          contrastBoost: 0.05 + refugeClimax * 0.04,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <GrandMosqueFarSky
                timeSec={localSec + 25.27}
                timeOfDay="twilightAwe"
                aweGlow={refugeClimax}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <GrandMosqueHallStage
                floorY={floorY}
                timeSec={localSec + 25.27}
                timeOfDay="twilightAwe"
                sunbeamIntensity={0.65}
              />

              {/* Sacred Golden Dome Skylight Shaft descending straight onto Ma'ruf during "نعوذ بالله من طول الأمل!" */}
              <ArchitecturalSkylightShaft
                x={marufStep.x}
                topY={-40}
                floorY={floorY + 20}
                topWidth={145 + refugeClimax * 75}
                bottomWidth={390 + refugeClimax * 130}
                lightColor="#FFE5A2"
                openProgress={0.28 + refugeClimax * 0.72}
                timeSec={localSec}
              />

              <HangingMosqueLanterns
                timeSec={localSec + 25.27}
                darkMood={true}
                lanterns={[
                  { x: 268, dropY: 360, scale: 0.86 },
                  { x: 838, dropY: 360, scale: 0.86 },
                ]}
              />

              {/* Parable: Mirage Bridge of "Long Hope" fracturing & crumbling under true gravity! */}
              <ShatteringLongHopeBridge
                cx={528}
                cy={650}
                floorY={floorY}
                shatter={shatterProgress}
                localSec={localSec}
                shatterStartSec={4.2}
              />

              {/* Humbled Congregation Rows behind Ma'ruf */}
              {[
                { x: 758, preset: TOOL_ALAMAL_PALETTES.worshipperA },
                { x: 866, preset: TOOL_ALAMAL_PALETTES.worshipperB },
              ].map((w, idx) => (
                <SculptedSilhouette
                  key={idx}
                  {...V10_THOBE_STYLE}
                  {...w.preset}
                  pose={row2HumbledPose}
                  x={w.x}
                  y={0}
                  groundY={row2Y}
                  scale={1.58}
                  facing={-1}
                  depthHaze={0.3}
                  depthHazeColor="#121A2B"
                  moodPreset="awe"
                  lightSide="left"
                  timeSec={localSec + idx * 0.35}
                />
              ))}

              {/* LEFT HERO — The Imam recoiling in stunned awe -> bowed contrition (cleanly inside x >= 176!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.imam}
                pose={imamPose}
                x={350}
                y={0}
                groundY={floorY}
                scale={1.96}
                facing={1}
                moodPreset={refugeClimax > 0.45 ? 'sorrow' : 'awe'}
                emotion={imamEmotion}
                emotionIntensity={imamEmotionInt}
                tremor={refugeClimax > 0.45 ? 0.18 : 0.34}
                lightSide="right"
                timeSec={localSec}
              />

              {/* RIGHT HERO — Imam Ma'ruf al-Karkhi delivering the immortal rebuke & raising palms in refuge */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.maruf}
                pose={marufPose}
                x={marufStep.x}
                y={0}
                groundY={floorY}
                scale={2.06}
                facing={-1}
                moodPreset="awe"
                innerHeartGlow={0.62 + refugeClimax * 0.38}
                emotion={marufEmotion}
                emotionIntensity={marufEmotionInt}
                lightSide="top"
                timeSec={localSec + 0.25}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#060B14" />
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
