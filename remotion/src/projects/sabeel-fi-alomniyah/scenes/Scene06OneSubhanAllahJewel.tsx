import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import {
  CinemaCameraShell,
  MonumentalPortalGate,
  SculptedSilhouette,
  V3_POSES,
  v3Lerp,
} from '../../../shared';
import { getOmniyahRmsAtTime, SABEEL_OMNIYAH_CONFIG } from '../config';

/**
 * Scene 6 (48.78s - 59.65s) — Animated Short Film Act 6 (ZERO Text):
 * Audio: "لو رحت لأهل المقابر وكلموك، هتقول لهم نفسكم في إيه؟ هيقولوا إيه؟
 *         نرجع بس نقول سبحان الله ونموت تاني! وتقاسي سكرات الموت تاني؟ آه!
 *         بس أصله عرف قدر لا إله إلا الله خلاص... بس كانت الفرصة راحت، مع الأسف الشديد."
 *
 * Visual Film Direction:
 * - Cosmic Barzakh Scale (`bg-05-barzakh-night-horizon.jpg` — `cosmos`):
 * - 0.00s - 8.65s: Above the misty midnight dunes, a monumental Celestial Balance Scale hangs on the
 *   horizon's vertical pillar of light. Left pan holds dark jagged mountains of the entire world;
 *   onto the right pan descends ONE single blazing diamond pearl ("سبحان الله / لا إله إلا الله") —
 *   and that single pearl tips the cosmic scale downward with blinding majesty while ghostly yearning
 *   figures below stretch upward wishing for just that one pearl!
 * - 8.65s - 10.87s ("بس كانت الفرصة راحت"): Heavy iron Barzakh gates slam shut (`openProgress: 1 -> 0`)
 *   in front of the camera (`iron-gate-seal.wav`), sealing the opportunity away forever!
 */
