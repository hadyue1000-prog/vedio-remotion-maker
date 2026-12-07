import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  PrayerMatSanctuary,
  SculptedSilhouette,
  V3_POSES,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_SITR_V7_CONFIG, getSitrV7RmsAtTime } from '../config';

/**
 * Scene 4 (42.50s - 58.50s | 492f @ 30fps) — ONE Raw Quranic Visual: "ضاقت عليهم الأرض بما رحبت.. لا ملجأ من الله إلا إليه، ثم تاب عليهم!"
 * Pure, uncluttered cinematic power: Towering dark stone walls pressing inward symmetrically around our Thobe hero,
 * collapsing him into grounded Sujood on the prayer mat — and the instant he submits, the dark walls split open
 * into blazing golden mercy! ZERO random clocks, ZERO giant padlocks, ZERO floating hearts!
 */
export const Scene04EarthTightensAndSujoodRefuge: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_SITR_V7_CONFIG.starts.s4 / SABEEL_SITR_V7_CONFIG.fps}
      getRms={getSitrV7RmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_SITR_V7_CONFIG.plates.closingWalls}
      bgImageOpacity={0.94}
      bgImageScale={1.18}
      skyGradient="radial-gradient(ellipse at 50% 30%, #241914 0%, #0E0B0B 60%, #050404 100%)"
      horizonGlowColor="rgba(255, 224, 138, 0.34)"
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={22}
      particleSpeed={1.0}
      filmGrainOpacity={0.05}
      vignetteStrength={0.86}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1615;
        const heroX = 540;
        const heroScale = 2.08;

        const squeezeT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.5, 10.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const releaseT = Easing.out(Easing.exp)(
          interpolate(localSec, [11.55, 13.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const dropKneel = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.8, 9.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const dropSujood = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [10.4, 11.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let pose = lerpV3Pose(V3_POSES.trappedPush, V3_POSES.burdenedKneel, dropKneel);
        pose = lerpV3Pose(pose, V3_POSES.prostrationSujood, dropSujood);

        const wallShift = squeezeT * 215 * (1 - releaseT * 1.65);
        const wallOpacity = Math.max(0, 0.96 - releaseT * 0.92);

        const impactShake = Math.exp(-Math.abs(localSec - 11.65) * 9) * 12 * (localSec >= 11.5 ? 1 : 0);
        const shakeX = Math.sin(localSec * 140) * impactShake;
        const shakeY = Math.cos(localSec * 125) * impactShake * 0.7;

        const zoom = 1.06 + squeezeT * 0.16 - releaseT * 0.14 + rms * 0.025;
        const panY = -55 - squeezeT * 45 + releaseT * 55;

        return {
          camera: { zoom, panX: 0, panY, shakeX, shakeY },
          moodTint: `rgba(${releaseT > 0.1 ? '255, 224, 150' : '24, 12, 14'}, ${(releaseT * 0.18 + squeezeT * (1 - releaseT) * 0.12).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s4v7SeamLight" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.34 + releaseT * 0.6} />
                  <stop offset="55%" stopColor="#FFE49C" stopOpacity={0.2 + releaseT * 0.44} />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity={0.06 + releaseT * 0.34} />
                </linearGradient>
                <radialGradient id="s4v7Burst" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.82 * releaseT} />
                  <stop offset="45%" stopColor="#FFE49C" stopOpacity={0.38 * releaseT} />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Expanding vertical heavenly seam bursting wide open upon Sujood */}
              <polygon
                points={`${480 - releaseT * 360},-40 ${600 + releaseT * 360},-40 ${650 + releaseT * 430},${groundY + 60} ${430 - releaseT * 430},${groundY + 60}`}
                fill="url(#s4v7SeamLight)"
              />

              {releaseT > 0.02 && <circle cx={heroX} cy={groundY - 220} r={460 * releaseT} fill="url(#s4v7Burst)" />}

              {/* Grounded Prayer Mat glowing quietly beneath his Sujood */}
              <g opacity={interpolate(localSec, [9.2, 11.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}>
                <PrayerMatSanctuary x={560} groundY={groundY + 6} scale={1.18} glow={0.5 + releaseT * 0.45} />
              </g>

              {/* HERO: Authentic Arabic Thobe pushing closing earth -> surrendering in humble Sujood */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                thobePreset={releaseT > 0.25 ? 'ivory' : 'sand'}
                rimHighlight="#FFF7DF"
                glowColor="#FFE49C"
                tremor={squeezeT * (1 - releaseT) * 0.45}
                innerHeartGlow={0.18 + releaseT * 0.72}
                timeSec={localSec}
              />

              {/* Towering dark closing basalt walls ("ضاقت عليهم الأرض بما رحبت") */}
              {wallOpacity > 0.02 && (
                <g opacity={wallOpacity}>
                  <path
                    d={`M -120 -60 L ${(175 + wallShift).toFixed(1)} -60 L ${(215 + wallShift).toFixed(1)} 520 L ${(160 + wallShift).toFixed(1)} 1120 L ${(225 + wallShift).toFixed(1)} 1980 L -120 1980 Z`}
                    fill="#0D0A0C"
                    stroke="#3D2B24"
                    strokeWidth="4"
                  />
                  <path
                    d={`M 1200 -60 L ${(905 - wallShift).toFixed(1)} -60 L ${(865 - wallShift).toFixed(1)} 520 L ${(920 - wallShift).toFixed(1)} 1120 L ${(855 - wallShift).toFixed(1)} 1980 L 1200 1980 Z`}
                    fill="#0D0A0C"
                    stroke="#3D2B24"
                    strokeWidth="4"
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
