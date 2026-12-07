import React from 'react';
import { Easing, Img, interpolate, staticFile } from 'remotion';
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
  GroundStoneTrack,
  JanazahProcessionRig,
  LivingBreathMist,
  computeProcessionTelemetry,
} from '../JanazahProcessionRig';

/**
 * Scene 3 (11.65s - 16.75s) — Smooth Hand-Off, Living Awakening & 3D Turnaround Back to Dawn (100% Zero Text)
 * Spoken (internal sync only):
 *   0.00s - 1.85s (11.65s - 13.50s): "طب أنت حي!" + dramatic 1.0s breath pause
 *   1.85s - 3.25s (13.50s - 14.90s): "طب أنت لسه حي!" (Peak at local 2.13s / global 13.78s)
 *   3.25s - 5.10s (14.90s - 16.75s): "طب ما تستدرك ما فاتك.." (Peak at local 4.05s / global 15.70s)
 *
 * Visual Craft:
 * - Act 3A (0.00s - 1.85s): The Janazah procession continues gliding smoothly left into the mist (with a relieving bearer
 *   carrying the front pole seamlessly!), while our hero eases smoothly from stride to a rock-solid stop, lowers his hand
 *   via 2-Bone IK directly onto his beating chest, and watches the bier depart into mist.
 * - Act 3B (1.85s - 3.25s): On the 13.78s vocal peak, a radiant golden heartbeat shockwave bursts outward from his heart;
 *   his posture straightens vertebra by vertebra, a fresh luminous Book of Deeds springs wide open above his raised left hand,
 *   and a golden hourglass flips upright as warm golden dawn light breaks from the right!
 * - Act 3C (3.25s - 5.10s): Smooth 3D-feel silhouette turnaround (`turnAxis: -1 -> +1`, never flat-flipping!) turning
 *   decisively toward the right dawn, accelerating smoothly into a fluid purposeful stride that leaves blooming golden
 *   footprints & tiny light shoots across the dark earth!
 */
