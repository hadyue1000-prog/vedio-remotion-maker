import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  FlockOfBirds,
  HeartLightCore,
  MonumentalPortalGate,
  SculptedSilhouette,
  SproutingTreeOfLight,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getOmniyahRmsAtTime, SABEEL_OMNIYAH_CONFIG } from '../config';

/**
 * Scene 8 (70.90s - 85.264s) — Animated Short Film Grand Finale (ZERO Text):
 * Audio: "وهذا اليوم الجديد قد أمهلني الله فيه، وأنسأ في أجلي، وأنعم عليَّ به (70.9-77.2s)،
 *         ولو توفّاني لكنت أتمنى أن يُرجعني إلى الدنيا يوماً واحداً (77.2-82.4s)...
 *         هيقول لنفسه كدة: إحنا عشنا النهاردة! (82.4-85.264s)"
 *
 * Visual Film Direction:
 * - Grand Sunrise Sanctuary (`bg-07-new-dawn-sanctuary-horizon.jpg` — `dawnLight`):
 * - 0.00s - 5.80s ("وهذا اليوم الجديد قد أمهلني الله فيه..."): Towering `MonumentalPortalGate` inside the
 *   stone archway swings wide open (`0 -> 1`), flooding the terrace with golden-emerald sunrise!
 *   His Soul-double glides into his chest, merging into one unified golden radiance!
 * - 5.80s - 11.30s ("ولو توفاني لكنت أتمنى أن يرجعني إلى الدنيا يوماً واحداً"): A faint ghostly outline of
 *   the dark grave-trench dissolves away forever as twin lush `SproutingTreeOfLight` trees blossom and our
 *   Protagonist bows into deep, grateful `prostrationSujood` (`7.8s - 11.2s`) on the sunlit stone terrace!
 * - 11.30s - 14.36s ("إحنا عشنا النهاردة!"): He rises into triumphant open-armed `radiantRelease` facing
 *   the rising sun as 14 golden-white birds (`FlockOfBirds`) soar across the cathedral sunbeams!
 */
