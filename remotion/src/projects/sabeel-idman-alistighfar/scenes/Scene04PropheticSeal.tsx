import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import {
  CinemaCameraShell,
  GuidingLantern,
  SculptedSilhouette,
  V3_POSES,
  v3Lerp,
} from '../../../shared';
import { getVoiceRmsAtTime, SABEEL_ISTIGHFAR_CONFIG } from '../config';

/**
 * Scene 4 (24.25s - 32.15s) — Pure Visual Storytelling (ZERO Text):
 * Spoken: "الرسول ﷺ هو الصادق المصدوق... قال: من لزم الاستغفار..."
 * Visual Parable:
 * - Reverent carved twilight Mihrab (`bg-04-mihrab-sanctuary.jpg`) framed by swaying blurred foreground lanterns.
 * - Aniconic Illuminated 8-Pointed Geometric Sanctuary Star & Crescent Medallion (zero words!).
 * - Smooth camera pull-back revealing the humble supplicant (`dhikrPalms`) as 3 luminous golden pathways
 *   branch open into 3 pure iconic visual emblems foreshadowing the 3 promises:
 *     1. Opening Archway Keyhole (Way Out / مخرجاً)
 *     2. Soaring Dove Wings / Sunburst (Relief / فرجاً)
 *     3. Blooming Sprout & Raindrop (Unforeseen Provision / رزق)
 */
