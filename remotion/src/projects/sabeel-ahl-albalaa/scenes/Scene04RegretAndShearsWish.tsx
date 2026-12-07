import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  getProportionalPropScale,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_AHL_ALBALAA_CONFIG, getBalaaRmsAtTime } from '../config';
import {
  CelestialLoftyStation,
  MinimalShearsOfLonging,
} from '../components/StoryVisuals';

/**
 * Scene 4 (35.10s – 46.80s | 361f @ 30fps)
 * Spoken: «تلاقي أهل المحشر يعضوا أصابع الندم ويقولوا: يا رب! لو أنك قرضتنا بالمقاريض، أو قطعت أوصالنا،
 *          كان أحب إلينا ونبلغ ما بلغ هؤلاء!»
 * Pure Visual Expressive Acting (100% ZERO Text):
 * - 0.00s – 2.30s ("يعضوا أصابع الندم"): Figure of Ahl Al-Mahshar sinks to knees in `weepingContrition` (hands raised tightly to bowed face in intense regret).
 * - 3.50s (Global 38.60s climax "يا رب!"): Quick Punch-In + figure lifts head and cupped palms skyward (`humbleDuaKneel`).
 * - 4.50s – 8.20s ("قرضتنا بالمقاريض أو قطعت أوصالنا"): Poetic Flat Minimal `MinimalShearsOfLonging` snips twice (`4.95s` & `7.20s`),
 *   transmuting dark sparks into ascending golden light-petals rising along a curved trajectory.
 * - 8.50s – 11.70s ("ونبلغ ما بلغ هؤلاء!"): `CelestialLoftyStation` blazes high on the upper-right horizon while the kneeling figure reaches yearningly toward it!
 */
