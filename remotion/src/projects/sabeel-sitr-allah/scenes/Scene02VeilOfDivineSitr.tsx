import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  HeartLightCore,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { getSitrRmsAtTime, SABEEL_SITR_CONFIG } from '../config';

/**
 * Scene 2 (13.50s - 26.00s | 385f @ 30fps) — The Whispered Plea & Flowing Golden Veil of Divine Sitr
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *  13.50s - 18.00s (0.00 - 4.50s local): "وأنت بتعمل من جواك قلتله يا رب استرني محدش يشوفني!" (Peak 15.48s = 1.98s local!)
 *    Harsh cold spotlights of worldly exposure sweep outside the chamber window as hero drops to knees trembling!
 *  18.00s - 26.00s (4.50 - 12.50s local): "فلما رآك تحب أن تُستر.. سترك! مع إنك بتعصيه!" (Peak 19.93s = 6.43s local!)
 *    A breathtaking layered Golden Celestial Silk Veil of Mercy descends smoothly from heaven, enveloping the hero
 *    and deflecting every harsh cold spotlight outside into warm drifting golden dust!
 */
export const Scene02VeilOfDivineSitr: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_SITR_CONFIG.starts.s2 / SABEEL_SITR_CONFIG.fps}
      getRms={getSitrRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_SITR_CONFIG.plates.secretChamber}
      bgImageOpacity={0.92}
      bgImageScale={1.18}
      skyGradient="radial-gradient(ellipse at 50% 38%, #281E14 0%, #110E0D 60%, #060505 100%)"
      horizonGlowColor="rgba(255, 224, 138, 0.30)"
      particleColor="#FFE8A8"
      particleSecondary="#BA855E"
      particleCount={32}
      particleSpeed={0.85}
      filmGrainOpacity={0.05}
      vignetteStrength={0.78}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const animFrame = Math.round(localSec * 60);
        const groundY = 1555;
        const heroX = 520;
        const heroScale = 1.98;

        // Intimate framing pushing warmly onto kneeling hero then breathing open as Golden Veil drapes down!
        const veilDescend = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.6, 8.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 1.38 - veilDescend * 0.24;
        const panY = -125 + veilDescend * 72;

        // Hero drops desperately to knees (`burdenedKneel` -> `weepingContrition`) at 15.48s ("يا رب استرني!"),
        // then lifts head softly in wonder (`humbleDuaKneel`) once enveloped in the Golden Veil!
        const tKneel = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.4, 2.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const tWonder = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.4, 9.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let pose = lerpV3Pose(V3_POSES.burdenedKneel, V3_POSES.weepingContrition, tKneel);
        pose = lerpV3Pose(pose, V3_POSES.humbleDuaKneel, tWonder);

        const probe = computeV3Joints(pose, heroX, 0, heroScale, 1);
        const j = computeV3Joints(pose, heroX, groundY - probe.lowestY, heroScale, 1);

        // Cold prying spotlights sweeping across chamber during panic (0.0s -> 5.8s), extinguished as Golden Veil covers him!
        const spotlightOpacity =
          interpolate(localSec, [0.2, 1.4], [0, 0.55], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
          (1 - Easing.out(Easing.quad)(interpolate(localSec, [4.8, 7.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
        const sweepA = Math.sin(localSec * 1.9) * 260;
        const sweepB = Math.cos(localSec * 1.55) * 290;

        // Flowing Golden Silk Veil curtain bottom Y gliding gently down from sky to floor!
        const veilBottomY = interpolate(veilDescend, [0, 1], [-80, groundY + 12]);
        const wave1 = Math.sin(localSec * 2.1) * 28;
        const wave2 = Math.cos(localSec * 1.7 + 1.1) * 34;

        const heartAwaken = 0.16 + veilDescend * 0.68;

        return {
          camera: { zoom, panX: 0, panY },
          moodTint: `rgba(255, 224, 148, ${(veilDescend * 0.12).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s2ColdBeam" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#D6E6FF" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#8CB6F0" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="s2GoldVeilMain" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.52" />
                  <stop offset="45%" stopColor="#FFE49C" stopOpacity="0.30" />
                  <stop offset="88%" stopColor="#D49A6A" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0.04" />
                </linearGradient>
                <linearGradient id="s2GoldVeilRim" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity="0.55" />
                  <stop offset="50%" stopColor="#FFFDF5" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0.55" />
                </linearGradient>
                <radialGradient id="s2FloorWarmPool" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE8A8" stopOpacity={0.44 * veilDescend + 0.08} />
                  <stop offset="60%" stopColor="#BA855E" stopOpacity={0.18 * veilDescend} />
                  <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Cold prying spotlights of worldly scandal sweeping in before Divine Sitr covers him! */}
              {spotlightOpacity > 0.01 && (
                <g opacity={spotlightOpacity}>
                  <polygon
                    points={`140,-40 270,-40 ${540 + sweepA + 120},1640 ${540 + sweepA - 120},1640`}
                    fill="url(#s2ColdBeam)"
                  />
                  <polygon
                    points={`810,-40 940,-40 ${540 + sweepB + 120},1640 ${540 + sweepB - 120},1640`}
                    fill="url(#s2ColdBeam)"
                  />
                </g>
              )}

              {/* Warm golden floor sanctuary pool spreading gently beneath the Veil */}
              <ellipse cx={heroX} cy={groundY + 6} rx={180 + veilDescend * 220} ry="46" fill="url(#s2FloorWarmPool)" />

              {/* Back layer of the descending Celestial Silk Veil of Mercy */}
              {veilDescend > 0.01 && (
                <path
                  d={`M ${250 + wave1 * 0.4} -40 C ${210 - wave2} ${veilBottomY * 0.45}, ${240 + wave1} ${veilBottomY * 0.78}, ${270 - wave1 * 0.5} ${veilBottomY} Q 540 ${veilBottomY + 26} ${810 + wave1 * 0.5} ${veilBottomY} C ${840 - wave1} ${veilBottomY * 0.78}, ${870 + wave2} ${veilBottomY * 0.45}, ${830 - wave1 * 0.4} -40 Z`}
                  fill="url(#s2GoldVeilMain)"
                />
              )}

              {/* HERO: Kneeling penitent trembling in prayer, then comforted inside the Golden Veil */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                color="#201813"
                backColor="#100C09"
                cloakColor="#17110D"
                scarfColor="#DDA46E"
                rimHighlight="#FFF4D0"
                glowColor="#FFE49C"
                showTunic
                showCloak
                showScarf
                scarfLength={78}
                scarfWind={0.6 + veilDescend * 0.3}
                showShadow
                showReflection
                reflectionOpacity={0.28}
                tremor={0.62 * (1 - veilDescend * 0.78)}
                innerHeartGlow={0.2 + veilDescend * 0.75}
                frame={animFrame}
              />

              {/* Softly awakening Qalb inside his chest */}
              <HeartLightCore
                x={j.chest.x + 10}
                y={j.chest.y + 4}
                scale={0.82}
                awakening={heartAwaken}
                frame={animFrame}
              />

              {/* Front gossamer translucent Silk Veil pleats wrapping tenderly around him (Divine Sitr!) */}
              {veilDescend > 0.01 && (
                <g opacity={0.88}>
                  <path
                    d={`M ${285 - wave2 * 0.3} -40 C ${245 + wave1} ${veilBottomY * 0.5}, ${295 - wave2} ${veilBottomY * 0.85}, ${325 + wave1 * 0.6} ${veilBottomY} Q 540 ${veilBottomY + 18} ${755 - wave1 * 0.6} ${veilBottomY} C ${785 + wave2} ${veilBottomY * 0.85}, ${835 - wave1} ${veilBottomY * 0.5}, ${795 + wave2 * 0.3} -40 Z`}
                    fill="url(#s2GoldVeilRim)"
                  />
                  {/* Delicate luminous gold silk hem threads shimmering downward */}
                  {[-190, -85, 85, 190].map((ox, i) => {
                    const sw = Math.sin(localSec * 1.9 + i * 1.4) * 20;
                    return (
                      <path
                        key={`silk-fold-${i}`}
                        d={`M ${540 + ox} -20 Q ${540 + ox + sw} ${veilBottomY * 0.52} ${540 + ox - sw * 0.6} ${veilBottomY}`}
                        fill="none"
                        stroke="#FFF6D6"
                        strokeWidth={i === 0 || i === 3 ? 2.4 : 1.5}
                        opacity={0.42 + rms * 0.22}
                      />
                    );
                  })}
                  {/* Soft protective halo arc at floor hem */}
                  <ellipse
                    cx="540"
                    cy={veilBottomY}
                    rx={265 + rms * 22}
                    ry="24"
                    fill="none"
                    stroke="#FFE8A8"
                    strokeWidth="2.4"
                    strokeDasharray="22 14"
                    strokeDashoffset={-animFrame * 1.1}
                    opacity={veilDescend * 0.68}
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
