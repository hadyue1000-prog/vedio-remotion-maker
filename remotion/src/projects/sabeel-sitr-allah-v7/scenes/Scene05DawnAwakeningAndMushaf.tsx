import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  ModernWindowBlinds,
  SculptedSilhouette,
  V3_POSES,
  buildV3WalkPose,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_SITR_V7_CONFIG, getSitrV7RmsAtTime } from '../config';

/**
 * Scene 5 (58.50s - 68.00s | 295f @ 30fps) — Bespoke Scene-Specific Visual: Seeing the Filth of Sin & Stepping into Pure Fajr Light
 * Spoken sync ("أن يتشوق الإنسان إلى التوبة، وأن ينظر إلى قذارة المعصية.. إلى حقارة المعصية"):
 *   Behind him on the dark left floor lies a bespoke dark tar/mud stain with curling sour vapor drying & shrinking away,
 *   while our spotless Ivory Thobe hero steps cleanly into golden Fajr morning sunlight streaming through his window!
 *   ZERO unrelated Mushaf/flower/tower templates!
 */
export const Scene05DawnAwakeningAndMushaf: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_SITR_V7_CONFIG.starts.s5 / SABEEL_SITR_V7_CONFIG.fps}
      getRms={getSitrV7RmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_SITR_V7_CONFIG.plates.nightBedroom}
      bgImageOpacity={0.72}
      bgImageScale={1.2}
      skyGradient="radial-gradient(ellipse at 76% 28%, #47311F 0%, #1F1611 58%, #0E0A08 100%)"
      horizonGlowColor="rgba(255, 224, 138, 0.4)"
      particleColor="#FFE8A8"
      particleSecondary="#BA855E"
      particleCount={22}
      particleSpeed={0.95}
      filmGrainOpacity={0.04}
      vignetteStrength={0.72}
      showLightShafts
      lightShaftColor="rgba(255, 232, 168, 0.24)"
      renderScene={({ localSec, rms }) => {
        const groundY = 1565;
        const heroScale = 2.15;

        const walkProgress = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.2, 5.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const settleT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.4, 7.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const stainFade = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.0, 8.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const heroX = interpolate(walkProgress, [0, 1], [365, 650]);
        const walkPose = buildV3WalkPose(localSec * 4.4, false);
        const pose = lerpV3Pose(walkPose, V3_POSES.sincereYearning, settleT);

        const zoom = 1.12 - walkProgress * 0.06 + settleT * 0.08 + rms * 0.02;
        const panX = 35 - walkProgress * 75;
        const panY = -105 + settleT * 20;

        return {
          camera: { zoom, panX, panY },
          moodTint: `rgba(255, 214, 138, ${(0.08 + walkProgress * 0.09).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s5v7TarGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#090708" stopOpacity="0.92" />
                  <stop offset="65%" stopColor="#1D1618" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#1D1618" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s5v7DawnFloor" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF5D2" stopOpacity="0.52" />
                  <stop offset="60%" stopColor="#FFE08A" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Warm Fajr Morning Window streaming clean sunlight across the right side of the room */}
              <ModernWindowBlinds x={775} y={635} width={310} height={385} mode="dawnRays" timeSec={localSec} />

              {/* Bespoke Scene-Specific Visual: Dark tar/ash filth puddle left behind on the floor ("قذارة المعصية.. حقارة المعصية") shrinking & crumbling into dust! */}
              <g
                transform={`translate(225, ${groundY + 4}) scale(${(1 - stainFade * 0.35).toFixed(3)})`}
                opacity={Math.max(0.18, 1 - stainFade * 0.72)}
              >
                <ellipse cx="0" cy="0" rx="135" ry="26" fill="url(#s5v7TarGrad)" />
                <path
                  d="M -92 2 Q -54 -14 -12 -6 Q 38 -16 86 0 Q 46 14 -14 10 Q -62 15 -92 2 Z"
                  fill="#141013"
                  stroke="#3A2B2E"
                  strokeWidth="1.6"
                />
                {/* Faint sour ash wisps dissolving backward away from the dawn */}
                {[0, 1, 2, 3].map((k) => {
                  const p = (localSec * 0.45 + k * 0.25) % 1;
                  const wx = -45 + k * 28 - p * 35;
                  const wy = -12 - p * 85;
                  return (
                    <circle
                      key={k}
                      cx={wx}
                      cy={wy}
                      r={5 + p * 11}
                      fill="#231B1F"
                      opacity={(1 - p) * 0.42 * (1 - stainFade * 0.6)}
                    />
                  );
                })}
              </g>

              {/* Clean warm golden pool of Fajr dawn welcoming his footsteps on the right */}
              <ellipse cx="755" cy={groundY + 4} rx={210 + settleT * 45} ry="34" fill="url(#s5v7DawnFloor)" />

              {/* HERO: Crisp Spotless Ivory Arabic Thobe stepping cleanly out of darkness into Fajr light */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                thobePreset="ivory"
                innerHeartGlow={0.38 + settleT * 0.38}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
