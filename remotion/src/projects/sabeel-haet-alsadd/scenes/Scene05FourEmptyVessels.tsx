import React, { useId } from 'react';
import {
  CinemaCameraShell,
  GuidingLantern,
  ModernWindowBlinds,
  SculptedSilhouette,
  V3_POSES,
  WallCastShadow,
  applyMicroActing,
  computeBreathSigh,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_HAET_ALSADD_CONFIG,
  V10_THOBE_STYLE,
  getSabeelHaetAlsaddRmsAtTime,
} from '../config';
import {
  CrackedLightVessel,
  HangingLanternChain,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 5 (43.70s – 54.70s · 344f · localSec 0..11.47s):
 * «إنك بعد ما تتزوج مش هتكتفي بزوجة..
 *  بل أقول لك لو اتجوزت أربعة مش هتكتفي بالأربعة! صدّقني..
 *  هتفاجأ تلاقي نفسك ما بقتش تكتفي بالحلال!»
 *
 * Entered via clean Hard Cut (0f) right on breath valley `43.70s`.
 * Parable («الوعاء المثقوب» — The Cracked Vessel):
 *  - Warm brass lanterns multiply around him inside his home: 1 lantern (`0.4s`), then all 4 (`2.9s` — «لو اتجوزت أربعة»)!
 *  - Suspended before him, golden liquid light pours into a blown-glass vessel (`CrackedLightVessel`), yet leaks endlessly out a hairline dark-blue bottom crack — it never fills!
 *  - Despite the rich golden glow on his RIGHT, his head involuntarily pulls LEFT (`headYaw = -0.88`) toward a cold narrow midnight window slit!
 */
export const Scene05FourEmptyVessels: React.FC = () => {
  const sceneStart = SABEEL_HAET_ALSADD_CONFIG.starts.s5 / 30; // 43.70s
  const glowId = `s5-warm-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={sceneStart}
      getRms={getSabeelHaetAlsaddRmsAtTime}
      moodPreset="sorrow"
      bgImage={SABEEL_HAET_ALSADD_CONFIG.plates.nightRoom || undefined}
      bgImageOpacity={0.88}
      bgImageScale={1.16}
      bgImageFilter="brightness(0.74) contrast(1.06) saturate(0.95)"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.48}
      filmGrainOpacity={0.055}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1390;
        const heroScale = 2.02;

        // Shot progression: Medium Hero (1.18x) -> Wide showing all 4 lanterns (1.03x) -> Close sorrowful MCU on leaking vessel (1.42x)
        const wideFour = smoothStep(localSec, 2.4, 4.4);
        const closeVessel = smoothStep(localSec, 6.8, 9.6);
        const baseZoom = 1.18 - wideFour * 0.15 + closeVessel * 0.36;
        const basePanX = -30 * (1 - wideFour) + 24 * closeVessel + Math.sin(localSec * 0.85) * 3.5;
        const basePanY = -110 * (1 - wideFour * 0.45) - 65 * closeVessel;

        // Dramatic beat on «الأربعة! صدّقني» (local ~4.8s -> global 48.5s) and «بالحلال» (local ~8.8s)
        const punchFour = computeQuickPunchIn(localSec, {
          atSec: 4.5,
          zoomBoost: 0.08,
          panY: -16,
          attackSec: 0.16,
          holdSec: 0.4,
          releaseSec: 1.0,
          vignetteBoost: 0.16,
          microShakePx: 2.8,
        });

        const fourReveal = smoothStep(localSec, 2.75, 4.1);
        const lanternList = [
          { x: 758, y: 745, on: smoothStep(localSec, 0.1, 0.7), sc: 1.18 },
          { x: 676, y: 692, on: smoothStep(localSec, 2.75, 3.35), sc: 1.08 },
          { x: 594, y: 740, on: smoothStep(localSec, 3.25, 3.85), sc: 1.05 },
          { x: 512, y: 702, on: smoothStep(localSec, 3.75, 4.35), sc: 1.02 },
        ];

        // Vessel tries to fill when 4 lanterns bloom, yet leak immediately drains it low
        const fillRatio = 0.28 + fourReveal * 0.14 - smoothStep(localSec, 4.4, 9.8) * 0.18 + Math.sin(localSec * 3.1) * 0.02;
        const leakIntensity = 0.65 + smoothStep(localSec, 3.6, 6.2) * 0.35;

        // Restless hero turns his head LEFT away from the warm lanterns on his RIGHT!
        const gazeDriftLeft = -0.35 - smoothStep(localSec, 1.5, 4.0) * 0.52 - Math.sin(localSec * 1.4) * 0.08;
        const heartSorrowT = smoothStep(localSec, 6.8, 8.6);
        const basePose = lerpV3Pose(
          {
            ...V3_POSES.headTurnLeft,
            headYaw: gazeDriftLeft,
            headTilt: 6,
            torsoLean: 5,
          },
          {
            ...V3_POSES.heartTouch,
            headYaw: gazeDriftLeft * 0.85,
            headTilt: 16,
            torsoLean: 10,
          },
          heartSorrowT
        );
        const shakeNotEnough = computeHeadShake(localSec, 5.2, { cycles: 2, durationSec: 0.95, intensity: 0.48 });
        const heavySigh = computeBreathSigh(localSec, 7.6, { durationSec: 1.45, strength: 1.05 });
        const heroPose = applyMicroActing(basePose, shakeNotEnough, heavySigh);

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + punchFour.zoomDelta),
            panX: basePanX + punchFour.panXDelta,
            panY: basePanY + punchFour.panYDelta,
            shakeX: punchFour.shakeX,
            shakeY: punchFour.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: punchFour.vignetteBoost + closeVessel * 0.14,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <defs>
                <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE8AE" stopOpacity={0.26 + fourReveal * 0.14} />
                  <stop offset="48%" stopColor="#E6B875" stopOpacity={0.11 + fourReveal * 0.08} />
                  <stop offset="100%" stopColor="#E6B875" stopOpacity={0} />
                </radialGradient>
              </defs>
              {/* Silky feathered warm candlelit aura behind the RIGHT lawful home lanterns */}
              <ellipse cx={645} cy={835} rx={440} ry={470} fill={`url(#${glowId})`} />
              <WallCastShadow shape="rect" x={188} y={540} width={118} height={460} offsetX={8} offsetY={12} opacity={0.5} />
              <ModernWindowBlinds
                x={247}
                y={770}
                width={118}
                height={460}
                mode="nightRain"
                beamSide="right"
                timeSec={localSec}
              />
              <line x1={-120} y1={groundY} x2={1200} y2={groundY} stroke="#6E6358" strokeWidth={1.8} opacity={0.28} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 4 abundant warm golden lanterns on the RIGHT (1 -> 4) */}
              {lanternList.map((l, i) => (
                <g key={i} opacity={0.18 + l.on * 0.82}>
                  <HangingLanternChain x={l.x} topY={380} lanternY={l.y} opacity={0.5 * l.on + 0.12} />
                  <GuidingLantern
                    x={l.x}
                    y={l.y}
                    scale={l.sc}
                    swingDeg={Math.sin(localSec * 1.2 + i * 1.3) * 1.8}
                    glowIntensity={0.08 + l.on * (0.88 + rms * 0.14)}
                    glowColor="#FFE29C"
                    timeSec={localSec}
                  />
                </g>
              ))}

              {/* Centerpiece Parable: Cracked Glass Vessel endlessly leaking golden light */}
              <CrackedLightVessel
                x={418}
                y={1045}
                scale={1.08 + closeVessel * 0.08}
                fillRatio={fillRatio}
                leakIntensity={leakIntensity}
                timeSec={localSec}
              />
              {/* Fading golden puddle beneath the leaking crack */}
              <ellipse cx={418} cy={groundY + 2} rx={58} ry={10} fill="#FFE096" opacity={0.22 * leakIntensity} />

              {/* Hero standing surrounded by golden light on his right, yet glancing anxiously LEFT! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="front"
                facing={-1}
                x={638}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="slate"
                moodPreset="sorrow"
                lightSide="right"
                gazeBounceColor="#7CB2F5"
                gazeBounceIntensity={0.38 + rms * 0.12}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 6} topColor="#0B101C" bottomColor="#04070E" opacity={0.9} />
            </svg>
          ),
        };
      }}
    />
  );
};
