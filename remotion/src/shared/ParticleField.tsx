import React, { useId } from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Euclidean modulo coordinate wrap — always returns a value inside `[-offset, span - offset)`.
 * Fixes JS negative `%` behavior where drifting particles disappeared permanently in long/fast scenes.
 */
export function wrapParticleCoord(value: number, span: number, offset = 0): number {
  if (span <= 0) return -offset;
  return ((((value % span) + span) % span) - offset);
}

export interface ParticleFieldProps {
  color?: string;
  secondaryColor?: string;
  count?: number;
  speed?: number;
  seedOffset?: number;
  /** Optional horizontal camera parallax offset in pixels (v10 depth coupling) */
  parallaxX?: number;
  /** Optional vertical camera parallax offset in pixels (v10 depth coupling) */
  parallaxY?: number;
  /** Optional scale multiplier coupled to camera zoom (default `1`) */
  depthScale?: number;
  /** Optional soft feathered radial bokeh orbs (zero CSS blur overhead!) */
  softBokeh?: boolean;
  /** Global opacity multiplier (default `1`) */
  opacityMultiplier?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  color = '#E6C9A8',
  secondaryColor = '#BA855E',
  count = 28,
  speed = 1,
  seedOffset = 0,
  parallaxX = 0,
  parallaxY = 0,
  depthScale = 1,
  softBokeh = false,
  opacityMultiplier = 1,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const rawUid = useId().replace(/[^a-zA-Z0-9]/g, '');

  if (count <= 0 || opacityMultiplier <= 0.005) return null;

  const f60 = (frame / Math.max(1, fps)) * 60;
  const spanY = height + 120;
  const spanX = width + 120;

  const particles = Array.from({ length: count }, (_, i) => {
    const seed = i * 31.7 + seedOffset * 13.3;
    const xBase = ((Math.sin(seed * 1.13) + 1) * 0.5) * (width - 80) + 40;
    const yBase = ((Math.cos(seed * 0.89) + 1) * 0.5) * (height - 160) + 80;
    const baseSize = 2.5 + ((Math.sin(seed * 2.1) + 1) * 0.5) * 6.5;
    const size = softBokeh ? baseSize * 2.4 : baseSize;
    const driftSpeed = (0.38 + (i % 6) * 0.14) * speed;

    // Positive-only Euclidean wrap prevents particles from vanishing off-screen on long scenes
    const y = wrapParticleCoord(yBase - f60 * driftSpeed + parallaxY + 60, spanY, 60);
    const x = wrapParticleCoord(
      xBase + Math.sin(f60 * 0.025 + seed) * 26 + parallaxX + 60,
      spanX,
      60
    );

    const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(f60 * 0.065 + seed));
    const edgeFade =
      interpolate(y, [-40, 140], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }) *
      interpolate(y, [height - 260, height - 40], [1, 0.25], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

    const isSecondary = i % 4 === 0;
    return {
      x,
      y,
      size,
      opacity:
        twinkle *
        edgeFade *
        (i % 3 === 0 ? 0.85 : 0.52) *
        (softBokeh ? 0.42 : 1) *
        opacityMultiplier,
      fill: isSecondary ? secondaryColor : color,
      isSecondary,
      isStar: !softBokeh && i % 7 === 0,
    };
  });

  const primaryGradId = `pf-p-${rawUid}`;
  const secondaryGradId = `pf-s-${rawUid}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        transform: Math.abs(depthScale - 1) > 0.0005 ? `scale(${depthScale.toFixed(4)})` : undefined,
        transformOrigin: '50% 50%',
      }}
    >
      {softBokeh && (
        <defs>
          <radialGradient id={primaryGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="0.9" />
            <stop offset="48%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={secondaryGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={secondaryColor} stopOpacity="0.85" />
            <stop offset="50%" stopColor={secondaryColor} stopOpacity="0.3" />
            <stop offset="100%" stopColor={secondaryColor} stopOpacity="0" />
          </radialGradient>
        </defs>
      )}
      {particles.map((p, idx) =>
        p.isStar ? (
          <path
            key={idx}
            d={`M ${p.x} ${p.y - p.size * 1.6} L ${p.x + p.size * 0.38} ${p.y - p.size * 0.38} L ${p.x + p.size * 1.6} ${p.y} L ${p.x + p.size * 0.38} ${p.y + p.size * 0.38} L ${p.x} ${p.y + p.size * 1.6} L ${p.x - p.size * 0.38} ${p.y + p.size * 0.38} L ${p.x - p.size * 1.6} ${p.y} L ${p.x - p.size * 0.38} ${p.y - p.size * 0.38} Z`}
            fill={p.fill}
            opacity={p.opacity}
          />
        ) : (
          <circle
            key={idx}
            cx={p.x}
            cy={p.y}
            r={p.size}
            fill={softBokeh ? `url(#${p.isSecondary ? secondaryGradId : primaryGradId})` : p.fill}
            opacity={p.opacity}
          />
        )
      )}
    </svg>
  );
};
