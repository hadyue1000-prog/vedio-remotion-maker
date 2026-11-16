import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { AyahStage } from '../components/AyahStage';
import { ParticleField } from '../components/ParticleField';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[2];
  const rms = getVoiceRmsAtTime(phrase.sceneStartSec + frame / fps);

  const reveal = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 88, mass: 1 },
  });

  // Subtle balance beam sway settling gently over time
  const tiltDeg = Math.sin(frame * 0.032) * interpolate(frame, [0, 320], [5.5, 1.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ringOffset = -(frame * 0.85);

  return (
    <CameraRig theme="dark" zoomFrom={1.01} zoomTo={1.06} driftPhaseOffset={1.0}>
      {/* Solemn deep crimson-bronze ember backdrop */}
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
            background: `radial-gradient(circle, rgba(212, 86, 56, ${0.17 + rms * 0.11}) 0%, rgba(145, 58, 36, 0.10) 44%, rgba(20, 17, 15, 0) 72%)`,
          }}
        />
      </AbsoluteFill>

      <ParticleField color="#F3B08E" count={16} speed={0.75} seedOffset={2} />

      {/* Upper Visual Motif: Scales of Sacred Justice & Octagonal Seal */}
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
          scale: `${interpolate(reveal, [0, 1], [0.9, 1.14], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}`,
        }}
      >
        <svg width="460" height="390" viewBox="0 0 460 390">
          <defs>
            <radialGradient id="s2-ember" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E06D4B" stopOpacity="0.24" />
              <stop offset="65%" stopColor={BRAND_THEME.colors.primary} stopOpacity="0.06" />
              <stop offset="100%" stopColor={BRAND_THEME.colors.backgroundDark} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="230" cy="195" r="172" fill="url(#s2-ember)" />

          {/* Outer Octagonal Frame */}
          <circle
            cx="230"
            cy="195"
            r="148"
            fill="rgba(31, 22, 19, 0.55)"
            stroke="rgba(243, 176, 142, 0.36)"
            strokeWidth="2"
            strokeDasharray="14 10"
            strokeDashoffset={ringOffset}
          />
          <circle
            cx="230"
            cy="195"
            r="128"
            fill="none"
            stroke="rgba(186, 133, 94, 0.25)"
            strokeWidth="1.2"
          />

          {/* Central Justice Pillar */}
          <line x1="230" y1="108" x2="230" y2="278" stroke="#E6C9A8" strokeWidth="3" strokeLinecap="round" />
          <path d="M188 278 L272 278" stroke="#BA855E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="230" cy="116" r="8" fill="#F3B08E" />

          {/* Animated Tilting Balance Beam */}
          <g transform={`translate(230 132) rotate(${tiltDeg})`}>
            <line x1="-88" y1="0" x2="88" y2="0" stroke="#F3B08E" strokeWidth="3" strokeLinecap="round" />
            {/* Left Pan */}
            <line x1="-84" y1="0" x2="-104" y2="62" stroke="rgba(230,201,168,0.65)" strokeWidth="1.6" />
            <line x1="-84" y1="0" x2="-64" y2="62" stroke="rgba(230,201,168,0.65)" strokeWidth="1.6" />
            <path d="M-110 62 Q-84 82 -58 62 Z" fill="rgba(243, 176, 142, 0.25)" stroke="#F3B08E" strokeWidth="2" />
            {/* Right Pan */}
            <line x1="84" y1="0" x2="64" y2="62" stroke="rgba(230,201,168,0.65)" strokeWidth="1.6" />
            <line x1="84" y1="0" x2="104" y2="62" stroke="rgba(230,201,168,0.65)" strokeWidth="1.6" />
            <path d="M58 62 Q84 82 110 62 Z" fill="rgba(243, 176, 142, 0.25)" stroke="#F3B08E" strokeWidth="2" />
          </g>
        </svg>
      </div>

      <AyahStage phrase={phrase} />
    </CameraRig>
  );
};
