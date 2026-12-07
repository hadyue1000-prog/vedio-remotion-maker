import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { getSitrRmsAtTime, SABEEL_SITR_CONFIG } from '../config';

/**
 * Scene 1 (0.00s - 13.50s | 415f @ 30fps) — Frame-0 Hook: Secret Sin Behind Shutters & Poised Heavenly Power
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *   0.00s - 5.80s: "وأنت بتعمل الكبيرة دي.. حد شافك؟ محدش شافك!" (Cloaked figure clutches dark crimson orb behind shutters while shadowed passersby walk blindly outside)
 *   5.80s - 9.40s: "كان قادر ربنا إنه يفضحك ولا لأ؟" (Peak 6.9s -> Massive golden shaft of Omniscience pauses poised above roof without striking)
 *   9.40s - 13.50s: "قالك متعملش عملت، قلتله لأ هعمل!" (Peaks 9.8s, 11.98s -> Defiant gesture clutching dark crimson ember)
 */
export const Scene01SecretSinAndMercyPause: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_SITR_CONFIG.starts.s1 / SABEEL_SITR_CONFIG.fps}
      getRms={getSitrRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_SITR_CONFIG.plates.secretChamber}
      bgImageOpacity={0.92}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 34%, #1C1A24 0%, #0E0C10 62%, #050507 100%)"
      horizonGlowColor="rgba(160, 128, 112, 0.22)"
      particleColor="#FF8A7A"
      particleSecondary="#8CB6F0"
      particleCount={24}
      particleSpeed={0.85}
      filmGrainOpacity={0.05}
      vignetteStrength={0.84}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const animFrame = Math.round(localSec * 60);
        const groundY = 1545;
        const heroX = 485;
        const heroScale = 1.84;

        // Frame-0 Action Hook: starts tight on pulsing dark forbidden orb in hands (zoom 1.48), pulls back smoothly to reveal private chamber & passersby outside!
        const pullbackT = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.15, 2.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const poisePushT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.6, 7.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const defianceT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [9.5, 11.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom = 1.48 - pullbackT * 0.44 + poisePushT * 0.08 + defianceT * 0.14;
        const panX = (1 - pullbackT) * -45 + defianceT * 18;
        const panY = (1 - pullbackT) * -155 + poisePushT * 38 - defianceT * 58;

        // Character Acting Arc:
        // 0.0-5.8s: hunched secretive posture cradling dark orb (`chainedSlump` -> `heartTouch`)
        // 5.8-9.4s: startled upward glance (`aweLookUp`) under poised overhead golden beam
        // 9.4-13.5s: turns stubbornly defiant (`accusingAnger` / defiant lean clutching sin)
        const p1 = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.8, 3.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const p2 = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.9, 7.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const p3 = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [9.4, 10.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let pose = lerpV3Pose(V3_POSES.chainedSlump, V3_POSES.heartTouch, p1);
        pose = lerpV3Pose(pose, V3_POSES.aweLookUp, p2);
        pose = lerpV3Pose(pose, V3_POSES.accusingAnger, p3);

        const probe = computeV3Joints(pose, heroX, 0, heroScale, 1);
        const j = computeV3Joints(pose, heroX, groundY - probe.lowestY, heroScale, 1);

        // Poised Heavenly Shaft of Omniscience ("كان قادر ربنا إنه يفضحك ولا لأ؟" — 5.8s to 9.4s)
        const poisedBeam =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [5.8, 6.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [8.6, 9.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        // Shadowy passerby silhouettes drifting blindly outside the arched window (1.8s - 5.5s: "محدش شافك!")
        const passerX1 = interpolate(localSec, [1.5, 5.4], [320, 760], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const passerOp =
          interpolate(localSec, [1.5, 2.2], [0, 0.42], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
          interpolate(localSec, [4.6, 5.4], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

        // Dark crimson forbidden orb held in front of chest / right hand
        const orbX = j.rHand.x + 14;
        const orbY = j.rHand.y - 6;
        const orbPulse = 1 + Math.sin(localSec * 5.2) * 0.1 + rms * 0.22;

        // Micro tremor at Frame 0 & on 11.98s defiance peak
        const f0Shake = Math.exp(-localSec * 8) * 9;
        const shakeX = Math.sin(animFrame * 2.1) * f0Shake;
        const shakeY = Math.cos(animFrame * 1.9) * f0Shake * 0.7;

        return {
          camera: { zoom, panX, panY, shakeX, shakeY },
          moodTint: `rgba(38, 12, 16, ${(0.08 + defianceT * 0.14 - poisedBeam * 0.08).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s1CrimsonOrb" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF5952" stopOpacity="0.92" />
                  <stop offset="38%" stopColor="#A6181F" stopOpacity="0.56" />
                  <stop offset="100%" stopColor="#26060A" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="s1PoisedBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFE8A8" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FFF5D6" stopOpacity={0.58 * poisedBeam} />
                  <stop offset="100%" stopColor="#FFE8A8" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="s1HeroRimAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={poisedBeam > 0.2 ? '#FFE49C' : '#8CB6F0'} stopOpacity={0.28 + poisedBeam * 0.24} />
                  <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
                </radialGradient>
                <clipPath id="s1WindowClip">
                  <path d="M 380 1160 L 380 620 Q 540 420 700 620 L 700 1160 Z" />
                </clipPath>
              </defs>

              {/* Distant passerby silhouette gliding past outside window without noticing ("محدش شافك!") */}
              {passerOp > 0.01 && (
                <g clipPath="url(#s1WindowClip)" opacity={passerOp}>
                  <ellipse cx={passerX1} cy={920} rx="24" ry="26" fill="#0B0F1A" />
                  <path d={`M ${passerX1 - 38} 1160 Q ${passerX1 - 34} 960 ${passerX1} 948 Q ${passerX1 + 34} 960 ${passerX1 + 38} 1160 Z`} fill="#0B0F1A" />
                </g>
              )}

              {/* Poised Heavenly Shaft of Omniscience hovering right above him without striking ("كان قادر ربنا إنه يفضحك!") */}
              {poisedBeam > 0.01 && (
                <g>
                  <polygon
                    points="380,-40 700,-40 640,1040 440,1040"
                    fill="url(#s1PoisedBeamGrad)"
                  />
                  {/* Poised luminous geometric ring halting gently mid-air in mercy */}
                  <ellipse
                    cx="540"
                    cy="940"
                    rx={130 + rms * 28}
                    ry="22"
                    fill="none"
                    stroke="#FFE8A8"
                    strokeWidth="2.6"
                    strokeDasharray="16 12"
                    strokeDashoffset={-animFrame * 1.4}
                    opacity={poisedBeam * 0.78}
                  />
                </g>
              )}

              {/* Soft moonlight / mercy rim separation behind character */}
              <circle cx={j.chest.x} cy={j.chest.y} r="230" fill="url(#s1HeroRimAura)" />

              {/* HERO: Cloaked figure in dark chamber clutching forbidden ember */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                color="#1C171B"
                backColor="#0D0A0D"
                cloakColor="#141015"
                scarfColor="#A86B58"
                rimHighlight={poisedBeam > 0.2 ? '#FFF4CE' : '#9EB6D6'}
                glowColor={poisedBeam > 0.2 ? '#FFE49C' : '#FF6B63'}
                showTunic
                showCloak
                showScarf
                scarfLength={82}
                scarfWind={0.75 + defianceT * 0.7}
                showShadow
                showReflection
                reflectionOpacity={0.22}
                tremor={poisedBeam * 0.35}
                innerHeartGlow={0.12}
                frame={animFrame}
              />

              {/* Pulsing dark-crimson forbidden sin ember held tightly in his hand (Frame-0 focal hook!) */}
              <g transform={`translate(${orbX.toFixed(1)}, ${orbY.toFixed(1)}) scale(${orbPulse.toFixed(3)})`}>
                <circle cx="0" cy="0" r="88" fill="url(#s1CrimsonOrb)" />
                <circle cx="0" cy="0" r="18" fill="#1C0609" stroke="#FF5E56" strokeWidth="3" />
                {/* Dark jagged smoke wisps curling upward off the forbidden sin ember */}
                {[0, 1, 2].map((k) => {
                  const p = ((localSec * 0.8 + k * 0.33) % 1);
                  const wx = Math.sin(localSec * 3.5 + k * 2.1) * (12 + p * 18);
                  const wy = -18 - p * 95;
                  return (
                    <circle
                      key={`wisp-${k}`}
                      cx={wx}
                      cy={wy}
                      r={7 + p * 12}
                      fill="#2A090E"
                      stroke="#FF564E"
                      strokeWidth="1.2"
                      opacity={(1 - p) * 0.65}
                    />
                  );
                })}
              </g>
            </svg>
          ),
        };
      }}
    />
  );
};
