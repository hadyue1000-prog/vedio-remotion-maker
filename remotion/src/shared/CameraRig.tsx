import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BRAND_THEME } from './brandTheme';

export interface CameraRigProps {
  children: React.ReactNode;
  theme?: 'dark' | 'light';
  zoomFrom?: number;
  zoomTo?: number;
  tiltStrength?: number;
  showGrid?: boolean;
  showWatermark?: boolean;
  driftPhaseOffset?: number;
  style?: React.CSSProperties;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  theme = 'dark',
  zoomFrom = 1.0,
  zoomTo = 1.05,
  tiltStrength = 1.0,
  showGrid = true,
  showWatermark = false,
  driftPhaseOffset = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();

  const safeDuration = Math.max(2, durationInFrames);
  const scale = interpolate(frame, [0, safeDuration], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Gentle organic 3D perspective camera drift so canvas stays continuously alive
  const t = frame * 0.024 + driftPhaseOffset;
  const rotateX = Math.sin(t) * 1.15 * tiltStrength;
  const rotateY = Math.cos(t * 0.78) * 1.35 * tiltStrength;
  const panX = Math.sin(t * 0.65) * 7 * tiltStrength;
  const panY = Math.cos(t * 0.55) * 5 * tiltStrength;

  // Breathing ambient glow modulation
  const glowPulse = 0.5 + 0.5 * Math.sin(frame * 0.045 + driftPhaseOffset);
  const glowScale = 0.94 + glowPulse * 0.14;
  const dashOffset = -(frame * 0.75);

  const isDark = theme === 'dark';
  const baseBg = isDark
    ? BRAND_THEME.colors.backgroundDark
    : BRAND_THEME.colors.backgroundLight;
  const textColor = isDark
    ? BRAND_THEME.colors.textPrimaryDark
    : BRAND_THEME.colors.textPrimaryLight;
  const gridStroke = isDark ? 'rgba(186, 133, 94, 0.14)' : 'rgba(186, 133, 94, 0.18)';
  const accentStroke = isDark ? 'rgba(230, 201, 168, 0.16)' : 'rgba(186, 133, 94, 0.22)';

  return (
    <AbsoluteFill
      dir={BRAND_THEME.direction}
      lang={BRAND_THEME.lang}
      style={{
        backgroundColor: baseBg,
        color: textColor,
        fontFamily: BRAND_THEME.fonts.bodyFont,
        overflow: 'hidden',
        perspective: 1200,
        ...style,
      }}
    >
      {/* Google Fonts stylesheet (no heavy @remotion/google-fonts package) */}
      <link rel="stylesheet" href={BRAND_THEME.fonts.googleFontsUrl} />

      {/* Breathing ambient bronze / champagne radial glow */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '38%',
            width: Math.max(width, height) * 0.95,
            height: Math.max(width, height) * 0.95,
            transform: `translate(-50%, -50%) scale(${glowScale})`,
            borderRadius: '50%',
            background: isDark
              ? `radial-gradient(circle, rgba(230, 201, 168, ${0.14 + glowPulse * 0.08}) 0%, rgba(186, 133, 94, ${0.11 + glowPulse * 0.06}) 35%, rgba(20, 17, 15, 0) 70%)`
              : `radial-gradient(circle, rgba(230, 201, 168, ${0.32 + glowPulse * 0.1}) 0%, rgba(186, 133, 94, ${0.12 + glowPulse * 0.05}) 42%, rgba(246, 241, 234, 0) 72%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '-14%',
            bottom: '-18%',
            width: width * 0.72,
            height: width * 0.72,
            borderRadius: '50%',
            background: isDark
              ? `radial-gradient(circle, rgba(186, 133, 94, ${0.09 + glowPulse * 0.04}) 0%, rgba(20, 17, 15, 0) 68%)`
              : `radial-gradient(circle, rgba(186, 133, 94, ${0.1 + glowPulse * 0.04}) 0%, rgba(246, 241, 234, 0) 68%)`,
          }}
        />
      </AbsoluteFill>

      {/* Subtle living Islamic geometric SVG pattern grid */}
      {showGrid && (
        <AbsoluteFill style={{ pointerEvents: 'none', opacity: isDark ? 0.75 : 0.65 }}>
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            style={{ width: '100%', height: '100%' }}
          >
            <defs>
              <pattern
                id={`sabeel-geom-${theme}`}
                width="160"
                height="160"
                patternUnits="userSpaceOnUse"
                patternTransform={`translate(${(frame * 0.22) % 160} ${(frame * 0.14) % 160})`}
              >
                {/* Octagonal Islamic lattice tile */}
                <path
                  d="M80 8 L152 80 L80 152 L8 80 Z"
                  fill="none"
                  stroke={gridStroke}
                  strokeWidth="1"
                  strokeDasharray="10 8"
                  strokeDashoffset={dashOffset}
                />
                <rect
                  x="30"
                  y="30"
                  width="100"
                  height="100"
                  fill="none"
                  stroke={accentStroke}
                  strokeWidth="0.9"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="18"
                  fill="none"
                  stroke={accentStroke}
                  strokeWidth="0.9"
                />
              </pattern>
            </defs>
            <rect width={width} height={height} fill={`url(#sabeel-geom-${theme})`} />
          </svg>
        </AbsoluteFill>
      )}

      {/* Living 3D perspective stage */}
      <AbsoluteFill
        style={{
          transformStyle: 'preserve-3d',
          transform: `translate3d(${panX}px, ${panY}px, 0px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Atmospheric vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: isDark
            ? 'radial-gradient(ellipse at center, rgba(20,17,15,0) 58%, rgba(10,8,7,0.62) 100%)'
            : 'radial-gradient(ellipse at center, rgba(246,241,234,0) 64%, rgba(186,133,94,0.12) 100%)',
        }}
      />

      {/* Subtle optional corner channel watermark */}
      {showWatermark && (
        <div
          style={{
            position: 'absolute',
            top: 44,
            left: 48,
            opacity: 0.56,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            pointerEvents: 'none',
          }}
        >
          <Img
            src={BRAND_THEME.assets.logoPath}
            style={{
              height: 62,
              width: 'auto',
              objectFit: 'contain',
              filter: isDark
                ? 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.55))'
                : 'drop-shadow(0 4px 10px rgba(20, 17, 15, 0.25))',
            }}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
