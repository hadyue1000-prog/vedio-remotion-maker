import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export interface ParticleFieldProps {
  color?: string;
  count?: number;
  speed?: number;
  driftDirection?: 'up' | 'down';
  seedOffset?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  color = '#E6C9A8',
  count = 16,
  speed = 1,
  driftDirection = 'up',
  seedOffset = 0,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: count }, (_, i) => {
        const s = i + 1 + seedOffset * 17;
        const baseX = ((s * 137.5) % 92) + 4;
        const baseY = ((s * 73.1) % 86) + 7;
        const size = 3 + (s % 4) * 1.5;
        const phase = s * 0.7;
        const cycle = (frame * 0.14 * speed + s * 29) % 240;
        const offset = driftDirection === 'up' ? -cycle * 0.55 : cycle * 0.55;
        const swayX = Math.sin(frame * 0.025 + phase) * 18;
        const alpha =
          interpolate(cycle, [0, 35, 200, 240], [0, 0.55, 0.45, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }) *
          (0.65 + 0.35 * Math.sin(frame * 0.05 + phase));

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${baseX}%`,
              top: `${baseY}%`,
              width: size,
              height: size,
              borderRadius: '50%',
              backgroundColor: color,
              opacity: alpha,
              translate: `${swayX}px ${offset}px`,
              boxShadow: `0 0 ${size * 3}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
