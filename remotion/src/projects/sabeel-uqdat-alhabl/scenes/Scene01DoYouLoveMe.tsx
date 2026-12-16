import React from 'react';
import {
  CinemaCameraShell,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { UQDAT_PALETTES, V10_THOBE_STYLE, getSabeelUqdatAlhablRmsAtTime } from '../config';
import {
  ForegroundFramingPiers,
  WarmSalonFarSky,
  WarmSalonStage,
} from '../components/SceneBackdrops';
import {
  CharacterEmotionAura,
  ModestWifeSilhouette,
  SubtleBottomGroundingFade,
  TeaCupAndSugarCubes,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 9.63s · 289f):
 * «أكثر النساء كده.. دايماً أول ما تقابلك كده: هو أنت بتحبني؟ آه بحبك. بالله عليك؟ آه والله. يا راجل؟! والله العظيم!»
 *
 * Comedic Couple Dialogue Act 1 (True 2.5D Stage-Lock · ZERO Text · ZERO Faces):
 *  - Frame-0 immediate RTL entry of Husband meeting cheerful Wife in warm terracotta/sage-teal salon
 *  - Escalating emotions beat-synced to < 0.1s: Joy ("بتحبني؟ آه بحبك") -> Playful Doubt ("بالله عليك؟ يا راجل!") -> Earnest Oath ("والله العظيم!")
 */
export const Scene01DoYouLoveMe: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={0}
      getRms={getSabeelUqdatAlhablRmsAtTime}
      moodPreset="comedic"
      particleCount={24}
      foregroundDustCount={6}
      particleSpeed={0.75}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1525;
        const husbandScale = 2.02;
        const wifeScale = 1.88;

        // 1. Frame-0 immediate entrance walks (Husband RTL Right -> Center-Right, Wife Left -> Center-Left with crisp gesture clearance!)
        const husbWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 1.85,
          fromX: rtl.entryX + 24, // 804
          toX: 702,
          scale: husbandScale,
          bobPercent: 0.036,
          restPose: V3_POSES.idle,
        });

        const wifeWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 1.95,
          fromX: 258,
          toX: 382,
          scale: wifeScale,
          bobPercent: 0.036,
          restPose: V3_POSES.idle,
        });

        // 2. Comedic Dialogue Beat Curves (synced directly to `sermon.wav`)
        const askLove1 = smoothStep(localSec, 2.35, 2.75); // 2.55s: "هو أنت بتحبني؟"
        const replyLove1 = smoothStep(localSec, 3.22, 3.55); // 3.30s: "آه بحبك"
        const doubt1 = smoothStep(localSec, 3.9, 4.25); // 3.95s: "بالله عليك؟"
        const reply2 = smoothStep(localSec, 4.5, 4.82); // 4.55s: "آه والله"
        const yaRagel = smoothStep(localSec, 5.15, 5.55); // 5.15s: "يا راجل؟!" (peak 6.13s)
        const wallahiOath = smoothStep(localSec, 7.25, 7.82); // 7.30s: "والله العظيم!" (peak 8.37s)

        // Wife Poses: Joyful eager ask -> playful leaning doubt -> sassy hip-cocked "يا راجل!"
        const wifeAskJoyPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 10,
          headTilt: -8,
          lShoulder: 26,
          lElbow: 88,
          rShoulder: 54,
          rElbow: 68,
          lHandGesture: 'heartRest',
          rHandGesture: 'openSpread',
        };
        const wifeDoubtPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: 15,
          spineCurve: 6,
          headTilt: -12,
          lShoulder: 22,
          lElbow: 92,
          rShoulder: 64,
          rElbow: 52,
          lHandGesture: 'chinReflect',
          rHandGesture: 'indexPoint',
        };
        const wifeYaRagelPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -4,
          spineCurve: 2,
          headTilt: -10 + Math.sin(localSec * 6.5) * 4,
          lShoulder: -24,
          lElbow: 94, // Sassy hand tucked near hip
          rShoulder: 76,
          rElbow: 44, // Teasing pointed finger
          lHandGesture: 'fist',
          rHandGesture: 'indexPoint',
        };

        const wp1 = lerpV3Pose(wifeWalk.pose, wifeAskJoyPose, askLove1);
        const wp2 = lerpV3Pose(wp1, wifeDoubtPose, doubt1);
        const wifeBasePose = lerpV3Pose(wp2, wifeYaRagelPose, yaRagel);
        const wifeNod = computeHeadNod(localSec, 2.55, { count: 1, durationSec: 0.55, depthDeg: 9 });
        const wifeTeaseBob = computeHeadNod(localSec, 5.45, { count: 2, durationSec: 0.9, depthDeg: 10 });
        const wifePose = applyMicroActing(wifeBasePose, wifeNod, wifeTeaseBob);
        const wifeX = wifeWalk.x + yaRagel * 20;

        // Husband Poses: Warm heart-touch Joy -> earnest open palms -> dramatic swearing "والله العظيم!"
        const husbJoyPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 5,
          headTilt: -4,
          lShoulder: 18,
          lElbow: 56,
          rShoulder: 36,
          rElbow: 108,
          lHandGesture: 'openSpread',
          rHandGesture: 'heartRest',
        };
        const husbConfirmPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 9,
          headTilt: -2,
          lShoulder: 38,
          lElbow: 74,
          rShoulder: 62,
          rElbow: 58,
          lHandGesture: 'openSpread',
          rHandGesture: 'openSpread',
        };
        const husbOathPose: V3Pose = {
          ...V3_POSES.radiantRelease,
          torsoLean: 11,
          spineCurve: -2,
          headTilt: -10,
          lShoulder: 92,
          lElbow: 46,
          rShoulder: 116,
          rElbow: 38,
          lHandGesture: 'openSpread',
          rHandGesture: 'openSpread',
        };

        const hp1 = lerpV3Pose(husbWalk.pose, husbJoyPose, replyLove1);
        const hp2 = lerpV3Pose(hp1, husbConfirmPose, reply2);
        const husbBasePose = lerpV3Pose(hp2, husbOathPose, wallahiOath);
        const husbNod1 = computeHeadNod(localSec, 3.3, { count: 2, durationSec: 0.65, depthDeg: 12 });
        const husbNod2 = computeHeadNod(localSec, 4.55, { count: 2, durationSec: 0.65, depthDeg: 13 });
        const husbOathNod = computeHeadNod(localSec, 7.95, { count: 2, durationSec: 0.85, depthDeg: 15 });
        const husbPose = applyMicroActing(husbBasePose, husbNod1, husbNod2, husbOathNod);
        const husbX = husbWalk.x - wallahiOath * 14;

        // 3. Emotional Aura Intensities (Joy -> Playful Doubt -> Earnest Oath)
        const wifeJoyAlpha = askLove1 * (1 - doubt1 * 0.92);
        const wifeDoubtAlpha = doubt1 * (1 - smoothStep(localSec, 8.9, 9.6) * 0.25);
        const husbJoyAlpha = replyLove1 * (1 - yaRagel * 0.9);
        const husbEarnestAlpha = wallahiOath;

        // 4. Lively Comedic Camera Choreography (Wide Establishing -> Medium Two-Shot + Beat Punch-Ins!)
        const frameIn = smoothStep(localSec, 0.0, 2.4);
        const baseZoom = 1.03 + frameIn * 0.14 + smoothStep(localSec, 5.2, 9.2) * 0.06;
        const basePanY = -10 - frameIn * 102 - smoothStep(localSec, 5.2, 9.2) * 28;
        const basePanX = Math.sin(localSec * 0.85) * 10;

        const yaRagelPunch = computeQuickPunchIn(localSec, {
          atSec: 5.45,
          zoomBoost: 0.09,
          panX: 38, // leans focus playfully toward Wife
          panY: -22,
          attackSec: 0.14,
          holdSec: 0.52,
          releaseSec: 0.9,
          vignetteBoost: 0.14,
          microShakePx: 2.8,
        });
        const oathPunch = computeQuickPunchIn(localSec, {
          atSec: 7.95,
          zoomBoost: 0.11,
          panX: -42, // leans focus dramatically toward swearing Husband!
          panY: -34,
          attackSec: 0.14,
          holdSec: 0.65,
          releaseSec: 1.0,
          vignetteBoost: 0.18,
          microShakePx: 3.4,
        });

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + yaRagelPunch.zoomDelta + oathPunch.zoomDelta),
            panX: basePanX + yaRagelPunch.panXDelta + oathPunch.panXDelta,
            panY: basePanY + yaRagelPunch.panYDelta + oathPunch.panYDelta,
            shakeX: yaRagelPunch.shakeX + oathPunch.shakeX,
            shakeY: yaRagelPunch.shakeY + oathPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(yaRagelPunch.vignetteBoost, oathPunch.vignetteBoost),
          contrastBoost: 0.02 + wallahiOath * 0.04,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <WarmSalonFarSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Stage-Locked Cozy Arabic Salon */}
              <WarmSalonStage
                floorY={floorY}
                timeSec={localSec}
                showCoffeeTable={true}
                joyGlow={Math.max(wifeJoyAlpha, husbJoyAlpha) * 0.8}
              />
              {/* Two warm steaming Arabic tea cups on coffee table */}
              <TeaCupAndSugarCubes x={516} y={floorY - 94} scale={0.78} timeSec={localSec} />
              <TeaCupAndSugarCubes x={568} y={floorY - 94} scale={0.74} timeSec={localSec + 1.4} />

              {/* Wife (Left, facing Right toward Husband) — Modest Plum-Berry Abaya & Cream Hijab */}
              <ModestWifeSilhouette
                pose={wifePose}
                x={wifeX}
                y={floorY - wifeWalk.bobOffsetPx}
                groundY={floorY}
                scale={wifeScale}
                facing={1}
                moodPreset="comedic"
                gazeBounceColor={wifeJoyAlpha > 0.3 ? '#FFD6A2' : '#F4C87A'}
                gazeBounceIntensity={0.34 + rms * 0.12}
                innerHeartGlow={wifeJoyAlpha * 0.85}
                timeSec={localSec}
              />

              {/* Husband (Right, facing Left toward Wife — canonical RTL!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={UQDAT_PALETTES.husband.thobePreset}
                hairColor={UQDAT_PALETTES.husband.hairColor}
                moodPreset="comedic"
                pose={husbPose}
                x={husbX}
                y={floorY - husbWalk.bobOffsetPx}
                groundY={floorY}
                scale={husbandScale}
                facing={-1}
                lightSide="top"
                gazeBounceColor={husbEarnestAlpha > 0.3 ? '#FFE496' : '#FFDFA8'}
                gazeBounceIntensity={0.32 + husbEarnestAlpha * 0.25}
                innerHeartGlow={husbJoyAlpha * 0.8 + husbEarnestAlpha * 0.55}
                tremor={husbEarnestAlpha * 0.35}
                timeSec={localSec}
              />

              {/* Expressive Faceless Emotion Auras lifted cleanly ABOVE head crowns (zero face/hijab overlap!) */}
              <CharacterEmotionAura
                x={wifeX + 6}
                y={floorY - 492}
                emotion="joy"
                intensity={wifeJoyAlpha}
                timeSec={localSec}
                scale={0.94}
              />
              <CharacterEmotionAura
                x={wifeX + 28}
                y={floorY - 486}
                emotion="doubt"
                intensity={wifeDoubtAlpha}
                timeSec={localSec}
                scale={0.94}
              />
              <CharacterEmotionAura
                x={husbX - 10}
                y={floorY - 522}
                emotion="joy"
                intensity={husbJoyAlpha}
                timeSec={localSec}
                scale={0.95}
              />
              <CharacterEmotionAura
                x={husbX - 6}
                y={floorY - 528}
                emotion="earnest"
                intensity={husbEarnestAlpha}
                timeSec={localSec}
                scale={1.0}
              />

              <SubtleBottomGroundingFade floorY={floorY + 14} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ForegroundFramingPiers color="#160E09" trimColor="#9E724E" opacity={0.76} />
            </svg>
          ),
        };
      }}
    />
  );
};
