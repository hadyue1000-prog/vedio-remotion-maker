import React, { useEffect } from 'react';
import {
  continueRender,
  delayRender,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BRAND_THEME, STUDIO_DEFAULTS } from './brandTheme';
import { STUDIO_CONFIG, hexToRgba } from './studioConfig';

const PRELOADED_WATERMARK_URLS = new Set<string>();

export interface TopCornerSignatureProps {
  outroStartFrame: number;
  /** Vertical offset from top (defaults to `188` on vertical 9:16 to clear Shorts/Reels/TikTok chrome, or `48` on landscape/square) */
  top?: number;
  /** Logo emblem height in px (defaults to `STUDIO_CONFIG.brand.watermarkHeight`, canonical `60`) */
  logoHeight?: number;
  /** Clean small watermark opacity (defaults to `STUDIO_CONFIG.brand.watermarkOpacity`, canonical `0.78`) */
  watermarkOpacity?: number;
  /** Subtle visual progress thread along opposite top corner (fills Right -> Left in RTL, Left -> Right in LTR) */
  showProgressThread?: boolean;
  /** Corner for the channel emblem (defaults to `STUDIO_CONFIG.brand.watermarkPosition`) */
  logoSide?: 'right' | 'left';
  /** Optional custom logo image URL override (defaults to `BRAND_THEME.assets.logoPath` from `studio.config.json`) */
  logoSrc?: string;
  /** Explicitly show or hide watermark (defaults to `STUDIO_CONFIG.brand.showWatermark`) */
  enabled?: boolean;
}

/**
 * Channel-Aware Clean Top-Corner Watermark (`studio.config.json` driven)
 * - Automatically reads your uploaded logo, brand colors, watermark side, size, opacity & RTL/LTR direction.
 * - Calibrated for YouTube Shorts / Instagram Reels / TikTok top chrome on 9:16 (`top=188`), and tight `top=48` on 16:9 / 1:1.
 * - Progress thread fills Right -> Left in RTL (`270deg`) or Left -> Right in LTR (`90deg`).
 * - Instant Frame-0 presence with unconstrained soft drop-shadow (`overflow: 'visible'`) and smooth outro fade.
 */
export const TopCornerSignature: React.FC<TopCornerSignatureProps> = ({
  outroStartFrame,
  top,
  logoHeight = STUDIO_CONFIG.brand.watermarkHeight,
  watermarkOpacity = STUDIO_CONFIG.brand.watermarkOpacity,
  showProgressThread = STUDIO_CONFIG.brand.showProgressBar,
  logoSide = STUDIO_CONFIG.brand.watermarkPosition === 'top-left' ? 'left' : 'right',
  logoSrc = BRAND_THEME.assets.logoPath,
  enabled = STUDIO_CONFIG.brand.showWatermark,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Preload watermark logo once via native Image.onload (eliminates Chromium 158 Android
  // headless img.decode() deadlocks when 2 parallel render workers run simultaneously!).
  useEffect(() => {
    if (!enabled || !logoSrc || PRELOADED_WATERMARK_URLS.has(logoSrc) || typeof window === 'undefined') {
      return;
    }
    const handle = delayRender(`Preload watermark logo ${logoSrc}`);
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      PRELOADED_WATERMARK_URLS.add(logoSrc);
      continueRender(handle);
    };
    const img = new window.Image();
    const fallbackTimer = window.setTimeout(finish, 2500);
    img.onload = finish;
    img.onerror = finish;
    img.src = logoSrc;
    if (img.complete && img.naturalWidth > 0) finish();
    return () => {
      window.clearTimeout(fallbackTimer);
      finish();
    };
  }, [enabled, logoSrc]);

  if (!enabled) return null;

  const isPortraitTall = height > width * 1.4;
  const resolvedTop = top ?? (isPortraitTall ? STUDIO_DEFAULTS.safeZones.topWatermarkTop : 48);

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
  const isRtl = BRAND_THEME.direction === 'rtl';
  const glowColor = STUDIO_CONFIG.brand.colors.glow;
  const flexDirection = isRtl
    ? logoSide === 'left'
      ? 'row-reverse'
      : 'row'
    : logoSide === 'right'
      ? 'row-reverse'
      : 'row';
  const gradientAngle = isRtl ? '270deg' : '90deg';

  return (
    <div
      dir={BRAND_THEME.direction}
      lang={BRAND_THEME.lang}
      style={{
        position: 'absolute',
        top: resolvedTop,
        left: 52,
        right: STUDIO_DEFAULTS.safeZones.topWatermarkRight,
        zIndex: 45,
        display: 'flex',
        flexDirection,
        alignItems: 'center',
        justifyContent: 'space-between',
        pointerEvents: 'none',
        overflow: 'visible',
        opacity,
      }}
    >
      {/* Clean channel emblem watermark */}
      <div style={{ position: 'relative', overflow: 'visible', padding: 6 }}>
        <img
          src={logoSrc}
          alt=""
          loading="eager"
          decoding="sync"
          style={{
            height: logoHeight,
            width: 'auto',
            objectFit: 'contain',
            filter: `drop-shadow(0 0 14px ${hexToRgba(glowColor, 0.26)}) drop-shadow(0 4px 14px rgba(0, 0, 0, 0.85))`,
          }}
        />
      </div>

      {showProgressThread && (
        <div
          dir={BRAND_THEME.direction}
          style={{
            width: 136,
            height: 4,
            borderRadius: 99,
            backgroundColor: 'rgba(246, 241, 234, 0.24)',
            border: `1px solid ${hexToRgba(BRAND_THEME.colors.accentGold, 0.16)}`,
            overflow: 'hidden',
            display: 'flex',
            justifyContent: 'flex-start',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div
            style={{
              width: `${progressPct.toFixed(2)}%`,
              height: '100%',
              background: `linear-gradient(${gradientAngle}, ${BRAND_THEME.colors.primary}, ${BRAND_THEME.colors.accentGold}, ${glowColor})`,
              borderRadius: 99,
            }}
          />
        </div>
      )}
    </div>
  );
};
