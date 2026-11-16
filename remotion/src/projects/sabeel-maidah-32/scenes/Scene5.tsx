import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { AyahStage } from '../components/AyahStage';
import { ParticleField } from '../components/ParticleField';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[5];
  const rms = getVoiceRmsAtTime(phrase.sceneStartSec + frame / fps);

  const reveal = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 88, mass: 0.9 },
  });

  const beamPulse = 0.55 + 0.35 * Math.sin(frame * 0.05) + rms * 0.2;
  const dashPhase = -(frame * 0.95);

  return (
    <CameraRig theme="dark" zoomFrom={1.01} zoomTo={1.06} driftPhaseOffset={3.2}>
      {/* Descending Celestial Amber Gold Light Aura */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 390,
            width: 800,
            height: 800,
            translate: '-50% -50%',
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(247, 215, 168, ${0.22 + rms * 0.12}) 0%, rgba(186, 133, 94, 0.11) 44%, rgba(20, 17, 15, 0) 72%)`,
          }}
        />
      </AbsoluteFill>

      <ParticleField color="#F7D7A8" count={18} speed={0.85} driftDirection="down" seedOffset={5} />

      {/* Upper Visual Motif: Volumetric Revelation Rays Through Islamic Arch */}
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
            <linearGradient id="s5-beam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE7A3" stopOpacity={0.48 * beamPulse} />
              <stop offset="100%" stopColor={BRAND_THEME.colors.primary} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Diagonal Light Beams */}
          <polygon points="205,24 255,24 348,350 112,350" fill="url(#s5-beam)" />
          <polygon points="222,24 238,24 286,350 174,350" fill="url(#s5-beam)" opacity="0.65" />

          {/* Pointed Islamic Portal Frame */}
          <path
            d="M230 34 C168 88 122 146 122 224 L122 346 L338 346 L338 224 C338 146 292 88 230 34 Z"
            fill="none"
            stroke="#F7D7A8"
            strokeWidth="2.4"
          />
          <path
            d="M230 62 C182 106 146 154 146 222 L146 326 L314 326 L314 222 C314 154 278 106 230 62 Z"
            fill="none"
            stroke="rgba(247, 215, 168, 0.42)"
            strokeWidth="1.5"
            strokeDasharray="12 8"
            strokeDashoffset={dashPhase}
          />

          {/* Three Luminous Stars of Guidance ("بالبينات") */}
          {[
            { x: 230, y: 148, r: 8 },
            { x: 184, y: 196, r: 5.5 },
            { x: 276, y: 196, r: 5.5 },
          ].map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={pt.r * 2.4}
                fill="rgba(255, 231, 163, 0.22)"
                opacity={interpolate(
                  Math.sin(frame * 0.06 + idx * 1.4),
                  [-1, 1],
                  [0.45, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                )}
              />
              <circle cx={pt.x} cy={pt.y} r={pt.r} fill="#FFE7A3" />
            </g>
          ))}
        </svg>
      </div>

      <AyahStage phrase={phrase} />
    </CameraRig>
  );
};
