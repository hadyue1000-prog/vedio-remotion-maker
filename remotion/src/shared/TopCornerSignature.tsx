import React from 'react';
import { Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, STUDIO_DEFAULTS } from './brandTheme';

export interface TopCornerSignatureProps {
  outroStartFrame: number;
  /** Vertical offset from top (default 136 clears YouTube Shorts / Reels top UI safely) */
  top?: number;
  /** Clean small watermark opacity (default 0.72) */
  watermarkOpacity?: number;
  /** Optional subtle visual progress thread along top-left */
  showProgressThread?: boolean;
}

/**
 * Sabeel v8.0 Clean Top-Right Channel Watermark
 * - Placed strictly in Top-Right Safe Zone (`dir="rtl"`, `top=136`, `right=52`)
 * - Instant Frame-0 presence (zero slow fade-in from blank) with wide `overflow: 'visible'` glow bounds
 * - Fades out gracefully as the 1.0s SnappyStingOutro overlaps the final word
 */
export const TopCornerSignature: React.FC<TopCornerSignatureProps> = ({
  outroStartFrame,
  top = STUDIO_DEFAULTS.safeZones.topWatermarkTop,
  watermarkOpacity = 0.72,
  showProgressThread = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeLead = Math.max(4, Math.round(fps * 0.24));
  const fadeTail = Math.max(2, Math.round(fps * 0.06));
  const outroFade = interpolate(
    frame,
    [outroStartFrame - fadeLead, outroStartFrame + fadeTail],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = watermarkOpacity * outroFade;
  if (opacity <= 0.005) return null;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'absolute',
        top,
        left: 52,
        right: STUDIO_DEFAULTS.safeZones.topWatermarkRight,
        zIndex: 45,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        pointerEvents: 'none',
        overflow: 'visible',
        opacity,
      }}
    >
      {/* Clean small Sabeel emblem watermark on Top-Right with unconstrained soft shadow */}
      <div style={{ position: 'relative', overflow: 'visible', padding: 6 }}>
        <Img
          src={BRAND_THEME.assets.logoPath}
          alt=""
          style={{
            height: 50,
            width: 'auto',
            objectFit: 'contain',
            filter:
              'drop-shadow(0 0 12px rgba(255, 224, 138, 0.22)) drop-shadow(0 4px 12px rgba(0, 0, 0, 0.82))',
          }}
        />
      </div>

      {showProgressThread && (
        <div
          style={{
            width: 122,
            height: 3,
            borderRadius: 99,
            backgroundColor: 'rgba(246, 241, 234, 0.14)',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div
            style={{
              width: `${Math.min(100, Math.max(0, (frame / Math.max(1, outroStartFrame)) * 100))}%`,
              height: '100%',
              background: `linear-gradient(90deg, ${BRAND_THEME.colors.primary}, ${BRAND_THEME.colors.accentGold})`,
              borderRadius: 99,
            }}
          />
        </div>
      )}
    </div>
  );
};
