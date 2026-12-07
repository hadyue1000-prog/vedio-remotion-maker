import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  HeartLightCore,
  SculptedSilhouette,
  V3_POSES,
  buildV3WalkPose,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { getTaibanRmsAtTime, SABEEL_TAIBAN_CONFIG } from '../config';

/**
 * Scene 1 (0.00s - 3.70s | 242f) — Frame-0 Visual Action Hook: Rain, Fallen Shackle & Drop To Knees
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *   0.00s - 0.55s: "يا ربِّ" (Vocal Peak 0.18s -> Shackle slams puddle, golden splash & diagonal beam ignite!)
 *   0.55s - 2.15s: "إنِّي قد أتيتُك..." (Camera pulls back as cloaked traveler strides into beam)
 *   2.15s - 3.70s: "تائباً..." (Drops humbly to knees on wet flagstones, heart ember awakens)
 */
export const Scene01RainHookDropToKnees: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_TAIBAN_CONFIG.starts.s1 / 60}
      getRms={getTaibanRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_TAIBAN_CONFIG.plates.rainAlley}
      bgImageOpacity={0.9}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 64% 24%, #2B241E 0%, #121319 56%, #070709 100%)"
      horizonGlowColor="rgba(244, 198, 126, 0.28)"
      particleColor="#FFE49C"
      particleSecondary="#9AB4D6"
      particleCount={30}
      particleSpeed={1.25}
      filmGrainOpacity={0.055}
      vignetteStrength={0.78}
      showLightShafts={false}
      renderScene={({ frame, localSec, rms }) => {
        const groundY = 1545;

        // Frame-0 Impact Shock: immediate shackle drop & camera recoil (ZERO fade from black!)
        const impactDecay = Math.exp(-localSec * 9.5);
        const shakeX = Math.sin(frame * 2.9) * 14 * impactDecay;
        const shakeY = Math.cos(frame * 3.4) * 11 * impactDecay;

        // Fast cinematic pullback from tight Frame-0 splash hook (1.56 -> 1.04) then subtle push on kneel
        const pullbackT = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.18, 1.85], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const kneelFocusT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.1, 3.45], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );

        const zoom = 1.56 - pullbackT * 0.52 + kneelFocusT * 0.14;
        const panX = (1 - pullbackT) * -45 + kneelFocusT * 18;
        const panY = (1 - pullbackT) * -195 + kneelFocusT * -72;

        // Traveler motion: strides from shadowed left into diagonal beam (0.0 -> 1.35s), kneels (1.35 -> 2.35s)
        const walkProgress = Easing.out(Easing.quad)(
          interpolate(localSec, [0.0, 1.42], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const heroX = 355 + walkProgress * 155;
        const heroScale = 1.86;

        const stridePhase = localSec * 4.4 + 0.6;
        const walkPose = buildV3WalkPose(stridePhase, true);

        // Smooth 3-stage pose arc: weary stride -> burdenedKneel -> weepingContrition
        const kneelBlend = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.22, 2.24], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const contritionBlend = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.25, 3.25], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );

        const poseStep1 = lerpV3Pose(walkPose, V3_POSES.burdenedKneel, kneelBlend);
        const heroPose = lerpV3Pose(poseStep1, V3_POSES.weepingContrition, contritionBlend);

        // Compute exact grounded joints for chest HeartLightCore alignment
        const probe = computeV3Joints(heroPose, heroX, 0, heroScale, 1);
        const resolvedY = groundY - probe.lowestY;
        const joints = computeV3Joints(heroPose, heroX, resolvedY, heroScale, 1);

        // Fallen iron shackle physics at Frame 0 (+0.09s offset so Frame 0 itself is mid-splash!)
        const splashTime = localSec + 0.09;
        const shackleX = 638;
        const shackleBounce = Math.abs(Math.sin(Math.min(1, localSec / 0.36) * Math.PI * 1.5)) * Math.exp(-localSec * 7.5) * 32;
        const shackleY = groundY - 8 - shackleBounce;

        // Expanding golden puddle ripple rings already erupting at Frame 0 & again on kneel impact at 2.15s
        const splashP = Math.min(1, splashTime / 1.32);
        const kneelSplashP = interpolate(localSec, [2.12, 3.35], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        // Diagonal golden shaft pulse synchronized to opening vocal cry ("يا ربِّ!")
        const beamIntensity =
          0.62 +
          0.28 * Math.exp(-Math.pow((localSec - 0.18) / 0.42, 2)) +
          rms * 0.25 +
          kneelFocusT * 0.16;

        const heartAwaken = interpolate(localSec, [1.85, 3.5], [0.16, 0.56], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return {
          camera: { zoom, panX, panY, shakeX, shakeY },
          moodTint: `rgba(10, 12, 18, ${(0.12 - kneelFocusT * 0.04).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <filter id="s1SoftBeamBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="28" />
                </filter>
                <linearGradient id="s1LightBeam" x1="100%" y1="0%" x2="25%" y2="100%">
                  <stop offset="0%" stopColor="#FFF5D6" stopOpacity={0.34 * beamIntensity} />
                  <stop offset="52%" stopColor="#FFE08A" stopOpacity={0.18 * beamIntensity} />
                  <stop offset="100%" stopColor="#E6C9A8" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="s1PuddlePool" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.56 * beamIntensity} />
                  <stop offset="48%" stopColor="#D49248" stopOpacity={0.22 * beamIntensity} />
                  <stop offset="100%" stopColor="#D49248" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s1HeroBackHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity="0.46" />
                  <stop offset="55%" stopColor="#BA855E" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft feathered volumetric diagonal amber beam enhancing the painted sunbeam seamlessly */}
              <polygon
                points="940,-60 1180,-60 760,1590 300,1590"
                fill="url(#s1LightBeam)"
                filter="url(#s1SoftBeamBlur)"
              />

              {/* Glowing wet-flagstone puddle pool beneath the traveler */}
              <ellipse cx={545} cy={groundY + 6} rx={340} ry={44} fill="url(#s1PuddlePool)" />

              {/* Frame-0 Shackle-Drop Golden Puddle Ripples */}
              {[0, 0.22, 0.44].map((delay, idx) => {
                const rp = Math.max(0, Math.min(1, (splashP - delay) / (1 - delay)));
                if (rp <= 0.01 || rp >= 0.99) return null;
                return (
                  <ellipse
                    key={`shackle-rip-${idx}`}
                    cx={shackleX}
                    cy={groundY + 2}
                    rx={30 + rp * 265}
                    ry={7 + rp * 40}
                    fill="none"
                    stroke="#FFE8A8"
                    strokeWidth={4.2 * (1 - rp)}
                    opacity={(1 - rp) * 0.92}
                  />
                );
              })}

              {/* Ballistic golden-water splash droplets ALREADY mid-air at Frame 0! */}
              {splashTime < 1.02 &&
                Array.from({ length: 22 }).map((_, i) => {
                  const t = splashTime;
                  const ang = -Math.PI * (0.12 + (i / 21) * 0.76);
                  const speed = 290 + (i % 5) * 98;
                  const dx = Math.cos(ang) * speed * t;
                  const dy = Math.sin(ang) * speed * t + 560 * t * t;
                  const px = shackleX + dx;
                  const py = groundY - 4 + dy;
                  if (py > groundY + 18) return null;
                  const op = Math.max(0, 1 - t / 0.96);
                  return (
                    <ellipse
                      key={`drop-${i}`}
                      cx={px}
                      cy={py}
                      rx={3.4 + (i % 3) * 1.5}
                      ry={7 + (i % 4) * 2.4}
                      transform={`rotate(${(dx * 0.14).toFixed(1)}, ${px.toFixed(1)}, ${py.toFixed(1)})`}
                      fill={i % 2 === 0 ? '#FFF9E2' : '#FFE08A'}
                      opacity={op * 0.94}
                    />
                  );
                })}

              {/* Kneel-impact water puddle ripple rings at 2.15s ("تائباً") */}
              {kneelSplashP > 0.01 &&
                [0, 0.28].map((delay, idx) => {
                  const rp = Math.max(0, Math.min(1, (kneelSplashP - delay) / (1 - delay)));
                  if (rp <= 0.01 || rp >= 0.99) return null;
                  return (
                    <ellipse
                      key={`kneel-rip-${idx}`}
                      cx={heroX + 18}
                      cy={groundY + 4}
                      rx={32 + rp * 220}
                      ry={7 + rp * 32}
                      fill="none"
                      stroke="#FFE49C"
                      strokeWidth={3.2 * (1 - rp)}
                      opacity={(1 - rp) * 0.8}
                    />
                  );
                })}

              {/* Luminous wet-stone footprints glowing behind the traveler's stride */}
              {[
                { fx: 382, appear: 0.15 },
                { fx: 428, appear: 0.62 },
                { fx: 472, appear: 1.05 },
              ].map((step, i) => {
                const age = localSec - step.appear;
                if (age <= 0) return null;
                const op = Math.max(0, Math.min(0.65, age * 2.4) * Math.exp(-age * 0.65));
                return (
                  <ellipse
                    key={`step-${i}`}
                    cx={step.fx}
                    cy={groundY + 2}
                    rx={26 + age * 14}
                    ry={5 + age * 2}
                    fill="none"
                    stroke="#FFE08A"
                    strokeWidth="2"
                    opacity={op}
                  />
                );
              })}

              {/* Soft warm backlight halo separating cloaked silhouette cleanly from dark alley */}
              <circle
                cx={joints.chest.x}
                cy={joints.chest.y - 10}
                r={175 + rms * 45}
                fill="url(#s1HeroBackHalo)"
              />

              {/* Discarded broken iron shackle & links resting in the wet puddle foreground */}
              <g transform={`translate(${shackleX}, ${shackleY})`}>
                <ellipse cx="0" cy={groundY - shackleY + 3} rx="42" ry="7" fill="rgba(0,0,0,0.65)" />
                {/* Broken open iron wrist cuff */}
                <path
                  d="M -26 -8 A 24 18 0 1 1 22 -14"
                  fill="none"
                  stroke="#6D6A78"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                <path
                  d="M -26 -8 A 24 18 0 1 1 22 -14"
                  fill="none"
                  stroke="#E6C9A8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                {/* Two trailing heavy chain links lying on wet stone */}
                <rect x="20" y="-12" width="24" height="12" rx="6" fill="none" stroke="#585664" strokeWidth="5.2" transform="rotate(14 32 -6)" />
                <rect x="40" y="-6" width="22" height="11" rx="5.5" fill="none" stroke="#4D4B58" strokeWidth="4.8" transform="rotate(-8 51 0)" />
              </g>

              {/* HERO: Noble Cloaked Penitent Traveler (100% Faceless, Modest Tunic + Cloak, Auto-Grounded) */}
              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                color="#1E1713"
                backColor="#0E0A08"
                cloakColor="#16110E"
                scarfColor="#D49A6A"
                rimHighlight="#FFE8A8"
                glowColor="#FFE08A"
                showTunic
                showCloak
                showScarf
                scarfLength={82}
                scarfWind={1.35 - contritionBlend * 0.45}
                showShadow
                showReflection
                reflectionOpacity={0.34}
                tremor={contritionBlend * 0.45}
                innerHeartGlow={heartAwaken * 0.85}
                frame={frame}
              />

              {/* Subtle awakened Qalb glow shining softly through the penitent's bowed chest */}
              <HeartLightCore
                x={joints.chest.x + 10}
                y={joints.chest.y + 4}
                scale={0.74}
                awakening={heartAwaken}
                frame={frame}
              />

              {/* Continuous random raindrop ground-splash rings across the stone courtyard */}
              {Array.from({ length: 12 }).map((_, i) => {
                const cycle = ((localSec * 1.65 + i * 0.27) % 1);
                const rxPos = 140 + ((i * 197) % 820);
                const ryPos = groundY - 22 + ((i * 53) % 95);
                return (
                  <ellipse
                    key={`rain-rip-${i}`}
                    cx={rxPos}
                    cy={ryPos}
                    rx={6 + cycle * 24}
                    ry={2 + cycle * 6}
                    fill="none"
                    stroke={rxPos > 340 && rxPos < 740 ? '#FFE49C' : '#9BB2CE'}
                    strokeWidth={1.6 * (1 - cycle)}
                    opacity={(1 - cycle) * 0.48}
                  />
                );
              })}

              {/* Midground slanted storm rain streaks catching golden light inside the beam */}
              {Array.from({ length: 28 }).map((_, i) => {
                const speed = 1350 + (i % 4) * 260;
                const yRaw = ((i * 173 + localSec * speed) % 2100) - 100;
                const xBase = ((i * 97) % 1160) - 40;
                const xPos = xBase - (yRaw * 0.14);
                const inBeam = xPos > 300 && xPos < 860;
                return (
                  <line
                    key={`rain-m-${i}`}
                    x1={xPos}
                    y1={yRaw}
                    x2={xPos - 11}
                    y2={yRaw + 78 + (i % 3) * 22}
                    stroke={inBeam ? '#FFE8A8' : '#A9C0DC'}
                    strokeWidth={inBeam ? 2.1 : 1.4}
                    strokeLinecap="round"
                    opacity={inBeam ? 0.54 : 0.28}
                  />
                );
              })}
            </svg>
          ),
          // Blurred fast foreground rain & bokeh depth plane (1.55x parallax)
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {Array.from({ length: 14 }).map((_, i) => {
                const speed = 1950 + (i % 3) * 320;
                const yRaw = ((i * 251 + localSec * speed) % 2160) - 120;
                const xPos = ((i * 149) % 1120) - 20 - yRaw * 0.16;
                return (
                  <line
                    key={`rain-fg-${i}`}
                    x1={xPos}
                    y1={yRaw}
                    x2={xPos - 18}
                    y2={yRaw + 125}
                    stroke={i % 3 === 0 ? '#FFE8A8' : '#C2D4EC'}
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    opacity="0.32"
                  />
                );
              })}
            </svg>
          ),
          foregroundBlurPx: 3.2,
          // Brief incandescent Frame-0 atmospheric flash (0.00s - 0.16s) for instant scroll-stopping punch
          overlay:
            localSec < 0.18 ? (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 60% 68%, rgba(255, 232, 168, 0.48) 0%, rgba(255, 200, 110, 0.12) 45%, transparent 78%)',
                  opacity: Math.max(0, 1 - localSec / 0.18),
                  pointerEvents: 'none',
                }}
              />
            ) : undefined,
        };
      }}
    />
  );
};
