import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getOmniyahRmsAtTime, SABEEL_OMNIYAH_CONFIG } from '../config';

/**
 * Scene 4 (27.75s - 36.20s) — Animated Short Film Act 4 (ZERO Text):
 * Audio: "ففضل يصرخ ويقول: ربِّ ارجعونِ لعلّي أعملُ صالحاً فيما تركت! (27.97s)
 *         ربِّ ارجعونِ لعلّي أعملُ صالحاً فيما تركت! (31.6s)
 *         ربِّ ارجعون! ويبكي ويزعق (34.23s)..."
 *
 * Visual Film Direction:
 * - Emotional Subterranean Climax (`bg-03-underground-trench-sliver.jpg` + crimson tension):
 *   Protagonist lunges upward on his knees (`reachingUp` -> `trappedPush`), stretching both trembling
 *   hands desperately toward the razor-sharp golden light sliver piercing between the ceiling planks!
 * - Three escalating vocal shockwaves (`0.22s`, `3.85s`, `6.45s` local) erupt upward, rattling the
 *   wooden planks above and shaking loose cascades of sand while luminous tear-sparks fall.
 * - At `7.85s - 8.45s` (right during the `--drops=36.2` silence vacuum!), he coils his arms downward
 *   in dramatic anticipation right before smashing the wooden cover open in Scene 5!
 */
