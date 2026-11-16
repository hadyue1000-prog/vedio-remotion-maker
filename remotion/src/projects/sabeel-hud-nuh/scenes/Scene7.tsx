import React from 'react';
import { ArrowDown, CloudOff } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig } from '../../../shared';
import {
  RainStreaks,
  StarSky,
  VectorCalloutPill,
  WaveBand,
} from '../components/AtmosphereLayers';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[7];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const absorbProg = interpolate(globalSec, [59.3, 65.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const skyClear = spring({
    frame: Math.max(0, frame - Math.round((64.89 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 14, stiffness: 80, mass: 1.0 },
  });

  const waterBaseY = interpolate(absorbProg, [0, 1], [375, 575], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cloudSpread = interpolate(skyClear, [0, 1], [0, 320], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rainFade = interpolate(skyClear, [0, 0.7], [0.42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={3.1}>
      <ParticleField color="#A7E3CE" count={22} speed={0.85} seedOffset={7} />

      <VisualStageCard phrase={phrase}>
        <div style={{ position: 'relative', width: 900, height: 820, overflow: 'hidden', borderRadius: 24 }}>
          <svg width="900" height="820" viewBox="0 0 900 820">
            <defs>
              <linearGradient id="s7-sky-clear" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={skyClear > 0.35 ? '#1B3338' : '#121820'} />
                <stop offset="100%" stopColor="#1B1916" />
              </linearGradient>
              <linearGradient id="s7-earth" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#694E3C" />
                <stop offset="55%" stopColor="#3B2A20" />
                <stop offset="100%" stopColor="#1C140F" />
              </linearGradient>
              <linearGradient id="s7-dawn-ray" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FFE7A3" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#A7E3CE" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect width="900" height="820" rx="24" fill="url(#s7-sky-clear)" />
            <StarSky frame={frame} opacity={0.18 + skyClear * 0.78} count={32} />

            {/* Soft Clearing Dawn Rays & Halo */}
            <g opacity={0.15 + skyClear * 0.85}>
              <polygon points="340,0 560,0 740,560 160,560" fill="url(#s7-dawn-ray)" />
              <circle
                cx="450"
                cy="210"
                r={125 + skyClear * 65 + rms * 16}
                fill="rgba(255, 231, 163, 0.14)"
              />
            </g>

            {/* Fading Rain */}
            <RainStreaks frame={frame} count={24} opacity={rainFade} />

            {/* Multi-Puff Billowing Storm Clouds Parting Smoothly Left & Right */}
            <g opacity={1 - skyClear * 0.3}>
              <g transform={`translate(${-cloudSpread} 0)`}>
                <path
                  d="M -40 195 Q 35 125 125 145 Q 195 75 295 110 Q 375 75 435 145 Q 470 190 420 225 L -40 225 Z"
                  fill="#1C2630"
                  stroke="rgba(166, 208, 232, 0.55)"
                  strokeWidth="3.5"
                />
              </g>
              <g transform={`translate(${cloudSpread} 0)`}>
                <path
                  d="M 480 225 Q 430 190 465 145 Q 525 75 605 110 Q 705 75 775 145 Q 865 125 940 195 L 940 225 Z"
                  fill="#1C2630"
                  stroke="rgba(166, 208, 232, 0.55)"
                  strokeWidth="3.5"
                />
              </g>
            </g>

            {/* Draining Waters Receding Smoothly */}
            <WaveBand
              baseY={waterBaseY}
              amplitude={28 * (1 - absorbProg * 0.55)}
              wavelength={280}
              phase={frame * 0.035}
              peakSharpness={1.25}
              fill="rgba(54, 96, 122, 0.78)"
              stroke="#A7E3CE"
              strokeWidth={3.5}
            />

            {/* Rising Solid Earth Ridge with Stratified Ground Layers */}
            <path
              d="M -20 555 Q 190 475 450 520 Q 710 565 920 490 L 920 830 L -20 830 Z"
              fill="url(#s7-earth)"
              stroke="#BA855E"
              strokeWidth="4"
            />
            <path
              d="M -20 650 Q 250 610 480 645 Q 720 675 920 620"
              fill="none"
              stroke="rgba(230, 201, 168, 0.16)"
              strokeWidth="3"
            />

            {/* Swirling Earth Absorption Whirlpools + Downward Channels */}
            {[210, 450, 690].map((vx, i) => {
              const flowShift = ((frame * 2.2 + i * 35) % 85);
              const surfaceY = vx === 210 ? 505 : vx === 450 ? 520 : 532;
              return (
                <g key={vx} opacity={0.45 + absorbProg * 0.55}>
                  {/* Concentric Vortex Rings on Ground Surface */}
                  {[62, 38].map((rx, rIdx) => (
                    <ellipse
                      key={rIdx}
                      cx={vx}
                      cy={surfaceY}
                      rx={rx}
                      ry={rx * 0.24}
                      fill="none"
                      stroke="#A7E3CE"
                      strokeWidth="2.5"
                      strokeDasharray="14 8"
                      strokeDashoffset={frame * (1.8 - rIdx * 0.4)}
                      opacity="0.72"
                    />
                  ))}
                  {/* Vertical Sinking Stream */}
                  <line
                    x1={vx}
                    y1={420 + flowShift * 0.35}
                    x2={vx}
                    y2="710"
                    stroke="#A7E3CE"
                    strokeWidth="5"
                    strokeDasharray="16 12"
                    strokeDashoffset={-frame * 2.8}
                    strokeLinecap="round"
                  />
                  {/* Chevron Down Arrows inside Earth Strata */}
                  <path
                    d={`M ${vx - 22} ${595 + flowShift * 0.35} L ${vx} ${622 + flowShift * 0.35} L ${vx + 22} ${595 + flowShift * 0.35}`}
                    fill="none"
                    stroke="#FFE7A3"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              );
            })}

            {/* Emerging Golden-Olive Shoots on Drained Soil (absorbProg > 0.4) */}
            {[330, 570].map((sx, idx) => (
              <g
                key={sx}
                transform={`translate(${sx} 522) scale(${Math.max(0, (absorbProg - 0.35) * 1.5)})`}
                opacity={absorbProg}
              >
                <path d="M 0 0 Q -2 -26 0 -42" stroke="#A7E3CE" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                <path d="M 0 -20 Q -18 -34 -22 -22 Q -12 -10 0 -20 Z" fill="#A7E3CE" />
                <path d="M 0 -28 Q 18 -42 22 -30 Q 12 -18 0 -28 Z" fill="#FFE7A3" opacity={0.9 - idx * 0.1} />
              </g>
            ))}
          </svg>

          <VectorCalloutPill
            icon={<CloudOff size={22} strokeWidth={2.3} color="#FFE7A3" />}
            text="إِقْلَاعُ السَّمَاءِ وَزَوَالُ السُّحُب"
            accentColor="#FFE7A3"
            style={{
              top: 22,
              left: '50%',
              translate: '-50% 0px',
              opacity: 0.4 + skyClear * 0.6,
              scale: `${0.92 + skyClear * 0.08}`,
            }}
          />

          <VectorCalloutPill
            icon={<ArrowDown size={22} strokeWidth={2.3} color="#A7E3CE" />}
            text="الأَرْضُ تَبْتَلِعُ المَاءَ بِأَمْرِ اللهِ"
            accentColor="#A7E3CE"
            bgColor="rgba(22, 46, 38, 0.9)"
            style={{ bottom: 24, right: 24 }}
          />
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
