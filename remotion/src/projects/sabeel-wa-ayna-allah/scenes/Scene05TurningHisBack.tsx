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
  ShepherdWoodenStaff,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 5 (40.20s – 49.87s · 290f):
 * «قال: فولّى الغلام... راح عمل إيه لما قال له كده؟ راح مدّيله ضهره! «إيه الكلام ده كده؟» كأنه عايز يقول كده: «بتكلّمني أنا كده؟»»
 *
 * Climactic Expressive Acting Showpiece (`anger` -> noble `indignation` + Ibn Umar `surprise`):
 *  - 0.00s–1.80s: Shepherd abruptly turns his entire back on Ibn Umar (`computeSmoothPivot` 1 -> -1) with blazing `anger`!
 *  - 1.80s–5.20s: Takes firm defiant steps RTL away while thrusting a rejecting `palmStop` backward ("راح مدّيله ضهره! إيه الكلام ده كده؟").
 *  - 5.20s–9.67s: Freezes proudly with sharp over-the-shoulder `headYaw` glance ("بتكلّمني أنا كده؟!") glowing with noble `indignation`,
 *    while Abdullah ibn Umar recoils in stunned admiration (`surprise`)!
 */
export const Scene05TurningHisBack: React.FC = () => {
  const sceneStartSec = SABEEL_WA_AYNA_ALLAH_CONFIG.starts.s5 / SABEEL_WA_AYNA_ALLAH_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelWaAynaAllahRmsAtTime}
      moodPreset="awe"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.9}
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const ibnScale = 2.02;
        const boyScale = 1.94;

        // 1. Crisp Anti-Teleport Physical Turn-Away Pivot (facing +1 -> facing -1, turning his back completely!)
        const pivot = computeSmoothPivot(localSec, 0.35, 1.25, 1, -1);

        // 2. Defiant RTL stride away after giving his back ("راح مدّيله ضهره!")
        const boyWalkAway = computeWalkLocomotion({
          localSec,
          startSec: 1.35,
          endSec: 4.35,
          fromX: 465,
          toX: 368,
          scale: boyScale,
          bobPercent: 0.036,
          restPose: V3_POSES.idle,
        });

        const gaveBack = smoothStep(localSec, 0.7, 1.55); // "راح مدّيله ضهره!"
        const whatTalk = smoothStep(localSec, 3.2, 4.1); // ~43.5s "إيه الكلام ده كده؟"
        const talkingToMe = smoothStep(localSec, 6.2, 7.15); // ~46.5s "بتكلّمني أنا كده؟"

        // Shepherd Boy Poses: Sharp back-turning wave -> righteous angry dismissal -> proud over-shoulder indignation!
        const boyDismissBackPose: V3Pose = {
          ...V3_POSES.dismissiveWave,
          torsoLean: 8,
          spineCurve: 4,
          headTilt: -6,
          headYaw: 0.25,
          lShoulder: -48,
          lElbow: 36,
          rShoulder: 28,
          rElbow: 64,
          lHandGesture: 'palmStop',
          rHandGesture: 'fist',
        };
        const boyProudIndignantPose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -4,
          spineCurve: -2,
          headTilt: -8,
          headYaw: 0.76, // Crisp over-the-shoulder glance back right at Ibn Umar ("بتكلّمني أنا كده؟!")
          lShoulder: -24,
          lElbow: 28,
          rShoulder: 34,
          rElbow: 108,
          lHandGesture: 'palmStop',
          rHandGesture: 'heartRest',
        };

        const b1 = lerpV3Pose(boyWalkAway.pose, boyDismissBackPose, gaveBack * (1 - boyWalkAway.walkBlend * 0.65));
        const b2 = lerpV3Pose(b1, boyProudIndignantPose, talkingToMe);
        const boyShake = computeHeadShake(localSec, 3.35, { cycles: 2, durationSec: 0.95, intensity: 0.65 });
        const boyPose = applyMicroActing(b2, boyShake);

        // Ibn Umar: Steps back slightly in startled recognition & admiration (`surprise`!)
        const ibnRecoil = computeStartleRecoil(localSec, 2.2, -1, { durationSec: 1.4, strength: 0.85 });
        const ibnStunnedPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -7,
          headTilt: -6,
          lShoulder: 26,
          lElbow: 74,
          rShoulder: 42,
          rElbow: 76,
          lHandGesture: 'openSpread',
          rHandGesture: 'openSpread',
        };
        const ibnPose = applyMicroActing(
          lerpV3Pose(V3_POSES.dialogueListen, ibnStunnedPose, smoothStep(localSec, 2.0, 3.1)),
          ibnRecoil
        );
        const ibnX = 678 + smoothStep(localSec, 2.1, 3.6) * 14 + (ibnRecoil.xOffsetPx ?? 0);

        // Official v10.2 Expressive Emotions:
        // Boy: Blazing righteous `anger` on turning back (0.5s–5.8s) -> Dignified `indignation` (5.8s–9.67s)
        const boyEmotion: CharacterEmotionKind = talkingToMe > 0.35 ? 'indignation' : 'anger';
        const boyEmotionInt =
          talkingToMe > 0.35
            ? 0.75 + talkingToMe * 0.25
            : 0.72 + gaveBack * 0.28;
        const ibnSurpriseInt = smoothStep(localSec, 2.15, 3.0) * (1 - smoothStep(localSec, 8.6, 9.5)) * 0.92;

        const tensionHeat = 0.72 - talkingToMe * 0.24;

        // Camera: Energetic dramatic MCU with punch-ins on "مدّيله ضهره!", "إيه الكلام ده كده؟", & "بتكلّمني أنا كده؟"
        const slowZoom = smoothStep(localSec, 0, 9.4);
        const turnPunch = computeQuickPunchIn(localSec, {
          atSec: 2.0,
          zoomBoost: 0.1,
          panX: 12,
          panY: -28,
          attackSec: 0.12,
          holdSec: 0.65,
          releaseSec: 1.15,
          vignetteBoost: 0.22,
          microShakePx: 4.4,
        });
        const talkPunch = computeQuickPunchIn(localSec, {
          atSec: 3.45,
          zoomBoost: 0.09,
          panX: 16,
          panY: -32,
          attackSec: 0.12,
          holdSec: 0.62,
          releaseSec: 1.0,
          vignetteBoost: 0.2,
          microShakePx: 4.0,
        });
        const mePunch = computeQuickPunchIn(localSec, {
          atSec: 7.4,
          zoomBoost: 0.11,
          panX: 18,
          panY: -38,
          attackSec: 0.12,
          holdSec: 0.85,
          releaseSec: 1.2,
          vignetteBoost: 0.24,
          microShakePx: 3.4,
        });

        const boyX = localSec < 1.35 ? 465 : boyWalkAway.x;

        return {
          camera: {
            zoom: 1.14 + slowZoom * 0.1 + turnPunch.zoomDelta + talkPunch.zoomDelta + mePunch.zoomDelta,
            panX: -4 + slowZoom * 10 + turnPunch.panXDelta + talkPunch.panXDelta + mePunch.panXDelta,
            panY: -124 - slowZoom * 34 + turnPunch.panYDelta + talkPunch.panYDelta + mePunch.panYDelta,
            shakeX: turnPunch.shakeX + talkPunch.shakeX + mePunch.shakeX,
            shakeY: turnPunch.shakeY + talkPunch.shakeY + mePunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(turnPunch.vignetteBoost, talkPunch.vignetteBoost, mePunch.vignetteBoost),
          contrastBoost: 0.05 + tensionHeat * 0.08,
          moodTint: `rgba(150, 44, 34, ${(tensionHeat * 0.16).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureFarSky
                timeSec={localSec + 40.2}
                timeOfDay="emberDusk"
                tensionHeat={tensionHeat}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureStage
                floorY={floorY}
                timeSec={localSec + 40.2}
                timeOfDay="emberDusk"
                tensionHeat={tensionHeat}
                acaciaSide="right"
                showSandstoneRidge={true}
              />

              {/* Shepherd's wooden staff planted beside him as he strides away */}
              <ShepherdWoodenStaff
                x={boyX - 42}
                bottomY={floorY - 4}
                height={306}
                tiltDeg={6}
              />

              {/* Shepherd Boy: Abruptly turns back (RTL) with blazing `anger` -> proud `indignation`! */}
              <g
                transform={`translate(${boyX.toFixed(1)}, 0) scale(${pivot.turnScaleX.toFixed(3)}, 1) translate(${(-boyX).toFixed(1)}, 0)`}
              >
                <SculptedSilhouette
                  {...V10_THOBE_STYLE}
                  thobePreset={AYNA_ALLAH_PALETTES.shepherd.thobePreset}
                  hairColor={AYNA_ALLAH_PALETTES.shepherd.hairColor}
                  moodPreset="awe"
                  pose={boyPose}
                  x={boyX}
                  y={floorY - boyWalkAway.bobOffsetPx}
                  groundY={floorY}
                  scale={boyScale}
                  facing={pivot.facing}
                  headYaw={talkingToMe > 0.2 ? 0.74 * talkingToMe : pivot.headYaw}
                  emotion={boyEmotion}
                  emotionIntensity={boyEmotionInt}
                  tremor={whatTalk * 0.45 + (1 - talkingToMe) * 0.55}
                  timeSec={localSec + 40.2}
                />
              </g>

              {/* Abdullah ibn Umar (Right): Stunned admiration (`surprise`!) */}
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
                emotion="surprise"
                emotionIntensity={ibnSurpriseInt}
                timeSec={localSec + 40.2}
              />

              <SubtleBottomGroundingFade floorY={floorY + 16} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertForegroundFraming color="#180D0B" accentColor="#C76A48" opacity={0.8} />
            </svg>
          ),
        };
      }}
    />
  );
};
