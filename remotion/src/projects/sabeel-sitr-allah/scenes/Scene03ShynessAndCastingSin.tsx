import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  HeartLightCore,
  SanctuaryRidaPillar,
  SculptedSilhouette,
  V3_POSES,
  WorldlyIllusionsToDust,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { getSitrRmsAtTime, SABEEL_SITR_CONFIG } from '../config';

/**
 * Scene 3 (26.00s - 42.50s | 505f @ 30fps) — Deep Shyness (الحياء) & Casting Off Ugly Sin Toward Beloved
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *  26.00s - 34.50s (0.00 - 8.50s local): "إنك تعتبر الأمر ده.. إن ربنا بيسترني حال المعصية لأنني أحب هذا مع أنني أعصيه!" (Peak 29.08s = 3.08s local!)
 *    Hero stands inside a warm lingering pillar of concealment, cradling his heart in tearful awe & shyness (الحياء).
 *  34.50s - 42.50s (8.50 - 16.50s local): "فتستحي من نفسك، فتحطّ قبح هذه المعصية التي أبعدتني عن محبوبي!" (Peak 38.0s = 12.0s local!)
 *    He looks at the dark jagged sin-weight, casts it away onto the rocky earth where it shatters into dust, and stretches yearningly toward the luminous distant Horizon Star!
 */
