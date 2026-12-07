import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  GuidingLantern,
  HeartLightCore,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getVoiceRmsAtTime, SABEEL_ISTIGHFAR_CONFIG } from '../config';

/**
 * Scene 1 (0.00s - 8.25s) — Pure Visual Storytelling (ZERO Text):
 * Spoken: "الذي يُدمن الاستغفار... ما أقول يستغفر، كل الناس تستغفر! كيف مسلم ما يستغفر، صح؟"
 * Visual Parable:
 * - Frame 0 Action Hook: Tight macro framing inside the nocturnal carved arch onto a lone figure
 *   whose chest holds an awakened pulsing `HeartLightCore` orbited by 18 living Tasbih light pearls,
 *   beneath a gently swaying `GuidingLantern`.
 * - At 2.55s ("كل الناس تستغفر"): Camera pulls wide revealing 6 dim silhouettes in shadow whose
 *   hearts only flicker briefly and fade — visually contrasting occasional remembrance vs constant illumination!
 * - At 5.55s: Dramatic camera punch-in back onto the radiant protagonist's continuous light orbit.
 */
export const Scene01AddictionHook: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_ISTIGHFAR_CONFIG.starts.s1 / 60}
      getRms={getVoiceRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_ISTIGHFAR_CONFIG.plates.s1SanctuaryNight}
      bgImageOpacity={0.82}
      bgImageScale={1.18}
      skyGradient="radial-gradient(ellipse at 50% 34%, #2B1D13 0%, #100C0D 56%, #050406 100%)"
      horizonGlowColor="rgba(255, 206, 118, 0.34)"
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={42}
      particleSpeed={1.25}
      filmGrainOpacity={0.075}
      vignetteStrength={0.95}
      renderScene={({ frame, localSec, rms }) => {
        const pullWide = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.55, 3.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const punchBack = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.55, 6.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom =
          localSec < 2.55
            ? interpolate(localSec, [0, 2.55], [1.46, 1.16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            : localSec < 5.55
              ? v3Lerp(1.16, 0.88, pullWide)
              : v3Lerp(0.88, 1.36, punchBack);

        const panY =
          localSec < 2.55
            ? interpolate(localSec, [0, 2.55], [-85, -20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            : localSec < 5.55
              ? v3Lerp(-20, 38, pullWide)
              : v3Lerp(38, -68, punchBack);

        const crowdOpacity = pullWide * (1 - punchBack * 0.85);
        const floorY = 1525;
        const heroScale = 1.66;
        const heroPose = lerpV3Pose(
          V3_POSES.dhikrPalms,
          V3_POSES.aweLookUp,
          Math.sin(localSec * 1.4) * 0.2 + 0.2
        );
        const heroJoints = computeV3Joints(heroPose, 540, floorY - 210, heroScale, 1);
        const orbitR = v3Lerp(248, 178, punchBack) + rms * 24;

        const crowd = [
          { x: 115, s: 1.04, f: 1 as const, phase: 0.4 },
          { x: 245, s: 1.16, f: 1 as const, phase: 2.1 },
          { x: 365, s: 1.22, f: 1 as const, phase: 3.7 },
          { x: 715, s: 1.22, f: -1 as const, phase: 1.3 },
          { x: 835, s: 1.16, f: -1 as const, phase: 4.5 },
          { x: 965, s: 1.04, f: -1 as const, phase: 2.8 },
        ];

        return {
          camera: { zoom, panY, rotateDeg: Math.sin(localSec * 0.65) * 0.8 },
          foregroundBlurPx: 4.5,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <circle
                cx="540"
                cy="1040"
                r={375 + rms * 28}
                fill="none"
                stroke="rgba(255, 224, 138, 0.24)"
                strokeWidth="2.5"
                strokeDasharray="24 16"
                strokeDashoffset={-frame * 1.3}
              />
              {/* Hanging sanctuary lantern inside the upper carved archway */}
              <line x1="540" y1="310" x2="540" y2="545" stroke="#BA855E" strokeWidth="3" opacity="0.65" />
              <GuidingLantern
                x={540}
                y={545}
                scale={1.35}
                swingDeg={Math.sin(frame * 0.035) * 3.5}
                glowIntensity={1.1 + rms * 0.4}
                frame={frame}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s1ObsidianFloor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(255, 224, 138, 0.12)" />
                  <stop offset="35%" stopColor="rgba(12, 9, 8, 0.72)" />
                  <stop offset="100%" stopColor="rgba(5, 4, 4, 0.96)" />
                </linearGradient>
                <radialGradient id="s1CoreAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF7DE" stopOpacity="0.62" />
                  <stop offset="42%" stopColor="#FFE08A" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect x="-240" y={floorY} width="1560" height="650" fill="url(#s1ObsidianFloor)" />
              <line x1="-200" y1={floorY} x2="1280" y2={floorY} stroke="rgba(255, 224, 138, 0.48)" strokeWidth="2.5" />

              {crowdOpacity > 0.02 &&
                crowd.map((c, idx) => {
                  const flicker = Math.max(0, Math.sin(localSec * 1.6 + c.phase) - 0.72) * 3.4;
                  return (
                    <g key={idx} opacity={crowdOpacity * 0.85}>
                      <SculptedSilhouette
                        pose={V3_POSES.idle}
                        x={c.x}
                        y={floorY - 126 * c.s}
                        scale={c.s}
                        facing={c.f}
                        color="#4A4240"
                        backColor="#2E2927"
                        glowColor="#6E6660"
                        rimHighlight="rgba(255,255,255,0.14)"
                        showScarf={false}
                        showReflection
                        reflectionOpacity={0.16}
                        shadowY={floorY + 3}
                        frame={frame + idx * 17}
                      />
                      {/* Fleeting tiny spark above crowd vs continuous core light in hero */}
                      {flicker > 0.05 && (
                        <circle
                          cx={c.x}
                          cy={floorY - 255 * c.s - flicker * 26}
                          r={5 + flicker * 5}
                          fill="#D8C2A8"
                          opacity={flicker * 0.65}
                        />
                      )}
                    </g>
                  );
                })}

              <circle cx={heroJoints.chest.x} cy={heroJoints.chest.y} r={270 + rms * 58} fill="url(#s1CoreAura)" />

              {/* Back orbiting Tasbih light pearls */}
              {Array.from({ length: 18 }).map((_, i) => {
                const ang = frame * 0.055 + (i / 18) * Math.PI * 2;
                const depth = Math.sin(ang);
                if (depth >= 0) return null;
                const ox = 540 + Math.cos(ang) * orbitR;
                const oy = 1185 + depth * 64 + Math.sin(ang * 2 + i) * 34;
                return (
                  <circle key={`b-${i}`} cx={ox} cy={oy} r={6 + (i % 3) * 3.5} fill="#BA855E" opacity={0.5 + (depth + 1) * 0.25} />
                );
              })}

              <SculptedSilhouette
                pose={heroPose}
                x={540}
                y={floorY - 210}
                scale={heroScale}
                facing={1}
                color="#FFF9EE"
                backColor="#C5AE96"
                glowColor="#FFE49C"
                rimHighlight="#FFFFFF"
                showScarf
                scarfColor="#E6B26B"
                scarfLength={142}
                scarfWind={1.8 + punchBack * 0.9 + rms * 0.5}
                showCloak
                cloakColor="#D6BE9F"
                showReflection
                reflectionOpacity={0.28}
                shadowY={floorY + 3}
                frame={frame}
              />

              {/* Awakened pulsing heart-crystal inside hero's chest */}
              <HeartLightCore
                x={heroJoints.chest.x}
                y={heroJoints.chest.y}
                scale={0.78 + punchBack * 0.22}
                awakening={1}
                frame={frame}
              />

              {/* Front glowing Tasbih light orbit */}
              <ellipse
                cx="540"
                cy="1190"
                rx={orbitR}
                ry="68"
                fill="none"
                stroke="rgba(255, 228, 156, 0.4)"
                strokeWidth="2.5"
                strokeDasharray="20 14"
                strokeDashoffset={-frame * 3.4}
              />
              {Array.from({ length: 18 }).map((_, i) => {
                const ang = frame * 0.055 + (i / 18) * Math.PI * 2;
                const depth = Math.sin(ang);
                if (depth < 0) return null;
                const ox = 540 + Math.cos(ang) * orbitR;
                const oy = 1185 + depth * 64 + Math.sin(ang * 2 + i) * 34;
                const r = 7 + (i % 3) * 4 + rms * 3;
                return (
                  <g key={`f-${i}`}>
                    <circle cx={ox} cy={oy} r={r * 2.1} fill="rgba(255, 224, 138, 0.28)" />
                    <circle cx={ox} cy={oy} r={r} fill={i % 2 === 0 ? '#FFF9E8' : '#FFE08A'} />
                  </g>
                );
              })}

              <g transform={`translate(${heroJoints.rHand.x + 12}, ${heroJoints.rHand.y - 26})`}>
                <circle cx="0" cy="0" r={42 + rms * 24} fill="rgba(255, 228, 156, 0.42)" />
                <circle cx="0" cy="0" r={16 + rms * 8} fill="#FFFDF5" />
              </g>
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {[
                { x: 115, y: 1580, r: 28 },
                { x: 945, y: 1460, r: 36 },
                { x: 890, y: 420, r: 24 },
                { x: 165, y: 610, r: 30 },
              ].map((b, i) => (
                <circle
                  key={i}
                  cx={b.x + Math.sin(frame * 0.03 + i) * 28}
                  cy={b.y - ((frame * (1.2 + i * 0.3)) % 240)}
                  r={b.r}
                  fill="#FFE49C"
                  opacity="0.26"
                />
              ))}
            </svg>
          ),
        };
      }}
    />
  );
};
