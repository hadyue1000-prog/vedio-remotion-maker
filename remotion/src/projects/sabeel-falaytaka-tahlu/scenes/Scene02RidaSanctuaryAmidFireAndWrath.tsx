import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SanctuaryRidaPillar,
  SculptedSilhouette,
  V3_POSES,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getTahluRmsAtTime, SABEEL_TAHLU_CONFIG } from '../config';

/**
 * Scene 2 (6.45s - 13.10s) — Pure Visual Storytelling (100% Zero Text):
 * Spoken:
 *   6.45s - 9.60s : "وقفتُ في موضع رضاه... تولع الدنيا بقى!" (Peak at 8.22s!)
 *   9.60s - 13.10s: "وَلَيْتَكَ تَرْضَى وَالأَنَامُ غِضَابُ..." (Peak at 11.57s!)
 *
 * v6.1 Expressive Choreography:
 * - Set on the inlaid circular stone terrace of `bg-03-sanctuary-amid-ember-storm.jpg` (`x=515, floorY=1485`).
 * - Act 2A (0.00s - 3.15s): Believer stands tall & unshakable in `sereneRida` inside the golden cathedral
 *   pillar (`SanctuaryRidaPillar`). At `localSec = 1.72s` ("تولع الدنيا بقى!"), roaring crimson flames &
 *   42 glowing embers surge inward from both sides, shattering harmlessly against the golden Rida dome!
 * - Act 2B (3.15s - 6.65s): Camera pulls wide (`0.94x`) as 6 angry silhouettes (`accusingAnger`) lunge from
 *   left and right pointing aggressively and hurling dark shadow-shards that dissolve upon touching his light!
 */
