import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  FlockOfBirds,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_SITR_V7_CONFIG, getSitrV7RmsAtTime } from '../config';

/**
 * Scene 6 (68.00s - 81.00s | 402f @ 30fps) — Bespoke Cosmic Finale: "أن الله غفورٌ قهار.. هيجيبك وأنت في أي حتة!"
 * Pure, awe-inspiring minimalist visual contrast:
 *   Our Ivory Arabic Thobe hero stands humbled on a vast reflective Fajr horizon as sweeping Warm Golden Rays of Mercy (غفور)
 *   and Majestic Expanding Celestial Horizon Arcs of Omnipotent Reach (قهار — هيجيبك في أي حتة) embrace the entire sky,
 *   with a distant flock of sculpted birds soaring freely! ZERO giant floating compass/portal/heart stickers!
 */
export const Scene06ForgivingAndOmnipotentFinale: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={SABEEL_SITR_V7_CONFIG.starts.s6 / SABEEL_SITR_V7_CONFIG.fps}
      getRms={getSitrV7RmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_SITR_V7_CONFIG.plates.fajrMajesty}
      bgImageOpacity={0.95}
      bgImageScale={1.15}
      skyGradient="radial-gradient(ellipse at 50% 42%, #3D2E20 0%, #151B2E 56%, #070912 100%)"
      horizonGlowColor="rgba(255, 228, 156, 0.48)"
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={30}
      particleSpeed={0.95}
      filmGrainOpacity={0.04}
      vignetteStrength={0.68}
      showLightShafts
      lightShaftColor="rgba(255, 236, 178, 0.28)"
      renderScene={({ localSec, rms }) => {
        const groundY = 1565;
        const heroX = 540;

        const mercyOpen = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.3, 4.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const majestyT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.4, 9.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const birdsProg = interpolate(localSec, [0.8, 11.5], [0, 1.05], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        let pose = lerpV3Pose(V3_POSES.sereneRida, V3_POSES.radiantRelease, mercyOpen * 0.62);
        pose = lerpV3Pose(pose, V3_POSES.aweLookUp, majestyT * 0.78);

        const heroScale = 2.04 - majestyT * 0.26;
        const probe = computeV3Joints(pose, heroX, 0, heroScale, 1);
        const j = computeV3Joints(pose, heroX, groundY - probe.lowestY, heroScale, 1);

        const zoom = 1.15 - majestyT * 0.14 + rms * 0.02;
        const panY = -105 + majestyT * 70;

        return {
          camera: { zoom, panX: 0, panY },
          moodTint: `rgba(${majestyT > 0.4 ? '140, 182, 240' : '255, 224, 148'}, ${(0.07 + majestyT * 0.05).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s6v7MercySun" cx="50%" cy="62%" r="52%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.62 * mercyOpen} />
                  <stop offset="46%" stopColor="#FFE08A" stopOpacity={0.28 * mercyOpen} />
                  <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Warm rising horizon glow of Forgiveness ("غفور") */}
              <circle cx="540" cy="1290" r={460 + mercyOpen * 120} fill="url(#s6v7MercySun)" />

              {/* Bespoke Scene-Specific Visual: Vast Majestic Cosmic Horizon Arcs of Omnipotent Reach ("قهار — هيجيبك في أي حتة!") */}
              {majestyT > 0.03 && (
                <g opacity={majestyT * 0.52}>
                  {[360, 520, 690].map((r, idx) => (
                    <circle
                      key={idx}
                      cx="540"
                      cy="1280"
                      r={r + rms * 14}
                      fill="none"
                      stroke={idx === 1 ? '#FFE49C' : '#8CB6F0'}
                      strokeWidth={idx === 1 ? '2.2' : '1.6'}
                      strokeDasharray={idx === 0 ? '26 16' : idx === 1 ? '14 14' : '40 22'}
                      strokeDashoffset={idx % 2 === 0 ? -localSec * 36 : localSec * 28}
                    />
                  ))}
                </g>
              )}

              {/* Sculpted Birds soaring freely in the upper distance */}
              <FlockOfBirds originX={230} originY={1140} count={7} progress={birdsProg} direction={1} color="#FFFDF5" timeSec={localSec} />

              {/* HERO: Dignified Full-Length Ivory Arabic Thobe standing humbled before Mercy & Majesty */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                thobePreset="ivory"
                innerHeartGlow={0.58 + mercyOpen * 0.25}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
