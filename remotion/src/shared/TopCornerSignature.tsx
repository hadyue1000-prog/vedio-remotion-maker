import React from 'react';
import { Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, STUDIO_DEFAULTS } from './brandTheme';

export interface TopCornerSignatureProps {
  outroStartFrame: number;
  /** Vertical offset from top (v10 default `188` clears Shorts/Reels/TikTok top UI & Dynamic Island safely) */
  top?: number;
  /** Logo emblem height in px (v10 default `60` for crisp mobile feed recognition) */
  logoHeight?: number;
  /** Clean small watermark opacity (default `0.78`) */
  watermarkOpacity?: number;
  /** Subtle visual progress thread along top-left */
  showProgressThread?: boolean;
}

/**
 * Sabeel v10.0 Clean Top-Right Channel Watermark
 * - Calibrated for YouTube Shorts / Instagram Reels / TikTok top-right chrome (`top=188`, `right=48`)
 * - Instant Frame-0 presence with unconstrained soft drop-shadow (`overflow: 'visible'`)
 * - Fades out smoothly as `<SnappyStingOutro />` enters
 */
export const TopCornerSignature: React.FC<TopCornerSignatureProps> = ({
  outroStartFrame,
  top = STUDIO_DEFAULTS.safeZones.topWatermarkTop,
  logoHeight = 60,
  watermarkOpacity = 0.78,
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

  const progressPct = Math.min(100, Math.max(0, (frame / Math.max(1, outroStartFrame)) * 100));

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
      {/* Clean Sabeel emblem watermark on Top-Right with unconstrained soft shadow */}
      <div style={{ position: 'relative', overflow: 'visible', padding: 6 }}>
        <Img
          src={BRAND_THEME.assets.logoPath}
          alt=""
          style={{
            height: logoHeight,
            width: 'auto',
            objectFit: 'contain',
            filter:
              'drop-shadow(0 0 14px rgba(255, 224, 138, 0.26)) drop-shadow(0 4px 14px rgba(0, 0, 0, 0.85))',
          }}
        />
      </div>

      {showProgressThread && (
        <div
          style={{
            width: 136,
            height: 4,
            borderRadius: 99,
            backgroundColor: 'rgba(246, 241, 234, 0.24)',
            border: '1px solid rgba(230, 201, 168, 0.16)',
            overflow: 'hidden',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div
            style={{
              width: `${progressPct.toFixed(2)}%`,
              height: '100%',
              background: `linear-gradient(90deg, ${BRAND_THEME.colors.primary}, ${BRAND_THEME.colors.accentGold}, #FFF2CF)`,
              borderRadius: 99,
            }}
          />
        </div>
      )}
    </div>
  );
};
