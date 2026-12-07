import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export interface ParticleFieldProps {
  color?: string;
  secondaryColor?: string;
  count?: number;
  speed?: number;
  seedOffset?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  color = '#E6C9A8',
  secondaryColor = '#BA855E',
  count = 28,
  speed = 1,
  seedOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const f60 = (frame / Math.max(1, fps)) * 60;

  const particles = Array.from({ length: count }, (_, i) => {
    const seed = i * 31.7 + seedOffset * 13.3;
    const xBase = ((Math.sin(seed * 1.13) + 1) * 0.5) * (width - 80) + 40;
    const yBase = ((Math.cos(seed * 0.89) + 1) * 0.5) * (height - 160) + 80;
    const size = 2.5 + ((Math.sin(seed * 2.1) + 1) * 0.5) * 6.5;
    const driftSpeed = (0.38 + (i % 6) * 0.14) * speed;

    const y =
      ((yBase - f60 * driftSpeed + height) % (height + 120)) - 60;
    const x = xBase + Math.sin(f60 * 0.025 + seed) * 26;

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

    return {
      x,
      y,
      size,
      opacity: twinkle * edgeFade * (i % 3 === 0 ? 0.85 : 0.52),
      fill: i % 4 === 0 ? secondaryColor : color,
      isStar: i % 7 === 0,
    };
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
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
            fill={p.fill}
            opacity={p.opacity}
          />
        )
      )}
    </svg>
  );
};
