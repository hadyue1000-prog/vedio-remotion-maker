import React from 'react';
import { Mountain, Waves } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig } from '../../../shared';
import {
  RainStreaks,
  VectorCalloutPill,
  WaveBand,
} from '../components/AtmosphereLayers';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[4];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // Climber ascends slope (28.31s..35.5s), while floodwaters steadily climb up the mountain
  const climbProgress = interpolate(globalSec, [28.2, 35.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const floodRise = interpolate(globalSec, [27.8, 38.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shieldCrack = spring({
    frame: Math.max(0, frame - Math.round((33.59 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.9 },
  });

  const wavePhase = frame * 0.05;
  const floodBaseY = interpolate(floodRise, [0, 1], [670, 445], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Winding climber coordinates up the mountain face
  const climberX = interpolate(climbProgress, [0, 0.5, 1], [235, 365, 438], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const climberY = interpolate(climbProgress, [0, 0.5, 1], [540, 345, 195], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={1.6}>
      <ParticleField color="#F2B89A" count={22} speed={1.0} seedOffset={4} />

      <VisualStageCard phrase={phrase}>
        <div style={{ position: 'relative', width: 900, height: 820, overflow: 'hidden', borderRadius: 24 }}>
          <svg width="900" height="820" viewBox="0 0 900 820">
            <defs>
              <linearGradient id="s4-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#141820" />
                <stop offset="100%" stopColor="#261C17" />
              </linearGradient>
              <linearGradient id="s4-mtn-light" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9A806A" />
                <stop offset="100%" stopColor="#4A392E" />
              </linearGradient>
              <linearGradient id="s4-mtn-dark" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4A3A31" />
                <stop offset="100%" stopColor="#1B1410" />
              </linearGradient>
            </defs>

            <rect width="900" height="820" rx="24" fill="url(#s4-sky)" />
            <RainStreaks frame={frame} count={24} opacity={0.32} />

            {/* Background Secondary Peaks */}
            <polygon points="-20,780 175,380 340,780" fill="#221B17" opacity="0.82" />
            <polygon points="560,780 735,345 920,780" fill="#201916" opacity="0.82" />

            {/* TOWERING FACETED MAIN MOUNTAIN PEAK ("جبل") */}
            <g>
              {/* Left Sun/Storm-Lit Facet */}
              <polygon
                points="90,780 450,145 450,780"
                fill="url(#s4-mtn-light)"
                stroke="#BA855E"
                strokeWidth="3"
              />
              {/* Right Shadowed Facet */}
              <polygon
                points="450,145 810,780 450,780"
                fill="url(#s4-mtn-dark)"
                stroke="#6E5342"
                strokeWidth="3"
              />
              {/* Ridges & Snow/Stone Cap */}
              <polygon points="450,145 385,260 450,238 512,262" fill="#E6D5C1" opacity="0.72" />

              {/* Glowing Climb Trail Path */}
              <path
                d="M 235 540 Q 295 430 365 345 Q 405 268 438 195"
                fill="none"
                stroke="#FFE7A3"
                strokeWidth="5"
                strokeDasharray="12 10"
                opacity={0.75}
              />

              {/* Ascending Figure Marker */}
              <g transform={`translate(${climberX} ${climberY})`}>
                <circle r="24" fill="rgba(255, 231, 163, 0.2)" />
                <circle cx="0" cy="-14" r="10" fill="#FFE7A3" />
                <path d="M -9 -2 L 9 -2 L 7 24 L -7 24 Z" fill="#F2B89A" />
              </g>
            </g>

            {/* Flickering & Cracking False Shield Bubble Over Summit ("يعصمني") */}
            <g transform="translate(450 215)" opacity={0.35 + shieldCrack * 0.65}>
              <circle
                r={118 + rms * 8}
                fill="rgba(242, 184, 154, 0.08)"
                stroke="#F2B89A"
                strokeWidth="3.5"
                strokeDasharray="16 10"
                strokeDashoffset={frame * 0.8}
              />
              {/* Hairline Fracture Lines Foreshadowing Failure */}
              <path
                d="M -60 -55 L -22 -18 L -42 22 L -12 58"
                fill="none"
                stroke="#E06D53"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={shieldCrack}
              />
              <path
                d="M 72 -40 L 34 0 L 58 34"
                fill="none"
                stroke="#E06D53"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={shieldCrack}
              />
            </g>

            {/* RELENTLESSLY RISING OCEAN FLOODWATERS */}
            <WaveBand
              baseY={floodBaseY - 14}
              amplitude={42}
              wavelength={260}
              phase={wavePhase * 0.85}
              peakSharpness={1.65}
              fill="rgba(45, 78, 98, 0.82)"
              stroke="#7AB8D9"
              strokeWidth={3.5}
            />
            <WaveBand
              baseY={floodBaseY + 38}
              amplitude={52}
              wavelength={225}
              phase={wavePhase * 1.25 + 1.4}
              peakSharpness={1.55}
              fill="rgba(22, 42, 56, 0.94)"
              stroke="#A6D0E8"
              strokeWidth={4}
            />
          </svg>

          <VectorCalloutPill
            icon={<Mountain size={22} strokeWidth={2.3} color="#F2B89A" />}
            text="اعْتِصَامٌ بِجَبَلٍ مَادِّيّ"
            accentColor="#F2B89A"
            style={{ top: 22, right: 24 }}
          />

          <VectorCalloutPill
            icon={<Waves size={22} strokeWidth={2.3} color="#7AB8D9" />}
            text="الطُّوفَانُ يَعْلُو السُّفُوح"
            accentColor="#7AB8D9"
            bgColor="rgba(18, 34, 46, 0.9)"
            style={{
              bottom: 24,
              left: 24,
              scale: `${0.92 + floodRise * 0.08}`,
            }}
          />
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
