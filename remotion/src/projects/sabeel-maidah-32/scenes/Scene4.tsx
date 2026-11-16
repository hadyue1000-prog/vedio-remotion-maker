import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { AyahStage } from '../components/AyahStage';
import { ParticleField } from '../components/ParticleField';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[4];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const bloom = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 86, mass: 0.9 },
  });

  const rotateStar = frame * 0.14;
  const waveRing = interpolate((frame % 180) / 180, [0, 1], [32, 168], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const waveAlpha = interpolate((frame % 180) / 180, [0, 0.25, 1], [0, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.06} driftPhaseOffset={2.6}>
      {/* Luminous Emerald-Teal & Champagne Gold Revival Aura */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 410,
            width: 820,
            height: 820,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(72, 187, 146, ${0.22 + rms * 0.14}) 0%, rgba(230, 201, 168, 0.12) 40%, rgba(20, 17, 15, 0) 74%)`,
          }}
        />
      </AbsoluteFill>

      <ParticleField color="#A7E3CE" count={22} speed={1.15} driftDirection="up" seedOffset={4} />

      {/* Upper Visual Motif: Blooming 8-Pointed Islamic Star Rosette (Revival of Life) */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 0,
          right: 0,
          height: 450,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: bloom,
          scale: `${interpolate(bloom, [0, 1], [0.88, 1.16], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}`,
        }}
      >
        <svg width="460" height="390" viewBox="0 0 460 390">
          <defs>
            <radialGradient id="s4-life" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A7E3CE" stopOpacity="0.34" />
              <stop offset="55%" stopColor={BRAND_THEME.colors.accentGold} stopOpacity="0.14" />
              <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="230" cy="195" r="175" fill="url(#s4-life)" />

          {/* Breathing Life Wave */}
          <circle
            cx="230"
            cy="195"
            r={waveRing}
            fill="none"
            stroke="#A7E3CE"
            strokeWidth="2"
            opacity={waveAlpha}
          />

          {/* Rub el Hizb / 8-pointed blooming star */}
          <g transform={`translate(230 195) rotate(${rotateStar})`}>
            <rect
              x="-86"
              y="-86"
              width="172"
              height="172"
              rx="10"
              fill="rgba(22, 54, 43, 0.42)"
              stroke="#A7E3CE"
              strokeWidth="2.2"
            />
            <rect
              x="-86"
              y="-86"
              width="172"
              height="172"
              rx="10"
              transform="rotate(45)"
              fill="rgba(230, 201, 168, 0.08)"
              stroke={BRAND_THEME.colors.accentGold}
              strokeWidth="2.2"
            />
            <circle cx="0" cy="0" r="46" fill="rgba(167, 227, 206, 0.16)" stroke="#A7E3CE" strokeWidth="1.8" />
          </g>

          {/* Radiant Core */}
          <circle cx="230" cy="195" r={16 + rms * 6} fill="#A7E3CE" opacity="0.35" />
          <circle cx="230" cy="195" r="9" fill="#FFE7A3" />
        </svg>
      </div>

      <AyahStage phrase={phrase} />
    </CameraRig>
  );
};
