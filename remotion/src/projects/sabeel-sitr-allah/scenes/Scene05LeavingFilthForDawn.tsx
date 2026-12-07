import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  HeartLightCore,
  SculptedSilhouette,
  ShatteringChains,
  V3_POSES,
  buildV3WalkPose,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { getSitrRmsAtTime, SABEEL_SITR_CONFIG } from '../config';

/**
 * Scene 5 (58.50s - 68.00s | 295f @ 30fps) — Stepping Away From the Filth of Sin Toward Tawbah
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *  58.50s - 68.00s: "فأول الشيء أن يتشوق الإنسان إلى التوبة، وأن ينظر إلى قذارة المعصية.. إلى حقارة المعصية!"
 *  Visual Parable: On the left side of the sunlit travertine terrace lies a dark cracked tar-mire with broken iron shackles
 *  shrinking into ash; our hero glances back once in revulsion, then strides cleanly right into the luminous golden-emerald horizon!
 */
export const Scene05LeavingFilthForDawn: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_SITR_CONFIG.starts.s5 / SABEEL_SITR_CONFIG.fps}
      getRms={getSitrRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_SITR_CONFIG.plates.cosmicDawn}
      bgImageOpacity={0.94}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 45%, #2D2620 0%, #101628 58%, #070A14 100%)"
      horizonGlowColor="rgba(255, 224, 146, 0.36)"
      particleColor="#FFE8A8"
      particleSecondary="#7CC7AC"
      particleCount={30}
      particleSpeed={0.95}
      filmGrainOpacity={0.045}
      vignetteStrength={0.58}
      showLightShafts
      lightShaftColor="rgba(255, 240, 190, 0.22)"
      renderScene={({ localSec, rms }) => {
        const animFrame = Math.round(localSec * 60);
        const groundY = 1545;
        const heroScale = 1.82;

        // Smooth lateral tracking camera following hero away from the dark mire on left toward pure dawn light on right!
        const walkT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.8, 8.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 1.24 - walkT * 0.20;
        const panX = 75 - walkT * 120;
        const panY = -58 + walkT * 36;

        const heroX = 335 + walkT * 365;

        // First looks down at dark mire (`heavyTrudge` / bowed look), then turns & strides briskly into golden light!
        const strideBlend = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.4, 2.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const endPause = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.2, 9.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const walkPose = buildV3WalkPose(localSec * 4.8, false);
        const step1 = lerpV3Pose(V3_POSES.heavyTrudge, walkPose, strideBlend);
        const pose = lerpV3Pose(step1, V3_POSES.sereneRida, endPause);

        const probe = computeV3Joints(pose, heroX, 0, heroScale, 1);
        const j = computeV3Joints(pose, heroX, groundY - probe.lowestY, heroScale, 1);

        // Dark mire & shackles behind him shrink and fade to dust as he walks into clarity ("قذارة وحقارة المعصية")
        const mireShrink = interpolate(localSec, [3.2, 8.8], [0, 0.72], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return {
          camera: { zoom, panX, panY },
          moodTint: `rgba(255, 236, 184, ${(0.04 + walkT * 0.08).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s5DarkMire" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0C080A" stopOpacity="0.95" />
                  <stop offset="65%" stopColor="#2A1418" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#2A1418" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s5CleanLight" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.55 + rms * 0.15} />
                  <stop offset="50%" stopColor="#FFE49C" stopOpacity="0.26" />
                  <stop offset="100%" stopColor="#7CC7AC" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Left Side: Shrinking dark pool of filthy sin mire & discarded broken iron chain left behind! */}
              <g opacity={1 - mireShrink * 0.6}>
                <ellipse
                  cx="235"
                  cy={groundY + 12}
                  rx={195 * (1 - mireShrink * 0.45)}
                  ry={40 * (1 - mireShrink * 0.4)}
                  fill="url(#s5DarkMire)"
                />
                {/* Fading murky bubbles rising slightly off the dark mire */}
                {[0, 1, 2, 3].map((k) => {
                  const cyc = (localSec * 0.9 + k * 0.25) % 1;
                  return (
                    <circle
                      key={`mire-b-${k}`}
                      cx={170 + k * 42}
                      cy={groundY - cyc * 45}
                      r={5 + cyc * 7}
                      fill="#1D0E12"
                      stroke="#6E363A"
                      strokeWidth="1.5"
                      opacity={(1 - cyc) * 0.55}
                    />
                  );
                })}
                <ShatteringChains
                  from={{ x: 120, y: groundY + 10 }}
                  to={{ x: 315, y: groundY + 4 }}
                  links={8}
                  breakProgress={0.18 + mireShrink * 0.72}
                  tensionShake={0}
                  frame={animFrame}
                />
              </g>

              {/* Right Horizon: Pure Radiant Golden-Emerald Light Pool welcoming his clean footsteps! */}
              <circle cx="840" cy="1180" r={320 + walkT * 110} fill="url(#s5CleanLight)" />

              {/* Luminous clean golden footsteps trailing behind the traveler's stride */}
              {[385, 455, 525, 595, 665].map((fx, i) => {
                if (heroX < fx + 15) return null;
                return (
                  <ellipse
                    key={`clean-step-${i}`}
                    cx={fx}
                    cy={groundY + 4}
                    rx="32"
                    ry="7"
                    fill="#FFE8A8"
                    opacity={0.46}
                  />
                );
              })}

              {/* HERO: Striding purposefully out of dark mire into clean sunlit horizon */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                color="#261C15"
                backColor="#140E0B"
                cloakColor="#1D1510"
                scarfColor="#E0A56D"
                rimHighlight="#FFFDF2"
                glowColor="#FFE49C"
                showTunic
                showCloak
                showScarf
                scarfLength={84}
                scarfWind={1.3 - endPause * 0.5}
                showShadow
                showReflection
                reflectionOpacity={0.32}
                innerHeartGlow={0.45 + walkT * 0.52}
                frame={animFrame}
              />

              <HeartLightCore
                x={j.chest.x + 8}
                y={j.chest.y + 4}
                scale={0.78}
                awakening={0.55 + walkT * 0.42}
                frame={animFrame}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
