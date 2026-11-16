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

  const reveal = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 86, mass: 0.95 },
  });

  // Gentle peace light beam swells as "فقالوا سلاما" arrives (~32.3s)
  const salamGlow = spring({
    frame: Math.max(0, Math.round((globalSec - 32.2) * fps)),
    fps,
    config: { damping: 16, stiffness: 75, mass: 0.95 },
  });

  const ringRot1 = frame * 0.18;
  const ringRot2 = -(frame * 0.24);
  const horizonGlow = 0.72 + 0.28 * Math.sin(frame * 0.04) + rms * 0.22;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={3.2}>
      {/* Warm Bronze & Peace Horizon Glow */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 410,
            width: 800,
            height: 800,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(230, 201, 168, ${0.2 * horizonGlow}) 0%, rgba(167, 227, 206, ${0.08 * salamGlow}) 46%, rgba(20, 17, 15, 0) 74%)`,
          }}
        />
      </AbsoluteFill>

      <ParticleField color={BRAND_THEME.colors.accentGold} count={18} speed={0.75} seedOffset={4} />

      {/* Upper Floating Sacred Emblem: Astrolabe Rings, Peace Light & Crescent Horizon */}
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
          scale: `${1.14 + rms * 0.02}`,
        }}
      >
        <svg width="460" height="390" viewBox="0 0 460 390">
          <defs>
            <radialGradient id="h4-peace" cx="50%" cy="52%" r="50%">
              <stop offset="0%" stopColor={BRAND_THEME.colors.accentGold} stopOpacity="0.28" />
              <stop offset="65%" stopColor={BRAND_THEME.colors.primary} stopOpacity="0.06" />
              <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="h4-beam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE7A3" stopOpacity={0.34 * salamGlow} />
              <stop offset="100%" stopColor="#A7E3CE" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="230" cy="195" r="172" fill="url(#h4-peace)" />

          {/* Greeting Light Rays ("فقالوا سلاما") */}
          <polygon points="188,24 272,24 316,286 144,286" fill="url(#h4-beam)" />

          {/* Outer Rotating Astrolabe Ring */}
          <g transform={`rotate(${ringRot1} 230 195)`}>
            <circle
              cx="230"
              cy="195"
              r="146"
              fill="none"
              stroke="rgba(230, 201, 168, 0.36)"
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

          {/* Crescent & Luminous Star Emblem */}
          <g
            transform={`translate(230 182) scale(${interpolate(reveal, [0, 1], [0.85, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })})`}
          >
            <path
              d="M14 -48 A52 52 0 1 0 52 30 A40 40 0 1 1 14 -48 Z"
              fill={BRAND_THEME.colors.accentGold}
              opacity="0.92"
            />
            <circle cx="32" cy="-22" r={5 + rms * 2} fill="#FFE7A3" />
          </g>

          {/* Tranquil Dusk Horizon Line */}
          <line
            x1="118"
            y1="286"
            x2="342"
            y2="286"
            stroke="rgba(230, 201, 168, 0.48)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <AyahStage phrase={phrase} />
    </CameraRig>
  );
};
