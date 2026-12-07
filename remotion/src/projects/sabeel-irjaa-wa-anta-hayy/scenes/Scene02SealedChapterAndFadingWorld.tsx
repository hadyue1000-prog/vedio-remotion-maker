import React from 'react';
import { Easing, interpolate } from 'remotion';
import { CinemaCameraShell } from '../../../shared';
import { getIrjaaRmsAtTime, SABEEL_IRJAA_CONFIG } from '../config';
import { clampVal, lerpVal, smootherStep } from '../FluidCharacterRig';
import {
  GroundStoneTrack,
  JanazahProcessionRig,
  computeProcessionTelemetry,
} from '../JanazahProcessionRig';

/**
 * Scene 2 (6.20s - 11.65s) — The Sealed Story, Useless Worldly Wealth & Veiled Ending (100% Zero Text)
 * Spoken (internal sync only):
 *   0.00s - 2.10s (6.20s - 8.30s): "اللي أنت شايله انتهت قصته.." (Peak at local 1.18s / global 7.38s)
 *   2.10s - 3.80s (8.30s - 10.00s): "ما عادش ينفعه حاجة.."
 *   3.80s - 5.45s (10.00s - 11.65s): "ولا تدري بما خُتم له.."
 *
 * Visual Craft:
 * - Intimate side-tracking shot locked beside the carried Janazah bier as pallbearers stride smoothly underneath.
 * - Act 2A (0.00s - 2.10s): Above the shrouded bier, an articulated Book of Deeds flutters then snaps smoothly shut
 *   and seals at `localSec = 1.18s` while the final sand grain empties out of an adjacent hourglass.
 * - Act 2B (2.10s - 3.80s): Golden coins, a tarnished key, and a gilded crown ring drift down onto the shroud,
 *   physically bounce off the linen, tumble past the swaying tassels onto the stone floor, and dissolve into dark dust.
 * - Act 2C (3.80s - 5.45s): The procession advances toward the mist-veiled stone archway on the far left; behind the
 *   drifting silver fog, two contrasting distant atmospheric glows (emerald hope vs ember shadow) remain veiled and unreadable.
 */

interface FallingRelicSpec {
  id: number;
  kind: 'coin' | 'key' | 'ring';
  startSec: number;
  hitXOff: number;
  bounceDir: number;
  bounceH: number;
  spinRate: number;
}

const FALLING_RELICS: FallingRelicSpec[] = [
  { id: 0, kind: 'coin', startSec: 2.05, hitXOff: -48, bounceDir: -1, bounceH: 46, spinRate: 240 },
  { id: 1, kind: 'key', startSec: 2.32, hitXOff: 18, bounceDir: 1, bounceH: 52, spinRate: 190 },
  { id: 2, kind: 'coin', startSec: 2.55, hitXOff: -12, bounceDir: -0.7, bounceH: 38, spinRate: -280 },
  { id: 3, kind: 'ring', startSec: 2.82, hitXOff: 56, bounceDir: 1.1, bounceH: 58, spinRate: 210 },
  { id: 4, kind: 'coin', startSec: 3.05, hitXOff: -68, bounceDir: -1.2, bounceH: 42, spinRate: 310 },
  { id: 5, kind: 'coin', startSec: 3.28, hitXOff: 32, bounceDir: 0.8, bounceH: 44, spinRate: -250 },
  { id: 6, kind: 'key', startSec: 3.48, hitXOff: -24, bounceDir: -0.85, bounceH: 48, spinRate: 175 },
];