export const Scene03AwakeningHandoffAndTurnBack: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_IRJAA_CONFIG.starts.s3 / 60}
      getRms={getIrjaaRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_IRJAA_CONFIG.plates.mistyArch}
      bgImageOpacity={0.88}
      bgImageScale={1.15}
      skyGradient="radial-gradient(ellipse at 72% 42%, #33251B 0%, #14141B 56%, #08090D 100%)"
      horizonGlowColor="rgba(255, 212, 132, 0.28)"
      particleColor="#FFE49C"
      particleSecondary="#9AB4D6"
      particleCount={30}
      particleSpeed={1.0}
      filmGrainOpacity={0.055}
      vignetteStrength={0.78}
      showLightShafts={false}
      renderScene={({ frame, localSec, rms }) => {
        const groundY = 1485;
        const heroScale = 1.42;

        // 1. Departing Janazah Procession (glides smoothly left off-screen with 100% zero-slide ground lock!)
        const procTravelPx = localSec * 148;
        const procCenterX = 480 - procTravelPx;
        const procOpacity = interpolate(localSec, [1.55, 2.75], [0.95, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        // Probe departing pole position at localSec = 0 so hero's hand peels smoothly off the wooden pole!
        const procTelemetry = computeProcessionTelemetry({
          centerX: procCenterX,
          groundY,
          scale: 1.32,
          facing: -1,
          walkDistancePx: 1050 + procTravelPx,
          strideCycleDist: 114,
          gaitAmp: 1,
          heroHeadTilt: 11,
          rearHeadTilt: 13,
          frame,
        });

        // 2. Hero Choreography Timeline:
        // Phase A (0.00 -> 1.15s): Smooth deceleration left to standstill at x = 545
        const decelT = Easing.out(Easing.cubic)(
          interpolate(localSec, [0, 1.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const decelDistLeft = decelT * 72; // decelerates smoothly over 72px

        // Phase B (1.85 -> 3.25s): Heartbeat Awakening Pulse & Dawn Breakthrough
        const awakenT = smootherStep(
          interpolate(localSec, [1.85, 2.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const shockwaveT = interpolate(localSec, [2.02, 3.05], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const dawnRevealT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.15, 4.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Phase C (3.20 -> 3.82s): Smooth 3D-feel silhouette turnaround (`turnAxis: -1 -> +1`)!
        const turnT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.18, 3.84], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const turnAxis = lerpVal(-1, 1, turnT);

        // Phase D (3.78 -> 5.45s): Smooth acceleration into purposeful brisk return stride toward Dawn (+1 right)!
        const accelT = smootherStep(
          interpolate(localSec, [3.78, 4.38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        // Integrate smooth velocity curve v(t) = 195 * accelT so cycle locks 1:1 to exact displacement (0px foot-slide!)
        const strideDuration = Math.max(0, localSec - 3.78);
        const rampDur = 0.6;
        const strideRightWorldDist =
          strideDuration <= rampDur
            ? 195 * (strideDuration * strideDuration) / (2 * rampDur)
            : 195 * (rampDur * 0.5 + (strideDuration - rampDur));

        // Split horizontal progression between hero advancing right on screen + subtle ground scrolling beneath
        const heroRightScreenAdvance = Math.min(210, strideRightWorldDist * 0.56);
        const groundScrollRight = Math.max(0, strideRightWorldDist - heroRightScreenAdvance);

        const heroX = 617 - decelDistLeft + heroRightScreenAdvance;
        const gaitAmp = localSec < 3.4 ? 1 - decelT : accelT;
        const strideCycleDist = localSec < 3.4 ? 114 : 164;

        // Exact zero-slide continuous cycle!
        const heroCycle =
          localSec < 3.4
            ? (1050 + decelDistLeft) / (114 * heroScale)
            : 0.15 + strideRightWorldDist / (164 * heroScale);

        // Expressive spine & head acting arc:
        // Burdened carry lean (+11°) -> upright awakening (-3°) -> athletic forward return stride (+8°)
        const torsoLeanOffset =
          localSec < 3.5
            ? lerpVal(11, -3, awakenT)
            : lerpVal(-3, 8.5, accelT);
        const headTiltOffset =
          localSec < 3.5
            ? lerpVal(13, -11, awakenT)
            : lerpVal(-11, -4, accelT);

        // Smooth 2-Bone Arm IK transitions:
        // 0.00 -> 0.95s: Near hand lowers smoothly from carrying pole height to press warmly over heart!
        // 3.15 -> 3.95s: Hand releases from heart into natural fluid forward-striding arm swing!
        const toHeartT = smootherStep(
          interpolate(localSec, [0.18, 0.98], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const releaseHeartT = smootherStep(
          interpolate(localSec, [3.15, 3.88], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const onHeartFactor = toHeartT * (1 - releaseHeartT);

        // Far arm lifts softly outward to cradle the fresh opening Book of Deeds & flipped Hourglass (1.85 -> 3.35s)
        const raiseOpenHandT =
          smootherStep(interpolate(localSec, [1.75, 2.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) *
          (1 - smootherStep(interpolate(localSec, [3.05, 3.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));

        // Compute near hand IK target: blends seamlessly from initial pole release -> chest heart -> natural stride swing!
        let nearHandLocalTarget: Vec2 | undefined;
        if (localSec < 3.88) {
          const poleRelX = 28;
          const poleRelY = -12;
          const heartRelX = 16;
          const heartRelY = 25;
          const swingRestX = 10;
          const swingRestY = 74;
          const xA = lerpVal(poleRelX, heartRelX, toHeartT);
          const yA = lerpVal(poleRelY, heartRelY, toHeartT);
          nearHandLocalTarget = {
            x: lerpVal(xA, swingRestX, releaseHeartT),
            y: lerpVal(yA, swingRestY, releaseHeartT),
          };
        }

        const farHandLocalTarget: Vec2 | undefined =
          raiseOpenHandT > 0.02
            ? {
                x: lerpVal(8, 52, raiseOpenHandT),
                y: lerpVal(74, 16, raiseOpenHandT),
              }
            : undefined;

        const heroState = solveFluidCharacter({
          x: heroX,
          groundY,
          scale: heroScale,
          facing: turnAxis >= 0 ? 1 : -1,
          turnAxis,
          cycle: heroCycle,
          strideCycleDist,
          gaitAmp,
          swingLift: localSec < 3.4 ? 22 : 30,
          carryLoad: (1 - decelT) * 0.45,
          torsoLeanOffset,
          headTiltOffset,
          nearArmSwing: releaseHeartT,
          farArmSwing: 1 - raiseOpenHandT,
          nearHandLocalTarget,
          farHandLocalTarget,
          nearHandGesture:
            onHeartFactor > 0.35 ? 'heartRest' : localSec < 0.35 ? 'gripPole' : 'relaxed',
          farHandGesture: raiseOpenHandT > 0.35 ? 'openSpread' : 'relaxed',
          frame,
        });

        // Double heartbeat pulse surging powerfully at 2.13s ("طب أنت لسه حي!")
        const hbPhase = (localSec % 0.88) / 0.88;
        const hbBeat =
          Math.exp(-Math.pow((hbPhase - 0.08) / 0.055, 2)) +
          Math.exp(-Math.pow((hbPhase - 0.3) / 0.065, 2)) * 0.68;
        const heroHeartGlow = clampVal(
          lerpVal(0.32, 0.98, awakenT) * (0.68 + hbBeat * 0.32 + rms * 0.14),
          0.25,
          1
        );

        // Fresh luminous Book & Hourglass springing open above raised palm (1.95s -> 3.45s)
        const freshBookVis =
          smootherStep(interpolate(localSec, [1.92, 2.38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) *
          (1 - smootherStep(interpolate(localSec, [3.08, 3.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
        const freshBookOpenT = Easing.out(Easing.back(1.25))(
          interpolate(localSec, [2.02, 2.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const hourglassFlipDeg = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.05, 2.68], [0, 180], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Camera choreography:
        // 0.00 -> 1.85s: Wide steady medium shot watching hand-off & procession depart left
        // 1.85 -> 3.15s: Intimate push-in onto hero's glowing living chest & fresh open book
        // 3.15 -> 5.43s: Smooth pullback & track right as hero pivots and strides into golden dawn!
        const pushAwaken = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.65, 2.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const pullStride = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.25, 4.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = lerpVal(1.06, 1.24, pushAwaken) - pullStride * 0.16;
        const panX = lerpVal(12, -16, pushAwaken) - pullStride * 44;
        const panY = lerpVal(-75, -124, pushAwaken) + pullStride * 36;

        // Avoid unused telemetry warning while preserving probe clarity
        void procTelemetry;

        return {
          camera: { zoom, panX, panY },
          bgImageOpacityOverride: 0.88 * (1 - dawnRevealT * 0.88),
          moodTint:
            dawnRevealT > 0.05
              ? `rgba(48, 30, 14, ${(dawnRevealT * 0.14).toFixed(3)})`
              : 'rgba(10, 14, 24, 0.2)',
          background:
            dawnRevealT > 0.01 ? (
              <div style={{ position: 'absolute', inset: 0, opacity: dawnRevealT * 0.94 }}>
                <Img
                  src={staticFile(SABEEL_IRJAA_CONFIG.plates.goldenDawn)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.14)' }}
                />
              </div>
            ) : undefined,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s3HeartBurst" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0.88" />
                  <stop offset="32%" stopColor="#FFE28C" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#D48A42" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s3DawnWash" cx="92%" cy="54%" r="74%">
                  <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.46" />
                  <stop offset="38%" stopColor="#E8B46A" stopOpacity="0.22" />
                  <stop offset="72%" stopColor="#B87A3E" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#B87A3E" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="s3BookBeamGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#FFE8A8" stopOpacity="0.34" />
                  <stop offset="55%" stopColor="#FFE49C" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Soft volumetric radial dawn glow sweeping smoothly from the right (ZERO hard edges!) */}
              {dawnRevealT > 0.02 && (
                <rect x={-160} y={-160} width={1400} height={2240} fill="url(#s3DawnWash)" opacity={dawnRevealT * 0.92} />
              )}

              {/* Ground stone track locked 1:1 to exact world travel */}
              <GroundStoneTrack
                groundY={groundY}
                walkDistancePx={groundScrollRight}
                facing={1}
                tint={dawnRevealT > 0.5 ? 'rgba(38, 26, 16, 0.42)' : 'rgba(14, 16, 22, 0.52)'}
                highlight={dawnRevealT > 0.5 ? 'rgba(255, 224, 152, 0.34)' : 'rgba(182, 200, 224, 0.22)'}
              />

              {/* === DEPARTING JANAZAH PROCESSION GLIDING SMOOTHLY INTO LEFT MIST === */}
              {procOpacity > 0.01 && (
                <JanazahProcessionRig
                  centerX={procCenterX}
                  groundY={groundY}
                  scale={1.32}
                  facing={-1}
                  walkDistancePx={1050 + procTravelPx}
                  strideCycleDist={114}
                  gaitAmp={1}
                  heroHeadTilt={12}
                  rearHeadTilt={14}
                  heroHeartGlow={0.05}
                  showBreathMist={false}
                  showTrailingMourners={false}
                  shroudMoonGlow={0.62}
                  opacity={procOpacity}
                  frame={frame}
                />
              )}

              {/* === GOLDEN LIVING FOOTPRINTS & TINY LIGHT SHOOTS BLOOMING BEHIND RETURNING HERO (3.85s+) === */}
              {localSec > 3.85 &&
                [0, 1, 2, 3].map((stepIdx) => {
                  const stepDist = 42 + stepIdx * 98;
                  if (strideRightWorldDist < stepDist) return null;
                  const age = clampVal((strideRightWorldDist - stepDist) / 140, 0, 1);
                  const fpX = heroX - (strideRightWorldDist - stepDist) * 0.92;
                  const fade = Math.sin(clampVal(age * 1.4, 0, 1) * Math.PI * 0.85) * (1 - age * 0.55);
                  return (
                    <g key={stepIdx} opacity={fade}>
                      <ellipse cx={fpX} cy={groundY + 2} rx={24 + age * 28} ry={5 + age * 6} fill="#FFE49C" opacity={0.48} />
                      <ellipse
                        cx={fpX}
                        cy={groundY + 2}
                        rx={34 + age * 46}
                        ry={7 + age * 9}
                        fill="none"
                        stroke="#FFE49C"
                        strokeWidth={2 * (1 - age * 0.7)}
                      />
                      {/* Tiny rising golden light particles sprouting from every living footstep */}
                      <circle cx={fpX - 8} cy={groundY - 10 - age * 42} r={3.2 * (1 - age * 0.5)} fill="#FFF6D6" />
                      <circle cx={fpX + 10} cy={groundY - 6 - age * 30} r={2.4 * (1 - age * 0.5)} fill="#FFE08A" />
                    </g>
                  );
                })}

              {/* === RADIANT LIVING HEARTBEAT AURA & SHOCKWAVE AT 2.13s ("طب أنت لسه حي!") === */}
              <circle
                cx={heroState.chest.x}
                cy={heroState.chest.y}
                r={125 + awakenT * 115 + hbBeat * 34}
                fill="url(#s3HeartBurst)"
                opacity={0.35 + awakenT * 0.65}
              />
              {shockwaveT > 0.01 && shockwaveT < 0.99 && (
                <g opacity={(1 - shockwaveT) * 0.85}>
                  <circle
                    cx={heroState.chest.x}
                    cy={heroState.chest.y}
                    r={28 + Easing.out(Easing.cubic)(shockwaveT) * 440}
                    fill="none"
                    stroke="#FFE8A8"
                    strokeWidth={6 * (1 - shockwaveT)}
                  />
                  <circle
                    cx={heroState.chest.x}
                    cy={heroState.chest.y}
                    r={18 + Easing.out(Easing.cubic)(shockwaveT) * 285}
                    fill="none"
                    stroke="#FFFDF2"
                    strokeWidth={3.5 * (1 - shockwaveT)}
                  />
                </g>
              )}

              {/* === LIVING PROTAGONIST (SMOOTH STOP -> HEARTBEAT AWAKENING -> 3D TURNAROUND -> BRISK DAWN STRIDE!) === */}
              <FluidCharacter
                state={heroState}
                color="#FFF8EC"
                backColor="#C4AD94"
                glowColor="#FFE49C"
                rimHighlight="#FFFFFF"
                showTailoredTunic
                showScarf
                scarfColor="#DE964E"
                scarfLength={115}
                scarfWind={0.9 + accelT * 1.4}
                showCloak
                cloakColor="#3C2618"
                innerHeartGlow={heroHeartGlow}
                showShadow
                showReflection={dawnRevealT > 0.25}
                reflectionOpacity={dawnRevealT * 0.22}
                frame={frame}
              />

              {/* Warm Living Breath Mist & Footstep Dust */}
              <LivingBreathMist
                head={heroState.head}
                facing={turnAxis >= 0 ? 1 : -1}
                scale={heroScale}
                frame={frame}
                intensity={0.95}
              />
              <FootstepDustWisps
                ankles={[
                  { pos: heroState.nearAnkle, toeOff: heroState.nearToeOff, seed: 7 },
                  { pos: heroState.farAnkle, toeOff: heroState.farToeOff, seed: 8 },
                ]}
                groundY={groundY}
                facing={turnAxis >= 0 ? 1 : -1}
                scale={heroScale}
                color={dawnRevealT > 0.4 ? 'rgba(255, 226, 166, 0.42)' : 'rgba(218, 198, 174, 0.34)'}
              />

              {/* === ACT 3B: FRESH LUMINOUS BOOK OF DEEDS SPRINGING OPEN + FLIPPING GOLDEN HOURGLASS === */}
              {freshBookVis > 0.02 && (
                <g
                  transform={`translate(${(heroState.farHand.x - 74).toFixed(1)}, ${(heroState.farHand.y - 118 + Math.sin(localSec * 3.2) * 5).toFixed(1)})`}
                  opacity={freshBookVis}
                >
                  <circle cx={0} cy={0} r={108} fill="url(#s3HeartBurst)" opacity={0.48} />
                  {/* Smoothly fading upward light beam (ZERO hard top cutoff!) */}
                  <polygon
                    points="-18,-22 18,-22 72,-158 -72,-158"
                    fill="url(#s3BookBeamGrad)"
                    opacity={freshBookOpenT}
                  />
                  {/* Open radiant left & right blank pages blooming outward */}
                  <path
                    d={`M 0 18 Q ${(-36 * freshBookOpenT).toFixed(1)} 4 ${(-72 * freshBookOpenT).toFixed(1)} 12 L ${(-64 * freshBookOpenT).toFixed(1)} -34 Q ${(-30 * freshBookOpenT).toFixed(1)} -40 0 -24 Z`}
                    fill="#FFFDF5"
                    stroke="#E6B96E"
                    strokeWidth={2.2}
                  />
                  <path
                    d={`M 0 18 Q ${(36 * freshBookOpenT).toFixed(1)} 4 ${(72 * freshBookOpenT).toFixed(1)} 12 L ${(64 * freshBookOpenT).toFixed(1)} -34 Q ${(30 * freshBookOpenT).toFixed(1)} -40 0 -24 Z`}
                    fill="#FFF8E6"
                    stroke="#E6B96E"
                    strokeWidth={2.2}
                  />

                  {/* Flipping Golden Hourglass renewing time beside the open book */}
                  <g transform={`translate(-108, -6) rotate(${hourglassFlipDeg.toFixed(1)}) scale(0.76)`}>
                    <rect x={-24} y={-44} width={48} height={5.5} rx={2.5} fill="#E6B96E" />
                    <rect x={-24} y={38.5} width={48} height={5.5} rx={2.5} fill="#E6B96E" />
                    <path
                      d="M -19 -38 C -19 -14, -4 -5, -2.5 0 C -4 5, -19 14, -19 38 L 19 38 C 19 14, 4 5, 2.5 0 C 4 -5, 19 -14, 19 -38 Z"
                      fill="rgba(255, 238, 192, 0.18)"
                      stroke="#FFE49C"
                      strokeWidth={2.2}
                    />
                    {/* Abundant fresh golden sand now filling the top bulb after flip! */}
                    <path d="M -16 36 Q 0 10 16 36 Z" fill="#FFE08A" />
                    {hourglassFlipDeg > 135 && (
                      <line x1={0} y1={-4} x2={0} y2={-34} stroke="#FFFDF2" strokeWidth={2.2} />
                    )}
                  </g>
                </g>
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