export const Scene04CryFromThePit: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_OMNIYAH_CONFIG.starts.s4 / 60}
      getRms={getOmniyahRmsAtTime}
      themeMode="crimson"
      bgImage={SABEEL_OMNIYAH_CONFIG.plates.s3UndergroundTrench}
      bgImageOpacity={0.92}
      bgImageScale={1.22}
      skyGradient="radial-gradient(ellipse at 55% 20%, #3A1B16 0%, #120909 58%, #040202 100%)"
      horizonGlowColor="rgba(255, 198, 118, 0.28)"
      particleColor="#FFE08A"
      particleSecondary="#FF7B6B"
      particleCount={44}
      particleSpeed={1.45}
      showLightShafts={false}
      filmGrainOpacity={0.08}
      vignetteStrength={0.96}
      renderScene={({ frame, fps, localSec, rms }) => {
        const cryTimes = [0.22, 3.85, 6.45];
        let cryWave = 0;
        cryTimes.forEach((ct, idx) => {
          const dt = localSec - ct;
          if (dt >= 0 && dt < 1.35) {
            cryWave = Math.max(cryWave, Math.sin((dt / 1.35) * Math.PI) * (0.85 + idx * 0.18));
          }
        });

        // Anticipation crouch at 7.85s..8.45s right before slamming the cover open at 36.20s!
        const coilBeforeSmash = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [7.8, 8.38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const reachSpring = spring({
          frame,
          fps,
          config: { damping: 12, stiffness: 150 },
        });

        const zoom = v3Lerp(1.18, 1.38, localSec / 8.4) + cryWave * 0.08 - coilBeforeSmash * 0.12;
        const panY = v3Lerp(-20, -95, reachSpring) + coilBeforeSmash * 85;
        const rotateDeg = Math.sin(localSec * 2.1) * (1.5 + cryWave * 1.8) * (1 - coilBeforeSmash);
        const shakeX = Math.sin(frame * 3.4) * (cryWave * 13 + rms * 5) * (1 - coilBeforeSmash);
        const shakeY = Math.cos(frame * 2.9) * (cryWave * 9 + rms * 4) * (1 - coilBeforeSmash);

        const floorY = 1715;
        const desperateReachPose = {
          ...V3_POSES.reachingUp,
          lShoulder: 148 + Math.sin(frame * 0.35) * 8,
          lElbow: 16,
          rShoulder: 165 + Math.cos(frame * 0.38) * 8,
          rElbow: 12,
          headTilt: -32,
        };
        const activePose = lerpV3Pose(desperateReachPose, V3_POSES.burdenedKneel, coilBeforeSmash);
        const heroY = floorY - v3Lerp(212, 158, coilBeforeSmash);
        const heroJoints = computeV3Joints(activePose, 540, heroY, 1.6, 1);

        return {
          camera: { zoom, panY, rotateDeg, shakeX, shakeY },
          foregroundBlurPx: 5,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s4GoldenSliver" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.92" />
                  <stop offset="52%" stopColor="#FFE08A" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Blazing golden light beam pouring down from the ceiling plank gap onto his outstretched hands */}
              <polygon
                points={`585,220 635,220 ${685 + cryWave * 55},1720 ${435 - cryWave * 55},1720`}
                fill="url(#s4GoldenSliver)"
                opacity={0.42 + cryWave * 0.35}
              />

              {/* 3 Escalating Vocal Cry Shockwaves rising toward the sealed wooden planks ("رب ارجعون!") */}
              {cryTimes.map((ct, idx) => {
                const dt = localSec - ct;
                if (dt < 0 || dt > 1.3) return null;
                const p = dt / 1.3;
                const cy = v3Lerp(heroJoints.head.y - 30, 310, p);
                return (
                  <ellipse
                    key={idx}
                    cx="560"
                    cy={cy}
                    rx={85 + p * 340}
                    ry={32 + p * 115}
                    fill="none"
                    stroke={idx === 2 ? '#FFF6DC' : '#FFE08A'}
                    strokeWidth={(8 + idx * 2) * (1 - p)}
                    opacity={(1 - p) * 0.9}
                  />
                );
              })}

              {/* Rattling dust & sand streams falling from the overhead wooden planks */}
              {Array.from({ length: 26 }).map((_, i) => {
                const yFall = 260 + ((frame * (8 + (i % 5) * 2.5) + i * 71) % 1420);
                const xPos = 310 + ((i * 89) % 480);
                return (
                  <line
                    key={i}
                    x1={xPos}
                    y1={yFall}
                    x2={xPos - 4}
                    y2={yFall + 18 + cryWave * 16}
                    stroke="#D8B88A"
                    strokeWidth={2 + (i % 3)}
                    strokeLinecap="round"
                    opacity={0.28 + cryWave * 0.5}
                  />
                );
              })}

              {/*Trembling Shadow-Soul reaching alongside him */}
              <SculptedSilhouette
                pose={activePose}
                x={465}
                y={heroY + 12}
                scale={1.48}
                facing={1}
                color="rgba(165, 190, 230, 0.38)"
                backColor="rgba(92, 112, 152, 0.28)"
                glowColor="#8CB6F0"
                showScarf={false}
                showShadow={false}
                showReflection={false}
                opacity={0.62}
                frame={frame + 7}
              />

              {/* Protagonist reaching upward with trembling hands & falling luminous tears */}
              <SculptedSilhouette
                pose={activePose}
                x={545}
                y={heroY}
                scale={1.6}
                facing={1}
                color="#FFF8EC"
                backColor="#B59E88"
                glowColor="#FFE49C"
                rimHighlight="#FFFFFF"
                showScarf
                scarfColor="#D48E4E"
                scarfLength={135}
                scarfWind={1.2 + cryWave * 1.4}
                showCloak
                cloakColor="#261A14"
                showReflection={false}
                shadowY={floorY + 4}
                frame={frame}
              />

              {/* Falling luminous tear-sparks from bowed faceless head */}
              {coilBeforeSmash < 0.5 &&
                Array.from({ length: 6 }).map((_, tIdx) => {
                  const tp = ((localSec * 1.6 + tIdx * 0.17) % 1);
                  return (
                    <circle
                      key={tIdx}
                      cx={heroJoints.head.x + (tIdx % 2 === 0 ? 14 : -10)}
                      cy={heroJoints.head.y + 18 + tp * 185}
                      r={4.5 * (1 - tp * 0.5)}
                      fill="#FFFDF5"
                      opacity={(1 - tp) * 0.85}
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
