import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  GuidingLantern,
  SculptedCompass,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeHeadNod,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_HAET_ALSADD_CONFIG,
  V10_THOBE_STYLE,
  getSabeelHaetAlsaddRmsAtTime,
} from '../config';
import {
  GouacheSanctuaryBackdrop,
  HangingLanternChain,
  StonePedestal,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (19.50s – 31.37s · 371f · localSec 0..12.37s):
 * «ومش معنى إنك تزوجت فوق مراتك يبقى الأولى لأ.. على فكرة أكثر الناس اللي عدّدوا
 *  بتبقى الأولى أفضل من اللي فوقيها كلهم! على فكرة يعني..
 *  لكن بيبقى الإنسان وربك عز وجل {ألا يعلم من خلق وهو اللطيف الخبير}»
 *
 * Entered via Official Transition `27 — Page Flip` (Arabic RTL right spine).
 * Parable:
 *  - On the RIGHT elevated travertine pedestal («أصحاب اليمين — الأولى», x=724): the First Radiant Crown-Lantern casts a steady expansive warm halo.
 *  - On the LEFT (x=280..410): 3 smaller softer lanterns suspend higher.
 *  - Conversational lighthearted micro-acting: `dismissiveWave` + `computeHeadShake` on «يبقى الأولى لأ» (local 1.8s), then warm `dialogueExplain` + `computeHeadNod` on «الأولى أفضل» (local 4.8s & 7.6s).
 *  - At local 8.5s (global 28.0s, «ألا يعلم من خلق وهو اللطيف الخبير»): camera floats upward revealing the ornate **Brass Compass of Fitrah** (`SculptedCompass`) locked dead-straight at `0°` true north!
 */
export const Scene03TheFirstLantern: React.FC = () => {
  const sceneStart = SABEEL_HAET_ALSADD_CONFIG.starts.s3 / 30; // 19.50s

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStart}
      getRms={getSabeelHaetAlsaddRmsAtTime}
      moodPreset="comedic"
      bgImage={SABEEL_HAET_ALSADD_CONFIG.plates.sanctuary || undefined}
      bgImageOpacity={0.92}
      bgImageScale={1.16}
      bgImageFilter="brightness(0.56) contrast(1.08) saturate(1.02)"
      particleCount={30}
      foregroundDustCount={8}
      particleSpeed={0.5}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1390;
        const heroScale = 2.02;

        // Shot grammar: Medium Hero (1.16x) -> Warm MCU toward First Lantern (1.42x) -> Contemplative Compass Reveal (1.12x)
        const mcuT = smoothStep(localSec, 3.2, 5.4) * (1 - smoothStep(localSec, 7.8, 9.4));
        const compassT = smoothStep(localSec, 8.3, 10.1);

        const baseZoom = 1.14 + mcuT * 0.28 + compassT * 0.04;
        const basePanX = -mcuT * 92 + Math.sin(localSec * 0.9) * 4;
        const basePanY = -105 - mcuT * 60 + compassT * 210;

        // Lighthearted punch on «بتبقى الأولى أفضل» (global 24.9s -> local 5.4s)
        const punchBest = computeQuickPunchIn(localSec, {
          atSec: 5.2,
          zoomBoost: 0.06,
          panX: -18,
          panY: -12,
          attackSec: 0.16,
          holdSec: 0.4,
          releaseSec: 0.95,
          vignetteBoost: 0.08,
          microShakePx: 0,
        });

        // Hero facing & poses: warm interactive storytelling
        const dismissT = smoothStep(localSec, 1.4, 2.1) * (1 - smoothStep(localSec, 3.0, 3.6));
        const praiseRightT = smoothStep(localSec, 3.8, 5.0) * (1 - smoothStep(localSec, 8.1, 8.9));
        const lookCompassT = smoothStep(localSec, 8.4, 9.6);

        let pose: V3Pose = V3_POSES.dialogueExplain;
        pose = lerpV3Pose(pose, V3_POSES.dismissiveWave, dismissT * 0.85);
        pose = lerpV3Pose(
          pose,
          {
            ...V3_POSES.pointingHorizon,
            torsoLean: 4,
            headTilt: -6,
            rShoulder: 56,
            rElbow: 24,
            rHandGesture: 'openSpread',
            lShoulder: 36,
            lElbow: 74,
            lHandGesture: 'heartRest',
          },
          praiseRightT * 0.9
        );
        pose = lerpV3Pose(pose, V3_POSES.aweLookUp, lookCompassT * 0.85);

        const shakeNo = computeHeadShake(localSec, 1.55, { cycles: 2, durationSec: 0.95, intensity: 0.6 });
        const nodYes = computeHeadNod(localSec, 5.05, { count: 2, durationSec: 0.9, depthDeg: 10 });
        const nodAside = computeHeadNod(localSec, 7.25, { count: 1, durationSec: 0.6, depthDeg: 8 });
        const deepSigh = computeBreathSigh(localSec, 8.5, { durationSec: 1.25, strength: 0.85 });
        const heroPose = applyMicroActing(pose, shakeNo, nodYes, nodAside, deepSigh);

        // Turn smoothly toward the First Lantern on the RIGHT (+1) when praising it!
        const heroFacing: 1 | -1 = localSec >= 3.7 && localSec <= 8.7 ? 1 : -1;
        const firstGlow = 1.05 + smoothStep(localSec, 4.2, 6.2) * 0.45 + rms * 0.16;
        const othersDim = 0.65 - smoothStep(localSec, 4.4, 6.2) * 0.25;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + punchBest.zoomDelta),
            panX: basePanX + punchBest.panXDelta,
            panY: basePanY + punchBest.panYDelta,
            tiltX: compassT * 0.9,
            hasOwnMotion: true,
          },
          vignetteBoost: punchBest.vignetteBoost + compassT * 0.08,
          moodTint:
            compassT > 0.02
              ? `rgba(255, 224, 152, ${(compassT * 0.08).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {!SABEEL_HAET_ALSADD_CONFIG.plates.sanctuary && (
                <GouacheSanctuaryBackdrop floorY={groundY} lightVariant="warmAmber" archCenterX={560} archWidth={560} />
              )}
              <ArchitecturalSkylightShaft
                x={742}
                floorY={groundY}
                topWidth={160}
                bottomWidth={360}
                openProgress={0.52 + praiseRightT * 0.45}
                lightColor="#FFE9AE"
                rms={rms}
                timeSec={localSec}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 3 smaller lanterns softly dimmer on the LEFT */}
              {[
                { x: 258, y: 815, sc: 0.92, ph: 0.4 },
                { x: 334, y: 775, sc: 0.95, ph: 1.7 },
                { x: 408, y: 822, sc: 0.9, ph: 2.9 },
              ].map((l, i) => (
                <g key={i} opacity={0.85 - compassT * 0.35}>
                  <HangingLanternChain x={l.x} topY={420} lanternY={l.y} opacity={0.45} />
                  <GuidingLantern
                    x={l.x}
                    y={l.y}
                    scale={l.sc}
                    swingDeg={Math.sin(localSec * 1.4 + l.ph) * 2.5}
                    glowIntensity={othersDim}
                    glowColor="#F0C78E"
                    timeSec={localSec}
                  />
                </g>
              ))}

              {/* THE FIRST LANTERN — elevated on RIGHT travertine pedestal («الأولى أفضل») */}
              <g opacity={1 - compassT * 0.25}>
                <StonePedestal x={742} floorY={groundY} height={190} width={118} highlighted />
                {/* Delicate brass ring framing the first lantern (uses GuidingLantern's own smooth radial aura!) */}
                <circle
                  cx={742}
                  cy={groundY - 256}
                  r={112 + praiseRightT * 34}
                  fill="none"
                  stroke="#FFE8AA"
                  strokeWidth={2.2}
                  strokeDasharray="10 8"
                  opacity={0.28 + praiseRightT * 0.36}
                />
                <GuidingLantern
                  x={742}
                  y={groundY - 318}
                  scale={1.58}
                  swingDeg={0}
                  glowIntensity={firstGlow * 1.12}
                  glowColor="#FFEBA8"
                  timeSec={localSec}
                />
              </g>

              {/* {ألا يعلم من خلق وهو اللطيف الخبير}: Pure Straight Fitrah Compass appearing overhead! */}
              {compassT > 0.02 && (
                <g opacity={compassT}>
                  <circle cx={540} cy={580} r={168} fill="#FFE6A4" opacity={0.14 * compassT} />
                  <circle
                    cx={540}
                    cy={580}
                    r={148}
                    fill="none"
                    stroke="#FFE29E"
                    strokeWidth={2}
                    strokeDasharray="8 10"
                    opacity={0.48 * compassT}
                  />
                  <SculptedCompass
                    x={540}
                    y={580}
                    scale={1.16 + compassT * 0.14}
                    lockProgress={1}
                    targetAngleDeg={0}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Warm conversational storyteller character standing grounded inside dual safe band */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={heroFacing}
                x={534}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="charcoal"
                moodPreset="comedic"
                lightSide="right"
                gazeBounceColor="#FFE8AE"
                gazeBounceIntensity={0.35 + rms * 0.14}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 8} topColor="#22170F" bottomColor="#0A0705" opacity={0.86} />
            </svg>
          ),
        };
      }}
    />
  );
};
