import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { AyahStage } from '../components/AyahStage';
import { ParticleField } from '../components/ParticleField';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[6];
  const rms = getVoiceRmsAtTime(phrase.sceneStartSec + frame / fps);

  const reveal = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 86, mass: 0.95 },
  });

  const ringRot1 = frame * 0.18;
  const ringRot2 = -(frame * 0.24);
  const horizonGlow = 0.72 + 0.28 * Math.sin(frame * 0.04) + rms * 0.25;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={4.0}>
      {/* Dusk Bronze Horizon Glow */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 410,
            width: 780,
            height: 780,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(186, 133, 94, ${0.21 * horizonGlow}) 0%, rgba(120, 72, 42, 0.11) 46%, rgba(20, 17, 15, 0) 74%)`,
          }}
        />
      </AbsoluteFill>

      <ParticleField color={BRAND_THEME.colors.accentGold} count={16} speed={0.7} seedOffset={6} />

      {/* Upper Visual Motif: Astrolabe Twilight Rings & Crescent Horizon */}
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
          opacity: reveal,
          scale: '1.14',
        }}
      >
        <svg width="460" height="390" viewBox="0 0 460 390">
          <defs>
            <radialGradient id="s6-dusk" cx="50%" cy="52%" r="50%">
              <stop offset="0%" stopColor={BRAND_THEME.colors.accentGold} stopOpacity="0.26" />
              <stop offset="65%" stopColor={BRAND_THEME.colors.primary} stopOpacity="0.06" />
              <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="230" cy="195" r="170" fill="url(#s6-dusk)" />

          {/* Outer Astrolabe Ring */}
          <g transform={`rotate(${ringRot1} 230 195)`}>
            <circle
              cx="230"
              cy="195"
              r="146"
              fill="none"
              stroke="rgba(230, 201, 168, 0.35)"
              strokeWidth="1.8"
              strokeDasharray="16 10"
            />
          </g>

          {/* Inner Counter-Rotating Ring */}
          <g transform={`rotate(${ringRot2} 230 195)`}>
            <circle
              cx="230"
              cy="195"
              r="116"
              fill="rgba(31, 26, 22, 0.52)"
              stroke={BRAND_THEME.colors.primary}
              strokeWidth="2"
              strokeDasharray="8 12"
            />
          </g>

          {/* Crescent Emblem */}
          <g
            transform={`translate(230 185) scale(${interpolate(reveal, [0, 1], [0.85, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })})`}
          >
            <path
              d="M14 -48 A52 52 0 1 0 52 30 A40 40 0 1 1 14 -48 Z"
              fill={BRAND_THEME.colors.accentGold}
              opacity="0.92"
            />
            <circle cx="32" cy="-22" r="5" fill="#FFE7A3" />
          </g>

          {/* Tranquil Dusk Horizon Line */}
          <line
            x1="120"
            y1="286"
            x2="340"
            y2="286"
            stroke="rgba(230, 201, 168, 0.42)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <AyahStage phrase={phrase} />
    </CameraRig>
  );
};
