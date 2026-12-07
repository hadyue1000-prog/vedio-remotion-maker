import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  GlowingSmartphone,
  LockedRoomDoor,
  ModernSeatingFurniture,
  ModernWindowBlinds,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_SITR_V7_CONFIG, getSitrV7RmsAtTime } from '../config';

/**
 * Scene 1 (0.00s - 13.50s | 415f @ 30fps) — ONE Pure Idea: Secret Sin Behind a Locked Door & Poised Heavenly Awareness
 * Clean, uncluttered contemporary bedroom: ONLY closed door, rainy window, bed edge, realistic pocket-sized phone,
 * and close focus on the Thobe hero — zero floating clocks/hearts/notification clutter!
 */
export const Scene01NightRoomTemptation: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_SITR_V7_CONFIG.starts.s1 / SABEEL_SITR_V7_CONFIG.fps}
      getRms={getSitrV7RmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_SITR_V7_CONFIG.plates.nightBedroom}
      bgImageOpacity={0.92}
      bgImageScale={1.15}
      skyGradient="radial-gradient(ellipse at 35% 35%, #162236 0%, #0D121D 60%, #06080E 100%)"
      horizonGlowColor="rgba(100, 181, 255, 0.16)"
      particleColor="#8CB6F0"
      particleSecondary="#BA855E"
      particleCount={14}
      particleSpeed={0.7}
      filmGrainOpacity={0.045}
      vignetteStrength={0.86}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1560;
        const heroX = 435;
        const heroScale = 2.08;

        // Frame-0 hook starts close on hunched hero + phone, pulls back calmly to reveal locked bedroom door
        const revealT = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.15, 2.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const poisePush = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.7, 7.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const defiancePush = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [9.5, 11.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom = 1.38 - revealT * 0.34 + poisePush * 0.08 + defiancePush * 0.1;
        const panX = (1 - revealT) * 50 + poisePush * 18;
        const panY = (1 - revealT) * -165 - poisePush * 45 - defiancePush * 35;

        const startledUp = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.8, 6.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const returnDefiant = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [9.3, 10.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const seatedLookUp = {
          ...V3_POSES.seatedChair,
          torsoLean: -4,
          headTilt: -24,
          lShoulder: 22,
          lElbow: 74,
          rShoulder: 30,
          rElbow: 78,
          lHandGesture: 'openSpread' as const,
          rHandGesture: 'heartRest' as const,
        };

        let pose = lerpV3Pose(V3_POSES.phoneScrollSit, seatedLookUp, startledUp);
        pose = lerpV3Pose(pose, V3_POSES.phoneScrollSit, returnDefiant);

        const probe = computeV3Joints(pose, heroX, 0, heroScale, 1);
        const j = computeV3Joints(pose, heroX, groundY - probe.lowestY, heroScale, 1);

        const lockProgress = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.2, 1.3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Poised Heavenly Shaft of Omniscience hovering right above him ("كان قادر ربنا إنه يفضحك ولا لأ؟")
        const poisedBeam =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [5.8, 6.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [8.6, 9.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        const screenColor = defiancePush > 0.35 ? '#FF6B63' : '#64B5FF';

        return {
          camera: { zoom, panX, panY },
          moodTint: `rgba(${defiancePush > 0.3 ? '38, 12, 18' : '12, 22, 40'}, ${(0.07 + defiancePush * 0.12 - poisedBeam * 0.05).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s1v7Beam" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFF7DC" stopOpacity={0.54 * poisedBeam} />
                  <stop offset="58%" stopColor="#FFE8A8" stopOpacity={0.28 * poisedBeam} />
                  <stop offset="100%" stopColor="#FFE8A8" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="s1v7Rim" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={poisedBeam > 0.15 ? '#FFE49C' : screenColor} stopOpacity={0.24 + poisedBeam * 0.22} />
                  <stop offset="100%" stopColor="#0C1018" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Restrained, realistic bedroom setting: ONE rainy window + ONE locked door + bed edge */}
              <ModernWindowBlinds x={255} y={670} width={275} height={350} mode="nightRain" timeSec={localSec} />
              <LockedRoomDoor x={885} bottomY={1445} width={220} height={510} lockProgress={lockProgress} underLight={0.78} />
              <ModernSeatingFurniture x={355} groundY={groundY} variant="bed" scale={1.75} />

              {/* Poised Heavenly Shaft halting gently mid-air in mercy */}
              {poisedBeam > 0.01 && (
                <g>
                  <polygon points="295,-40 585,-40 545,1080 335,1080" fill="url(#s1v7Beam)" />
                  <ellipse
                    cx="440"
                    cy="975"
                    rx={128 + rms * 24}
                    ry="18"
                    fill="none"
                    stroke="#FFE8A8"
                    strokeWidth="2.4"
                    strokeDasharray="14 12"
                    strokeDashoffset={-localSec * 72}
                    opacity={poisedBeam * 0.78}
                  />
                </g>
              )}

              <circle cx={j.chest.x} cy={j.chest.y} r="220" fill="url(#s1v7Rim)" />

              {/* HERO: Authentic Midnight Arabic Thobe sitting on bed edge */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                thobePreset="midnight"
                rimHighlight={poisedBeam > 0.2 ? '#FFF5D0' : '#A8CCF8'}
                glowColor={poisedBeam > 0.2 ? '#FFE49C' : screenColor}
                tremor={poisedBeam * 0.38}
                innerHeartGlow={0.08 + poisedBeam * 0.2}
                timeSec={localSec}
              />

              {/* Realistic pocket-sized smartphone held naturally in hand (scale 0.84 — proportional to hand!) */}
              <GlowingSmartphone
                x={j.rHand.x + 14}
                y={j.rHand.y - 10}
                scale={0.84}
                rotateDeg={-28 + startledUp * 16 - returnDefiant * 16}
                screenGlow={1}
                glowFacing={-1}
                screenColor={screenColor}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
