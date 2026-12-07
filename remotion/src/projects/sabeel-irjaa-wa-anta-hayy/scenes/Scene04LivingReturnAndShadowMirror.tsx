import React from 'react';
import { Easing, interpolate } from 'remotion';
import { CinemaCameraShell } from '../../../shared';
import { getIrjaaRmsAtTime, SABEEL_IRJAA_CONFIG } from '../config';
import {
  FluidCharacter,
  Vec2,
  clampVal,
  lerpVal,
  smootherStep,
  solveFluidCharacter,
} from '../FluidCharacterRig';
import {
  FootstepDustWisps,
  JanazahProcessionRig,
  LivingBreathMist,
} from '../JanazahProcessionRig';

/**
 * Scene 4 (16.75s - 20.43s) — Living Return Into Dawn & The Haunting Janazah Ground Mirror (100% Zero Text)
 * Spoken (internal sync only):
 *   0.00s - 2.30s (16.75s - 19.05s): "لأنك ستكون يوماً مثل هذا.." (Peaks at local 0.52s, 1.25s, 2.05s)
 *   2.30s - 3.68s (19.05s - 20.43s): Solemn contemplative breath before SnappyStingOutro
 *
 * Visual Craft:
 * - Upper Stage (`groundY = 1380`): Our living protagonist strides fluidly left-to-right (`facing = +1`, silky 2-Bone IK gait,
 *   cloak billowing in golden dawn wind, blazing living Qalb heartbeat) toward a radiant open Dawn Sanctuary Archway on the right,
 *   then decelerates gracefully into a poised humble Dua/return stance illuminated by golden morning rays.
 * - Lower Reflective Ground Plane (`y = 1385 .. 1760` — THE UNFORGETTABLE VISUAL MIRROR!):
 *   Cast directly beneath our living hero's feet across the smooth reflective ground plane, his elongated shadow
 *   reveals a full, fluidly animated 4-pallbearer Janazah procession carrying a rocking wooden bier (`JanazahProcessionRig`
 *   in silhouette reflection mode)! Every step above echoes the solemn truth below: make every living heartbeat count,
 *   because one day you will be carried on shoulders just like this.
 */
