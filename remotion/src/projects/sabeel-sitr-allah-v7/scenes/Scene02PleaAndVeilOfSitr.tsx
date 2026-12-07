import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_SITR_V7_CONFIG, getSitrV7RmsAtTime } from '../config';

/**
 * Scene 2 (13.50s - 26.00s | 385f @ 30fps) — ONE Pure Bespoke Visual: "يا رب استرني" -> Luminous Veil of Divine Sitr
 * Scene-specific visual storytelling: Silhouetted passersby drift blindly outside a frosted arched hallway glass
 * while our trembling kneeling Thobe hero pleads; then a bespoke woven golden silk veil of Divine Sitr descends
 * gently to shelter him completely — ZERO floating hearts, ZERO notification icons!
 */
export const Scene02PleaAndVeilOfSitr: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_SITR_V7_CONFIG.starts.s2 / SABEEL_SITR_V7_CONFIG.fps}
      getRms={getSitrV7RmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_SITR_V7_CONFIG.plates.nightBedroom}
      bgImageOpacity={0.88}
      bgImageScale={1.24}
      skyGradient="radial-gradient(ellipse at 50% 34%, #1A1F30 0%, #0E1018 58%, #06070A 100%)"
      horizonGlowColor="rgba(255, 224, 138, 0.28)"
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={20}
      particleSpeed={0.85}
      filmGrainOpacity={0.045}
      vignetteStrength={0.84}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1605;
        const heroX = 525;
        const heroScale = 2.24;

        const kneelT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.2, 2.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const veilDescend = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.65, 7.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const calmT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.8, 9.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let pose = lerpV3Pose(V3_POSES.burdenedKneel, V3_POSES.humbleDuaKneel, kneelT);
        pose = lerpV3Pose(pose, V3_POSES.tashahhudKneel, calmT * 0.45);

        const probe = computeV3Joints(pose, heroX, 0, heroScale, 1);
        const j = computeV3Joints(pose, heroX, groundY - probe.lowestY, heroScale, 1);

        const zoom = 1.14 + kneelT * 0.08 - veilDescend * 0.06 + rms * 0.025;
        const panY = -120 - kneelT * 28 + veilDescend * 35;

        const panicLevel = (1 - veilDescend) * interpolate(localSec, [0, 1.4], [0.6, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const passerX = interpolate(localSec, [0.3, 5.2], [290, 790], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const passerOp = panicLevel * 0.42;

        const veilWave = Math.sin(localSec * 2.2) * 24;
        const veilBottomY = interpolate(veilDescend, [0, 1], [-120, groundY + 35], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return {
          camera: { zoom, panX: 0, panY },
          moodTint: `rgba(${veilDescend > 0.2 ? '255, 212, 130' : '22, 34, 62'}, ${(veilDescend * 0.13 + panicLevel * 0.09).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s2v7SilkGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.76 * veilDescend} />
                  <stop offset="48%" stopColor="#FFE08A" stopOpacity={0.42 * veilDescend} />
                  <stop offset="85%" stopColor="#BA855E" stopOpacity={0.22 * veilDescend} />
                  <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="s2v7WarmAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF7DA" stopOpacity={0.52 * veilDescend} />
                  <stop offset="55%" stopColor="#E6B268" stopOpacity={0.18 * veilDescend} />
                  <stop offset="100%" stopColor="#E6B268" stopOpacity="0" />
                </radialGradient>
                <clipPath id="s2v7FrostedGlass">
                  <rect x="330" y="540" width="420" height="340" rx="8" />
                </clipPath>
              </defs>

              {/* Bespoke Scene-Specific Visual: Frosted high hallway window with shadowed passerby drifting blindly outside ("محدش يشوفني!") */}
              <g opacity={0.58 - veilDescend * 0.35}>
                <rect x="330" y="540" width="420" height="340" rx="8" fill="#182438" stroke="#4D5D78" strokeWidth="6" />
                <g clipPath="url(#s2v7FrostedGlass)" opacity={passerOp}>
                  <circle cx={passerX} cy={695} r="28" fill="#090D16" />
                  <path d={`M ${passerX - 44} 890 Q ${passerX - 38} 735 ${passerX} 724 Q ${passerX + 38} 735 ${passerX + 44} 890 Z`} fill="#090D16" />
                </g>
                <line x1="540" y1="540" x2="540" y2="880" stroke="#36445C" strokeWidth="5" />
              </g>

              {/* Soft warm sanctuary glow behind hero as Sitr covers him */}
              {veilDescend > 0.02 && <circle cx={j.chest.x} cy={j.chest.y - 20} r={310 * veilDescend} fill="url(#s2v7WarmAura)" />}

              {/* HERO: Intimate close-up kneeling Arabic Thobe pleading in sincere Du'a */}
              <SculptedSilhouette
                pose={pose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                thobePreset={veilDescend > 0.45 ? 'sand' : 'midnight'}
                rimHighlight={veilDescend > 0.25 ? '#FFF8DC' : '#9EC2F0'}
                glowColor={veilDescend > 0.25 ? '#FFE49C' : '#8CB6F0'}
                tremor={panicLevel * 0.52}
                innerHeartGlow={0.18 + veilDescend * 0.48}
                timeSec={localSec}
              />

              {/* Bespoke Golden Silk Veil of Divine Sitr draping gently down to shield him */}
              {veilDescend > 0.02 && (
                <g>
                  <path
                    d={`M 235 -60 C ${225 + veilWave} ${(veilBottomY * 0.38).toFixed(1)}, ${195 - veilWave * 0.7} ${(veilBottomY * 0.72).toFixed(1)}, 250 ${veilBottomY.toFixed(1)} Q 540 ${(veilBottomY + 50).toFixed(1)} 830 ${veilBottomY.toFixed(1)} C ${885 + veilWave * 0.7} ${(veilBottomY * 0.72).toFixed(1)}, ${855 - veilWave} ${(veilBottomY * 0.38).toFixed(1)}, 845 -60 Z`}
                    fill="url(#s2v7SilkGrad)"
                  />
                  {/* Woven luminous silk drape folds */}
                  {[-195, -65, 65, 195].map((ox, idx) => (
                    <path
                      key={idx}
                      d={`M ${540 + ox} -40 C ${540 + ox + veilWave * (idx % 2 === 0 ? 0.6 : -0.6)} ${(veilBottomY * 0.45).toFixed(1)}, ${540 + ox - veilWave * 0.4} ${(veilBottomY * 0.78).toFixed(1)}, ${540 + ox} ${(veilBottomY - 12).toFixed(1)}`}
                      fill="none"
                      stroke="#FFF7DA"
                      strokeWidth={idx === 0 || idx === 3 ? '2.4' : '1.4'}
                      opacity={veilDescend * (idx === 0 || idx === 3 ? 0.55 : 0.28)}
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