export const Scene08GiftOfTheNewDay: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={8}
      sceneStartSec={SABEEL_OMNIYAH_CONFIG.starts.s8 / 60}
      getRms={getOmniyahRmsAtTime}
      themeMode="dawnLight"
      bgImage={SABEEL_OMNIYAH_CONFIG.plates.s7NewDawnHorizon}
      bgImageOpacity={0.96}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#7CC7AC"
      particleCount={48}
      particleSpeed={1.1}
      filmGrainOpacity={0.055}
      vignetteStrength={0.62}
      renderScene={({ frame, localSec, rms }) => {
        const gateOpen = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.1, 3.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const soulMerge = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.2, 4.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const treeBloom = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.2, 9.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const toSujood = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [7.2, 8.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const riseWeLivedToday = Easing.out(Easing.cubic)(
          interpolate(localSec, [11.1, 12.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom =
          localSec < 7.2
            ? v3Lerp(1.18, 0.98, gateOpen)
            : localSec < 11.1
              ? v3Lerp(0.98, 1.1, toSujood)
              : v3Lerp(1.1, 0.94, riseWeLivedToday);

        const panY =
          localSec < 7.2
            ? v3Lerp(25, 0, gateOpen)
            : localSec < 11.1
              ? v3Lerp(0, 42, toSujood)
              : v3Lerp(42, -24, riseWeLivedToday);

        const floorY = 1690;
        const standToSujood = lerpV3Pose(V3_POSES.dhikrPalms, V3_POSES.prostrationSujood, toSujood);
        const activePose = lerpV3Pose(standToSujood, V3_POSES.radiantRelease, riseWeLivedToday);

        const sujoodDrop = toSujood * (1 - riseWeLivedToday) * 96;
        const heroY = floorY - 196 + sujoodDrop;
        const heroJoints = computeV3Joints(activePose, 540, heroY, 1.54, 1);

        // Faint ghostly grave memory appearing briefly at 6.3s..9.8s ("ولو توفاني...") then vanishing into light!
        const graveMemoryOp =
          localSec >= 6.2 && localSec <= 10.2
            ? Math.sin(((localSec - 6.2) / 4.0) * Math.PI) * 0.34
            : 0;

        return {
          camera: { zoom, panY },
          foregroundBlurPx: 4,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s8NewDaySun" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="#FFE49C" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#7CC7AC" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Cathedral Sunrise Halo pulsing with "إحنا عشنا النهاردة!" */}
              <circle
                cx="615"
                cy="745"
                r={260 + riseWeLivedToday * 190 + rms * 55}
                fill="url(#s8NewDaySun)"
                opacity={0.55 + riseWeLivedToday * 0.4}
              />

              {/* Monumental Sanctuary Doors swinging wide open to reveal the New Day (`0.0s - 4.2s`) */}
              {gateOpen < 0.98 && (
                <g opacity={1 - Math.max(0, (gateOpen - 0.65) / 0.35)}>
                  <MonumentalPortalGate
                    x={540}
                    bottomY={1515}
                    width={690}
                    height={1180}
                    openProgress={gateOpen}
                    lightColor="#FFE8A3"
                  />
                </g>
              )}

              {/* 14 Golden-White Birds soaring into the sunrise on "إحنا عشنا النهاردة!" */}
              {localSec >= 10.8 && (
                <FlockOfBirds
                  originX={260}
                  originY={1160}
                  count={14}
                  progress={interpolate(localSec, [10.8, 14.35], [0, 1.05], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })}
                  color="#7A4C22"
                  frame={frame}
                />
              )}

              {/* Twin Lush Blossoming Trees of Light framing the sunlit terrace */}
              <SproutingTreeOfLight
                x={220}
                groundY={1525}
                growth={treeBloom}
                scale={0.94}
                leafColor="#FFE49C"
                secondaryLeafColor="#7CC7AC"
                frame={frame}
              />
              <SproutingTreeOfLight
                x={860}
                groundY={1525}
                growth={Math.max(0, (treeBloom - 0.1) / 0.9)}
                scale={0.9}
                leafColor="#FFE49C"
                secondaryLeafColor="#7CC7AC"
                frame={frame + 17}
              />

              {/* Brief ghostly memory of the grave trench dissolving harmlessly into golden light ("ولو توفاني...") */}
              {graveMemoryOp > 0.01 && (
                <polygon
                  points="365,1685 715,1685 745,1735 335,1735"
                  fill="none"
                  stroke="#5C4430"
                  strokeWidth="3.5"
                  strokeDasharray="16 12"
                  opacity={graveMemoryOp}
                />
              )}

              {/* Healed Golden Soul-Double gliding smoothly into Protagonist's chest (`soulMerge: 0 -> 1`) */}
              {soulMerge < 0.98 && (
                <SculptedSilhouette
                  pose={V3_POSES.dhikrPalms}
                  x={v3Lerp(375, 540, soulMerge)}
                  y={heroY}
                  scale={1.48}
                  facing={1}
                  color="#FFE49C"
                  backColor="#D49A58"
                  glowColor="#FFFDF5"
                  showScarf={false}
                  showShadow={false}
                  showReflection={false}
                  opacity={(1 - soulMerge) * 0.78}
                  frame={frame}
                />
              )}

              {/* Radiant Protagonist: Grateful Humble Sujood -> Triumphant Open-Armed "إحنا عشنا النهاردة!" */}
              <SculptedSilhouette
                pose={activePose}
                x={540}
                y={heroY}
                scale={1.54}
                facing={1}
                color="#1E140E"
                backColor="#4A3426"
                glowColor="#FFE49C"
                rimHighlight="#FFFDF5"
                showScarf
                scarfColor="#D4843B"
                scarfLength={148}
                scarfWind={1.2 + riseWeLivedToday * 1.4}
                showCloak
                cloakColor="#332218"
                showReflection
                reflectionOpacity={0.22}
                shadowY={floorY + 4}
                frame={frame}
              />

              <HeartLightCore
                x={heroJoints.chest.x}
                y={heroJoints.chest.y}
                scale={0.78 + riseWeLivedToday * 0.32}
                awakening={1}
                frame={frame}
              />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {[
                { x: 130, y: 1540, r: 30 },
                { x: 940, y: 1460, r: 36 },
                { x: 880, y: 420, r: 24 },
                { x: 175, y: 540, r: 28 },
              ].map((b, i) => (
                <circle
                  key={i}
                  cx={b.x + Math.sin(frame * 0.03 + i) * 24}
                  cy={b.y - ((frame * (1.1 + i * 0.25)) % 240)}
                  r={b.r}
                  fill={i % 2 === 0 ? '#FFE49C' : '#7CC7AC'}
                  opacity="0.28"
                />
              ))}
            </svg>
          ),
        };
      }}
    />
  );
};
