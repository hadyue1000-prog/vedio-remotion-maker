import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  GuidingLantern,
  SculptedSilhouette,
  SproutingTreeOfLight,
  V3_POSES,
  buildV3WalkPose,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getTahluRmsAtTime, SABEEL_TAHLU_CONFIG } from '../config';

/**
 * Scene 3 (13.10s - 19.65s) — Pure Visual Storytelling (100% Zero Text):
 * Spoken:
 *   13.10s - 16.95s: "وَلَيْتَ الَّذِي بَيْنِي وَبَيْنَكَ عَامِرٌ..."
 *   16.95s - 19.65s: "وَبَيْنِي وَبَيْنَ العَالَمِينَ خَرَابُ!" (Peak at 18.15s!)
 *
 * v6.1 Expressive Choreography:
 * - Set over the vast twilight mountain chasm (`bg-04-twilight-canyon-abyss.jpg`, foreground terrace `floorY = 1660`).
 * - Act 3A ("بيني وبينك عامر"): A radiant golden sandstone stairway-bridge arches upward from the center
 *   terrace `(545, 1650)` straight toward the celestial golden sky `(565, 470)`, blooming with lush
 *   `SproutingTreeOfLight` greenery & warm `GuidingLantern` beacons as the believer steps joyfully onto its threshold!
 * - Act 3B ("وبيني وبين العالمين خراب!"): At `4.1s` (`17.2s`..`18.2s`), four dark horizontal bridges
 *   stretching left and right toward gloomy cliffside towers fracture, snap in two, and tumble into the abyss
 *   while the vertical bridge to Allah shines brighter than ever!
 */