export const Scene04RegretAndShearsWish: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_AHL_ALBALAA_CONFIG.starts.s4 / SABEEL_AHL_ALBALAA_CONFIG.fps}
      getRms={getBalaaRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_AHL_ALBALAA_CONFIG.plates.mahsharJannahVista}
      bgImageOpacity={0.68}
      bgImageScale={1.22}
      particleColor="#FFD678"
      particleSecondary="#8CB6F0"
      particleCount={28}
      particleSpeed={0.9}
      filmGrainOpacity={0.06}
      renderScene={({ localSec }) => {
        const groundY = 1555;
        const heroScale = 2.04;

        // Pattern Interrupt Camera synced with "يا رب!" (3.50s) & "ونبلغ ما بلغ هؤلاء!" (8.80s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 11.7,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.01,
          zoomTo: 1.12,
          panXFrom: -10,
          panXTo: 14,
          panYFrom: 18,
          panYTo: -26,
          interruptCadenceSec: 2.45,
          punches: [
            {
              atSec: 3.5, // Global 38.60s climax: "ويقولوا يا رب!"
              zoomBoost: 0.12,
              panY: -22,
              attackSec: 0.16,
              holdSec: 0.55,
              releaseSec: 1.0,
              vignetteBoost: 0.24,
              microShakePx: 3.2,
            },
            {
              atSec: 8.8, // Global 43.90s peak: "كان أحب إلينا ونبلغ ما بلغ هؤلاء!"
              zoomBoost: 0.09,
              panX: 16,
              panY: -24,
              attackSec: 0.2,
              holdSec: 0.65,
              releaseSec: 1.2,
              vignetteBoost: 0.16,
              microShakePx: 2.0,
            },
          ],
        });

        // 1. Biomechanical Regret -> Cry to Allah -> Yearning Reach Toward Station
        const dropKneelT = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.0, 1.35], [0.25, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const cryYaRabbT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.85, 3.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const yearnStationT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.15, 9.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const kneelingReachPose = {
          ...V3_POSES.humbleDuaKneel,
          torsoLean: 4,
          headTilt: -26,
          rShoulder: 138,
          rElbow: 24,
          rHandGesture: 'openSpread' as const,
          lShoulder: 36,
          lElbow: 92,
          lHandGesture: 'heartRest' as const,
        };

        const p1 = lerpV3Pose(V3_POSES.heavyTrudge, V3_POSES.weepingContrition, dropKneelT);
        const p2 = lerpV3Pose(p1, V3_POSES.humbleDuaKneel, cryYaRabbT);
        const activePose = lerpV3Pose(p2, kneelingReachPose, yearnStationT);

        // 2. Symbolic Shears of Trial ("قرضتنا بالمقاريض / قطعت أوصالنا")
        const shearsEnter = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.15, 4.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const shearsExit =
          1 -
          Easing.inOut(Easing.quad)(
            interpolate(localSec, [9.2, 10.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          );

        // Two crisp snips at 4.95s ("قرضتنا بالمقاريض") and 7.20s ("أو قطعت أوصالنا")
        const snip1 =
          localSec >= 4.7 && localSec <= 5.65
            ? Math.sin(interpolate(localSec, [4.7, 5.65], [0, Math.PI], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
            : 0;
        const snip2 =
          localSec >= 6.95 && localSec <= 7.9
            ? Math.sin(interpolate(localSec, [6.95, 7.9], [0, Math.PI], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
            : 0;
        const snipClose = Math.max(snip1, snip2);
        const sparkBurst =
          Math.max(
            localSec >= 4.95 && localSec <= 5.75 ? 1 - (localSec - 4.95) / 0.8 : 0,
            localSec >= 7.2 && localSec <= 8.0 ? 1 - (localSec - 7.2) / 0.8 : 0
          );

        // 3. Lofty Celestial Station ("ونبلغ ما بلغ هؤلاء!") illuminating on upper-right
        const stationGlow = Easing.out(Easing.cubic)(
          interpolate(localSec, [7.6, 9.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const shearsScale = getProportionalPropScale(heroScale, 'padlockOrCompass') * 1.95;

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Elevated Celestial Station of the Afflicted ("ونبلغ ما بلغ هؤلاء") */}
              <CelestialLoftyStation
                x={748}
                y={475}
                scale={1.18}
                glowProgress={stationGlow}
                timeSec={localSec}
              />

              {/* Ascending golden light motes streaming from the shears toward the Celestial Station */}
              {localSec >= 4.95 &&
                [0, 1, 2, 3, 4, 5].map((i) => {
                  const startT = (i < 3 ? 4.95 : 7.2) + (i % 3) * 0.22;
                  const u = interpolate(localSec, [startT, startT + 2.4], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                  if (u <= 0 || u >= 1) return null;
                  const easeU = Easing.inOut(Easing.cubic)(u);
                  const mx = 345 + (748 - 345) * easeU + Math.sin(u * Math.PI * 2 + i) * 28;
                  const my = 860 + (475 - 860) * easeU - Math.sin(u * Math.PI) * 95;
                  return (
                    <g key={i} opacity={Math.sin(u * Math.PI) * 0.92}>
                      <circle cx={mx} cy={my} r={5.5} fill="#FFFDF2" />
                      <circle cx={mx} cy={my} r={14} fill="#FFE49C" opacity={0.34} />
                    </g>
                  );
                })}

              {/* Symbolic Flat Minimal Shears of Longing ("المقاريض") */}
              <MinimalShearsOfLonging
                x={318}
                y={865 + Math.sin(localSec * 2.1) * 7}
                scale={shearsScale}
                rotationDeg={-32}
                snipClose={snipClose}
                sparkBurst={sparkBurst}
                opacity={shearsEnter * shearsExit}
              />

              {/* Regretful Mahshar Figure kneeling & crying out to Allah */}
              <SculptedSilhouette
                pose={activePose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={yearnStationT * 0.35}
                x={515}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="midnight"
                headwear="none"
                moodPreset="awe"
                rimHighlight={stationGlow > 0.3 ? '#FFE49C' : '#A8C6EA'}
                innerHeartGlow={0.14 + cryYaRabbT * 0.22}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
