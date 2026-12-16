import React from 'react';
import {
  CinemaCameraShell,
  SculptedOpenMushaf,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeQuickPunchIn,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_UQDAT_ALHABL_CONFIG,
  UQDAT_PALETTES,
  V10_THOBE_STYLE,
  getSabeelUqdatAlhablRmsAtTime,
} from '../config';
import {
  ForegroundFramingPiers,
  WarmSalonFarSky,
  WarmSalonStage,
} from '../components/SceneBackdrops';
import {
  CharacterEmotionAura,
  ModestWifeSilhouette,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (9.30s – 13.30s · 120f):
 * «والقرآن والمصحف الشريف أنا بحبك!»
 *
 * Tight Medium Close-Up (MCU):
 *  - Elevated carved walnut console holds `SculptedOpenMushaf` respectfully (`showStand={true}`, `readingDirection="rtl"`).
 *  - Husband gestures earnestly beside the luminous Mushaf with radiant heartfelt sincerity (`earnest` + `joy`),
 *    while Wife watches playfully with skeptical tilted head (`doubt` curl bobbing hilariously!).
 */
export const Scene02SwearingOnMushaf: React.FC = () => {
  const sceneStartSec = SABEEL_UQDAT_ALHABL_CONFIG.starts.s2 / SABEEL_UQDAT_ALHABL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelUqdatAlhablRmsAtTime}
      moodPreset="comedic"
      particleCount={28}
      foregroundDustCount={7}
      particleSpeed={0.72}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1525;
        const husbandScale = 2.04;
        const wifeScale = 1.9;
        const mushafScale = 0.62;
        // Carved console tabletop sits at `floorY - 245`; Rehal feet sit at `y + 96 * scale` -> exact flush anchor!
        const mushafY = floorY - 245 - 96 * mushafScale;

        const oathPeak = smoothStep(localSec, 0.25, 0.85); // global ~9.55s–10.15s ("والقرآن والمصحف الشريف")
        const loveAppeal = smoothStep(localSec, 1.35, 1.95); // global ~10.65s–11.25s ("أنا بحبك!")

        // Husband earnest pleading near the elevated Mushaf
        const husbStartPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 10,
          headTilt: -6,
          lShoulder: 56,
          lElbow: 46,
          rShoulder: 34,
          rElbow: 108,
          lHandGesture: 'openSpread',
          rHandGesture: 'heartRest',
        };
        const husbSwearPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 14,
          spineCurve: 3,
          headTilt: -8,
          lShoulder: 76,
          lElbow: 36,
          rShoulder: 42,
          rElbow: 112,
          lHandGesture: 'openSpread',
          rHandGesture: 'heartRest',
        };
        const husbHeartAppeal: V3Pose = {
          ...V3_POSES.sincereYearning,
          torsoLean: 11,
          headTilt: -4,
          lShoulder: 46,
          lElbow: 98,
          rShoulder: 54,
          rElbow: 106,
          lHandGesture: 'heartRest',
          rHandGesture: 'heartRest',
        };

        const hp1 = lerpV3Pose(husbStartPose, husbSwearPose, oathPeak);
        const husbBase = lerpV3Pose(hp1, husbHeartAppeal, loveAppeal);
        const oathNod = computeHeadNod(localSec, 0.62, { count: 2, durationSec: 0.9, depthDeg: 14 });
        const appealNod = computeHeadNod(localSec, 1.75, { count: 2, durationSec: 0.85, depthDeg: 12 });
        const husbPose = applyMicroActing(husbBase, oathNod, appealNod);

        // Wife playfully skeptical on the left, leaning slightly with chin-reflect & teasing tilt
        const wifePose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -3 + Math.sin(localSec * 2.8) * 1.5,
          spineCurve: 2,
          headTilt: -9 + Math.sin(localSec * 4.4) * 5,
          headYaw: 0.25,
          lShoulder: 34,
          lElbow: 112,
          rShoulder: 48,
          rElbow: 104,
          lHandGesture: 'heartRest',
          rHandGesture: 'chinReflect',
        };

        // Tight Medium Close-Up framing centered over the couple & glowing Mushaf (keeps both figures 100% inside safe band!)
        const push = smoothStep(localSec, 0.0, 3.6);
        const punch = computeQuickPunchIn(localSec, {
          atSec: 0.68,
          zoomBoost: 0.07,
          panX: -14,
          panY: -18,
          attackSec: 0.14,
          holdSec: 0.55,
          releaseSec: 1.0,
          vignetteBoost: 0.16,
          microShakePx: 2.2,
        });

        return {
          camera: {
            zoom: 1.14 + push * 0.07 + punch.zoomDelta,
            panX: -6 + push * 8 + punch.panXDelta,
            panY: -108 - push * 24 + punch.panYDelta,
            shakeX: punch.shakeX,
            shakeY: punch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: 0.08 + punch.vignetteBoost,
          contrastBoost: 0.04,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <WarmSalonFarSky timeSec={localSec + 9.3} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <WarmSalonStage
                floorY={floorY}
                timeSec={localSec + 9.3}
                showCoffeeTable={false}
                showMushafConsole={true}
                joyGlow={0.55 + oathPeak * 0.35}
              />

              {/* Reverently Elevated Open Mushaf on Carved Wooden Rehal + Console Table (RTL page turn!) */}
              <SculptedOpenMushaf
                x={540}
                y={mushafY}
                scale={mushafScale}
                readingDirection="rtl"
                showStand={true}
                pageTurn={smoothStep(localSec, 0.15, 1.4) * 0.32}
                glowIntensity={0.78 + rms * 0.25}
                timeSec={localSec}
              />

              {/* Wife watching skeptically from the left (comfortably inside dual-UI safe band) */}
              <ModestWifeSilhouette
                pose={wifePose}
                x={374}
                y={floorY}
                groundY={floorY}
                scale={wifeScale}
                facing={1}
                moodPreset="comedic"
                gazeBounceColor="#FFE6AE"
                gazeBounceIntensity={0.35}
                timeSec={localSec + 9.3}
              />

              {/* Husband swearing earnestly on the right (comfortably inside dual-UI safe band) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={UQDAT_PALETTES.husband.thobePreset}
                hairColor={UQDAT_PALETTES.husband.hairColor}
                moodPreset="comedic"
                pose={husbPose}
                x={710}
                y={floorY}
                groundY={floorY}
                scale={husbandScale}
                facing={-1}
                lightSide="facing"
                gazeBounceColor="#FFE7A6"
                gazeBounceIntensity={0.48 + oathPeak * 0.2}
                innerHeartGlow={0.55 + loveAppeal * 0.45}
                tremor={oathPeak * 0.42}
                timeSec={localSec + 9.3}
              />

              {/* Expressive Emotion Auras cleanly ABOVE head crowns (zero face/hijab overlap!) */}
              <CharacterEmotionAura
                x={702}
                y={floorY - 524}
                emotion="earnest"
                intensity={oathPeak * (1 - loveAppeal * 0.35)}
                timeSec={localSec}
                scale={0.98}
              />
              <CharacterEmotionAura
                x={692}
                y={floorY - 512}
                emotion="joy"
                intensity={loveAppeal * 0.9}
                timeSec={localSec}
                scale={0.88}
              />
              <CharacterEmotionAura
                x={386}
                y={floorY - 492}
                emotion="doubt"
                intensity={0.92}
                timeSec={localSec}
                scale={0.95}
              />

              <SubtleBottomGroundingFade floorY={floorY + 14} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ForegroundFramingPiers color="#160E09" trimColor="#9E724E" opacity={0.78} />
            </svg>
          ),
        };
      }}
    />
  );
};