export const Scene03FlourishingSkyBridgeVsRuinedWorld: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_TAHLU_CONFIG.starts.s3 / 60}
      getRms={getTahluRmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_TAHLU_CONFIG.plates.s3CanyonAbyss}
      bgImageOpacity={0.95}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={42}
      particleSpeed={1.1}
      filmGrainOpacity={0.06}
      vignetteStrength={0.75}
      renderScene={({ frame, localSec, rms }) => {
        const buildFlourish = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.1, 3.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        // 4.25s local = 17.35s..18.55s global ("وبيني وبين العالمين خراب!")
        const worldCollapse = Easing.in(Easing.cubic)(
          interpolate(localSec, [4.15, 5.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const crumbleShake =
          localSec >= 4.25 && localSec < 5.25
            ? Math.sin(frame * 3.4) * (1 - (localSec - 4.25) / 1.0) * 16
            : 0;

        const zoom =
          localSec < 3.8
            ? v3Lerp(1.16, 1.02, buildFlourish)
            : v3Lerp(1.02, 0.9, Easing.out(Easing.cubic)(Math.min(1, (localSec - 3.8) / 1.5)));
        const panY = v3Lerp(24, -18, buildFlourish);

        const floorY = 1658;
        const walkStop = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.6, 3.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const heroPose = lerpV3Pose(
          buildV3WalkPose(localSec * 4.6),
          V3_POSES.reachingUp,
          walkStop
        );
        const heroX = v3Lerp(465, 540, walkStop);

        return {
          camera: { zoom, panY, shakeX: crumbleShake, shakeY: crumbleShake * 0.7 },
          foregroundBlurPx: 4,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s3GoldenBridge" x1="0%" y1="100%" y2="0%" x2="0%">
                  <stop offset="0%" stopColor="#D49652" stopOpacity="0.62" />
                  <stop offset="55%" stopColor="#FFE49C" stopOpacity="0.54" />
                  <stop offset="100%" stopColor="#FFFDF5" stopOpacity="0.78" />
                </linearGradient>
                <radialGradient id="s3HeavenApex" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="#FFE49C" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Celestial destination halo high in the canyon sky */}
              <circle
                cx="562"
                cy="495"
                r={195 + buildFlourish * 125 + rms * 36}
                fill="url(#s3HeavenApex)"
              />

              {/* LATERAL WORLDLY STONE ARCH VIADUCTS ("وبيني وبين العالمين خراب!") — fracturing & collapsing into the abyss! */}
              {[
                { side: -1, y: 1215 },
                { side: 1, y: 1235 },
                { side: -1, y: 1425 },
                { side: 1, y: 1445 },
              ].map((wb, bIdx) => {
                const innerX = 545 + wb.side * 165;
                const span = -wb.side * 385;
                const dropY = worldCollapse * worldCollapse * (380 + bIdx * 65);
                const snapRot = wb.side * worldCollapse * (32 + bIdx * 8);
                return (
                  <g
                    key={`wb-${bIdx}`}
                    transform={`translate(${innerX}, ${wb.y + dropY}) rotate(${snapRot})`}
                    opacity={Math.max(0, 1 - worldCollapse * 0.92)}
                  >
                    {/* Carved dark stone viaduct deck + twin gothic/stone arches underneath */}
                    <path
                      d={`M 0 -10 L ${span} -16 L ${span} 48 L ${span * 0.78} 48 Q ${span * 0.64} 8 ${span * 0.5} 48 L ${span * 0.42} 48 Q ${span * 0.24} 8 ${span * 0.08} 48 L 0 48 Z`}
                      fill="#232938"
                      stroke="#4E586E"
                      strokeWidth="2.2"
                    />
                    {worldCollapse > 0.03 && (
                      <polyline
                        points={`${span * 0.18},-12 ${span * 0.26},12 ${span * 0.2},36`}
                        fill="none"
                        stroke="#FFE49C"
                        strokeWidth="2.5"
                        opacity={Math.min(1, worldCollapse * 3)}
                      />
                    )}
                  </g>
                );
              })}

              {/* Tumbling dark rubble stones falling into the chasm on "خراب!" */}
              {worldCollapse > 0.04 &&
                worldCollapse < 0.98 &&
                Array.from({ length: 28 }).map((_, i) => {
                  const side = i % 2 === 0 ? -1 : 1;
                  const rx = 545 + side * (175 + (i % 5) * 65) + side * worldCollapse * 45;
                  const ry = 1220 + (i % 4) * 75 + worldCollapse * worldCollapse * (480 + (i % 6) * 85);
                  const sz = 7 + (i % 4) * 5;
                  return (
                    <rect
                      key={`rub-${i}`}
                      x={-sz}
                      y={-sz * 0.7}
                      width={sz * 2}
                      height={sz * 1.4}
                      transform={`translate(${rx}, ${ry}) rotate(${worldCollapse * (180 + i * 35)})`}
                      fill="#232938"
                      opacity={1 - worldCollapse * 0.85}
                    />
                  );
                })}

              {/* CENTRAL FLOURISHING GOLDEN BRIDGE TO HEAVEN ("وليت الذي بيني وبينك عامر!") */}
              <g opacity={0.25 + buildFlourish * 0.75}>
                {/* Perspective ascending golden pathway */}
                <polygon
                  points={`395,${floorY - 12} 695,${floorY - 12} 592,${1645 - 1120 * buildFlourish} 532,${1645 - 1120 * buildFlourish}`}
                  fill="url(#s3GoldenBridge)"
                />
                {/* Luminous golden steps rising into the sky */}
                {Array.from({ length: 16 }).map((_, sIdx) => {
                  const t = (sIdx + 1) / 17;
                  if (t > buildFlourish) return null;
                  const p = Math.pow(t, 1.35);
                  const sy = floorY - 18 - p * 1090;
                  const halfW = v3Lerp(142, 28, p);
                  const cx = v3Lerp(545, 562, p);
                  return (
                    <line
                      key={sIdx}
                      x1={cx - halfW}
                      y1={sy}
                      x2={cx + halfW}
                      y2={sy}
                      stroke="#FFFDF5"
                      strokeWidth={v3Lerp(4.2, 1.5, p)}
                      opacity={0.85}
                    />
                  );
                })}

                {/* Lush flourishing Trees of Light & Sanctuary Lanterns lining the thriving heavenly connection */}
                <SproutingTreeOfLight
                  x={365}
                  groundY={floorY - 18}
                  growth={buildFlourish}
                  scale={0.78}
                  frame={frame}
                />
                <SproutingTreeOfLight
                  x={725}
                  groundY={floorY - 18}
                  growth={Math.max(0, (buildFlourish - 0.12) / 0.88)}
                  scale={0.76}
                  frame={frame + 15}
                />
                <GuidingLantern
                  x={425}
                  y={1315}
                  scale={0.78}
                  glowIntensity={buildFlourish * 1.2}
                  frame={frame}
                />
                <GuidingLantern
                  x={675}
                  y={1315}
                  scale={0.78}
                  glowIntensity={buildFlourish * 1.2}
                  frame={frame + 9}
                />
              </g>

              {/* Cloaked Believer advancing onto the flourishing golden bridge & reaching toward Heaven */}
              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={0}
                groundY={floorY}
                scale={1.64}
                facing={1}
                color="#20150F"
                backColor="#4D3626"
                glowColor="#FFE49C"
                rimHighlight="#FFFDF5"
                showScarf
                scarfColor="#E09A4F"
                scarfLength={135}
                scarfWind={1.45}
                showCloak
                cloakColor="#332217"
                innerHeartGlow={0.92}
                showReflection={false}
                frame={frame}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
