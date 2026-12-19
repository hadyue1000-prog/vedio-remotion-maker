import React, { useEffect } from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BRAND_THEME } from './brandTheme';
import { CameraRig } from './CameraRig';
import { ParticleField } from './ParticleField';
import { STUDIO_CONFIG, hexToRgba } from './studioConfig';

const PRELOADED_OUTRO_URLS = new Set<string>();

export interface SnappyStingOutroProps {
  /** Optional scale multiplier for the central channel emblem (default `1`) */
  logoScale?: number;
  /** Optional custom logo URL override (defaults to `BRAND_THEME.assets.logoPath` from `studio.config.json`) */
  logoSrc?: string;
  /**
   * Presentation mode:
   * - `'luminous-float'`: v10 retention-friendly mode — floats emblem cleanly over a soft warm radial cushion
   *   (`0.46` max scrim, NO abrupt 94% black swipe-away wall!) preserving final scene warmth & loopability.
   * - `'overlay'`: classic translucent dark scrim overlapping final 1.0s (upgraded with anti-banding dither)
   * - `'full'` (legacy default): standalone dark minimalist closing sting
   */
  mode?: 'full' | 'overlay' | 'luminous-float';
  /**
   * Vertical anchor center in percent (`0..100`).
   * Default `50` (`34–40` recommended in `'luminous-float'` to nestle cleanly inside upper architectural negative space
   * above characters without covering their head!).
   */
  anchorYPercent?: number;
  /** Optional override for the outro logo audio asset (defaults to `STUDIO_CONFIG.contentProfile.outroSound`) */
  soundSrc?: string;
  /** Audio volume for the silky logo bloom (default `0.34`, calm and never jarring) */
  soundVolume?: number;
  /** Set true to mute built-in outro audio if handled externally */
  muteSound?: boolean;
  /** Explicitly show/hide the outro (defaults to `STUDIO_CONFIG.brand.outroEnabled`) */
  enabled?: boolean;
}

function resolveDefaultOutroSound(): string | null {
  const ref = (STUDIO_CONFIG.contentProfile.outroSound || '').trim();
  if (!ref || ref === 'none' || ref === 'mute') return null;
  if (ref.startsWith('halal:')) {
    const key = ref.slice('halal:'.length) as keyof typeof BRAND_THEME.assets.halalFoley;
    return BRAND_THEME.assets.halalFoley[key] ?? BRAND_THEME.assets.halalFoley.logoSilkBloom;
  }
  if (ref.startsWith('studio:')) {
    const key = ref.slice('studio:'.length) as keyof typeof BRAND_THEME.assets.studioSfx;
    return BRAND_THEME.assets.studioSfx[key] ?? BRAND_THEME.assets.halalFoley.logoSilkBloom;
  }
  return BRAND_THEME.assets.halalFoley.logoSilkBloom;
}

/**
 * Channel-Aware Fast Minimalist Closing Emblem Sting (1.00s / 30f @ 30fps canonical)
 * - Dynamically adapts logo, halo/ring/particle palette, RTL/LTR sheen sweep & sound from `studio.config.json`.
 * - Widened astrolabe rings (`r=188 / 214` in `640×640` viewBox) so dashed rings NEVER touch or clip the emblem.
 * - Retention-friendly `mode="luminous-float"` + `anchorYPercent` (avoids dark black screen & character decapitation).
 * - 7-stop smooth radial halo + preloaded anti-banding film grain dither (eliminates 8-bit H.264 banding).
 * - Automatic trailing audio fade-out so outro audio never clicks on early clip end.
 */