export const Scene06OneSubhanAllahJewel: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={SABEEL_OMNIYAH_CONFIG.starts.s6 / 60}
      getRms={getOmniyahRmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_OMNIYAH_CONFIG.plates.s5BarzakhNight}
      bgImageOpacity={0.95}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={46}
      particleSpeed={0.9}
      filmGrainOpacity={0.065}
      vignetteStrength={0.88}
      renderScene={({ frame, fps, localSec, rms }) => {
        // Single priceless Dhikr pearl descends at 2.6s ("نرجع بس نقول سبحان الله")
        const pearlDrop = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.2, 4.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const scaleTip = spring({
          frame: Math.max(0, frame - Math.round(3.95 * fps)),
          fps,
          config: { damping: 11, stiffness: 120, mass: 1.1 },
        });

        // Tragic missed-opportunity seal at 8.65s ("بس كانت الفرصة راحت، مع الأسف الشديد")
        const gateSlam = Easing.in(Easing.cubic)(
          interpolate(localSec, [8.55, 9.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const slamShake =
          localSec >= 9.25 && localSec < 9.95
            ? Math.sin(frame * 4.1) * (1 - (localSec - 9.25) / 0.7) * 18
            : 0;

        const zoom =
          localSec < 8.55
            ? interpolate(localSec, [0, 8.55], [1.02, 1.22], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            : v3Lerp(1.22, 1.04, gateSlam);

        // Scale beam tilts from -12 deg (mountains heavier) to +17 deg (one single Dhikr pearl outweighs mountains!)
        const beamDeg = v3Lerp(-12, 17, scaleTip);
        const pivotX = 505;
        const pivotY = 685;
        const armR = 275;
        const rad = (beamDeg * Math.PI) / 180;
        const leftPanX = pivotX - Math.cos(rad) * armR;
        const leftPanY = pivotY - Math.sin(rad) * armR + 175;
        const rightPanX = pivotX + Math.cos(rad) * armR;
        const rightPanY = pivotY + Math.sin(rad) * armR + 175;

        const pearlY = v3Lerp(240, rightPanY - 26, pearlDrop);

        return {
          camera: { zoom, shakeX: slamShake, shakeY: slamShake * 0.7 },
          moodTint: gateSlam > 0.1 ? `rgba(6, 10, 22, ${(gateSlam * 0.58).toFixed(3)})` : undefined,
          foregroundBlurPx: 4,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s6JewelHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="35%" stopColor="#FFE49C" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* ================= MONUMENTAL CELESTIAL BALANCE SCALE ================= */}
              <g opacity={1 - gateSlam * 0.45}>
                {/* Central cosmic pillar spire */}
                <line x1={pivotX} y1={pivotY - 120} x2={pivotX} y2="1120" stroke="#E6C9A8" strokeWidth="6" opacity="0.72" />
                <circle cx={pivotX} cy={pivotY} r="22" fill="#161D30" stroke="#FFE49C" strokeWidth="5" />

                {/* Tilting Golden Balance Beam */}
                <line
                  x1={pivotX - Math.cos(rad) * armR}
                  y1={pivotY - Math.sin(rad) * armR}
                  x2={pivotX + Math.cos(rad) * armR}
                  y2={pivotY + Math.sin(rad) * armR}
                  stroke="#FFE49C"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* LEFT PAN: Dark jagged mountains of the fleeting world */}
                <g>
                  <line x1={leftPanX} y1={leftPanY - 175} x2={leftPanX - 75} y2={leftPanY} stroke="#B8A99A" strokeWidth="2.5" />
                  <line x1={leftPanX} y1={leftPanY - 175} x2={leftPanX + 75} y2={leftPanY} stroke="#B8A99A" strokeWidth="2.5" />
                  <path d={`M ${leftPanX - 92} ${leftPanY} Q ${leftPanX} ${leftPanY + 34} ${leftPanX + 92} ${leftPanY} Z`} fill="#8A7B6E" />
                  {/* Dark Mountain Mass sitting on left pan */}
                  <polygon
                    points={`${leftPanX - 78},${leftPanY} ${leftPanX - 32},${leftPanY - 95} ${leftPanX + 12},${leftPanY - 58} ${leftPanX + 44},${leftPanY - 112} ${leftPanX + 82},${leftPanY}`}
                    fill="#1C2233"
                    stroke="#525E7A"
                    strokeWidth="3"
                  />
                </g>

                {/* RIGHT PAN: Receives ONE blinding Diamond-Pearl of "SubhanAllah / La ilaha illa Allah"! */}
                <g>
                  <line x1={rightPanX} y1={rightPanY - 175} x2={rightPanX - 75} y2={rightPanY} stroke="#FFE49C" strokeWidth="2.8" />
                  <line x1={rightPanX} y1={rightPanY - 175} x2={rightPanX + 75} y2={rightPanY} stroke="#FFE49C" strokeWidth="2.8" />
                  <path d={`M ${rightPanX - 92} ${rightPanY} Q ${rightPanX} ${rightPanY + 34} ${rightPanX + 92} ${rightPanY} Z`} fill="#FFE49C" />
                </g>

                {/* THE SINGLE PRICELESS DHIKR PEARL OF LIGHT */}
                {pearlDrop > 0.01 && (
                  <g transform={`translate(${rightPanX}, ${pearlY})`}>
                    <circle cx="0" cy="0" r={130 + scaleTip * 115 + rms * 36} fill="url(#s6JewelHalo)" />
                    {scaleTip > 0.05 && (
                      <circle
                        cx="0"
                        cy="0"
                        r={45 + scaleTip * 220}
                        fill="none"
                        stroke="#FFFDF5"
                        strokeWidth={6 * (1 - Math.min(0.85, scaleTip * 0.7))}
                        opacity="0.7"
                      />
                    )}
                    <polygon points="0,-32 24,0 0,32 -24,0" fill="#FFFDF5" stroke="#FFE49C" strokeWidth="3" />
                  </g>
                )}

                {/* Yearning translucent figures rising from the misty graves below reaching toward that ONE pearl */}
                {[285, 515, 755].map((gx, i) => (
                  <SculptedSilhouette
                    key={i}
                    pose={V3_POSES.reachingUp}
                    x={gx}
                    y={1515 + i * 18}
                    scale={1.18}
                    facing={gx < rightPanX ? 1 : -1}
                    color="rgba(182, 206, 240, 0.46)"
                    backColor="rgba(104, 128, 168, 0.34)"
                    glowColor="#8CB6F0"
                    showScarf={false}
                    showShadow={false}
                    showReflection={false}
                    opacity={0.75 * (1 - gateSlam * 0.6)}
                    frame={frame + i * 21}
                  />
                ))}
              </g>

              {/* ================= 8.55s+: HEAVY IRON GATES SLAMMING SHUT ("بس كانت الفرصة راحت!") ================= */}
              {gateSlam > 0.01 && (
                <g opacity={Math.min(1, gateSlam * 2.2)}>
                  <g transform="translate(540, 1780) scale(2.65)">
                    <MonumentalPortalGate
                      x={0}
                      bottomY={0}
                      openProgress={1 - gateSlam}
                      lightColor="#6E88B8"
                    />
                  </g>
                  {/* Cold dark iron prison bars locking across the frame */}
                  {gateSlam > 0.65 &&
                    [180, 360, 540, 720, 900].map((bx, idx) => (
                      <rect
                        key={idx}
                        x={bx - 8}
                        y={interpolate(gateSlam, [0.65, 1], [-1920, 0], {
                          extrapolateLeft: 'clamp',
                          extrapolateRight: 'clamp',
                        })}
                        width="16"
                        height="1920"
                        fill="#0A0D16"
                        stroke="#36415C"
                        strokeWidth="2"
                      />
                    ))}
                </g>
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
