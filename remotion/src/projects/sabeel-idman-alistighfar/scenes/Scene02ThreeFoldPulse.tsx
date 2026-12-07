import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  buildV3WalkPose,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getVoiceRmsAtTime, SABEEL_ISTIGHFAR_CONFIG } from '../config';

/**
 * Scene 2 (8.25s - 16.50s) — Pure Visual Storytelling (ZERO Text):
 * Spoken: "الذي يُدمن الاستغفار، ويلازم الاستغفار، ويكثر من الاستغفار... فإنه..."
 * Visual Parable:
 * - Retina Contrast Shock into sunlit sandstone colonnade (`bg-02-golden-colonnade.jpg`).
 * - Traveler strides forward across the frame (`x: 340 -> 640`) as 3 escalating solar momentum rings
 *   lock into orbit around them on each vocal beat, culminating in a gravitational crouch & golden singularity implosion!
 */
export const Scene02ThreeFoldPulse: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_ISTIGHFAR_CONFIG.starts.s2 / 60}
      getRms={getVoiceRmsAtTime}
      themeMode="parchmentLight"
      bgImage={SABEEL_ISTIGHFAR_CONFIG.plates.s2GoldenColonnade}
      bgImageOpacity={0.94}
      bgImageScale={1.16}
      particleColor="#BA855E"
      particleSecondary="#7A4C2B"
      particleCount={36}
      particleSpeed={1.25}
      filmGrainOpacity={0.07}
      vignetteStrength={0.78}
      renderScene={({ frame, fps, localSec, rms }) => {
        const ring1 = spring({
          frame: Math.max(0, frame - Math.round(0.35 * fps)),
          fps,
          config: { damping: 13, stiffness: 140 },
        });
        const ring2 = spring({
          frame: Math.max(0, frame - Math.round(2.55 * fps)),
          fps,
          config: { damping: 13, stiffness: 145 },
        });
        const ring3 = spring({
          frame: Math.max(0, frame - Math.round(4.1 * fps)),
          fps,
          config: { damping: 12, stiffness: 155 },
        });
        const crouchStart = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.55, 7.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const implode = Easing.in(Easing.exp)(
          interpolate(localSec, [7.15, 8.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom = 1.04 + ring1 * 0.08 + ring2 * 0.14 + ring3 * 0.18 + implode * 0.28;
        const panY = -(ring2 * 22 + ring3 * 40) + crouchStart * 38;
        const rotateDeg = ring2 * -1.6 + ring3 * 1.1;
        const shakeX = implode > 0.05 ? Math.sin(frame * 3.1) * implode * 14 : 0;
        const shakeY = implode > 0.05 ? Math.cos(frame * 2.7) * implode * 10 : 0;

        // Real spatial progression across the colonnade instead of standing frozen at x=540
        const heroX = interpolate(localSec, [0, 6.8], [390, 560], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const walkPhase = localSec * (5.2 + ring2 * 1.4 + ring3 * 1.8);
        const floorY = 1525;
        const strideBob = Math.abs(Math.sin(walkPhase)) * -12 * (1 - crouchStart);
        const heroPose = lerpV3Pose(buildV3WalkPose(walkPhase, false), V3_POSES.warpDash, crouchStart);
        const heroScale = 1.62;
        const heroY = floorY - v3Lerp(208, 178, crouchStart) + strideBob;
        const ringShrink = 1 - implode * 0.72;

        return {
          camera: { zoom, panY, rotateDeg, shakeX, shakeY },
          foregroundBlurPx: 4,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s2SolarCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="#FFD873" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Glowing golden footsteps left behind along the sunlit travertine path */}
              {[330, 410, 485].map((fx, i) => {
                const active = i === 0 ? ring1 : i === 1 ? ring2 : ring3;
                if (active <= 0.02) return null;
                return (
                  <ellipse
                    key={i}
                    cx={fx}
                    cy={floorY + 4}
                    rx={36 * active}
                    ry={9 * active}
                    fill="#D4883A"
                    opacity={0.42 * (1 - implode)}
                  />
                );
              })}

              <g transform={`translate(${heroX}, 1175) scale(${ringShrink})`}>
                <circle cx="0" cy="0" r={160 + ring3 * 165 + rms * 45} fill="url(#s2SolarCore)" />
                {ring1 > 0.01 && (
                  <circle
                    cx="0"
                    cy="0"
                    r={240 * ring1}
                    fill="none"
                    stroke="#8A4E24"
                    strokeWidth="5"
                    strokeDasharray="24 14"
                    strokeDashoffset={-frame * 2.2}
                    opacity={0.78}
                  />
                )}
                {ring2 > 0.01 && (
                  <circle
                    cx="0"
                    cy="0"
                    r={335 * ring2}
                    fill="none"
                    stroke="#A86B38"
                    strokeWidth="4"
                    strokeDasharray="42 18"
                    strokeDashoffset={frame * 2.9}
                    opacity={0.8}
                  />
                )}
                {ring3 > 0.01 && (
                  <g opacity={ring3}>
                    <circle
                      cx="0"
                      cy="0"
                      r={430 * ring3}
                      fill="none"
                      stroke="#6C3D1D"
                      strokeWidth="3"
                      strokeDasharray="12 10"
                      strokeDashoffset={-frame * 4.2}
                      opacity={0.68}
                    />
                    {Array.from({ length: 24 }).map((_, i) => {
                      const ang = frame * 0.065 + (i / 24) * Math.PI * 2;
                      return (
                        <circle
                          key={i}
                          cx={Math.cos(ang) * 430 * ring3}
                          cy={Math.sin(ang) * 430 * ring3}
                          r={i % 3 === 0 ? 11 : 6.5}
                          fill={i % 2 === 0 ? '#FFF6DC' : '#BA7A3B'}
                          stroke="#6A3C1C"
                          strokeWidth="2"
                        />
                      );
                    })}
                  </g>
                )}
              </g>

              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={heroY}
                scale={heroScale}
                facing={1}
                color="#1B120D"
                backColor="#443025"
                glowColor="#BA855E"
                rimHighlight="#FFF4D6"
                showScarf
                scarfColor="#C26F35"
                scarfLength={145}
                scarfWind={1.6 + ring2 * 0.6 + ring3 * 0.8 + implode * 1.4}
                showCloak
                cloakColor="#332219"
                showReflection
                reflectionOpacity={0.24}
                shadowY={floorY + 3}
                frame={frame}
              />

              {implode > 0.02 && (
                <g opacity={implode}>
                  <circle cx={heroX} cy="1175" r={45 + implode * 175} fill="rgba(255, 250, 232, 0.9)" />
                  <circle
                    cx={heroX}
                    cy="1175"
                    r={180 * (1 - implode) + 40}
                    fill="none"
                    stroke="#FFE08A"
                    strokeWidth="12"
                  />
                </g>
              )}
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {[240, 620, 1280, 1620].map((y, i) => {
                const sx = 1280 - ((frame * (18 + i * 5 + ring3 * 12) + i * 290) % 1680);
                return (
                  <rect
                    key={i}
                    x={sx}
                    y={y}
                    width={180 + ring3 * 140}
                    height={6 + (i % 2) * 4}
                    rx={5}
                    fill="#8A4E24"
                    opacity={0.2 + ring3 * 0.16}
                  />
                );
              })}
            </svg>
          ),
        };
      }}
    />
  );
};
