import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  GlowingSmartphone,
  LivingTearDrop,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_SITR_V7_CONFIG, getSitrV7RmsAtTime } from '../config';

/**
 * Scene 3 (26.00s - 42.50s | 505f @ 30fps) — ONE Pure Emotional Arc: Hayaa' (الحياء), Single Delicate Tear & Putting Sin Down
 * Clean minimalist portrait: Close focus on our Sand Thobe hero bowing in deep shyness, a realistic delicate tear
 * falling & rippling softly on the floor, and decisively dropping & shutting off the pocket-sized phone to face warm light.
 * ZERO oversized floating heart!
 */
export const Scene03ShynessAndCastingSin: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_SITR_V7_CONFIG.starts.s3 / SABEEL_SITR_V7_CONFIG.fps}
      getRms={getSitrV7RmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_SITR_V7_CONFIG.plates.nightBedroom}
      bgImageOpacity={0.78}
      bgImageScale={1.22}
      skyGradient="radial-gradient(ellipse at 70% 30%, #32241C 0%, #171210 58%, #090706 100%)"
      horizonGlowColor="rgba(255, 224, 138, 0.3)"
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={18}
      particleSpeed={0.8}
      filmGrainOpacity={0.045}
      vignetteStrength={0.8}
      showLightShafts
      lightShaftColor="rgba(255, 224, 138, 0.18)"
      renderScene={({ localSec, rms }) => {
        const groundY = 1585;
        const heroScale = 2.24;

        const tearPhase = Easing.in(Easing.quad)(
          interpolate(localSec, [2.2, 5.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const splashPhase = interpolate(localSec, [5.35, 6.8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const castSinT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [9.2, 11.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const yearnT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [12.0, 15.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const heroX = 505 + castSinT * 45 + yearnT * 45;

        const bowT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.5, 4.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        let pose = lerpV3Pose(V3_POSES.heartTouch, V3_POSES.phoneScrollStand, bowT * 0.6);
        pose = lerpV3Pose(pose, V3_POSES.sincereYearning, castSinT);
        pose = lerpV3Pose(pose, V3_POSES.aweLookUp, yearnT * 0.72);

        const probe = computeV3Joints(pose, heroX, 0, heroScale, 1);
        const j = computeV3Joints(pose, heroX, groundY - probe.lowestY, heroScale, 1);

        // Realistic pocket-sized phone drops cleanly onto the wooden floor behind him and shuts off!
        const phoneDropT = Easing.in(Easing.cubic)(
          interpolate(localSec, [9.6, 11.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const phoneX = interpolate(phoneDropT, [0, 1], [j.rHand.x + 14, 305]);
        const phoneY = interpolate(phoneDropT, [0, 1], [j.rHand.y - 8, groundY - 8]);
        const phoneRot = interpolate(phoneDropT, [0, 1], [-26, -92]);
        const phoneGlow = Math.max(0, 1 - phoneDropT * 1.45);

        const zoom = 1.16 - yearnT * 0.08 + rms * 0.025;
        const panX = -15 - yearnT * 20;
        const panY = -135 + yearnT * 40;

        const tearX = j.head.x + 24;
        const tearY = interpolate(tearPhase, [0, 1], [j.head.y + 34, groundY - 22]);

        return {
          camera: { zoom, panX, panY },
          moodTint: `rgba(255, 206, 128, ${(0.04 + yearnT * 0.12).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s3v7WarmBeloved" cx="85%" cy="22%" r="65%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.32 + yearnT * 0.44} />
                  <stop offset="48%" stopColor="#FFE08A" stopOpacity={0.16 + yearnT * 0.24} />
                  <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft warm beam of the Beloved inviting him from upper-right */}
              <rect x="0" y="0" width="1080" height="1920" fill="url(#s3v7WarmBeloved)" />

              {/* Realistic pocket-sized phone set down & extinguished ("فتحط قبّحت هذه المعصية!") */}
              <GlowingSmartphone
                x={phoneX}
                y={phoneY}
                scale={0.82}
                rotateDeg={phoneRot}
                screenGlow={phoneGlow}
                glowFacing={-1}
                screenColor="#FF6B63"
                timeSec={localSec}
              />

              {/* HERO: Dignified Sand Arabic Thobe hero in sincere Hayaa' -> turning heart to Allah */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                thobePreset="sand"
                rimHighlight="#FFF7DF"
                glowColor="#FFE49C"
                tremor={bowT * (1 - castSinT) * 0.28}
                innerHeartGlow={0.22 + castSinT * 0.48}
                timeSec={localSec}
              />

              {/* Single delicate, realistically proportioned crystal tear drop (scale 0.34!) */}
              {localSec >= 2.0 && localSec <= 7.2 && (
                <LivingTearDrop
                  x={tearX}
                  y={tearY}
                  scale={0.34}
                  splashProgress={splashPhase}
                  tint="#D8EEFF"
                  timeSec={localSec}
                />
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
