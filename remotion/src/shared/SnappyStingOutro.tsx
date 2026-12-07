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
   * - `'full'` (default): standalone dark minimalist closing sting
   * - `'overlay'`: translucent radial scrim designed to overlap the final 1.0s & last spoken word seamlessly!
   */
  mode?: 'full' | 'overlay';
  /** Optional override for the outro logo audio asset (defaults to silky smooth halal `logoSilkBloom`) */
  soundSrc?: string;
  /** Audio volume for the silky logo bloom (default `0.36`, calm and never jarring) */
  soundVolume?: number;
  /** Set true to mute built-in outro audio if handled externally */
  muteSound?: boolean;
}

/**
 * Sabeel v8.0 Fast Minimalist Closing Emblem Sting (1.00s / 30 frames @ 30fps canonical, FPS & duration adaptive!)
 * - Designed to overlap cleanly with the final spoken word for maximum YouTube Shorts completion rate.
 * - WIDE UNCLIPPED BOUNDING BOX (`overflow: 'visible'` + 780x780 soft golden radial halo + 560x560 SVG viewBox)
 *   so the golden aura around the Sabeel emblem is NEVER clipped!
 * - Silky, non-annoying 100% halal velvet silk-bloom sound (`logoSilkBloom`) replacing harsh bell ding + thud!
 */
export const SnappyStingOutro: React.FC<SnappyStingOutroProps> = ({
  logoScale = 1,
  mode = 'full',
  soundSrc = BRAND_THEME.assets.halalFoley.logoSilkBloom,
  soundVolume = 0.36,
  muteSound = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const tSec = frame / Math.max(1, fps);
  const totalSec = Math.max(0.8, durationInFrames / Math.max(1, fps));

  // Fast crisp entrance tuned natively for 1.00s (30f @ 30fps) while holding gracefully if longer
  const logoPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.72 },
  });

  const scale =
    interpolate(logoPop, [0, 1], [0.8, 1.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) * logoScale;

  const sweepX = interpolate(tSec, [0.1, Math.min(0.68, totalSec * 0.68)], [-125, 145], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ringExpand = Easing.out(Easing.cubic)(
    interpolate(tSec, [0.02, Math.min(0.62, totalSec * 0.62)], [0, 1], {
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

  const content = (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'visible',
      }}
    >
      {/* Generously oversized container (`overflow: 'visible'`) — guarantees ZERO clipping of golden glow or halo! */}
      <div
        style={{
          position: 'relative',
          width: 460,
          height: 460,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${scale.toFixed(4)})`,
          opacity: interpolate(logoPop, [0, 0.35, 1], [0.15, 0.92, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          overflow: 'visible',
        }}
      >
        {/* Expansive 820x820 multi-stop golden radial halo reaching 0% well inside bounds (ZERO hard edges!) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 820,
            height: 820,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            pointerEvents: 'none',
            background:
              'radial-gradient(circle, rgba(255, 226, 148, 0.34) 0%, rgba(230, 201, 168, 0.20) 24%, rgba(186, 133, 94, 0.08) 48%, rgba(186, 133, 94, 0) 70%)',
          }}
        />

        {/* Delicate expanding golden ripple ring (unclipped) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 390,
            height: 390,
            transform: `translate(-50%, -50%) scale(${(0.72 + ringExpand * 0.78).toFixed(4)})`,
            borderRadius: '50%',
            border: '2.5px solid rgba(255, 228, 156, 0.85)',
            opacity: (1 - ringExpand) * 0.78,
            pointerEvents: 'none',
          }}
        />

        {/* Dual counter-rotating minimalist astrolabe rings with wide 560x560 viewBox & `overflow="visible"` */}
        <svg
          width="560"
          height="560"
          viewBox="0 0 560 560"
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
            cx="280"
            cy="280"
            r="182"
            fill="none"
            stroke="rgba(255, 224, 138, 0.46)"
            strokeWidth="2.0"
            strokeDasharray="18 12"
            strokeDashoffset={-tSec * 145}
          />
          <circle
            cx="280"
            cy="280"
            r="156"
            fill="none"
            stroke="rgba(186, 133, 94, 0.38)"
            strokeWidth="1.5"
            strokeDasharray="8 10"
            strokeDashoffset={tSec * 104}
          />
        </svg>

        {/* Unclipped emblem wrapper (`overflow: 'visible'`) so golden drop-shadow glows freely in all directions! */}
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
              width: 230,
              height: 'auto',
              objectFit: 'contain',
              filter:
                'drop-shadow(0 0 26px rgba(255, 224, 138, 0.42)) drop-shadow(0 0 56px rgba(186, 133, 94, 0.24)) drop-shadow(0 18px 34px rgba(0, 0, 0, 0.72))',
            }}
          />

          {/* Specular light sheen masked strictly to the logo silhouette — ZERO rectangular clipping box! */}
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
                transform: `translateX(${sweepX.toFixed(1)}%) skewX(-20deg)`,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 246, 218, 0.48) 50%, transparent 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const audioNode = !muteSound ? (
    <Sequence from={0} durationInFrames={soundDur}>
      <Audio src={soundSrc} volume={soundVolume} />
    </Sequence>
  ) : null;

  if (mode === 'overlay') {
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 60, overflow: 'visible' }}>
        {/* Translucent warm-espresso scrim fading smoothly over final scene / last spoken word */}
        <AbsoluteFill
          style={{
            opacity: scrimFade,
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(16, 12, 10, 0.78) 0%, rgba(12, 9, 8, 0.88) 60%, rgba(8, 6, 5, 0.94) 100%)',
          }}
        />
        <ParticleField
          color="#FFE49C"
          secondaryColor="#BA855E"
          count={26}
          speed={1.25}
          seedOffset={91}
        />
        {audioNode}
        {content}
      </AbsoluteFill>
    );
  }

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.045} tiltStrength={0.55}>
      <ParticleField
        color="#FFE49C"
        secondaryColor="#BA855E"
        count={32}
        speed={1.25}
        seedOffset={91}
      />
      {audioNode}
      {content}
    </CameraRig>
  );
};