export const Scene03ShynessAndCastingSin: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_SITR_CONFIG.starts.s3 / SABEEL_SITR_CONFIG.fps}
      getRms={getSitrRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_SITR_CONFIG.plates.closingCanyon}
      bgImageOpacity={0.92}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 26%, #2C2228 0%, #141117 60%, #070609 100%)"
      horizonGlowColor="rgba(255, 214, 134, 0.28)"
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={28}
      particleSpeed={0.9}
      filmGrainOpacity={0.05}
      vignetteStrength={0.78}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const animFrame = Math.round(localSec * 60);
        const groundY = 1525;
        const heroX = 510;
        const heroScale = 1.82;

        // Cast-off sin moment locked right to 37.5s-38.5s vocal peak ("قبح هذه المعصية التي أبعدتني عن محبوبي!" -> local 11.5s!)
        const castStart = 10.6;
        const castP = Easing.out(Easing.cubic)(
          interpolate(localSec, [castStart, castStart + 1.6], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const dissolveP = interpolate(localSec, [castStart + 0.9, castStart + 3.8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        // Camera sweeps smoothly from intimate reflection (`1.26`) to wider horizon yearning (`1.00`)
        const wideT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.8, 13.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 1.24 - wideT * 0.22;
        const panY = -68 + wideT * 52;

        // 4-Stage Expressive Acting:
        // 0.0-4.5s: `heartTouch` -> `sincereYearning` (deep shyness contemplating Divine Sitr)
        // 4.5-10.2s: `sincereYearning` -> `weepingContrition` / bowed shame
        // 10.2-12.4s: rises & casts away ugly dark burden -> `reachingUp` toward Beloved's horizon light!
        const t1 = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.5, 4.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const t2 = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.2, 8.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const t3 = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [10.4, 12.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let pose = lerpV3Pose(V3_POSES.heartTouch, V3_POSES.sincereYearning, t1);
        pose = lerpV3Pose(pose, V3_POSES.burdenedKneel, t2);
        pose = lerpV3Pose(pose, V3_POSES.reachingUp, t3);

        const probe = computeV3Joints(pose, heroX, 0, heroScale, 1);
        const j = computeV3Joints(pose, heroX, groundY - probe.lowestY, heroScale, 1);

        // Dark jagged sin-stone clinging near him, then cast downward onto rock & crumbling into ash!
        const stoneX = heroX - 95 - castP * 175;
        const stoneY = groundY - 82 + castP * 76;
        const stoneOpacity = Math.max(0, 1 - dissolveP * 1.3);

        // Radiant distant beacon of the Beloved shining high above the canyon gap as sin dissolves!
        const belovedBeacon = Easing.out(Easing.cubic)(
          interpolate(localSec, [11.2, 15.2], [0.22, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: { zoom, panX: 0, panY },
          moodTint: `rgba(255, 224, 150, ${(0.04 + belovedBeacon * 0.08).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s3BelovedStar" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.95 * belovedBeacon} />
                  <stop offset="28%" stopColor="#FFE8A8" stopOpacity={0.55 * belovedBeacon} />
                  <stop offset="68%" stopColor="#D49A6A" stopOpacity={0.18 * belovedBeacon} />
                  <stop offset="100%" stopColor="#D49A6A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Distant Luminous Horizon Star ("عن محبوبي") pulling the believer's heart upward */}
              <circle cx="540" cy="480" r={160 + belovedBeacon * 220 + rms * 30} fill="url(#s3BelovedStar)" />
              <path
                d={`M 540 ${480 - 42 * belovedBeacon} L ${540 + 10 * belovedBeacon} ${480 - 10 * belovedBeacon} L ${540 + 42 * belovedBeacon} 480 L ${540 + 10 * belovedBeacon} ${480 + 10 * belovedBeacon} L 540 ${480 + 42 * belovedBeacon} L ${540 - 10 * belovedBeacon} ${480 + 10 * belovedBeacon} L ${540 - 42 * belovedBeacon} 480 L ${540 - 10 * belovedBeacon} ${480 - 10 * belovedBeacon} Z`}
                fill="#FFFDF5"
                opacity={belovedBeacon * 0.92}
              />

              {/* Lingering Soft Pillar of Mercy gently illuminating the believer */}
              <SanctuaryRidaPillar
                x={heroX}
                groundY={groundY + 4}
                width={340}
                intensity={0.45 + belovedBeacon * 0.42}
                shieldPulse={0}
                accentColor="#FFE8A8"
                frame={animFrame}
              />

              {/* Worldly sinful illusions on the left edge cracking & turning to dust as he rejects them! */}
              <g opacity={0.62 * (1 - dissolveP * 0.7)}>
                <WorldlyIllusionsToDust
                  centerX={540}
                  groundY={groundY + 6}
                  dissolveProgress={dissolveP}
                  windDirection={-1}
                  frame={animFrame}
                />
              </g>

              {/* Dark thorny sin-boulder cast down onto rocky floor & disintegrating */}
              {stoneOpacity > 0.01 && (
                <g transform={`translate(${stoneX.toFixed(1)}, ${stoneY.toFixed(1)}) rotate(${(-castP * 48).toFixed(1)})`} opacity={stoneOpacity}>
                  <polygon
                    points="-38,8 -28,-32 6,-42 40,-18 32,16 -12,24"
                    fill="#1D1014"
                    stroke="#A63232"
                    strokeWidth="2.8"
                  />
                  {/* Glowing fissure cracks before it turns to ash */}
                  {castP > 0.4 && (
                    <polyline points="-18,-22 4,-4 -10,12 16,18" fill="none" stroke="#FF7A68" strokeWidth="2.5" opacity={castP} />
                  )}
                </g>
              )}

              {/* HERO: Contemplating Divine Sitr in shyness -> casting off dark burden -> yearning toward Beloved */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                color="#221914"
                backColor="#110C09"
                cloakColor="#19120E"
                scarfColor="#DDA46E"
                rimHighlight="#FFF5D4"
                glowColor="#FFE49C"
                showTunic
                showCloak
                showScarf
                scarfLength={82}
                scarfWind={0.95 + wideT * 0.55}
                showShadow
                showReflection
                reflectionOpacity={0.22}
                tremor={t2 * (1 - t3) * 0.42}
                innerHeartGlow={0.4 + belovedBeacon * 0.58}
                frame={animFrame}
              />

              <HeartLightCore
                x={j.chest.x + 8}
                y={j.chest.y + 4}
                scale={0.78}
                awakening={0.45 + belovedBeacon * 0.5}
                frame={animFrame}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
