import React from 'react';
import { Anchor, Sun } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig } from '../../../shared';
import { ArkMotif } from '../components/ArkMotif';
import {
  VectorCalloutPill,
  WaveBand,
} from '../components/AtmosphereLayers';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[8];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // Ark descends calmly and settles flat onto Mount Judi by 74.72s ("واستوت على الجودي")
  const settleProg = spring({
    frame: Math.max(0, frame - Math.round((73.2 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 20, stiffness: 55, mass: 1.2 },
  });

  const waterRecede = interpolate(frame, [0, 320], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const shipY = interpolate(settleProg, [0, 1], [312, 376], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shipPitch =
    interpolate(settleProg, [0, 1], [4.5, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) * Math.sin(frame * 0.05);

  const waterBaseY = interpolate(waterRecede, [0, 1], [545, 705], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const raysRotate = frame * 0.14;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.045} driftPhaseOffset={3.6}>
      <ParticleField color="#FFE7A3" count={22} speed={0.65} seedOffset={8} />

      <VisualStageCard phrase={phrase}>
        <div style={{ position: 'relative', width: 900, height: 820, overflow: 'hidden', borderRadius: 24 }}>
          <svg width="900" height="820" viewBox="0 0 900 820">
            <defs>
              <linearGradient id="s8-dawn-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1A262B" />
                <stop offset="55%" stopColor="#3B2E22" />
                <stop offset="100%" stopColor="#1D1713" />
              </linearGradient>
              <radialGradient id="s8-sun" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF7DC" />
                <stop offset="50%" stopColor="#FFE7A3" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="s8-judi" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#9E8268" />
                <stop offset="55%" stopColor="#5B4435" />
                <stop offset="100%" stopColor="#261B15" />
              </linearGradient>
            </defs>

            <rect width="900" height="820" rx="24" fill="url(#s8-dawn-sky)" />

            {/* Tranquil Dawn Sunrise Glow & Rotating Serene Sunbeams */}
            <g transform="translate(450 285)">
              <circle r={240 + rms * 24} fill="url(#s8-sun)" opacity="0.58" />
              <g transform={`rotate(${raysRotate})`} opacity="0.24">
                {Array.from({ length: 12 }, (_, i) => (
                  <polygon
                    key={i}
                    points="-14,0 14,0 52,-380 -52,-380"
                    fill="#FFE7A3"
                    transform={`rotate(${i * 30})`}
                  />
                ))}
              </g>
            </g>

            {/* Distant Horizon Mountain Silhouettes */}
            <path
              d="M -20 790 L 140 500 L 290 610 L 630 580 L 790 480 L 920 790 Z"
              fill="#2A211B"
              opacity="0.72"
            />

            {/* GLIDING PEACE DOVES ABOVE SETTLED ARK */}
            {[
              { x: 245 + Math.sin(frame * 0.025) * 45, y: 175 + Math.cos(frame * 0.03) * 14, s: 1.0 },
              { x: 645 - Math.cos(frame * 0.022) * 42, y: 150 + Math.sin(frame * 0.028) * 12, s: 0.85 },
              { x: 525 + Math.sin(frame * 0.02 + 1) * 32, y: 112 + Math.cos(frame * 0.025) * 10, s: 0.72 },
            ].map((bird, idx) => {
              const wing = Math.sin(frame * 0.14 + idx * 1.3) * 12;
              return (
                <path
                  key={idx}
                  d={`M ${bird.x - 24 * bird.s} ${bird.y - wing * bird.s} Q ${bird.x - 10 * bird.s} ${bird.y - 16 * bird.s} ${bird.x} ${bird.y} Q ${bird.x + 10 * bird.s} ${bird.y - 16 * bird.s} ${bird.x + 24 * bird.s} ${bird.y - wing * bird.s}`}
                  fill="none"
                  stroke="#FFF4DB"
                  strokeWidth={3.5 * bird.s}
                  strokeLinecap="round"
                />
              );
            })}

            {/* MAJESTIC MOUNT JUDI PLATEAU ("على الجودي") */}
            <path
              d="M 55 820 L 235 470 L 310 422 L 590 422 L 665 470 L 845 820 Z"
              fill="url(#s8-judi)"
              stroke="#E6C9A8"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Flat Illuminated Summit Landing Shelf */}
            <line x1="295" y1="422" x2="605" y2="422" stroke="#FFE7A3" strokeWidth="6" strokeLinecap="round" />

            {/* GREAT WOODEN ARK SETTLING HORIZONTALLY & SERENELY ONTO MOUNT JUDI */}
            <ArkMotif
              x={450}
              y={shipY}
              scale={0.86}
              pitchDeg={shipPitch}
              sailBillow={interpolate(settleProg, [0, 1], [10, 4])}
              flagWave={Math.sin(frame * 0.08) * 0.5}
              lanternGlow={0.95}
            />

            {/* Drop Anchor Line Anchoring Firmly into Plateau when Settled */}
            {settleProg > 0.45 && (
              <g opacity={settleProg}>
                <line x1="600" y1={shipY + 12} x2="600" y2="455" stroke="#FFE7A3" strokeWidth="3.5" />
                <circle cx="600" cy="455" r="8" fill="#FFE7A3" />
              </g>
            )}

            {/* Calm Receding Mirror Ocean Tide */}
            <WaveBand
              baseY={waterBaseY}
              amplitude={16 * (1 - waterRecede * 0.6)}
              wavelength={320}
              phase={frame * 0.024}
              peakSharpness={1.0}
              fill="rgba(38, 68, 78, 0.85)"
              stroke="#9CE0C8"
              strokeWidth={3}
            />
          </svg>

          <VectorCalloutPill
            icon={<Sun size={22} strokeWidth={2.3} color="#FFE7A3" />}
            text="وَغِيضَ المَاءُ وَقُضِيَ الأَمْرُ"
            accentColor="#FFE7A3"
            style={{ top: 22, right: 24 }}
          />

          <VectorCalloutPill
            icon={<Anchor size={22} strokeWidth={2.3} color="#9CE0C8" />}
            text="رُسُوُّ السَّفِينَةِ عَلَى الجُودِيّ"
            accentColor="#9CE0C8"
            bgColor="rgba(22, 48, 40, 0.9)"
            style={{
              bottom: 24,
              left: '50%',
              translate: '-50% 0px',
              opacity: 0.45 + settleProg * 0.55,
              scale: `${0.92 + settleProg * 0.08}`,
            }}
          />
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
