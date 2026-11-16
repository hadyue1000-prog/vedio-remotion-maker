import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { AyahStage } from '../components/AyahStage';
import { ParticleField } from '../components/ParticleField';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[1];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const bloom = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 86, mass: 0.9 },
  });

  const rotateStar = frame * 0.14;
  const waveRing1 = interpolate((frame % 180) / 180, [0, 1], [36, 174], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const waveAlpha1 = interpolate((frame % 180) / 180, [0, 0.25, 1], [0, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const waveRing2 = interpolate(((frame + 90) % 180) / 180, [0, 1], [36, 174], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const waveAlpha2 = interpolate(((frame + 90) % 180) / 180, [0, 0.25, 1], [0, 0.42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.058} driftPhaseOffset={0.2}>
      {/* Luminous Emerald-Teal & Champagne Gold Mercy Glow */}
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
            background: `radial-gradient(circle, rgba(72, 187, 146, ${0.21 + rms * 0.14}) 0%, rgba(230, 201, 168, 0.12) 40%, rgba(20, 17, 15, 0) 74%)`,
          }}
        />
      </AbsoluteFill>

      <ParticleField color="#A7E3CE" count={20} speed={0.95} driftDirection="up" seedOffset={1} />

      {/* Upper Floating Sacred Emblem: Blooming 8-Pointed Rub el Hizb & Mercy Ripples */}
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
          scale: `${interpolate(bloom, [0, 1], [0.9, 1.15], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}`,
        }}
      >
        <svg width="460" height="390" viewBox="0 0 460 390">
          <defs>
            <radialGradient id="h1-mercy" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A7E3CE" stopOpacity="0.34" />
              <stop offset="55%" stopColor={BRAND_THEME.colors.accentGold} stopOpacity="0.14" />
              <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="h1-rays" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE7A3" stopOpacity={0.28 + rms * 0.14} />
              <stop offset="100%" stopColor="#A7E3CE" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="230" cy="195" r="175" fill="url(#h1-mercy)" />

          {/* Gentle Mercy Shafts */}
          <polygon points="196,22 264,22 332,335 128,335" fill="url(#h1-rays)" opacity="0.55" />

          {/* Expanding Ripples of Mercy */}
          <circle cx="230" cy="195" r={waveRing1} fill="none" stroke="#A7E3CE" strokeWidth="2" opacity={waveAlpha1} />
          <circle cx="230" cy="195" r={waveRing2} fill="none" stroke={BRAND_THEME.colors.accentGold} strokeWidth="1.6" opacity={waveAlpha2} />

          {/* Rotating 8-Pointed Sacred Islamic Star (Rub el Hizb) */}
          <g transform={`translate(230 195) rotate(${rotateStar})`}>
            <rect
              x="-88"
              y="-88"
              width="176"
              height="176"
              rx="10"
              fill="rgba(22, 54, 43, 0.42)"
              stroke="#A7E3CE"
              strokeWidth="2.4"
            />
            <rect
              x="-88"
              y="-88"
              width="176"
              height="176"
              rx="10"
              transform="rotate(45)"
              fill="rgba(230, 201, 168, 0.08)"
              stroke={BRAND_THEME.colors.accentGold}
              strokeWidth="2.4"
            />
            <circle cx="0" cy="0" r="48" fill="rgba(167, 227, 206, 0.16)" stroke="#A7E3CE" strokeWidth="1.8" />
          </g>

          {/* Radiant Voice-Responsive Heart Core */}
          <circle cx="230" cy="195" r={16 + rms * 7} fill="#A7E3CE" opacity="0.38" />
          <circle cx="230" cy="195" r="9" fill="#FFE7A3" />
        </svg>
      </div>

      <AyahStage phrase={phrase} />
    </CameraRig>
  );
};
