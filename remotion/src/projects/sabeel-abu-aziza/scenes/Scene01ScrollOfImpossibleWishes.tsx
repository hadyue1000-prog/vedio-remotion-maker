import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  AZIZA_PALETTES,
  SABEEL_ABU_AZIZA_CONFIG,
  V10_THOBE_STYLE,
  getAbuAzizaRmsAtTime,
} from '../config';
import {
  StorybookForegroundPiers,
  StudyCourtyardFarSky,
  StudyCourtyardStage,
} from '../components/SceneBackdrops';
import {
  FlyingScrollEnvelope,
  SubtleBottomGroundingFade,
  WishDreamBubbles,
  WritingDeskWithEndlessScroll,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 13.13s · 394f):
 *  - 0.00s–3.60s: «ومن الطرافة واحد بعت لشيخ.. زي برده الإخوة كده..»
 *  - 3.60s–7.80s: «قال له عايز واحدة حلوة جداً وثرية جداً..»
 *  - 7.80s–13.13s: «فلما الشيخ قرأ الكلام ده عمله في بيت شعر كده، بقوله على طول في جلسات النكاح»
 */
export const Scene01ScrollOfImpossibleWishes: React.FC = () => {
  const sceneStartSec = SABEEL_ABU_AZIZA_CONFIG.starts.s1 / SABEEL_ABU_AZIZA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={sceneStartSec}
      getRms={getAbuAzizaRmsAtTime}
      moodPreset="comedic"
      particleCount={22}
      foregroundDustCount={5}
      particleSpeed={0.62}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;

        // Beat A: Writing endless scroll | Beat B: Wish bubbles | Beat C: Scroll zooms to Sheikh!
        const scrollUnroll = smoothStep(localSec, 0.2, 6.2);
        const dreamBubble = smoothStep(localSec, 3.65, 4.45) * (1 - smoothStep(localSec, 7.85, 8.4));
        const scrollFly = smoothStep(localSec, 7.6, 8.65);
        const sheikhEnter = smoothStep(localSec, 7.85, 9.05);

        // Bachelor standing planted leaning eagerly over the carved writing desk -> daydreaming!
        const writePose: V3Pose = {
          ...V3_POSES.idle,
          pelvisDrop: 0,
          torsoLean: 24 + Math.sin(localSec * 12) * 2.5,
          headTilt: 18,
          rShoulder: 54 + Math.sin(localSec * 16) * 6,
          rElbow: 58,
          lShoulder: 46,
          lElbow: 68,
          rHandGesture: 'gripProp',
          lHandGesture: 'floorFlat',
        };
        const daydreamPose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -4,
          headTilt: -14,
          rShoulder: 46,
          rElbow: 96,
          lShoulder: 42,
          lElbow: 92,
          rHandGesture: 'duaCup',
          lHandGesture: 'duaCup',
        };
        const bachelorBase = lerpV3Pose(
          writePose,
          daydreamPose,
          smoothStep(localSec, 3.8, 4.8) * (1 - smoothStep(localSec, 7.5, 8.2))
        );
        const bNod = computeHeadNod(localSec, 4.6, { durationSec: 0.9, depthDeg: 10 });
        const bachelorPose = applyMicroActing(bachelorBase, bNod);

        // Sheikh Abu Aziza on the left (`x = 295`) receiving the scroll & shaking his head chuckling!
        const sheikhBase: V3Pose = {
          ...V3_POSES.holdingBook,
          torsoLean: 6,
          headTilt: 8,
          rShoulder: 48,
          rElbow: 86,
          lShoulder: 34,
          lElbow: 96,
          rHandGesture: 'gripProp',
          lHandGesture: 'chinReflect',
        };
        const sheikhShake = computeHeadShake(localSec, 9.1, { durationSec: 1.2, intensity: 0.7 });
        const sheikhPose = applyMicroActing(sheikhBase, sheikhShake);

        const punchWish = computeQuickPunchIn(localSec, {
          atSec: 4.15,
          zoomBoost: 0.065,
          panX: -18,
          panY: -12,
          attackSec: 0.14,
          holdSec: 0.45,
          releaseSec: 0.75,
          vignetteBoost: 0.12,
          microShakePx: 1.4,
        });
        const punchPoem = computeQuickPunchIn(localSec, {
          atSec: 8.85,
          zoomBoost: 0.06,
          panX: 24,
          panY: -10,
          attackSec: 0.16,
          holdSec: 0.48,
          releaseSec: 0.85,
          vignetteBoost: 0.1,
          microShakePx: 1.0,
        });

        const slowDrift = smoothStep(localSec, 0, 12.8);

        return {
          camera: {
            zoom: 1.02 + slowDrift * 0.05 + punchWish.zoomDelta + punchPoem.zoomDelta,
            panX: -12 + sheikhEnter * 24 + punchWish.panXDelta + punchPoem.panXDelta,
            panY: -18 + punchWish.panYDelta + punchPoem.panYDelta,
            shakeX: punchWish.shakeX + punchPoem.shakeX,
            shakeY: punchWish.shakeY + punchPoem.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchWish.vignetteBoost, punchPoem.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StudyCourtyardFarSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StudyCourtyardStage floorY={floorY} />

              {/* Carved wooden desk + endless rolling parchment wishlist */}
              <WritingDeskWithEndlessScroll
                cx={624}
                floorY={floorY}
                scrollUnroll={scrollUnroll}
                timeSec={localSec}
              />

              {/* Daydream Wish Cloud (Crown + Diamond + Gold Money Bag) */}
              <WishDreamBubbles
                cx={520}
                cy={820}
                progress={dreamBubble}
                timeSec={localSec}
              />

              {/* Folded scroll zipping RTL from bachelor to Sheikh Abu Aziza! */}
              <FlyingScrollEnvelope
                fromX={650}
                toX={330}
                y={1090}
                progress={scrollFly}
              />

              {/* SHEIKH ABU AZIZA arriving cleanly on the left (`x = 296`) chuckling as he reads */}
              {sheikhEnter > 0.02 && (
                <g opacity={sheikhEnter}>
                  <SculptedSilhouette
                    {...V10_THOBE_STYLE}
                    {...AZIZA_PALETTES.sheikh}
                    pose={sheikhPose}
                    x={296 - (1 - sheikhEnter) * 75}
                    y={0}
                    groundY={floorY}
                    scale={1.88}
                    facing={1}
                    moodPreset="comedic"
                    gazeBounceColor="#FFE5A6"
                    gazeBounceIntensity={0.44}
                    emotion={localSec > 10.2 ? 'joy' : 'doubt'}
                    emotionIntensity={0.78}
                    lightSide="right"
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* EAGER BACHELOR writing his giant wishlist on the right (`x = 772`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...AZIZA_PALETTES.bachelor}
                pose={bachelorPose}
                x={772}
                y={0}
                groundY={floorY}
                scale={1.88}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor="#FFE7AA"
                gazeBounceIntensity={0.44}
                emotion={dreamBubble > 0.2 ? 'joy' : 'earnest'}
                emotionIntensity={0.78}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#120C0A" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StorybookForegroundPiers color="#140D0B" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="واحد بعت لشيخ.."
                subText="من طرائف الزواج"
                enterSec={0.55}
                exitSec={3.45}
                topPx={248}
                tiltDeg={-2.0}
                tone="gold"
                fontSize={60}
              />
              <KineticCalloutBanner
                text="حلوة جداً.. وثرية جداً!!"
                subText="الطلبات المتواضعة"
                enterSec={3.65}
                exitSec={7.55}
                topPx={248}
                tiltDeg={2.3}
                tone="coral"
                fontSize={58}
              />
              <KineticCalloutBanner
                text="ردّ الشيخ بأبيات شعر!"
                subText="في جلسات النكاح"
                enterSec={7.95}
                exitSec={12.4}
                topPx={248}
                tiltDeg={-1.8}
                tone="emerald"
                fontSize={58}
              />
            </>
          ),
        };
      }}
    />
  );
};