export const Scene04PropheticSeal: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_ISTIGHFAR_CONFIG.starts.s4 / 60}
      getRms={getVoiceRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_ISTIGHFAR_CONFIG.plates.s4MihrabSanctuary}
      bgImageOpacity={0.88}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 28%, #342417 0%, #16100C 56%, #070504 100%)"
      horizonGlowColor="rgba(255, 214, 120, 0.34)"
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={40}
      particleSpeed={0.85}
      filmGrainOpacity={0.065}
      renderScene={({ frame, fps, localSec, rms }) => {
        const sealEnter = spring({
          frame,
          fps,
          config: { damping: 14, stiffness: 115 },
        });
        const toPromise = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.35, 5.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const pathwaysGrow = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.45, 7.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom = v3Lerp(1.22, 0.96, toPromise);
        const panY = v3Lerp(85, -18, toPromise);
        const floorY = 1545;
        const pulse = 0.88 + 0.12 * Math.sin(frame * 0.08) + rms * 0.2;

        return {
          camera: { zoom, panY },
          foregroundBlurPx: 5,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s4SealAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE8A8" stopOpacity="0.54" />
                  <stop offset="52%" stopColor="#BA855E" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="s4Floor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(230, 201, 168, 0.14)" />
                  <stop offset="100%" stopColor="rgba(10, 8, 6, 0.94)" />
                </linearGradient>
              </defs>

              {/* ANICONIC ILLUMINATED 8-POINTED ISLAMIC STAR & SANCTUARY LANTERN SEAL */}
              <g
                transform={`translate(540, ${v3Lerp(800, 620, toPromise)}) scale(${(0.84 + sealEnter * 0.16) * v3Lerp(1.08, 0.84, toPromise)})`}
              >
                <circle cx="0" cy="0" r={320 * pulse} fill="url(#s4SealAura)" />
                <circle cx="0" cy="0" r="232" fill="rgba(18, 13, 10, 0.88)" stroke="#FFE49C" strokeWidth="4.5" />
                <circle
                  cx="0"
                  cy="0"
                  r="262"
                  fill="none"
                  stroke="rgba(255, 224, 138, 0.58)"
                  strokeWidth="2.8"
                  strokeDasharray="22 14"
                  strokeDashoffset={-frame * 1.1}
                />
                <circle
                  cx="0"
                  cy="0"
                  r="198"
                  fill="none"
                  stroke="rgba(186, 133, 94, 0.58)"
                  strokeWidth="2"
                  strokeDasharray="10 8"
                  strokeDashoffset={frame * 0.85}
                />

                {/* Counter-rotating Rub el Hizb 8-pointed golden geometric stars */}
                <g transform={`rotate(${frame * 0.25})`}>
                  <rect x="-126" y="-126" width="252" height="252" fill="none" stroke="#FFE49C" strokeWidth="3.2" opacity="0.72" />
                  <rect
                    x="-126"
                    y="-126"
                    width="252"
                    height="252"
                    transform="rotate(45)"
                    fill="none"
                    stroke="#FFE49C"
                    strokeWidth="3.2"
                    opacity="0.72"
                  />
                </g>
                <g transform={`rotate(${-frame * 0.18})`}>
                  <rect x="-82" y="-82" width="164" height="164" fill="rgba(255, 228, 156, 0.1)" stroke="#BA855E" strokeWidth="2.4" />
                  <rect
                    x="-82"
                    y="-82"
                    width="164"
                    height="164"
                    transform="rotate(45)"
                    fill="rgba(255, 228, 156, 0.1)"
                    stroke="#BA855E"
                    strokeWidth="2.4"
                  />
                </g>

                {/* Central luminous sanctuary lantern core */}
                <GuidingLantern x={0} y={-44} scale={1.25} glowIntensity={1.3 + rms * 0.4} frame={frame} />
              </g>

              {/* 3 PURE VISUAL PROMISE MEDALLIONS (Archway • Wings/Sun • Sprout — Zero Numbers/Words!) */}
              {pathwaysGrow > 0.02 && (
                <g opacity={pathwaysGrow}>
                  {[
                    { tx: 220, kind: 'arch' as const },
                    { tx: 540, kind: 'wings' as const },
                    { tx: 860, kind: 'sprout' as const },
                  ].map((p, idx) => {
                    const endY = v3Lerp(1545, 1085, pathwaysGrow);
                    return (
                      <g key={idx}>
                        <path
                          d={`M 540 1545 Q ${(540 + p.tx) / 2} 1330 ${p.tx} ${endY}`}
                          fill="none"
                          stroke="#FFE49C"
                          strokeWidth="5"
                          strokeDasharray="16 10"
                          strokeDashoffset={-frame * 2.2}
                          opacity="0.78"
                        />
                        <g transform={`translate(${p.tx}, ${endY}) scale(${pathwaysGrow})`}>
                          <circle cx="0" cy="0" r="64" fill="rgba(255, 228, 156, 0.18)" />
                          <circle cx="0" cy="0" r="46" fill="rgba(22, 16, 12, 0.95)" stroke="#FFE49C" strokeWidth="3.5" />
                          {p.kind === 'arch' && (
                            <path
                              d="M -16 20 L -16 -6 Q 0 -26 16 -6 L 16 20 Z"
                              fill="#FFE49C"
                            />
                          )}
                          {p.kind === 'wings' && (
                            <path
                              d="M -26 6 Q -12 -18 0 -4 Q 12 -18 26 6"
                              fill="none"
                              stroke="#FFE49C"
                              strokeWidth="5"
                              strokeLinecap="round"
                            />
                          )}
                          {p.kind === 'sprout' && (
                            <g stroke="#7CC7AC" strokeWidth="4" fill="none" strokeLinecap="round">
                              <line x1="0" y1="20" x2="0" y2="-16" />
                              <path d="M 0 2 Q -18 -8 -14 -20 Q 0 -14 0 2 Z" fill="#FFE49C" stroke="none" />
                              <path d="M 0 -4 Q 18 -14 14 -24 Q 0 -18 0 -4 Z" fill="#7CC7AC" stroke="none" />
                            </g>
                          )}
                        </g>
                      </g>
                    );
                  })}
                </g>
              )}

              <rect x="-240" y={floorY} width="1560" height="580" fill="url(#s4Floor)" />
              <line x1="-240" y1={floorY} x2="1320" y2={floorY} stroke="rgba(255, 224, 138, 0.44)" strokeWidth="2.5" />

              {toPromise > 0.02 && (
                <SculptedSilhouette
                  pose={V3_POSES.dhikrPalms}
                  x={540}
                  y={floorY - 178}
                  scale={1.44}
                  facing={1}
                  color="#FFF9EC"
                  backColor="#C2AC94"
                  glowColor="#FFE49C"
                  showScarf
                  scarfColor="#D49A6A"
                  scarfLength={125}
                  scarfWind={1.1}
                  showCloak
                  cloakColor="#D6BE9F"
                  opacity={toPromise}
                  showReflection
                  reflectionOpacity={0.28}
                  shadowY={floorY + 3}
                  frame={frame}
                />
              )}
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {[
                { x: 112, len: 390, ph: 0 },
                { x: 968, len: 465, ph: 1.7 },
              ].map((l, i) => {
                const sway = Math.sin(frame * 0.035 + l.ph) * 5;
                return (
                  <g key={i} transform={`translate(${l.x}, 0) rotate(${sway})`} opacity="0.65">
                    <line x1="0" y1="-40" x2="0" y2={l.len} stroke="#3B2B1E" strokeWidth="5" />
                    <GuidingLantern x={0} y={l.len} scale={1.18} frame={frame + i * 20} />
                  </g>
                );
              })}
            </svg>
          ),
        };
      }}
    />
  );
};
