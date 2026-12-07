import React from 'react';
import { Easing } from 'remotion';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  LivingBalanceScales,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  WorldlyIllusionsToDust,
  applyMicroActing,
  computeBreathSigh,
  computeDepthWalk,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_ANNAHU_YARAK_V10_CONFIG,
  V10_THOBE_STYLE,
  getSabeelAnnahuYarakV10RmsAtTime,
} from '../config';
import {
  DistantSanctuaryPortalGlow,
  SubtleBottomGroundingFade,
} from '../components/StoryVisuals';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smooth(t: number, a: number, b: number): number {
  return Easing.inOut(Easing.cubic)(clamp((t - a) / Math.max(0.01, b - a), 0, 1));
}

/**
 * Scene 4 (22.10s – 28.40s global · 0.00s – 6.30s local · 189f):
 * «يعني بيقولوا ربنا مش مطّلع عليّ ما يعرفش عني حاجة، لو قلت كده يبقى إيه؟ ... يبقى ده كفر! فقد كفرت.»
 * + Contemplative 2.5D depth horizon walk (`1/z` perspective) toward the glowing sanctuary arch
 *   leaving the UPPER NEGATIVE SPACE (`y = 22%..44%`) calm & pristine for `<SnappyStingOutro mode="luminous-float" anchorYPercent={33} />`!
 *
 * Arabic RTL Visual Grammar:
 *  - Right pan of `LivingBalanceScales` = luminous truth orb («أصحاب اليمين», `lightPan="right"`)
 *  - Right figure = grounded Elder Mentor (`x = 696, facing = -1`, tilted white Taqiyah)
 *  - Left figure = translucent Shadow-Twin of heedlessness (`x = 382, facing = +1`, `headCueMode="lightPlane"`, dismissive wave)
 *  - At local `4.15s` (global `26.25s` «يبقى ده كفر! فقد كفرت»): Shadow-Twin dissolves into drifting ash LEFTWARD (`windDirection={-1}` RTL!)
 *  - At local `4.35s..6.30s`: True `1/z` hyperbolic `computeDepthWalk` (`viewAngle="back"` + over-the-shoulder glance `headYaw`)
 *    walking peacefully away toward the golden doorway while the warm dawn arch stays open above!
 */
