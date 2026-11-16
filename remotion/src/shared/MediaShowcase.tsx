import React from 'react';
import {
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BRAND_THEME } from './brandTheme';

export interface MediaShowcaseProps {
  src?: string;
  alt?: string;
  caption?: string;
  delay?: number;
  width?: number | string;
  height?: number | string;
  kenBurnsFrom?: number;
  kenBurnsTo?: number;
  tiltX?: number;
  tiltY?: number;
  playSfx?: boolean;
  sfxVolume?: number;
  fallbackVisual?: React.ReactNode;
  style?: React.CSSProperties;
}

export const MediaShowcase: React.FC<MediaShowcaseProps> = ({
  src,
  alt = BRAND_THEME.brandName,
  caption,
  delay = 0,
  width = '100%',
  height = 500,
  kenBurnsFrom = 1.0,
  kenBurnsTo = 1.08,
  tiltX = 2.0,
  tiltY = -2.8,
  playSfx = true,
  sfxVolume = 0.24,
  fallbackVisual,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);
  const entrance = spring({
    frame: localFrame,
    fps,
    config: BRAND_THEME.physics.defaultSpring,
  });

  const mediaScale = interpolate(
    frame,
    [delay, Math.max(delay + 10, durationInFrames)],
    [kenBurnsFrom, kenBurnsTo],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const entryY = interpolate(entrance, [0, 1], [56, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entryOpacity = interpolate(entrance, [0, 0.3, 1], [0, 0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const driftTiltX = tiltX + Math.sin(frame * 0.03) * 0.9;
  const driftTiltY = tiltY + Math.cos(frame * 0.025) * 1.1;
  const sheenPos = interpolate(
    localFrame,
    [4, 46],
    [-120, 140],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const ringDash = -(frame * 0.8);

  return (
    <div
      style={{
        width,
        perspective: 1200,
        opacity: entryOpacity,
        transform: `translate3d(0px, ${entryY}px, 0px)`,
        ...style,
      }}
    >
      {playSfx && (
        <Sequence from={Math.max(0, Math.round(delay))} durationInFrames={26}>
          <Audio src={BRAND_THEME.assets.sfx.whoosh} volume={sfxVolume} />
        </Sequence>
      )}
      <div
        style={{
          position: 'relative',
          padding: 2,
          borderRadius: 28,
          background:
            'linear-gradient(140deg, rgba(230, 201, 168, 0.52) 0%, rgba(186, 133, 94, 0.34) 48%, rgba(186, 133, 94, 0.12) 100%)',
          boxShadow:
            '0 34px 80px rgba(0, 0, 0, 0.68), 0 12px 32px rgba(186, 133, 94, 0.16)',
          transform: `rotateX(${driftTiltX}deg) rotateY(${driftTiltY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          style={{
            position: 'relative',
            height,
            borderRadius: 26,
            overflow: 'hidden',
            backgroundColor: BRAND_THEME.colors.surfaceDark,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {src ? (
            <Img
              src={src}
              alt={alt}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${mediaScale})`,
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${mediaScale})`,
                background:
                  'radial-gradient(circle at 50% 42%, rgba(186, 133, 94, 0.2) 0%, rgba(31, 26, 22, 0.96) 72%)',
              }}
            >
              {fallbackVisual ?? (
                <svg width="260" height="260" viewBox="0 0 260 260">
                  <circle
                    cx="130"
                    cy="130"
                    r="102"
                    fill="none"
                    stroke="rgba(186,133,94,0.35)"
                    strokeWidth="2"
                    strokeDasharray="12 10"
                    strokeDashoffset={ringDash}
                  />
                  <path
                    d="M130 34 C92 66 64 102 64 156 L64 214 L196 214 L196 156 C196 102 168 66 130 34 Z"
                    fill="none"
                    stroke={BRAND_THEME.colors.primary}
                    strokeWidth="3.5"
                  />
                  <path
                    d="M130 62 C104 86 86 112 86 154 L86 214 L174 214 L174 154 C174 112 156 86 130 62 Z"
                    fill="rgba(230, 201, 168, 0.08)"
                    stroke={BRAND_THEME.colors.accentGold}
                    strokeWidth="1.5"
                  />
                </svg>
              )}
            </div>
          )}

          {/* Moving Champagne Gold optical sweep */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              transform: `translateX(${sheenPos}%) skewX(-18deg)`,
              background:
                'linear-gradient(90deg, rgba(230,201,168,0) 0%, rgba(230,201,168,0.16) 50%, rgba(230,201,168,0) 100%)',
            }}
          />

          {caption && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                padding: '28px 28px 20px',
                background:
                  'linear-gradient(180deg, rgba(20,17,15,0) 0%, rgba(20,17,15,0.88) 100%)',
                color: BRAND_THEME.colors.accentGold,
                fontFamily: BRAND_THEME.fonts.bodyFont,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1.7,
              }}
            >
              {caption}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