export const Scene04LivingReturnAndShadowMirror: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_IRJAA_CONFIG.starts.s4 / 60}
      getRms={getIrjaaRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_IRJAA_CONFIG.plates.goldenDawn}
      bgImageOpacity={0.94}
      bgImageScale={1.14}
      skyGradient="radial-gradient(ellipse at 82% 46%, #593E28 0%, #231914 54%, #0E0B09 100%)"
      horizonGlowColor="rgba(255, 224, 146, 0.36)"
      particleColor="#FFE8A8"
      particleSecondary="#BA855E"
      particleCount={36}
      particleSpeed={1.15}
      filmGrainOpacity={0.05}
      vignetteStrength={0.68}
      showLightShafts
      lightShaftColor="rgba(255, 232, 168, 0.22)"
      renderScene={({ frame, localSec, rms }) => {
        const groundY = 1365;
        const heroScale = 1.36;

        // Smooth wide-to-intimate dawn glide camera
        const camEase = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0, 3.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = lerpVal(1.0, 1.1, camEase);
        const panX = lerpVal(24, -34, camEase);
        const panY = lerpVal(-42, -58, camEase);

        // Hero strides briskly right across the ridge (0.00s -> 2.45s), then slows smoothly into a serene grateful stance!
        const walkProgress = Easing.out(Easing.cubic)(
          interpolate(localSec, [0, 2.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const heroStartX = 225;
        const heroEndX = 720;
        const heroX = lerpVal(heroStartX, heroEndX, walkProgress);
        const walkDistPx = heroX - heroStartX;

        // Exact derivative-matched gait amplitude so stride smoothly settles into dignified standing!
        const settleT = smootherStep(
          interpolate(localSec, [2.05, 2.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const gaitAmp = 1 - settleT;
        const strideCycleDist = 166;
        const heroCycle = 0.25 + walkDistPx / (strideCycleDist * heroScale);

        // As he settles before the golden dawn gateway, his palms lift gently in sincere Du'a & return!
        const duaRaiseT = smootherStep(
          interpolate(localSec, [2.35, 3.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const nearHandLocalTarget: Vec2 | undefined =
          duaRaiseT > 0.02
            ? {
                x: lerpVal(10, 44, duaRaiseT),
                y: lerpVal(72, 18, duaRaiseT),
              }
            : undefined;
        const farHandLocalTarget: Vec2 | undefined =
          duaRaiseT > 0.02
            ? {
                x: lerpVal(8, 50, duaRaiseT),
                y: lerpVal(72, 16, duaRaiseT),
              }
            : undefined;

        const heroState = solveFluidCharacter({
          x: heroX,
          groundY,
          scale: heroScale,
          facing: 1,
          cycle: heroCycle,
          strideCycleDist,
          gaitAmp,
          swingLift: 28,
          torsoLeanOffset: lerpVal(8.5, -2.5, settleT),
          headTiltOffset: lerpVal(-4, -14, duaRaiseT),
          nearArmSwing: 1 - duaRaiseT,
          farArmSwing: 1 - duaRaiseT,
          nearHandLocalTarget,
          farHandLocalTarget,
          nearHandGesture: duaRaiseT > 0.35 ? 'duaCup' : 'relaxed',
          farHandGesture: duaRaiseT > 0.35 ? 'duaCup' : 'relaxed',
          frame,
        });

        // Steady warm living heartbeat
        const hbPhase = (localSec % 0.9) / 0.9;
        const hbBeat =
          Math.exp(-Math.pow((hbPhase - 0.08) / 0.055, 2)) +
          Math.exp(-Math.pow((hbPhase - 0.3) / 0.065, 2)) * 0.65;
        const heroHeartGlow = clampVal(0.76 + hbBeat * 0.24 + rms * 0.12, 0.68, 1);

        // === THE CHILLING SHADOW MIRROR (0.15s - 3.30s): "لأنك ستكون يوماً مثل هذا" ===
        // Inverted shadow Janazah procession marching steadily across the reflective sandstone floor right below him!
        const shadowMirrorReveal =
          smootherStep(interpolate(localSec, [0.12, 0.72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) *
          (1 - smootherStep(interpolate(localSec, [2.75, 3.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) * 0.52);

        const shadowWalkDist = 280 + localSec * 82;
        // Shadow procession tracks slightly behind/beneath hero moving right-to-left or aligned right underneath him!
        const shadowProcX = lerpVal(475, 595, walkProgress);

        // Radiant Golden Dawn Archway on the right edge (the destination of sincere return!)
        const archX = 915;
        const archGlowPulse = 0.85 + 0.15 * Math.sin(frame * 0.08) + rms * 0.16;

        return {
          camera: { zoom, panX, panY },
          moodTint: 'rgba(34, 22, 10, 0.08)',
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s4ArchGlow" cx="50%" cy="55%" r="52%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.92" />
                  <stop offset="32%" stopColor="#FFE49C" stopOpacity="0.52" />
                  <stop offset="68%" stopColor="#D6924A" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#D6924A" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="s4WaterReflectFade" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity="0.22" />
                  <stop offset="35%" stopColor="#1B130E" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#0D0A08" stopOpacity="0.82" />
                </linearGradient>
                <radialGradient id="s4MirrorGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE09E" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#D49652" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#D49652" stopOpacity="0" />
                </radialGradient>
                <clipPath id="s4BelowHorizon">
                  <rect x={-160} y={groundY + 2} width={1400} height={600} />
                </clipPath>
              </defs>

              {/* === RIGHT HORIZON: RADIANT GOLDEN SANCTUARY GATEWAY OF RETURN === */}
              <g>
                <ellipse
                  cx={archX}
                  cy={groundY - 195}
                  rx={240 * archGlowPulse}
                  ry={340 * archGlowPulse}
                  fill="url(#s4ArchGlow)"
                />
                {/* Crisp minimalist luminous pointed Islamic arch framing the breaking dawn */}
                <path
                  d={`M ${archX - 115} ${groundY + 2} L ${archX - 115} ${groundY - 235} Q ${archX - 115} ${groundY - 365} ${archX} ${groundY - 430} Q ${archX + 115} ${groundY - 365} ${archX + 115} ${groundY - 235} L ${archX + 115} ${groundY + 2} Z`}
                  fill="rgba(255, 244, 212, 0.24)"
                  stroke="#FFF2CC"
                  strokeOpacity={0.78}
                  strokeWidth={3.6}
                />
                <path
                  d={`M ${archX - 92} ${groundY + 2} L ${archX - 92} ${groundY - 225} Q ${archX - 92} ${groundY - 338} ${archX} ${groundY - 394} Q ${archX + 92} ${groundY - 338} ${archX + 92} ${groundY - 225} L ${archX + 92} ${groundY + 2} Z`}
                  fill="rgba(255, 250, 232, 0.22)"
                  stroke="#FFE49C"
                  strokeOpacity={0.48}
                  strokeWidth={2}
                />
              </g>

              {/* === HORIZON WATER/SANDSTONE MIRROR PLANE === */}
              <rect x={-160} y={groundY + 2} width={1400} height={620} fill="url(#s4WaterReflectFade)" />
              <line
                x1={-160}
                y1={groundY + 2}
                x2={1240}
                y2={groundY + 2}
                stroke="#FFE8B0"
                strokeOpacity={0.52}
                strokeWidth={2.4}
              />

              {/* === LOWER STAGE: THE HAUNTING JANAZAH SHADOW MIRROR ("لأنك ستكون يوماً مثل هذا") === */}
              {shadowMirrorReveal > 0.02 && (
                <g clipPath="url(#s4BelowHorizon)" opacity={shadowMirrorReveal * 0.72}>
                  {/* Soft volumetric amber reflection glow illuminating the carried Janazah below (ZERO hard edge!) */}
                  <ellipse
                    cx={shadowProcX}
                    cy={groundY + 152}
                    rx={420}
                    ry={145}
                    fill="url(#s4MirrorGlow)"
                  />

                  {/* Inverted perspective reflection of the 4-pallbearer Janazah Procession walking smoothly beneath! */}
                  <g
                    transform={`translate(0, ${groundY + 6}) scale(1, -0.82) skewX(-10) translate(0, ${-(groundY + 6)})`}
                  >
                    <JanazahProcessionRig
                      centerX={shadowProcX}
                      groundY={groundY + 6}
                      scale={1.14}
                      facing={-1}
                      walkDistancePx={shadowWalkDist}
                      strideCycleDist={114}
                      gaitAmp={1}
                      heroHeadTilt={10}
                      rearHeadTilt={12}
                      showBreathMist={false}
                      showTrailingMourners={false}
                      silhouetteMode
                      silhouetteColor="#140D09"
                      opacity={0.92}
                      frame={frame}
                    />
                  </g>

                  {/* Delicate horizontal water/sandstone shimmer lines over the reflection to root it organically in the floor */}
                  {[42, 96, 152, 212, 272].map((ry, ri) => {
                    const drift = Math.sin(localSec * 1.6 + ri * 1.4) * 24;
                    return (
                      <line
                        key={ri}
                        x1={shadowProcX - 280 + ri * 28 + drift}
                        y1={groundY + ry}
                        x2={shadowProcX + 260 - ri * 22 + drift}
                        y2={groundY + ry}
                        stroke="#FFE4A4"
                        strokeOpacity={0.22 - ri * 0.03}
                        strokeWidth={1.8}
                        strokeLinecap="round"
                      />
                    );
                  })}
                </g>
              )}

              {/* === GOLDEN FOOTPRINT RIPPLES LINKING LIVING STEPS ABOVE TO SHADOW MIRROR BELOW === */}
              {[0, 1, 2, 3].map((idx) => {
                const px = heroStartX + 40 + idx * 124;
                if (heroX < px) return null;
                const age = clampVal((heroX - px) / 280, 0, 1);
                return (
                  <ellipse
                    key={idx}
                    cx={px}
                    cy={groundY + 3}
                    rx={26 + age * 46}
                    ry={5 + age * 8}
                    fill="none"
                    stroke="#FFE8A8"
                    strokeWidth={2.2 * (1 - age * 0.65)}
                    opacity={(1 - age * 0.72) * 0.7}
                  />
                );
              })}

              {/* === UPPER STAGE: OUR LIVING HERO STRIDING INTO GOLDEN DAWN & RETURNING TO ALLAH === */}
              {/* Warm golden life halo around hero */}
              <circle
                cx={heroState.chest.x}
                cy={heroState.chest.y}
                r={138 + hbBeat * 34}
                fill="url(#s4ArchGlow)"
                opacity={0.48}
              />

              <FluidCharacter
                state={heroState}
                color="#FFF9EE"
                backColor="#C9B093"
                glowColor="#FFE49C"
                rimHighlight="#FFFFFF"
                showTailoredTunic
                showScarf
                scarfColor="#E0974D"
                scarfLength={118}
                scarfWind={1.1 + gaitAmp * 1.25}
                showCloak
                cloakColor="#3C2618"
                innerHeartGlow={heroHeartGlow}
                showShadow
                showReflection={false}
                frame={frame}
              />

              {/* Warm Living Breath & Golden Dawn Dust */}
              <LivingBreathMist
                head={heroState.head}
                facing={1}
                scale={heroScale}
                frame={frame}
                intensity={0.9}
              />
              <FootstepDustWisps
                ankles={[
                  { pos: heroState.nearAnkle, toeOff: heroState.nearToeOff, seed: 11 },
                  { pos: heroState.farAnkle, toeOff: heroState.farToeOff, seed: 12 },
                ]}
                groundY={groundY}
                facing={1}
                scale={heroScale}
                color="rgba(255, 228, 168, 0.45)"
              />

              {/* Gentle rising golden embers around hero's cupped palms during sincere final return */}
              {duaRaiseT > 0.15 &&
                [0, 1, 2, 3, 4].map((ei) => {
                  const p = ((localSec * 0.72 + ei * 0.21) % 1);
                  const ex = heroState.nearHand.x + Math.sin(p * 5 + ei * 2) * 28;
                  const ey = heroState.nearHand.y - 12 - p * 185;
                  return (
                    <circle
                      key={ei}
                      cx={ex}
                      cy={ey}
                      r={3.5 * (1 - p * 0.5)}
                      fill="#FFF8DF"
                      opacity={duaRaiseT * Math.sin(p * Math.PI) * 0.85}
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
