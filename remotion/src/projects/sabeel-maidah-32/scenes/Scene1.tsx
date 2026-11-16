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
  const rms = getVoiceRmsAtTime(phrase.sceneStartSec + frame / fps);

  const archDraw = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 82, mass: 1 },
  });
  const archOffset = interpolate(archDraw, [0, 1], [900, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const innerDash = -(frame * 0.7);
  const emblemPulse = 1 + rms * 0.04 + Math.sin(frame * 0.04) * 0.015;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={0.2}>
      {/* Warm bronze-champagne atmospheric halo behind upper emblem */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 410,
            width: 720,
            height: 720,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(230, 201, 168, ${0.18 + rms * 0.12}) 0%, rgba(186, 133, 94, 0.10) 42%, rgba(20, 17, 15, 0) 72%)`,
          }}
        />
      </AbsoluteFill>

      <ParticleField color={BRAND_THEME.colors.accentGold} count={18} speed={0.9} seedOffset={1} />

      {/* Upper Visual Motif: Sacred Mihrab Arch & Inscribed Scroll */}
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
          scale: `${emblemPulse * 1.14}`,
        }}
      >
        <svg width="460" height="390" viewBox="0 0 460 390">
          <defs>
            <radialGradient id="s1-glow" cx="50%" cy="48%" r="52%">
              <stop offset="0%" stopColor={BRAND_THEME.colors.accentGold} stopOpacity="0.28" />
              <stop offset="65%" stopColor={BRAND_THEME.colors.primary} stopOpacity="0.06" />
              <stop offset="100%" stopColor={BRAND_THEME.colors.backgroundDark} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="230" cy="195" r="175" fill="url(#s1-glow)" />

          {/* Pointed Islamic Arch */}
          <path
            pathLength={900}
            d="M230 28 C165 82 108 142 108 228 L108 352 L352 352 L352 228 C352 142 295 82 230 28 Z"
            fill="rgba(31, 26, 22, 0.56)"
            stroke={BRAND_THEME.colors.primary}
            strokeWidth="2.5"
            strokeDasharray="900"
            strokeDashoffset={archOffset}
          />
          <path
            d="M230 56 C178 102 134 152 134 226 L134 330 L326 330 L326 226 C326 152 282 102 230 56 Z"
            fill="none"
            stroke="rgba(230, 201, 168, 0.35)"
            strokeWidth="1.4"
            strokeDasharray="10 8"
            strokeDashoffset={innerDash}
          />

          {/* Central Open Sacred Book / Decree Geometry */}
          <g
            transform="translate(230 212)"
            opacity={interpolate(frame, [12, 42], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          >
            <path
              d="M-64 -26 C-34 -34 -12 -26 0 -14 C12 -26 34 -34 64 -26 L64 38 C34 30 12 38 0 50 C-12 38 -34 30 -64 38 Z"
              fill="rgba(230, 201, 168, 0.08)"
              stroke={BRAND_THEME.colors.accentGold}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line
              x1="0"
              y1="-14"
              x2="0"
              y2="50"
              stroke={BRAND_THEME.colors.primary}
              strokeWidth="2"
            />
            <line x1="-46" y1="-4" x2="-14" y2="-1" stroke="rgba(230,201,168,0.55)" strokeWidth="2" strokeLinecap="round" />
            <line x1="-46" y1="12" x2="-14" y2="15" stroke="rgba(230,201,168,0.45)" strokeWidth="2" strokeLinecap="round" />
            <line x1="14" y1="-1" x2="46" y2="-4" stroke="rgba(230,201,168,0.55)" strokeWidth="2" strokeLinecap="round" />
            <line x1="14" y1="15" x2="46" y2="12" stroke="rgba(230,201,168,0.45)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="0" cy="-64" r="7" fill={BRAND_THEME.colors.accentGold} />
          </g>
        </svg>
      </div>

      <AyahStage phrase={phrase} />
    </CameraRig>
  );
};
