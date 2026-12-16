import React from 'react';
import {
  CelestialHourglass,
  CinemaCameraShell,
  LivingPulsingHeart,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  type CharacterEmotionKind,
  type HeartEmotionalState,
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
  SanctuaryNicheFarSky,
  SanctuaryNicheStage,
} from '../components/SceneBackdrops';
import {
  DuskHeartCorruptionCloud,
  HangingMosqueLanterns,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 6.17s · 185f):
 * «بعض السلف بيقول: لو ذهب ذكر الموت عني ساعة — ساعة يعني لحظة يعني — فسد قلبي!»
 *
 * Frame-0 Immediate Visual Hook (`startSec < 0` active motion):
 *  - Inside a quiet Baghdad mosque sanctuary niche, a glowing Celestial Hourglass (remembrance of mortality)
 *    flows steadily beside a radiant `LivingPulsingHeart`, keeping the worshipper's heart illuminated (`serenity`).
 *  - At `2.9s` ("ساعة يعني لحظة يعني"), the Hourglass dims & recedes for a fleeting moment!
 *  - At `4.1s` ("فسد قلبي!"), dark heedlessness clouds (`DuskHeartCorruptionCloud`) rush in over the heart,
 *    turning it `wounded` as the worshipper clutches his chest (`heartTouch` + `emotion="stress" -> "sadness"`)!
 */