export const Scene02SealedChapterAndFadingWorld: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_IRJAA_CONFIG.starts.s2 / 60}
      getRms={getIrjaaRmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_IRJAA_CONFIG.plates.mistyArch}
      bgImageOpacity={0.9}
      bgImageScale={1.15}
      skyGradient="radial-gradient(ellipse at 34% 34%, #1C2738 0%, #0E141E 58%, #070A0F 100%)"
      horizonGlowColor="rgba(164, 194, 232, 0.2)"
      particleColor="#CBD9EB"
      particleSecondary="#BA855E"
      particleCount={22}
      particleSpeed={0.72}
      filmGrainOpacity={0.055}
      vignetteStrength={0.86}
      showLightShafts={false}
      renderScene={({ frame, localSec, rms }) => {
        // Continuous uninterrupted procession walk speed (continuing seamlessly from Scene 1!)
        const walkSpeedPx = 86;
        const walkDistancePx = 570 + localSec * walkSpeedPx;

        // Camera smoothly tracks close on bier (Act 2A), pulls wider for falling relics (Act 2B),
        // then pans slightly left to frame the mist-veiled archway ahead (Act 2C)
        const pullToRelics = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.85, 2.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const shiftToArch = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.65, 5.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom = lerpVal(1.34, 1.08, pullToRelics) - shiftToArch * 0.04;
        const panX = lerpVal(-18, 12, pullToRelics) + shiftToArch * 68;
        const panY = lerpVal(-150, -76, pullToRelics);

        const groundY = 1485;
        const procScale = 1.34;
        const centerX = lerpVal(565, 600, pullToRelics) - shiftToArch * 125;

        const telemetry = computeProcessionTelemetry({
          centerX,
          groundY,
          scale: procScale,
          facing: -1,
          walkDistancePx,
          strideCycleDist: 114,
          gaitAmp: 1,
          heroHeadTilt: 9,
          rearHeadTilt: 14,
          frame,
        });

        const bierX = telemetry.bierMid.x;
        const bierY = telemetry.bierMid.y;

        // Act 2A: Book of Deeds closes smoothly at localSec = 1.18s (global 7.38s vocal peak!)
        const bookVis =
          smootherStep(interpolate(localSec, [0.05, 0.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) *
          (1 - smootherStep(interpolate(localSec, [2.05, 2.48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
        const bookCloseT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.72, 1.24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const sealLockT = smootherStep(
          interpolate(localSec, [1.18, 1.48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        // Final sand grain dropping through hourglass right as book closes!
        const lastGrainDrop = smootherStep(
          interpolate(localSec, [0.45, 1.16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const bookCx = bierX - 28;
        const bookCy = bierY - 195;
        const hgCx = bierX + 128;
        const hgCy = bierY - 192;

        // Act 2C: Veiled mystery mist & unreadable dual lights inside left stone archway ("ولا تدري بما خُتم له")
        const veilVis = smootherStep(
          interpolate(localSec, [3.55, 4.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const veilOsc = 0.5 + 0.5 * Math.sin(localSec * 2.4);

        return {
          camera: { zoom, panX, panY },
          moodTint: `rgba(8, 14, 24, ${(0.22 + veilVis * 0.08).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s2EmeraldVeil" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#58D4A4" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#58D4A4" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s2EmberVeil" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#E66454" stopOpacity="0.44" />
                  <stop offset="100%" stopColor="#E66454" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="s2FogSheet" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8DA5C4" stopOpacity="0.34" />
                  <stop offset="55%" stopColor="#6D84A3" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#6D84A3" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="s2BookHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#DCE8F8" stopOpacity="0.24" />
                  <stop offset="60%" stopColor="#9DB5D4" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#9DB5D4" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Act 2C: Unreadable veiled fate lights flickering behind the left misty archway ("ولا تدري بما خُتم له") */}
              {veilVis > 0.02 && (
                <g opacity={veilVis}>
                  {/* Subtle flickering distant emerald vs ember light behind archway fog — deliberately veiled & uncertain */}
                  <ellipse
                    cx={145}
                    cy={1240}
                    rx={125 + rms * 20}
                    ry={175}
                    fill="url(#s2EmeraldVeil)"
                    opacity={0.35 + veilOsc * 0.45}
                  />
                  <ellipse
                    cx={155}
                    cy={1265}
                    rx={120 + rms * 18}
                    ry={165}
                    fill="url(#s2EmberVeil)"
                    opacity={0.35 + (1 - veilOsc) * 0.45}
                  />

                  {/* Layered drifting twilight fog ribbons veiling the archway */}
                  {[0, 1, 2, 3].map((mi) => {
                    const mx = -40 + ((localSec * (32 + mi * 14) + mi * 90) % 280) - 60;
                    const my = 1120 + mi * 85 + Math.sin(localSec * 1.4 + mi) * 14;
                    return (
                      <ellipse
                        key={mi}
                        cx={135 + mx * 0.35}
                        cy={my}
                        rx={195 + mi * 25}
                        ry={48 + mi * 8}
                        fill="url(#s2FogSheet)"
                        opacity={0.55 - mi * 0.06}
                      />
                    );
                  })}
                </g>
              )}

              {/* Scrolling ground stone path locked 1:1 to walkDistancePx */}
              <GroundStoneTrack
                groundY={groundY}
                walkDistancePx={walkDistancePx}
                facing={-1}
                tint="rgba(12, 16, 22, 0.56)"
                highlight="rgba(176, 198, 226, 0.22)"
              />

              {/* === HERO CENTERPIECE: CONTINUOUS FLUID JANAZAH PROCESSION === */}
              <JanazahProcessionRig
                centerX={centerX}
                groundY={groundY}
                scale={procScale}
                facing={-1}
                walkDistancePx={walkDistancePx}
                strideCycleDist={114}
                gaitAmp={1}
                heroHeadTilt={9}
                rearHeadTilt={14}
                heroHeartGlow={0.18}
                showBreathMist
                showTrailingMourners
                shroudMoonGlow={0.72}
                frame={frame}
              />

              {/* === ACT 2A (0.00s - 2.35s): CLOSING BOOK OF DEEDS & LAST GRAIN OF HOURGLASS === */}
              {bookVis > 0.02 && (
                <g opacity={bookVis}>
                  {/* Subtle ethereal tether connecting the closed story to the shrouded bier below */}
                  <line
                    x1={bierX}
                    y1={bierY - 78}
                    x2={bierX}
                    y2={bookCy + 56}
                    stroke="#C5D5E8"
                    strokeOpacity={0.22}
                    strokeWidth={2}
                    strokeDasharray="5 8"
                  />

                  {/* Articulated Book of Deeds folding shut smoothly & locking with a bronze seal */}
                  <g transform={`translate(${bookCx.toFixed(1)}, ${(bookCy + Math.sin(localSec * 2.8) * 4).toFixed(1)})`}>
                    {/* Soft volumetric radial glow fading smoothly as book seals (ZERO hard circle!) */}
                    <circle
                      cx={0}
                      cy={0}
                      r={142 * (1 - bookCloseT * 0.25)}
                      fill="url(#s2BookHalo)"
                    />

                    {/* Right cover (stationary base folio) */}
                    <path
                      d="M 0 -46 L 78 -54 L 78 44 L 0 52 Z"
                      fill="#2B211B"
                      stroke="#C69A6B"
                      strokeWidth={2.5}
                    />
                    {/* Right pages block */}
                    <path
                      d={`M 2 -42 L ${(72 - bookCloseT * 6).toFixed(1)} -49 L ${(72 - bookCloseT * 6).toFixed(1)} 39 L 2 46 Z`}
                      fill="#EAE2D3"
                      opacity={1 - bookCloseT * 0.45}
                    />

                    {/* Left cover + fluttering pages swinging from open (-78) across to closed (+76)! */}
                    {(() => {
                      const coverAngle = lerpVal(-1, 1, bookCloseT); // -1 = open left, +1 = folded shut onto right cover!
                      const tipX = coverAngle * 78;
                      const liftY = -Math.sin(bookCloseT * Math.PI) * 32;
                      return (
                        <g>
                          {/* 2 Trailing pages following behind the closing cover with realistic lag */}
                          {[0.14, 0.07].map((lag, pi) => {
                            const pt = clampVal((bookCloseT - lag) / (1 - lag), 0, 1);
                            if (pt >= 0.98) return null;
                            const pAng = lerpVal(-1, 1, smootherStep(pt));
                            const px = pAng * 72;
                            const py = -Math.sin(pt * Math.PI) * (38 - pi * 8);
                            return (
                              <path
                                key={pi}
                                d={`M 0 -42 Q ${(px * 0.55).toFixed(1)} ${(py - 46).toFixed(1)} ${px.toFixed(1)} ${(py - 46).toFixed(1)} L ${px.toFixed(1)} ${(py + 40).toFixed(1)} Q ${(px * 0.55).toFixed(1)} ${(py + 44).toFixed(1)} 0 46 Z`}
                                fill="#F3ECE0"
                                fillOpacity={0.85 - pi * 0.15}
                                stroke="#B7A994"
                                strokeWidth={1.2}
                              />
                            );
                          })}

                          {/* Main closing leather cover */}
                          <path
                            d={`M 0 -46 L ${tipX.toFixed(1)} ${(liftY - 54).toFixed(1)} L ${tipX.toFixed(1)} ${(liftY + 44).toFixed(1)} L 0 52 Z`}
                            fill="#3A2B21"
                            stroke="#D4A673"
                            strokeWidth={2.6}
                          />
                          {/* Pure decorative geometric clasp embossing (ZERO text!) */}
                          {bookCloseT > 0.6 && (
                            <polygon
                              points={`${(tipX * 0.5).toFixed(1)},${(liftY - 14).toFixed(1)} ${(tipX * 0.5 + 14).toFixed(1)},${liftY.toFixed(1)} ${(tipX * 0.5).toFixed(1)},${(liftY + 14).toFixed(1)} ${(tipX * 0.5 - 14).toFixed(1)},${liftY.toFixed(1)}`}
                              fill="none"
                              stroke="#E6C9A8"
                              strokeWidth={1.8}
                              opacity={(bookCloseT - 0.6) * 2.2}
                            />
                          )}
                        </g>
                      );
                    })()}

                    {/* Heavy Wax Seal locking onto closed book spine at 7.38s peak! */}
                    {sealLockT > 0.02 && (
                      <g transform={`translate(76, -4) scale(${lerpVal(1.85, 1.0, sealLockT).toFixed(3)})`} opacity={sealLockT}>
                        {/* Expanding seal shockwave ring */}
                        <circle
                          cx={0}
                          cy={0}
                          r={16 + sealLockT * 62}
                          fill="none"
                          stroke="#E6C9A8"
                          strokeWidth={2.8 * (1 - sealLockT)}
                          opacity={(1 - sealLockT) * 0.85}
                        />
                        <circle cx={0} cy={0} r={14} fill="#9E3B33" stroke="#E6C9A8" strokeWidth={2.2} />
                        <circle cx={0} cy={0} r={7.5} fill="none" stroke="#F6DFC2" strokeWidth={1.5} opacity={0.85} />
                      </g>
                    )}
                  </g>

                  {/* Adjacent Emptying Hourglass dropping its very last grain of sand */}
                  <g transform={`translate(${hgCx.toFixed(1)}, ${(hgCy + Math.sin(localSec * 2.8 + 0.8) * 4).toFixed(1)})`}>
                    {/* Top & bottom bronze caps */}
                    <rect x={-26} y={-52} width={52} height={6} rx={3} fill="#C69A6B" />
                    <rect x={-26} y={46} width={52} height={6} rx={3} fill="#C69A6B" />
                    {/* Glass bulbs */}
                    <path
                      d="M -21 -46 C -21 -18, -5 -6, -3 0 C -5 6, -21 18, -21 46 L 21 46 C 21 18, 5 6, 3 0 C 5 -6, 21 -18, 21 -46 Z"
                      fill="rgba(180, 206, 236, 0.14)"
                      stroke="#C5D5E8"
                      strokeOpacity={0.62}
                      strokeWidth={2}
                    />
                    {/* Nearly empty upper bulb dwindling to 0 */}
                    {lastGrainDrop < 0.85 && (
                      <polygon
                        points={`${-6 * (1 - lastGrainDrop)},${-10 + lastGrainDrop * 8} ${6 * (1 - lastGrainDrop)},${-10 + lastGrainDrop * 8} 0,-2`}
                        fill="#D9C6A8"
                        opacity={1 - lastGrainDrop}
                      />
                    )}
                    {/* Single final grain falling from neck to bottom pile */}
                    {lastGrainDrop > 0.05 && lastGrainDrop < 0.96 && (
                      <circle cx={0} cy={lerpVal(-2, 24, lastGrainDrop)} r={2.6} fill="#F2DFC0" />
                    )}
                    {/* Full bottom sand mound (time expired!) */}
                    <path d="M -19 45 Q 0 18 19 45 Z" fill="#B5A18A" opacity={0.88} />
                  </g>
                </g>
              )}

              {/* === ACT 2B (2.05s - 4.50s): WORLDLY COINS, KEYS & RING BOUNCING USELESSLY OFF SHROUD INTO DUST === */}
              {FALLING_RELICS.map((rel) => {
                const age = localSec - rel.startSec;
                if (age < 0 || age > 1.55) return null;

                // Phase 1 (0..0.38s): Fall from sky onto shroud top
                // Phase 2 (0.38..1.05s): Parabolic bounce off shroud & tumble down to stone road
                // Phase 3 (1.05..1.55s): Hit stone ground & shatter/dissolve into grey dust!
                const impactX = bierX + rel.hitXOff;
                const impactY = bierY - 62 * procScale;

                let rx = impactX;
                let ry = impactY;
                let rot = age * rel.spinRate;
                let alpha = 1;
                let dustT = 0;

                if (age < 0.38) {
                  const t = age / 0.38;
                  rx = impactX;
                  ry = lerpVal(impactY - 290, impactY, t * t);
                  alpha = clampVal(t * 3, 0, 1);
                } else if (age < 1.05) {
                  const t = (age - 0.38) / 0.67;
                  rx = impactX + rel.bounceDir * t * 145;
                  // Parabolic hop up then accelerate down to groundY!
                  const dropY = groundY - impactY;
                  ry = impactY - Math.sin(t * Math.PI * 0.72) * rel.bounceH + t * t * (dropY + rel.bounceH * 0.35);
                  ry = Math.min(groundY - 4, ry);
                } else {
                  const t = (age - 1.05) / 0.5;
                  rx = impactX + rel.bounceDir * (145 + t * 22);
                  ry = groundY - 4;
                  alpha = Math.max(0, 1 - t * 1.4);
                  dustT = t;
                }

                return (
                  <g key={rel.id}>
                    {alpha > 0.02 && (
                      <g transform={`translate(${rx.toFixed(1)}, ${ry.toFixed(1)}) rotate(${rot.toFixed(1)})`} opacity={alpha}>
                        {rel.kind === 'coin' && (
                          <>
                            <ellipse cx={0} cy={0} rx={12} ry={8.5} fill="#E4BA66" stroke="#8C6429" strokeWidth={2} />
                            <ellipse cx={0} cy={0} rx={6.5} ry={4.5} fill="none" stroke="#FFF2C2" strokeWidth={1.3} opacity={0.8} />
                          </>
                        )}
                        {rel.kind === 'key' && (
                          <g fill="none" stroke="#DFB468" strokeWidth={3} strokeLinecap="round">
                            <circle cx={-10} cy={0} r={7.5} />
                            <line x1={-2} y1={0} x2={16} y2={0} />
                            <line x1={10} y1={0} x2={10} y2={6.5} />
                            <line x1={15} y1={0} x2={15} y2={5} />
                          </g>
                        )}
                        {rel.kind === 'ring' && (
                          <path
                            d="M -14 6 L -12 -8 L -4 0 L 0 -10 L 4 0 L 12 -8 L 14 6 Z"
                            fill="#E3B662"
                            stroke="#8A6128"
                            strokeWidth={1.8}
                          />
                        )}
                      </g>
                    )}

                    {/* Grey dust puff as useless worldly relic disintegrates on the floor */}
                    {dustT > 0.02 && (
                      <g opacity={(1 - dustT) * 0.58}>
                        {[-16, 0, 18].map((dx, di) => (
                          <circle
                            key={di}
                            cx={rx + dx * dustT * 1.4}
                            cy={groundY - 6 - dustT * (18 + di * 6)}
                            r={5 + dustT * 12}
                            fill="#9DA4AD"
                          />
                        ))}
                      </g>
                    )}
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
