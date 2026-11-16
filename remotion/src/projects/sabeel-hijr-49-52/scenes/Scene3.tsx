import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { AyahStage } from '../components/AyahStage';
import { ParticleField } from '../components/ParticleField';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[3];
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
  const dashPhase = -(frame * 0.9);
  const beamPulse = 0.58 + 0.32 * Math.sin(frame * 0.05) + rms * 0.2;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.06} driftPhaseOffset={2.2}>
      {/* Warm Sanctuary Hospitality Light Aura */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 400,
            width: 800,
            height: 800,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(247, 215, 168, ${0.22 + rms * 0.12}) 0%, rgba(186, 133, 94, 0.11) 44%, rgba(20, 17, 15, 0) 72%)`,
          }}
        />
      </AbsoluteFill>

      <ParticleField color="#F7D7A8" count={18} speed={0.85} driftDirection="down" seedOffset={3} />

      {/* Upper Floating Sacred Emblem: Illuminated Mihrab Portal & Sanctuary Lantern with Three Celestial Lights */}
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
          opacity: archDraw,
          scale: `${1.14 + rms * 0.03}`,
        }}
      >
        <svg width="460" height="390" viewBox="0 0 460 390">
          <defs>
            <linearGradient id="h3-beam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE7A3" stopOpacity={0.44 * beamPulse} />
              <stop offset="100%" stopColor={BRAND_THEME.colors.primary} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Descending Golden Hospitality Rays cleanly inside Arch */}
          <polygon points="230,34 342,344 118,344" fill="url(#h3-beam)" />

          {/* Pointed Islamic Arch Drawing In */}
          <path
            pathLength={900}
            d="M230 30 C166 84 114 144 114 226 L114 348 L346 348 L346 226 C346 144 294 84 230 30 Z"
            fill="rgba(31, 26, 22, 0.56)"
            stroke="#F7D7A8"
            strokeWidth="2.5"
            strokeDasharray="900"
            strokeDashoffset={archOffset}
          />
          <path
            d="M230 58 C180 104 138 152 138 224 L138 326 L322 326 L322 224 C322 152 280 104 230 58 Z"
            fill="none"
            stroke="rgba(247, 215, 168, 0.42)"
            strokeWidth="1.5"
            strokeDasharray="12 8"
            strokeDashoffset={dashPhase}
          />

          {/* Three Luminous Celestial Stars (Honored Guests of Ibrahim) */}
          {[
            { x: 230, y: 122, r: 7.5 },
            { x: 180, y: 162, r: 5.5 },
            { x: 280, y: 162, r: 5.5 },
          ].map((pt, idx) => {
            const twinkle = 0.55 + 0.45 * Math.sin(frame * 0.07 + idx * 1.4);
            return (
              <g key={idx}>
                <circle cx={pt.x} cy={pt.y} r={pt.r * 2.5} fill="rgba(255, 231, 163, 0.2)" opacity={twinkle} />
                <circle cx={pt.x} cy={pt.y} r={pt.r} fill="#FFE7A3" opacity={0.8 + twinkle * 0.2} />
              </g>
            );
          })}

          {/* Warm Sanctuary Lantern Beneath Stars */}
          <g transform="translate(230 245)">
            <line x1="0" y1="-50" x2="0" y2="-22" stroke="#E6C9A8" strokeWidth="2" />
            <path d="M-22 -22 L22 -22 L30 16 L0 36 L-30 16 Z" fill="rgba(255, 231, 163, 0.16)" stroke="#FFE7A3" strokeWidth="2.2" />
            <circle cx="0" cy="4" r={7 + rms * 4} fill="#FFE7A3" opacity="0.92" />
          </g>
        </svg>
      </div>

      <AyahStage phrase={phrase} />
    </CameraRig>
  );
};