export const Scene01HeartAndHourglass: React.FC = () => {
  const sceneStartSec = SABEEL_TOOL_ALAMAL_CONFIG.starts.s1 / SABEEL_TOOL_ALAMAL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={sceneStartSec}
      getRms={getToolAlamalRmsAtTime}
      moodPreset="awe"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.72}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1522;
        const heroScale = 2.04;

        // Instant Frame-0 live motion: hourglass actively flowing from t=-0.25s
        const sandProgress = Math.min(0.88, 0.28 + Math.max(0, localSec + 0.25) * 0.1);

        // Narrative phases synced to audio:
        // 0.0s–2.9s: Illuminated living heart watched beside flowing hourglass
        // 2.9s–4.1s: Hourglass fades momentarily ("ذهب ذكر الموت عني ساعة — لحظة")
        // 4.1s–5.7s: Dark mist encroaches & heart dims ("فسد قلبي!")
        const hourglassFade = smoothStep(localSec, 2.75, 3.85);
        const corruption = smoothStep(localSec, 3.95, 4.95);
        const recoverySpark = smoothStep(localSec, 5.45, 6.05);
        const effectiveDark = corruption * (1 - recoverySpark * 0.45);

        const heartState: HeartEmotionalState =
          corruption > 0.42 ? 'wounded' : hourglassFade > 0.45 ? 'anxious' : 'illuminated';

        // Expressive faceless body language: serene contemplation -> alarmed chest-clutch on "فسد قلبي!"
        const serenePose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -2,
          headTilt: -8,
          rShoulder: 36,
          rElbow: 94,
          lShoulder: 22,
          lElbow: 52,
          rHandGesture: 'heartRest',
          lHandGesture: 'openSpread',
        };
        const dreadPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 12,
          spineCurve: 10,
          headTilt: 14,
          rShoulder: 46,
          rElbow: 118,
          lShoulder: 34,
          lElbow: 108,
          rHandGesture: 'heartRest',
          lHandGesture: 'heartRest',
        };

        const recoil = computeStartleRecoil(localSec, 4.15, -1, {
          durationSec: 0.72,
          strength: 0.75,
        });
        const sigh = computeBreathSigh(localSec, 4.75, { durationSec: 1.15, strength: 0.9 });
        const blendedPose = lerpV3Pose(serenePose, dreadPose, corruption);
        const heroPose = applyMicroActing(blendedPose, recoil, sigh);

        const heroEmotion: CharacterEmotionKind =
          corruption > 0.35 ? 'sadness' : hourglassFade > 0.35 ? 'stress' : 'serenity';
        const heroEmotionInt =
          corruption > 0.35
            ? 0.65 + corruption * 0.35
            : hourglassFade > 0.35
              ? 0.45 + hourglassFade * 0.45
              : 0.68;

        // Continuous slow push-in + dramatic Quick Punch-In right on "فسد قلبي!" (4.45s)
        const slowZoom = smoothStep(localSec, 0, 5.9);
        const punchMoment = computeQuickPunchIn(localSec, {
          atSec: 3.35,
          zoomBoost: 0.06,
          panX: 16,
          panY: -12,
          attackSec: 0.16,
          holdSec: 0.35,
          releaseSec: 0.6,
          vignetteBoost: 0.1,
          microShakePx: 1.4,
        });
        const punchCorrupt = computeQuickPunchIn(localSec, {
          atSec: 4.45,
          zoomBoost: 0.13,
          panX: -12,
          panY: -28,
          attackSec: 0.14,
          holdSec: 0.68,
          releaseSec: 0.9,
          vignetteBoost: 0.24,
          microShakePx: 2.8,
        });

        const heartCx = 412;
        const heartCy = 762;

        return {
          camera: {
            zoom: 1.05 + slowZoom * 0.11 + punchMoment.zoomDelta + punchCorrupt.zoomDelta,
            panX: 8 - slowZoom * 14 + punchMoment.panXDelta + punchCorrupt.panXDelta,
            panY: -54 - slowZoom * 34 + punchMoment.panYDelta + punchCorrupt.panYDelta,
            shakeX: punchMoment.shakeX + punchCorrupt.shakeX,
            shakeY: punchMoment.shakeY + punchCorrupt.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchMoment.vignetteBoost, punchCorrupt.vignetteBoost) + effectiveDark * 0.14,
          contrastBoost: effectiveDark * 0.06,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SanctuaryNicheFarSky timeSec={localSec} darkness={effectiveDark} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SanctuaryNicheStage floorY={floorY} timeSec={localSec} darkness={effectiveDark} />
              <HangingMosqueLanterns
                timeSec={localSec}
                darkMood={effectiveDark > 0.35}
                lanterns={[
                  { x: 325, dropY: 395, scale: 0.84 },
                  { x: 755, dropY: 395, scale: 0.84 },
                ]}
              />

              {/* Celestial Hourglass (Remembrance of Death) — dims & drifts away at "ساعة — لحظة" */}
              <g
                opacity={Math.max(0.14, 1 - hourglassFade * 0.84 + recoverySpark * 0.45)}
                transform={`translate(${(hourglassFade * 24).toFixed(1)}, ${(-hourglassFade * 18).toFixed(1)})`}
              >
                <CelestialHourglass
                  x={692}
                  y={648}
                  scale={0.68}
                  sandProgress={sandProgress}
                  glowColor={effectiveDark > 0.4 ? '#8A7B8C' : '#FFE49C'}
                  timeSec={localSec}
                />
              </g>

              {/* Living Pulsing Heart linked visibly to the hourglass */}
              <LivingPulsingHeart
                x={heartCx}
                y={heartCy}
                scale={0.8}
                state={heartState}
                vitality={1 - effectiveDark * 0.85}
                showVitalWave={true}
                timeSec={localSec}
              />

              {/* Encroaching dark mist on "فسد قلبي!" */}
              <DuskHeartCorruptionCloud
                cx={heartCx}
                cy={heartCy}
                corruption={effectiveDark}
                timeSec={localSec}
              />

              {/* Hero Scholar standing grounded on the sanctuary carpet (`floorY = 1522 <= 1580`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.maruf}
                pose={heroPose}
                x={608}
                y={0}
                groundY={floorY}
                scale={heroScale}
                facing={-1}
                headYaw={-0.25 + hourglassFade * 0.4 - corruption * 0.35}
                moodPreset={effectiveDark > 0.4 ? 'sorrow' : 'serenity'}
                innerHeartGlow={Math.max(0.05, 0.72 * (1 - effectiveDark * 0.9))}
                emotion={heroEmotion}
                emotionIntensity={heroEmotionInt}
                tremor={corruption * 0.42}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#090D10" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MosqueForegroundColumns dark={effectiveDark > 0.4} />
            </svg>
          ),
        };
      }}
    />
  );
};