export const Scene04ScalesAndAwakening: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_ANNAHU_YARAK_V10_CONFIG.starts.s4 / SABEEL_ANNAHU_YARAK_V10_CONFIG.fps}
      getRms={getSabeelAnnahuYarakV10RmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_ANNAHU_YARAK_V10_CONFIG.plates.obsidianArch}
      bgImageOpacity={0.95}
      bgImageScale={1.15}
      bgImageFilter="brightness(0.92) contrast(1.04)"
      particleCount={32}
      foregroundDustCount={9}
      particleSpeed={0.58}
      particleColor="#FFE4A0"
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1384;
        const heroScale = 2.0;

        // Global 22.10s = local 0.00s
        // Global 22.50s..25.55s = local 0.40s..3.45s «يعني بيقولوا ربنا مش مطلع عليّ... يبقى إيه؟»
        // Global 25.55s..26.27s = local 3.45s..4.17s final suspense silence
        // Global 26.27s..27.60s = local 4.17s..5.50s «يبقى ده كفر! فقد كفرت.»
        // Global 27.40s..28.40s = local 5.30s..6.30s Outro floats softly at y = 33%!
        const questionBuildT = smooth(localSec, 0.35, 3.45);
        const dissolveT = smooth(localSec, 4.12, 4.88);
        const dawnOpenT = smooth(localSec, 4.25, 5.75);

        // Camera grammar: mediumTwoShot (1.20x) -> smooth release into wide 2.5D cathedral horizon (1.03x -> 1.09x)
        const wideRelease = smooth(localSec, 4.15, 5.15);
        const finalPush = smooth(localSec, 5.15, 6.3);
        const baseZoom =
          1.18 + questionBuildT * 0.08 - wideRelease * 0.23 + finalPush * 0.06;
        const basePanY = -88 - questionBuildT * 18 + wideRelease * 92;
        const basePanX = Math.sin(localSec * 0.85) * 3;

        const finalPunch = computeQuickPunchIn(localSec, {
          atSec: 4.16,
          zoomBoost: 0.09,
          attackSec: 0.13,
          holdSec: 0.25,
          releaseSec: 0.78,
          vignetteBoost: 0.2,
          microShakePx: 3.6,
        });

        // Balance scales tilt sharply toward the radiant RIGHT truth pan («أصحاب اليمين»!) on verdict,
        // then fade gracefully BEFORE outro (`anchorYPercent={33}`) so upper negative space is 100% pure!
        const scaleTiltDeg =
          -6 * (1 - questionBuildT) + questionBuildT * 8 + dissolveT * 14;
        const scalesOpacity = 1 - smooth(localSec, 4.45, 5.12);

        // Translucent Shadow-Twin of heedlessness (LEFT side, dissolves leftward RTL on 4.12s!)
        const twinOpacity = (1 - dissolveT) * 0.64;
        const twinShake = computeHeadShake(localSec, 0.9, {
          cycles: 3,
          durationSec: 2.1,
          intensity: 0.68,
        });
        const twinPose = applyMicroActing(
          {
            ...V3_POSES.dismissiveWave,
            torsoLean: -3,
            rHandGesture: 'palmStop',
            lHandGesture: 'openSpread',
          },
          twinShake
        );

        // Elder Mentor (RIGHT side Arabic RTL anchor) fades gently once the 2.5D depth seeker takes stage
        const mentorOpacity = 1 - smooth(localSec, 4.28, 4.92);
        const askPalmT = smooth(localSec, 2.45, 3.25);
        const mentorPose = applyMicroActing(
          lerpV3Pose(
            {
              ...V3_POSES.dialogueExplain,
              rHandGesture: 'indexPoint',
            },
            {
              ...V3_POSES.dialogueExplain,
              torsoLean: 5,
              rShoulder: 76,
              rElbow: 26,
              rHandGesture: 'openSpread',
              lShoulder: 52,
              lElbow: 30,
              lHandGesture: 'openSpread',
            },
            askPalmT
          ),
          { headTiltDelta: -rms * 2.5 }
        );

        // True 1/z hyperbolic 2.5D Depth Horizon Walk (`viewAngle="back"` + brief over-shoulder glance!)
        // Starts right as the illusion dissolves (`4.25s`), keeping head far below `y = 33%` outro emblem!
        const depthWalker = computeDepthWalk({
          localSec,
          startSec: 4.18,
          endSec: 6.45,
          fromX: 540,
          toX: 540,
          fromGroundY: 1388,
          toGroundY: 1252,
          fromScale: 1.72,
          toScale: 1.18,
          stepsPerSec: 1.85,
        });
        const walkerFadeIn = smooth(localSec, 4.22, 4.72);
        // Subtle over-the-shoulder glance right (`headYaw > 0.28` activates v10 sculpted back-view glance!) then faces forward to light
        const glanceYaw =
          0.44 * Math.sin(clamp((localSec - 4.45) / 1.05, 0, 1) * Math.PI);
        const walkerSigh = computeBreathSigh(localSec, 5.1, { durationSec: 1.1, strength: 0.7 });
        const walkerPose = applyMicroActing(
          { ...depthWalker.pose, headYaw: glanceYaw },
          walkerSigh
        );

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + finalPunch.zoomDelta),
            panX: basePanX + finalPunch.panXDelta,
            panY: basePanY + finalPunch.panYDelta,
            tiltX: dawnOpenT * 0.45,
            shakeX: finalPunch.shakeX,
            shakeY: finalPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: clamp(0.1 - dawnOpenT * 0.08 + finalPunch.vignetteBoost * 0.5, 0, 0.42),
          contrastBoost: clamp(0.03 + finalPunch.vignetteBoost * 0.15, 0, 0.1),
          moodTint:
            dawnOpenT > 0.05
              ? `rgba(255, 214, 140, ${(dawnOpenT * 0.07).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Warm golden threshold illuminating the far pointed sanctuary doorway */}
              <DistantSanctuaryPortalGlow
                cx={540}
                cy={1168}
                width={126}
                height={232}
                intensity={0.32 + dawnOpenT * 0.88 + rms * 0.12}
              />

              {/* Serene upper skylight softly opening into calm golden negative space for the Outro */}
              <ArchitecturalSkylightShaft
                x={540}
                topY={0}
                floorY={groundY + 10}
                topWidth={190 + dawnOpenT * 110}
                bottomWidth={480 + dawnOpenT * 140}
                openProgress={0.34 + dawnOpenT * 0.66}
                lightColor="#FFE8B6"
                rms={rms}
                timeSec={localSec}
              />

              {/* Hanging ornate brass Balance Scales (`lightPan="right"` — elevated cleanly ABOVE both heads!) */}
              {scalesOpacity > 0.02 && (
                <g opacity={scalesOpacity}>
                  <LivingBalanceScales
                    x={540}
                    y={688}
                    scale={0.96}
                    tiltDeg={scaleTiltDeg}
                    lightPan="right"
                    timeSec={localSec}
                  />
                </g>
              )}
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Dissolving ash particles drifting LEFT (`windDirection={-1}` Arabic RTL!) as Shadow-Twin shatters */}
              {dissolveT > 0.02 && (
                <WorldlyIllusionsToDust
                  centerX={rtl.listenerX}
                  groundY={groundY - 120}
                  dissolveProgress={dissolveT}
                  windDirection={-1}
                />
              )}

              <SubtleBottomGroundingFade startY={1408} color="#090706" opacity={0.56} />

              {/* TRANSLUCENT SHADOW-TWIN (Left, `headCueMode="lightPlane"`, dismissive illusion dissolving at 4.12s) */}
              {twinOpacity > 0.02 && (
                <g opacity={twinOpacity}>
                  <SculptedSilhouette
                    {...V10_THOBE_STYLE}
                    headCueMode="lightPlane"
                    pose={twinPose}
                    viewAngle="threeQuarter"
                    facing={1}
                    x={rtl.listenerX}
                    y={groundY}
                    groundY={groundY}
                    scale={heroScale * 0.96}
                    thobePreset="slate"
                    moodPreset="sorrow"
                    lightSide="right"
                    gazeBounceColor="#8CB6F0"
                    gazeBounceIntensity={0.28}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* ELDER MENTOR (Right Arabic RTL anchor of truth, tilted Taqiyah) */}
              {mentorOpacity > 0.02 && (
                <g opacity={mentorOpacity}>
                  <SculptedSilhouette
                    {...V10_THOBE_STYLE}
                    pose={mentorPose}
                    viewAngle="threeQuarter"
                    facing={rtl.forwardFacing}
                    x={rtl.speakerX}
                    y={groundY}
                    groundY={groundY}
                    scale={heroScale * 1.03}
                    thobePreset="charcoal"
                    headwear="taqiyah"
                    moodPreset="serenity"
                    lightSide="left"
                    gazeBounceColor="#FFE5A8"
                    gazeBounceIntensity={0.36 + rms * 0.14}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* AWAKENED SEEKER — True 1/z 2.5D Depth Walk (`viewAngle="back"` + rear shoulder yoke seam + glance!) */}
              {walkerFadeIn > 0.02 && (
                <g opacity={walkerFadeIn * (1 - depthWalker.depthHaze * 0.35)}>
                  <SculptedSilhouette
                    {...V10_THOBE_STYLE}
                    pose={walkerPose}
                    viewAngle="back"
                    facing={1}
                    x={depthWalker.x}
                    y={depthWalker.groundY}
                    groundY={depthWalker.groundY}
                    scale={depthWalker.scale}
                    depthWalkPhase={depthWalker.depthWalkPhase}
                    depthWalkBlend={depthWalker.depthWalkBlend}
                    thobePreset="ivory"
                    headwear="taqiyah"
                    moodPreset="serenity"
                    lightSide="top"
                    gazeBounceColor="#FFEAC0"
                    gazeBounceIntensity={0.42}
                    timeSec={localSec}
                  />
                </g>
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
