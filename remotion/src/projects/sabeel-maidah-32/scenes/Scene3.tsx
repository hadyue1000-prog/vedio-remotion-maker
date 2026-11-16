import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig } from '../../../shared';
import { AyahStage } from '../components/AyahStage';
import { ParticleField } from '../components/ParticleField';
import { PHRASES, getVoiceRmsAtTime } from '../config';

const NODE_COUNT = 12;

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[3];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const enter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 90, mass: 0.9 },
  });

  // Ripple expands across all nodes when "الناس جميعا" arrives (~24.1s)
  const rippleProgress = interpolate(globalSec, [22.8, 26.8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rippleRadius = interpolate(rippleProgress, [0, 1], [16, 165], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const slowSpin = frame * 0.12;

  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
    const angle = (i / NODE_COUNT) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 132 : 88;
    return {
      x: 230 + Math.cos(angle) * r,
      y: 195 + Math.sin(angle) * r,
    };
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.065} driftPhaseOffset={1.8}>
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
            background: `radial-gradient(circle, rgba(217, 108, 72, ${0.2 + rms * 0.12}) 0%, rgba(140, 48, 32, 0.1) 46%, rgba(20, 17, 15, 0) 74%)`,
          }}
        />
      </AbsoluteFill>

      <ParticleField color="#F2B89A" count={14} speed={0.65} seedOffset={3} />

      {/* Upper Visual Motif: Interconnected Humanity Constellation */}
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
          opacity: enter,
          scale: '1.14',
        }}
      >
        <svg width="460" height="390" viewBox="0 0 460 390">
          <defs>
            <radialGradient id="s3-net" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E66C4E" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="230" cy="195" r="170" fill="url(#s3-net)" />

          {/* Expanding shockwave ring representing one soul affecting all humanity */}
          <circle
            cx="230"
            cy="195"
            r={rippleRadius}
            fill="none"
            stroke="#F2B89A"
            strokeWidth="2.5"
            opacity={interpolate(rippleProgress, [0, 0.25, 1], [0.15, 0.75, 0.2], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          />

          <g transform={`rotate(${slowSpin} 230 195)`}>
            {/* Spoke & ring connections */}
            {nodes.map((n, i) => {
              const next = nodes[(i + 1) % nodes.length];
              return (
                <g key={i}>
                  <line
                    x1="230"
                    y1="195"
                    x2={n.x}
                    y2={n.y}
                    stroke="rgba(242, 184, 154, 0.34)"
                    strokeWidth="1.6"
                  />
                  <line
                    x1={n.x}
                    y1={n.y}
                    x2={next.x}
                    y2={next.y}
                    stroke="rgba(186, 133, 94, 0.28)"
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}

            {/* Outer Humanity Nodes */}
            {nodes.map((n, i) => {
              const dist = Math.hypot(n.x - 230, n.y - 195);
              const lit = rippleRadius >= dist - 14 ? 1 : 0.45;
              return (
                <circle
                  key={i}
                  cx={n.x}
                  cy={n.y}
                  r={6 + lit * 2}
                  fill={lit > 0.7 ? '#F2B89A' : '#BA855E'}
                  opacity={lit}
                />
              );
            })}
          </g>

          {/* Central Single-Soul Node */}
          <circle cx="230" cy="195" r={16 + rms * 5} fill="rgba(242, 184, 154, 0.22)" stroke="#F2B89A" strokeWidth="2.5" />
          <circle cx="230" cy="195" r="7" fill="#FFE7A3" />
        </svg>
      </div>

      <AyahStage phrase={phrase} />
    </CameraRig>
  );
};
