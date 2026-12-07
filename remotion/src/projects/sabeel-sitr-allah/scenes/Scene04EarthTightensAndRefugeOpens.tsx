import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SanctuaryRidaPillar,
  SculptedSilhouette,
  V3_POSES,
  lerpV3Pose,
} from '../../../shared';
import { getSitrRmsAtTime, SABEEL_SITR_CONFIG } from '../config';

/**
 * Scene 4 (42.50s - 58.50s | 492f @ 30fps) — "ضاقت عليهم الأرض بما رحبت.. لا ملجأ من الله إلا إليه، ثم تاب عليهم!"
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *  42.50s - 52.80s (0.00 - 10.30s local): Two massive jagged basalt walls close slowly inward, squeezing the earth around the hero (`trappedPush` -> `burdenedKneel`)!
 *  52.80s - 58.50s (10.30 - 16.00s local): Surrenders straight to Allah (`humbleDuaKneel` -> `prostrationSujood`);
 *    at 54.5s (12.0s local: "ثم تاب عليهم!"), golden mercy pillar blasts down and pushes the crushing canyon walls WIDE APART!
 */
export const Scene04EarthTightensAndRefugeOpens: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_SITR_CONFIG.starts.s4 / SABEEL_SITR_CONFIG.fps}
      getRms={getSitrRmsAtTime}
      themeMode="crimson"
      bgImage={SABEEL_SITR_CONFIG.plates.closingCanyon}
      bgImageOpacity={0.9}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 34%, #261B29 0%, #100D14 60%, #050508 100%)"
      horizonGlowColor="rgba(184, 152, 130, 0.24)"
      particleColor="#FFE49C"
      particleSecondary="#9AA6B8"
      particleCount={30}
      particleSpeed={1.2}
      filmGrainOpacity={0.055}
      vignetteStrength={0.85}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const animFrame = Math.round(localSec * 60);
        const groundY = 1525;
        const heroX = 540;
        const heroScale = 1.80;

        // Crushing walls close tightly from 0.8s -> 9.8s ("ضاقت عليهم الأرض بما رحبت"), pause in stillness at 10.3-11.5s,
        // then BLAST WIDE OPEN at 11.7s ("ثم تاب عليهم!" -> 54.2s global peak!)
        const closeP = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.8, 9.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const releaseP = Easing.out(Easing.exp)(
          interpolate(localSec, [11.6, 13.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const squeeze = closeP * (1 - releaseP);
        // Wall edges slide inward up to 315px toward center, then fly completely out past screen edges on release!
        const wallInward = squeeze * 315 - releaseP * 140;

        // Claustrophobic push-in during squeeze -> liberating pull-back on Tawbah!
        const zoom = 0.96 + squeeze * 0.28 - releaseP * 0.06;
        const panY = -12 - squeeze * 48 + releaseP * 22;

        // Subtle rumble while earth squeezes + shockwave recoil when Tawbah opens the sky!
        const rumble = squeeze * 3.5 + Math.exp(-Math.max(0, localSec - 11.7) * 7) * (localSec >= 11.7 ? 16 : 0);
        const shakeX = Math.sin(animFrame * 2.5) * rumble;
        const shakeY = Math.cos(animFrame * 2.9) * rumble * 0.75;

        // Character Acting Arc:
        // 0.0-6.5s: `trappedPush` bracing against closing basalt walls
        // 6.5-10.2s: stops fighting outward, sinks to knees (`burdenedKneel` -> `humbleDuaKneel`) realizing "لا ملجأ من الله إلا إليه!"
        // 11.4-16.0s: bows into grounded `prostrationSujood` bathed in breaking golden light!
        const tKneel = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.4, 9.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const tDua = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [9.5, 11.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const tSujood = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [12.0, 14.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let pose = lerpV3Pose(V3_POSES.trappedPush, V3_POSES.burdenedKneel, tKneel);
        pose = lerpV3Pose(pose, V3_POSES.humbleDuaKneel, tDua);
        pose = lerpV3Pose(pose, V3_POSES.prostrationSujood, tSujood);

        const tawbahFlash = Math.exp(-Math.pow((localSec - 11.8) / 0.35, 2));

        return {
          camera: { zoom, panX: 0, panY, shakeX, shakeY },
          moodTint:
            releaseP > 0.1
              ? `rgba(255, 232, 168, ${(releaseP * 0.16).toFixed(3)})`
              : `rgba(18, 14, 28, ${(0.10 + squeeze * 0.28).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s4WallLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#09080B" />
                  <stop offset="78%" stopColor="#1A161C" />
                  <stop offset="100%" stopColor="#3B3136" />
                </linearGradient>
                <linearGradient id="s4WallRight" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#09080B" />
                  <stop offset="78%" stopColor="#1A161C" />
                  <stop offset="100%" stopColor="#3B3136" />
                </linearGradient>
                <radialGradient id="s4TawbahBurst" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.78 * releaseP} />
                  <stop offset="38%" stopColor="#FFE49C" stopOpacity={0.38 * releaseP} />
                  <stop offset="72%" stopColor="#FFE49C" stopOpacity="0" />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Golden Dawn Sky Explosion expanding cleanly without clipping box edges */}
              {releaseP > 0.01 && <circle cx="540" cy="860" r={160 + releaseP * 540} fill="url(#s4TawbahBurst)" />}

              {/* Descending Sanctuary Pillar of Tawbah & Refuge */}
              <SanctuaryRidaPillar
                x={heroX}
                groundY={groundY + 4}
                width={420}
                intensity={releaseP}
                shieldPulse={0}
                accentColor="#FFE8A8"
                frame={animFrame}
              />

              {/* === TWO COLOSSAL CLOSING BASALT CANYON WALLS ("ضاقت عليهم الأرض بما رحبت") === */}
              {releaseP < 0.96 && (
                <g opacity={1 - releaseP * 0.95}>
                  <g transform={`translate(${wallInward.toFixed(1)}, 0)`}>
                    <polygon
                      points="-240,-100 120,-100 95,460 155,980 110,1480 165,2020 -240,2020"
                      fill="url(#s4WallLeft)"
                      stroke={releaseP > 0.1 ? '#FFE49C' : '#4E4148'}
                      strokeWidth="3.5"
                    />
                  </g>
                  <g transform={`translate(${(-wallInward).toFixed(1)}, 0)`}>
                    <polygon
                      points="1320,-100 960,-100 985,460 925,980 970,1480 915,2020 1320,2020"
                      fill="url(#s4WallRight)"
                      stroke={releaseP > 0.1 ? '#FFE49C' : '#4E4148'}
                      strokeWidth="3.5"
                    />
                  </g>
                </g>
              )}

              {/* Expanding Shockwave Rings & Golden Dust bursting outward when walls retreat! */}
              {releaseP > 0.02 && releaseP < 0.98 && (
                <circle
                  cx={heroX}
                  cy="1180"
                  r={40 + releaseP * 680}
                  fill="none"
                  stroke="#FFF6D6"
                  strokeWidth={7 * (1 - releaseP)}
                  opacity={(1 - releaseP) * 0.85}
                />
              )}

              {/* HERO: Bracing against closing earth -> surrendering to Allah -> prostrating in golden Tawbah! */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                color="#201714"
                backColor="#0F0B0A"
                cloakColor="#17110E"
                scarfColor={releaseP > 0.2 ? '#FFE08A' : '#B88462'}
                rimHighlight={releaseP > 0.15 ? '#FFFBF0' : '#D2C4D4'}
                glowColor={releaseP > 0.15 ? '#FFE49C' : '#96A6C8'}
                showTunic
                showCloak
                showScarf
                scarfLength={82}
                scarfWind={0.9 + squeeze * 1.1 + releaseP * 0.8}
                showShadow
                showReflection
                reflectionOpacity={0.24}
                tremor={squeeze * 0.45}
                innerHeartGlow={0.22 + releaseP * 0.78 + rms * 0.12}
                frame={animFrame}
              />
            </svg>
          ),
          overlay:
            tawbahFlash > 0.03 ? (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 50% 46%, rgba(255, 250, 224, 0.78) 0%, rgba(255, 218, 130, 0.22) 58%, transparent 88%)',
                  opacity: tawbahFlash,
                  pointerEvents: 'none',
                }}
              />
            ) : undefined,
        };
      }}
    />
  );
};
