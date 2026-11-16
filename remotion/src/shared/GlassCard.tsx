import React from 'react';
import {
  Audio,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BRAND_THEME } from './brandTheme';

export interface GlassCardProps {
  children: React.ReactNode;
  delay?: number;
  padding?: number | string;
  borderRadius?: number;
  variant?: 'dark' | 'light';
  tiltY?: number;
  playSfx?: boolean;
  sfxVolume?: number;
  style?: React.CSSProperties;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  delay = 0,
  padding = '34px 40px',
  borderRadius = 26,
  variant = 'dark',
  tiltY = 0,
  playSfx = true,
  sfxVolume = 0.26,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);
  const entrance = spring({
    frame: localFrame,
    fps,
    config: BRAND_THEME.physics.defaultSpring,
  });

  const translateY = interpolate(entrance, [0, 1], [44, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(entrance, [0, 1], [0.94, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entryRotateX = interpolate(entrance, [0, 1], [7, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(entrance, [0, 0.35, 1], [0, 0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous living shimmer & glow breath after card settles
  const breath = 0.5 + 0.5 * Math.sin(frame * 0.06 + delay * 0.25);
  const hoverFloat = Math.sin(frame * 0.035 + delay * 0.4) * 3.5;

  const isDark = variant === 'dark';
  const surfaceBg = isDark
    ? 'linear-gradient(155deg, rgba(39, 32, 27, 0.94) 0%, rgba(25, 20, 17, 0.96) 100%)'
    : 'linear-gradient(155deg, rgba(255, 252, 247, 0.94) 0%, rgba(242, 234, 224, 0.96) 100%)';

  const borderGradient = isDark
    ? `linear-gradient(${130 + breath * 35}deg, rgba(230, 201, 168, ${0.42 + breath * 0.18}) 0%, rgba(186, 133, 94, 0.28) 52%, rgba(230, 201, 168, 0.1) 100%)`
    : `linear-gradient(${130 + breath * 35}deg, rgba(186, 133, 94, ${0.45 + breath * 0.2}) 0%, rgba(230, 201, 168, 0.35) 55%, rgba(186, 133, 94, 0.15) 100%)`;

  const shadow = isDark
    ? `0 28px 64px rgba(0, 0, 0, 0.62), 0 8px 24px rgba(186, 133, 94, ${0.09 + breath * 0.07}), inset 0 1px 0 rgba(230, 201, 168, 0.16)`
    : `0 24px 54px rgba(20, 17, 15, 0.12), 0 6px 20px rgba(186, 133, 94, ${0.12 + breath * 0.06}), inset 0 1px 0 rgba(255, 255, 255, 0.75)`;

  return (
    <div
      style={{
        position: 'relative',
        borderRadius,
        padding: 1.5,
        background: borderGradient,
        boxShadow: shadow,
        opacity,
        transformStyle: 'preserve-3d',
        transform: `translate3d(0px, ${translateY + hoverFloat}px, 0px) rotateX(${entryRotateX}deg) rotateY(${tiltY}deg) scale(${scale})`,
        ...style,
      }}
    >
      {playSfx && (
        <Sequence from={Math.max(0, Math.round(delay))} durationInFrames={16}>
          <Audio src={BRAND_THEME.assets.sfx.pop} volume={sfxVolume} />
        </Sequence>
      )}
      <div
        style={{
          position: 'relative',
          borderRadius: borderRadius - 1.5,
          background: surfaceBg,
          padding,
          overflow: 'hidden',
        }}
      >
        {/* Subtle breathing top bronze highlight */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: `radial-gradient(circle at ${22 + breath * 14}% 0%, rgba(230, 201, 168, ${isDark ? 0.08 + breath * 0.05 : 0.16 + breath * 0.06}) 0%, rgba(186, 133, 94, 0) 60%)`,
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
      </div>
    </div>
  );
};
