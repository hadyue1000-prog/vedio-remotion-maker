import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export interface ParticleFieldProps {
  color: string;
  count?: number;
  speed?: number;
  seedOffset?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  color,
  count = 20,
  speed = 1,
  seedOffset = 0,
}) => {
  const frame = useCurrentFrame();

  const particles = Array.from({ length: count }, (_, i) => {
    const idx = i + seedOffset * 17;
    const baseX = ((idx * 137.5) % 96) + 2;
    const baseY = ((idx * 73.1) % 92) + 4;
    const size = 2.5 + ((idx * 19) % 5);
    const phase = idx * 0.85;
    const driftY = ((frame * 0.28 * speed + idx * 45) % 108) - 4;
    const x = baseX + Math.sin(frame * 0.02 + phase) * 1.8;
    const y = (baseY + 100 - driftY) % 100;
    const pulse = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.05 + phase));

    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: `${x}%`,
          top: `${y}%`,
          width: size,
          height: size,
          borderRadius: '50%',
          backgroundColor: color,
          opacity: pulse * 0.55,
          boxShadow: `0 0 ${size * 3}px ${color}`,
        }}
      />
    );
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {particles}
    </AbsoluteFill>
  );
};
