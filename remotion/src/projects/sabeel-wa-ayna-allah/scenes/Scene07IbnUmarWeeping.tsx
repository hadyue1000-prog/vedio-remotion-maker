import React from 'react';
import {
  CinemaCameraShell,
  LivingTearDrop,
  SculptedSilhouette,
  V3_POSES,
  WaterRippleMirror,
  applyMicroActing,
  computeBreathSigh,
  computeDepthWalk,
  computeQuickPunchIn,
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
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 7 (55.80s – 66.73s · 328f):
 * «فلم يزل ابن عمر يقول: «وأين الله؟ وأين الله؟» قال الغلام: «وأين الله؟» كأن عبد الله بن عمر بيقول: يا غلام! ١٧ سنة والتوحيد كده؟!»
 *
 * Deep Expressive Acting Showcase — Weeping in Awe (`weeping` -> `surprise` -> `awe`):
 *  - Distant background (true 2.5D hyperbolic `computeDepthWalk`, `viewAngle="back"`): Shepherd boy recedes peacefully
 *    toward the glowing golden desert horizon, glowing like a beacon of Tawheed.
 *  - Foreground Hero (MCU): Abdullah ibn Umar stands beside the quiet twilight Oasis Water Pool, overcome with
 *    heartfelt weeping (`weepingHandsCover` + `emotion="weeping"` + crystalline `LivingTearDrop` falling into
 *    `WaterRippleMirror`!).
 *  - At `localSec = 6.2s` (global `62.0s` — "قال الغلام وأين الله! يا غلام ١٧ سنة والتوحيد كده؟!"), he lifts his head
 *    in stunned admiration (`surprise` -> transcendent `awe`)!
 */
export const Scene07IbnUmarWeeping: React.FC = () => {
  const sceneStartSec = SABEEL_WA_AYNA_ALLAH_CONFIG.starts.s7 / SABEEL_WA_AYNA_ALLAH_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={7}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelWaAynaAllahRmsAtTime}
      moodPreset="sorrow"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.62}
      filmGrainOpacity={0.05}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1448;
        const ibnScale = 2.08;

        // 1. Distant Shepherd Boy receding into the horizon with true 1/z 2.5D depth walk (`viewAngle="back"`)!
        const boyDepth = computeDepthWalk({
          localSec,
          startSec: 0,
          endSec: 10.6,
          fromX: 392,
          toX: 356,
          fromGroundY: 1358,
          toGroundY: 1308,
          fromScale: 0.92,
          toScale: 0.56,
        });

        const weepOnset = smoothStep(localSec, 0.35, 1.55); // "فلم يزل ابن عمر يقول وأين الله؟"
        const climaxBoom = smoothStep(localSec, 6.2, 7.1); // ~62.0s "قال الغلام: وأين الله!" (dramatic impact!)
        const wonder17 = smoothStep(localSec, 7.6, 8.8); // ~63.5s "يا غلام! ١٧ سنة والتوحيد كده؟!"

        // Ibn Umar Emotional Pose Progression: Hand over heart -> Deep weeping hands to face -> Lifting head in awe!
        const ibnWeepPose: V3Pose = {
          ...V3_POSES.weepingHandsCover,
          torsoLean: 16,
          spineCurve: 12,
          headTilt: 22,
          lShoulder: 46,
          lElbow: 112,
          rShoulder: 54,
          rElbow: 116,
          pelvisDrop: 2,
          lHandGesture: 'duaCup',
          rHandGesture: 'duaCup',
        };
        const ibnWonderPose: V3Pose = {
          ...V3_POSES.aweLookUp,
          torsoLean: -4,
          spineCurve: -2,
          headTilt: -18,
          lShoulder: 28,
          lElbow: 88,
          rShoulder: 52,
          rElbow: 46,
          lHandGesture: 'heartRest',
          rHandGesture: 'openSpread',
        };
        const p1 = lerpV3Pose(V3_POSES.heartTouch, ibnWeepPose, weepOnset);
        const p2 = lerpV3Pose(p1, ibnWonderPose, wonder17);
        const ibnSigh = computeBreathSigh(localSec, 2.6, { durationSec: 1.9, strength: 0.9 });
        const ibnPose = applyMicroActing(p2, ibnSigh);

        // Official v10.2 Expressive Emotion Arc on Abdullah ibn Umar:
        // Deep luminous `weeping` (0.3s–6.5s) -> Stunned `surprise` (6.5s–8.2s) -> Transcendent `awe` (8.2s–10.9s)!
        const ibnEmotion: CharacterEmotionKind =
          wonder17 > 0.55 ? 'awe' : climaxBoom > 0.45 ? 'surprise' : 'weeping';
        const ibnEmotionInt =
          wonder17 > 0.55
            ? 0.72 + wonder17 * 0.28
            : climaxBoom > 0.45
              ? 0.85
              : 0.65 + weepOnset * 0.35;

        // Crystalline falling tear drop cycle descending into the quiet oasis pool!
        const tearCycle = (localSec * 0.48) % 1;
        const showTear = weepOnset * (1 - wonder17);
        const tearY = 1060 + tearCycle * 450;
        const tearImpact = smoothStep(tearCycle, 0.84, 0.98);

        // Camera: Intimate weeping MCU keeping Ibn Umar, distant 2.5D shepherd & oasis ripples 100% inside safe zones!
        const glide = smoothStep(localSec, 0, 10.5);
        const repeatPunch = computeQuickPunchIn(localSec, {
          atSec: 3.1,
          zoomBoost: 0.07,
          panX: -24,
          panY: -26,
          attackSec: 0.22,
          holdSec: 0.7,
          releaseSec: 1.2,
          vignetteBoost: 0.16,
          microShakePx: 1.2,
        });
        const boomPunch = computeQuickPunchIn(localSec, {
          atSec: 6.45,
          zoomBoost: 0.11,
          panX: -14,
          panY: -18,
          attackSec: 0.14,
          holdSec: 0.85,
          releaseSec: 1.4,
          vignetteBoost: 0.24,
          microShakePx: 3.4,
        });

        const ibnX = 635;

        return {
          camera: {
            zoom: 1.12 + glide * 0.08 - wonder17 * 0.06 + repeatPunch.zoomDelta + boomPunch.zoomDelta,
            panX: -16 + wonder17 * 18 + repeatPunch.panXDelta + boomPunch.panXDelta,
            panY: -102 - glide * 24 + wonder17 * 26 + repeatPunch.panYDelta + boomPunch.panYDelta,
            shakeX: repeatPunch.shakeX + boomPunch.shakeX,
            shakeY: repeatPunch.shakeY + boomPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(repeatPunch.vignetteBoost, boomPunch.vignetteBoost),
          moodTint:
            showTear > 0.1
              ? `rgba(24, 52, 92, ${(showTear * 0.14).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureFarSky
                timeSec={localSec + 55.8}
                timeOfDay="twilight"
                heavenGlow={0.28 + wonder17 * 0.44}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureStage
                floorY={floorY}
                timeSec={localSec + 55.8}
                timeOfDay="twilight"
                acaciaSide="right"
                showSandstoneRidge={false}
                showOasisPool={true}
              />

              {/* Distant Shepherd Boy walking serenely into the 2.5D glowing horizon (`viewAngle="back"`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.shepherd.thobePreset}
                hairColor={AYNA_ALLAH_PALETTES.shepherd.hairColor}
                moodPreset="hope"
                pose={V3_POSES.reachingUp}
                viewAngle="back"
                depthWalkPhase={boyDepth.depthWalkPhase}
                depthWalkBlend={boyDepth.depthWalkBlend}
                depthHaze={boyDepth.depthHaze}
                x={boyDepth.x}
                y={boyDepth.groundY}
                groundY={boyDepth.groundY}
                scale={boyDepth.scale}
                innerHeartGlow={0.75}
                timeSec={localSec + 55.8}
              />

              {/* Quiet Oasis Water Ripple Mirror catching Ibn Umar's falling tear! */}
              <WaterRippleMirror
                cx={565}
                cy={floorY + 68}
                maxRx={215}
                aspect={0.18}
                ringColor="#A8D0FA"
                intensity={0.52 + tearImpact * 0.35}
                timeSec={localSec}
              />

              {/* Abdullah ibn Umar (Foreground Right-Center): Weeping in Awe -> Stunned Wonder! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.ibnUmar.thobePreset}
                headwear={AYNA_ALLAH_PALETTES.ibnUmar.headwear}
                collarAccent={AYNA_ALLAH_PALETTES.ibnUmar.collarAccent}
                hairColor={AYNA_ALLAH_PALETTES.ibnUmar.hairColor}
                moodPreset={wonder17 > 0.4 ? 'hope' : 'sorrow'}
                pose={ibnPose}
                x={ibnX}
                y={floorY}
                groundY={floorY}
                scale={ibnScale}
                facing={-1}
                emotion={ibnEmotion}
                emotionIntensity={ibnEmotionInt}
                tremor={showTear * 0.34 + climaxBoom * (1 - wonder17) * 0.2}
                innerHeartGlow={0.28 + wonder17 * 0.56}
                timeSec={localSec + 55.8}
              />

              {/* Crystalline Falling Tear Drop descending from Ibn Umar's bowed face into the oasis pool */}
              {showTear > 0.05 && (
                <g opacity={showTear}>
                  <LivingTearDrop
                    x={ibnX - 64}
                    y={tearY}
                    scale={0.38}
                    splashProgress={tearImpact}
                    tint="#CFE6FF"
                    timeSec={localSec}
                  />
                </g>
              )}

              <SubtleBottomGroundingFade floorY={floorY + 115} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertForegroundFraming color="#080E18" accentColor="#7EA4D0" opacity={0.76} />
            </svg>
          ),
        };
      }}
    />
  );
};