export const SnappyStingOutro: React.FC<SnappyStingOutroProps> = ({
  logoScale = 1,
  logoSrc = BRAND_THEME.assets.logoPath,
  mode = 'full',
  anchorYPercent,
  soundSrc,
  soundVolume = 0.34,
  muteSound = false,
  enabled = STUDIO_CONFIG.brand.outroEnabled,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Preload outro logo + grain tile once via native Image.onload (avoids Chromium 158 Android
  // headless img.decode() deadlocks when parallel workers render concurrently).
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    const urls = [logoSrc, BRAND_THEME.assets.filmGrainPath].filter(
      (u): u is string => Boolean(u) && !PRELOADED_OUTRO_URLS.has(u)
    );
    if (urls.length === 0) return;
    const handle = delayRender('Preload outro logo & grain');
    let remaining = urls.length;
    let settled = false;
    const finishAll = () => {
      if (settled) return;
      settled = true;
      for (const u of urls) PRELOADED_OUTRO_URLS.add(u);
      continueRender(handle);
    };
    const fallbackTimer = window.setTimeout(finishAll, 2500);
    for (const u of urls) {
      const img = new window.Image();
      const onOne = () => {
        PRELOADED_OUTRO_URLS.add(u);
        remaining -= 1;
        if (remaining <= 0) finishAll();
      };
      img.onload = onOne;
      img.onerror = onOne;
      img.src = u;
      if (img.complete && img.naturalWidth > 0) onOne();
    }
    return () => {
      window.clearTimeout(fallbackTimer);
      finishAll();
    };
  }, [enabled, logoSrc]);

  if (!enabled) return null;

  const tSec = frame / Math.max(1, fps);
  const totalSec = Math.max(0.5, durationInFrames / Math.max(1, fps));

  const resolvedAnchorY = anchorYPercent ?? (mode === 'luminous-float' ? 40 : 50);
  const resolvedSoundSrc = soundSrc !== undefined ? soundSrc : resolveDefaultOutroSound();

  const primaryHex = BRAND_THEME.colors.primary;
  const accentHex = BRAND_THEME.colors.accentGold;
  const glowHex = STUDIO_CONFIG.brand.colors.glow;
  const bgDarkHex = BRAND_THEME.colors.backgroundDark;
  const surfaceDarkHex = BRAND_THEME.colors.surfaceDark;
  const isRtl = BRAND_THEME.direction === 'rtl';

  const logoPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.72 },
  });

  const scale =
    interpolate(logoPop, [0, 1], [0.82, 1.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) * logoScale;

  // Specular glint sweeps RIGHT -> LEFT in RTL or LEFT -> RIGHT in LTR
  const sweepRange = isRtl ? [145, -125] : [-125, 145];
  const sweepX = interpolate(tSec, [0.1, Math.min(0.68, totalSec * 0.68)], sweepRange, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ringExpand = Easing.out(Easing.cubic)(
    interpolate(tSec, [0.02, Math.min(0.64, totalSec * 0.64)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const scrimFade = Easing.out(Easing.cubic)(
    interpolate(tSec, [0, 0.24], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const soundDur = Math.min(durationInFrames, Math.max(1, Math.round(fps * 1.0)));
  const fadeOutFrames = Math.min(5, Math.max(2, Math.floor(soundDur * 0.2)));

  // Grain dither jitter breaks 8-bit yuv420p gradient banding inside dark halos
  const grainStep = Math.floor(tSec * 24);
  const grainX = (grainStep * 73) % 256;
  const grainY = (grainStep * 131) % 256;

  const content = (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'visible',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: `${resolvedAnchorY}%`,
          width: 520,
          height: 520,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate(-50%, -50%) scale(${scale.toFixed(4)})`,
          opacity: interpolate(logoPop, [0, 0.35, 1], [0.15, 0.94, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          overflow: 'visible',
        }}
      >
        {/* 7-stop ultra-smooth 900×900 brand radial halo reaching 0% well inside bounds (anti-banding!) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 900,
            height: 900,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            pointerEvents: 'none',
            background:
              mode === 'luminous-float'
                ? `radial-gradient(circle, ${hexToRgba(bgDarkHex, 0.62)} 0%, ${hexToRgba(surfaceDarkHex, 0.44)} 24%, ${hexToRgba(glowHex, 0.16)} 40%, ${hexToRgba(primaryHex, 0.08)} 56%, ${hexToRgba(primaryHex, 0.025)} 72%, ${hexToRgba(primaryHex, 0)} 88%)`
                : `radial-gradient(circle, ${hexToRgba(glowHex, 0.3)} 0%, ${hexToRgba(accentHex, 0.21)} 16%, ${hexToRgba(accentHex, 0.13)} 32%, ${hexToRgba(primaryHex, 0.07)} 48%, ${hexToRgba(primaryHex, 0.03)} 64%, ${hexToRgba(primaryHex, 0.008)} 78%, ${hexToRgba(primaryHex, 0)} 92%)`,
          }}
        />

        {/* Delicate expanding brand ripple ring (widened to clear emblem generously) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 440,
            height: 440,
            transform: `translate(-50%, -50%) scale(${(0.76 + ringExpand * 0.72).toFixed(4)})`,
            borderRadius: '50%',
            border: `2px solid ${hexToRgba(glowHex, 0.82)}`,
            opacity: (1 - ringExpand) * 0.72,
            pointerEvents: 'none',
          }}
        />

        {/* Dual counter-rotating minimalist rings — widened (`r=188/214`) so they NEVER touch the emblem! */}
        <svg
          width="640"
          height="640"
          viewBox="0 0 640 640"
          overflow="visible"
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            overflow: 'visible',
          }}
        >
          <circle
            cx="320"
            cy="320"
            r="214"
            fill="none"
            stroke={hexToRgba(glowHex, 0.44)}
            strokeWidth="1.8"
            strokeDasharray="18 14"
            strokeDashoffset={-tSec * 145}
          />
          <circle
            cx="320"
            cy="320"
            r="188"
            fill="none"
            stroke={hexToRgba(accentHex, 0.34)}
            strokeWidth="1.4"
            strokeDasharray="8 11"
            strokeDashoffset={tSec * 104}
          />
        </svg>

        {/* Unclipped emblem wrapper (`width: 222` inside `r=188` diameter `376px` -> ~48px crisp breathing margin!) */}
        <div
          style={{
            position: 'relative',
            overflow: 'visible',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 36,
          }}
        >
          <img
            src={logoSrc}
            alt=""
            loading="eager"
            decoding="sync"
            style={{
              width: 222,
              maxHeight: 222,
              height: 'auto',
              objectFit: 'contain',
              filter: `drop-shadow(0 0 24px ${hexToRgba(glowHex, 0.38)}) drop-shadow(0 0 52px ${hexToRgba(primaryHex, 0.22)}) drop-shadow(0 16px 32px rgba(0, 0, 0, 0.72))`,
            }}
          />

          {/* Specular light sheen masked strictly to the logo silhouette */}
          <div
            style={{
              position: 'absolute',
              inset: 36,
              pointerEvents: 'none',
              WebkitMaskImage: `url(${logoSrc})`,
              maskImage: `url(${logoSrc})`,
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: -24,
                transform: `translateX(${sweepX.toFixed(1)}%) skewX(${isRtl ? 20 : -20}deg)`,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 246, 218, 0.48) 50%, transparent 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Subtle grain dither tile (preloaded above via native Image.onload!) to prevent 8-bit gradient banding
  const ditherOverlay = (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity: 0.045,
        mixBlendMode: 'overlay',
        backgroundImage: `url(${BRAND_THEME.assets.filmGrainPath})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '256px 256px',
        backgroundPosition: `${grainX}px ${grainY}px`,
      }}
    />
  );

  const audioNode =
    !muteSound && soundVolume > 0 && resolvedSoundSrc ? (
      <Sequence from={0} durationInFrames={soundDur}>
        <Audio
          src={resolvedSoundSrc}
          volume={(f) => {
            const fadeIn = Math.min(1, f / 2);
            const fadeOut =
              f >= soundDur - fadeOutFrames
                ? Math.max(0, (soundDur - f) / Math.max(1, fadeOutFrames))
                : 1;
            return soundVolume * fadeIn * fadeOut;
          }}
        />
      </Sequence>
    ) : null;

  if (mode === 'luminous-float') {
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 60, overflow: 'visible' }}>
        {/* Soft cushion preserving final scene warmth & avoiding harsh black swipe-away! */}
        <AbsoluteFill
          style={{
            opacity: scrimFade,
            background: `radial-gradient(ellipse 74% 48% at 50% ${resolvedAnchorY}%, ${hexToRgba(bgDarkHex, 0.56)} 0%, ${hexToRgba(bgDarkHex, 0.34)} 48%, ${hexToRgba(bgDarkHex, 0.14)} 100%)`,
          }}
        />
        <ParticleField
          color={glowHex}
          secondaryColor={primaryHex}
          count={18}
          speed={1.05}
          seedOffset={91}
          softBokeh
          opacityMultiplier={scrimFade * 0.85}
        />
        {audioNode}
        {content}
        {ditherOverlay}
      </AbsoluteFill>
    );
  }

  if (mode === 'overlay') {
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 60, overflow: 'visible' }}>
        <AbsoluteFill
          style={{
            opacity: scrimFade,
            background: `radial-gradient(ellipse at 50% ${resolvedAnchorY}%, ${hexToRgba(bgDarkHex, 0.68)} 0%, ${hexToRgba(bgDarkHex, 0.78)} 56%, ${hexToRgba(bgDarkHex, 0.86)} 100%)`,
          }}
        />
        <ParticleField
          color={glowHex}
          secondaryColor={primaryHex}
          count={24}
          speed={1.15}
          seedOffset={91}
        />
        {audioNode}
        {content}
        {ditherOverlay}
      </AbsoluteFill>
    );
  }

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.045} tiltStrength={0.55}>
      <ParticleField
        color={glowHex}
        secondaryColor={primaryHex}
        count={30}
        speed={1.2}
        seedOffset={91}
      />
      {audioNode}
      {content}
      {ditherOverlay}
    </CameraRig>
  );
};