export const Scene02RidaSanctuaryAmidFireAndWrath: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_TAHLU_CONFIG.starts.s2 / 60}
      getRms={getTahluRmsAtTime}
      themeMode="crimson"
      bgImage={SABEEL_TAHLU_CONFIG.plates.s2EmberSanctuary}
      bgImageOpacity={0.94}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 28%, #3B2514 0%, #190D0B 58%, #070404 100%)"
      horizonGlowColor="rgba(255, 184, 98, 0.34)"
      particleColor="#FF8A52"
      particleSecondary="#FFE49C"
      particleCount={48}
      particleSpeed={1.45}
      filmGrainOpacity={0.065}
      vignetteStrength={0.78}
      renderScene={({ frame, localSec, rms }) => {
        // 1.72s local = 8.17s global ("تولع الدنيا بقى!")
        const fireSurge = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.65, 2.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        // 3.15s local = 9.60s global ("وليتك ترضى والأنام غضاب")
        const crowdEnter = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.15, 4.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const fireImpactShake =
          localSec >= 1.7 && localSec < 2.45
            ? Math.sin(frame * 3.6) * (1 - (localSec - 1.7) / 0.75) * 18
            : 0;

        const zoom =
          localSec < 3.15
            ? v3Lerp(1.22, 1.08, fireSurge)
            : v3Lerp(1.08, 0.94, crowdEnter);
        const panY = v3Lerp(28, 8, crowdEnter);

        const floorY = 1488;
        const centerX = 515;

        // Hero stands calm & serene in Rida, lifting gaze gently toward descending Divine pleasure
        const standIntoRida = Easing.out(Easing.cubic)(
          interpolate(localSec, [0, 1.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const heroPose = lerpV3Pose(
          lerpV3Pose(V3_POSES.dhikrPalms, V3_POSES.sereneRida, standIntoRida),
          V3_POSES.aweLookUp,
          crowdEnter * 0.45
        );

        const angryCrowd = [
          { baseX: 75, targetX: 118, s: 1.32, f: 1 as const, phase: 0.2 },
          { baseX: 165, targetX: 215, s: 1.42, f: 1 as const, phase: 1.5 },
          { baseX: 245, targetX: 298, s: 1.48, f: 1 as const, phase: 2.8 },
          { baseX: 790, targetX: 735, s: 1.48, f: -1 as const, phase: 0.9 },
          { baseX: 875, targetX: 825, s: 1.42, f: -1 as const, phase: 2.2 },
          { baseX: 965, targetX: 920, s: 1.32, f: -1 as const, phase: 3.4 },
        ];

        return {
          camera: { zoom, panY, shakeX: fireImpactShake, shakeY: fireImpactShake * 0.5 },
          foregroundBlurPx: 4,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Act 2A: Roaring outer worldly flames ("تولع الدنيا بقى!") kept outside the Rida circle */}
              {fireSurge > 0.02 &&
                [-435, -365, -295, 295, 365, 435].map((ox, idx) => {
                  const flickerH =
                    (220 + (idx % 3) * 95) *
                    fireSurge *
                    (0.85 + 0.18 * Math.sin(frame * 0.28 + idx * 1.7));
                  const swayX = Math.sin(frame * 0.22 + idx) * 18;
                  const fx = centerX + ox;
                  return (
                    <g key={`flame-${idx}`} opacity={fireSurge * (1 - crowdEnter * 0.35)}>
                      <path
                        d={`M ${fx - 46} ${floorY + 18} Q ${fx - 24 + swayX} ${floorY - flickerH * 0.55} ${fx + swayX * 1.4} ${floorY - flickerH} Q ${fx + 28 + swayX} ${floorY - flickerH * 0.5} ${fx + 46} ${floorY + 18} Z`}
                        fill={idx % 2 === 0 ? 'rgba(255, 74, 42, 0.52)' : 'rgba(255, 158, 56, 0.42)'}
                      />
                      <path
                        d={`M ${fx - 24} ${floorY + 18} Q ${fx + swayX} ${floorY - flickerH * 0.68} ${fx + 24} ${floorY + 18} Z`}
                        fill="rgba(255, 224, 138, 0.36)"
                      />
                    </g>
                  );
                })}

              {/* Swirling embers deflecting off the Sanctuary Dome */}
              {fireSurge > 0.1 &&
                Array.from({ length: 28 }).map((_, i) => {
                  const side = i % 2 === 0 ? -1 : 1;
                  const cycle = ((localSec * 0.95 + i * 0.13) % 1);
                  const startX = centerX + side * (460 - cycle * 275);
                  const deflectX = cycle > 0.72 ? side * (cycle - 0.72) * 190 : 0;
                  const ex = startX + deflectX;
                  const ey = floorY - 60 - (i % 7) * 58 - cycle * 220;
                  return (
                    <circle
                      key={`emb-${i}`}
                      cx={ex}
                      cy={ey}
                      r={cycle > 0.72 ? 3.5 : 4.5}
                      fill={cycle > 0.72 ? '#FFE49C' : '#FF7848'}
                      opacity={(1 - cycle) * fireSurge * 0.88}
                    />
                  );
                })}

              {/* Golden Cathedral Beam & Protective Dome ("موضع رضاه") */}
              <SanctuaryRidaPillar
                x={centerX}
                groundY={floorY}
                width={320}
                intensity={0.75 + standIntoRida * 0.25}
                shieldPulse={fireSurge * 0.75 + rms * 0.35}
                accentColor="#FFE49C"
                frame={frame}
              />

              {/* Act 2B: Angry Hostile Crowd ("والأنام غضاب") gesturing aggressively outside the boundary */}
              {crowdEnter > 0.02 &&
                angryCrowd.map((c, idx) => {
                  const lunge = Math.sin(localSec * 5.2 + c.phase);
                  const angryPose = {
                    ...V3_POSES.accusingAnger,
                    rShoulder: 82 + lunge * 16,
                    rElbow: 14 + Math.max(0, -lunge) * 22,
                    torsoLean: 22 + lunge * 5,
                  };
                  const cx = v3Lerp(c.baseX, c.targetX, crowdEnter);

                  // Dark shadow shard hurled toward hero, dissolving at the golden dome edge!
                  const shardP = ((localSec * 1.15 + idx * 0.21) % 1);
                  const domeEdgeX = centerX - c.f * 195;
                  const sx = v3Lerp(cx + c.f * 55, domeEdgeX, shardP);
                  const sy = floorY - 210 * c.s + Math.sin(shardP * Math.PI) * -28;

                  return (
                    <g key={`crowd-${idx}`} opacity={crowdEnter * 0.94}>
                      <SculptedSilhouette
                        pose={angryPose}
                        x={cx}
                        y={0}
                        groundY={floorY + (idx % 2) * 10}
                        scale={c.s}
                        facing={c.f}
                        color="#261719"
                        backColor="#140B0D"
                        glowColor="#FF6B63"
                        rimHighlight="#FF9478"
                        showScarf={false}
                        showCloak={false}
                        showReflection={false}
                        frame={frame + idx * 11}
                      />
                      {crowdEnter > 0.45 && (
                        <polygon
                          points={`${sx - c.f * 18},${sy - 5} ${sx + c.f * 16},${sy} ${sx - c.f * 18},${sy + 5}`}
                          fill={shardP > 0.82 ? '#FFE49C' : '#FF5E54'}
                          opacity={(1 - shardP) * 0.85}
                        />
                      )}
                    </g>
                  );
                })}

              {/* Tranquil Unshakable Believer in the Circle of Divine Rida */}
              <SculptedSilhouette
                pose={heroPose}
                x={centerX}
                y={0}
                groundY={floorY}
                scale={1.74}
                facing={1}
                color="#FFF9EE"
                backColor="#CBB296"
                glowColor="#FFE49C"
                rimHighlight="#FFFFFF"
                showScarf
                scarfColor="#E6AC62"
                scarfLength={135}
                scarfWind={1.35 + fireSurge * 0.55}
                showCloak
                cloakColor="#38261B"
                innerHeartGlow={0.95}
                showReflection
                reflectionOpacity={0.22}
                frame={frame}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
