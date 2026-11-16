import React from 'react';
import {
  Audio,
  Sequence,
  SpringConfig,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BRAND_THEME } from './brandTheme';

export interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  springConfig?: Partial<SpringConfig>;
  paddingY?: number;
  paddingX?: number;
  sfx?: 'none' | 'pop' | 'impact' | 'whoosh';
  sfxVolume?: number;
  style?: React.CSSProperties;
}

export const MaskedReveal: React.FC<MaskedRevealProps> = ({
  children,
  delay = 0,
  direction = 'up',
  distance = 52,
  springConfig,
  paddingY = BRAND_THEME.typographyRules.tashkeelSafePaddingY,
  paddingX = 8,
  sfx = 'none',
  sfxVolume = 0.26,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);
  const progress = spring({
    frame: localFrame,
    fps,
    config: {
      ...BRAND_THEME.physics.defaultSpring,
      ...springConfig,
    },
  });

  const tx =
    direction === 'left'
      ? interpolate(progress, [0, 1], [-distance, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : direction === 'right'
        ? interpolate(progress, [0, 1], [distance, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        : 0;

  const ty =
    direction === 'up'
      ? interpolate(progress, [0, 1], [distance, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : direction === 'down'
        ? interpolate(progress, [0, 1], [-distance, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        : 0;

  const opacity = interpolate(progress, [0, 0.35, 1], [0, 0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        overflow: 'hidden',
        paddingTop: paddingY,
        paddingBottom: paddingY,
        paddingLeft: paddingX,
        paddingRight: paddingX,
        marginTop: -paddingY * 0.5,
        marginBottom: -paddingY * 0.5,
        ...style,
      }}
    >
      {sfx !== 'none' && (
        <Sequence from={Math.max(0, Math.round(delay))} durationInFrames={40}>
          <Audio src={BRAND_THEME.assets.sfx[sfx]} volume={sfxVolume} />
        </Sequence>
      )}
      <div
        style={{
          transform: `translate3d(${tx}px, ${ty}px, 0px)`,
          opacity,
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </div>
    </div>
  );
};
