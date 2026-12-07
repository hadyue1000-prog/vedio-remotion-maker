import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BRAND_THEME } from './brandTheme';
import { CameraRig } from './CameraRig';
import { ParticleField } from './ParticleField';

export interface SnappyStingOutroProps {
  /** Optional scale multiplier for the central Sabeel emblem (default `1`) */
  logoScale?: number;
  /**
   * Presentation mode:
   * - `'luminous-float'`: v10 retention-friendly mode — floats emblem cleanly over a soft warm radial cushion
   *   (`0.46` max scrim, NO abrupt 94% black swipe-away wall!) preserving final scene warmth & loopability.
   * - `'overlay'`: classic translucent espresso scrim overlapping final 1.0s (upgraded with anti-banding dither)
   * - `'full'` (legacy default): standalone dark minimalist closing sting
   */
  mode?: 'full' | 'overlay' | 'luminous-float';
  /**
   * Vertical anchor center in percent (`0..100`).
   * Default `50` (`38` recommended in `'luminous-float'` to nestle cleanly inside upper architectural negative space
   * above characters without covering their head!).
   */
  anchorYPercent?: number;
  /** Optional override for the outro logo audio asset (defaults to silky halal `logoSilkBloom`) */
  soundSrc?: string;
  /** Audio volume for the silky logo bloom (default `0.34`, calm and never jarring) */
  soundVolume?: number;
  /** Set true to mute built-in outro audio if handled externally */
  muteSound?: boolean;
}

/**
 * Sabeel v10.0 Fast Minimalist Closing Emblem Sting (1.00s / 30f @ 30fps canonical)
 * - Widened astrolabe rings (`r=188 / 214` in `640×640` viewBox) so dashed rings NEVER touch or clip «سبيل» or arch tip!
 * - New retention-friendly `mode="luminous-float"` + `anchorYPercent` (avoids dark black screen & character decapitation!)
 * - 7-stop smooth radial halo + preloaded anti-banding film grain dither (eliminates 8-bit H.264 banding!)
 * - Automatic 4-frame trailing audio fade-out so `logoSilkBloom` never clicks on early clip end.
 */
export const SnappyStingOutro: React.FC<SnappyStingOutroProps> = ({
  logoScale = 1,
  mode = 'full',
  anchorYPercent,
  soundSrc = BRAND_THEME.assets.halalFoley.logoSilkBloom,
  soundVolume = 0.34,
  muteSound = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const tSec = frame / Math.max(1, fps);
  const totalSec = Math.max(0.5, durationInFrames / Math.max(1, fps));

  const resolvedAnchorY = anchorYPercent ?? (mode === 'luminous-float' ? 40 : 50);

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

  // Arabic RTL specular glint sweeps RIGHT -> LEFT across «سبيل» (س → ب → ي → ل)
  const sweepX = interpolate(tSec, [0.1, Math.min(0.68, totalSec * 0.68)], [145, -125], {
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

  // Grain dither jitter breaks 8-bit yuv420p gradient banding inside dark golden halos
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
        {/* 7-stop ultra-smooth 900×900 golden radial halo reaching 0% well inside bounds (anti-banding!) */}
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
                ? 'radial-gradient(circle, rgba(16, 12, 9, 0.62) 0%, rgba(28, 20, 14, 0.44) 24%, rgba(255, 224, 148, 0.16) 40%, rgba(186, 133, 94, 0.08) 56%, rgba(186, 133, 94, 0.025) 72%, rgba(186, 133, 94, 0) 88%)'
                : 'radial-gradient(circle, rgba(255, 226, 148, 0.30) 0%, rgba(242, 210, 152, 0.21) 16%, rgba(224, 186, 136, 0.13) 32%, rgba(186, 133, 94, 0.07) 48%, rgba(154, 108, 74, 0.03) 64%, rgba(120, 82, 54, 0.008) 78%, rgba(120, 82, 54, 0) 92%)',
          }}
        />

        {/* Delicate expanding golden ripple ring (widened to clear emblem generously) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 440,
            height: 440,
            transform: `translate(-50%, -50%) scale(${(0.76 + ringExpand * 0.72).toFixed(4)})`,
            borderRadius: '50%',
            border: '2px solid rgba(255, 228, 156, 0.82)',
            opacity: (1 - ringExpand) * 0.72,
            pointerEvents: 'none',
          }}
        />

        {/* Dual counter-rotating minimalist astrolabe rings — widened (`r=188/214`) so they NEVER touch «سبيل»! */}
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
            stroke="rgba(255, 224, 138, 0.44)"
            strokeWidth="1.8"
            strokeDasharray="18 14"
            strokeDashoffset={-tSec * 145}
          />
          <circle
            cx="320"
            cy="320"
            r="188"
            fill="none"
            stroke="rgba(230, 201, 168, 0.34)"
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
          <Img
            src={BRAND_THEME.assets.logoPath}
            alt=""
            style={{
              width: 222,
              height: 'auto',
              objectFit: 'contain',
              filter:
                'drop-shadow(0 0 24px rgba(255, 224, 138, 0.38)) drop-shadow(0 0 52px rgba(186, 133, 94, 0.22)) drop-shadow(0 16px 32px rgba(0, 0, 0, 0.72))',
            }}
          />

          {/* Specular light sheen masked strictly to the logo silhouette */}
          <div
            style={{
              position: 'absolute',
              inset: 36,
              pointerEvents: 'none',
              WebkitMaskImage: `url(${BRAND_THEME.assets.logoPath})`,
              maskImage: `url(${BRAND_THEME.assets.logoPath})`,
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
                transform: `translateX(${sweepX.toFixed(1)}%) skewX(20deg)`,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 246, 218, 0.48) 50%, transparent 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Subtle grain dither preload & tile to prevent 8-bit gradient banding
  const ditherOverlay = (
    <>
      <Img
        src={BRAND_THEME.assets.filmGrainPath}
        alt=""
        style={{ position: 'absolute', width: 2, height: 2, opacity: 0.001, pointerEvents: 'none' }}
      />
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
    </>
  );

  const audioNode =
    !muteSound && soundVolume > 0 ? (
      <Sequence from={0} durationInFrames={soundDur}>
        <Audio
          src={soundSrc}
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
        {/* Soft warm cushion preserving final scene warmth & avoiding harsh black swipe-away! */}
        <AbsoluteFill
          style={{
            opacity: scrimFade,
            background: `radial-gradient(ellipse 74% 48% at 50% ${resolvedAnchorY}%, rgba(16, 12, 9, 0.56) 0%, rgba(14, 10, 8, 0.34) 48%, rgba(10, 7, 5, 0.14) 100%)`,
          }}
        />
        <ParticleField
          color="#FFE49C"
          secondaryColor="#BA855E"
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
            background: `radial-gradient(ellipse at 50% ${resolvedAnchorY}%, rgba(16, 12, 10, 0.68) 0%, rgba(12, 9, 8, 0.78) 56%, rgba(8, 6, 5, 0.86) 100%)`,
          }}
        />
        <ParticleField
          color="#FFE49C"
          secondaryColor="#BA855E"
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
        color="#FFE49C"
        secondaryColor="#BA855E"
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
