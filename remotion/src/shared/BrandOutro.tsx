import React, { useState } from 'react';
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
import { CameraRig } from './CameraRig';
import { MaskedReveal } from './MaskedReveal';

export interface BrandOutroProps {
  subtitle?: string;
  handle?: string;
  lightSweepFrame?: number;
  style?: React.CSSProperties;
}

const SabeelInlineLogoFallback: React.FC<{ width?: number }> = ({ width = 220 }) => (
  <svg width={width} height={Math.round(width * 1.48)} viewBox="0 0 220 326" fill="none">
    <path
      d="M110 14C65 46 32 90 32 152V214H56V146C56 102 80 72 110 46C140 72 164 102 164 146V214H188V152C188 90 155 46 110 14Z"
      fill={BRAND_THEME.colors.primary}
    />
    <path
      d="M42 214C74 166 130 144 150 104C160 86 146 72 116 90C132 94 134 108 118 122C94 144 64 166 54 214H92C96 176 122 154 148 134C172 114 184 82 158 58C178 90 154 128 120 154C92 174 84 192 84 214H42Z"
      fill={BRAND_THEME.colors.accentGold}
    />
    <text
      x="110"
      y="292"
      textAnchor="middle"
      fill={BRAND_THEME.colors.primary}
      fontSize="74"
      fontWeight="800"
      fontFamily={BRAND_THEME.fonts.displayFont}
    >
      سبيل
    </text>
  </svg>
);

export const BrandOutro: React.FC<BrandOutroProps> = ({
  subtitle = BRAND_THEME.tagline,
  handle = BRAND_THEME.handle,
  lightSweepFrame = 16,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [imgFailed, setImgFailed] = useState(false);

  const logoSpring = spring({
    frame,
    fps,
    config: { ...BRAND_THEME.physics.defaultSpring, damping: 14 },
  });

  const logoScale = interpolate(logoSpring, [0, 1], [0.84, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const logoOpacity = interpolate(logoSpring, [0, 0.35, 1], [0, 0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Living breathing aura + rotating geometric ring dash
  const auraPulse = 0.5 + 0.5 * Math.sin(frame * 0.06);
  const ringDash = -(frame * 1.1);
  const lightSweepX = interpolate(
    frame,
    [lightSweepFrame, lightSweepFrame + 38],
    [-130, 140],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const dividerScaleX = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: BRAND_THEME.physics.defaultSpring,
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.04} tiltStrength={0.75} style={style}>
      {/* Frame-synced closing audio impact + golden light sweep whoosh */}
      <Sequence from={0} durationInFrames={36}>
        <Audio src={BRAND_THEME.assets.sfx.impact} volume={0.34} />
      </Sequence>
      <Sequence from={Math.max(0, Math.round(lightSweepFrame))} durationInFrames={28}>
        <Audio src={BRAND_THEME.assets.sfx.whoosh} volume={0.24} />
      </Sequence>

      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '64px 72px',
          gap: 24,
        }}
      >
        {/* Geometric ring + logo emblem with light gleam sweep */}
        <div
          style={{
            position: 'relative',
            width: 340,
            height: 360,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${logoScale})`,
            opacity: logoOpacity,
          }}
        >
          {/* Radial golden illumination behind arch */}
          <div
            style={{
              position: 'absolute',
              inset: -28,
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(230, 201, 168, ${0.18 + auraPulse * 0.08}) 0%, rgba(186, 133, 94, ${0.1 + auraPulse * 0.05}) 44%, rgba(20, 17, 15, 0) 72%)`,
            }}
          />

          {/* Living circular frame arcs */}
          <svg
            width="340"
            height="340"
            viewBox="0 0 340 340"
            style={{ position: 'absolute', inset: 10, pointerEvents: 'none' }}
          >
            <circle
              cx="170"
              cy="170"
              r="156"
              fill="none"
              stroke="rgba(186, 133, 94, 0.34)"
              strokeWidth="1.5"
              strokeDasharray="14 10"
              strokeDashoffset={ringDash}
            />
            <circle
              cx="170"
              cy="170"
              r="142"
              fill="none"
              stroke="rgba(230, 201, 168, 0.16)"
              strokeWidth="1"
            />
          </svg>

          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 32,
              padding: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {!imgFailed ? (
              <Img
                src={BRAND_THEME.assets.logoPath}
                alt={BRAND_THEME.brandName}
                onError={() => setImgFailed(true)}
                style={{
                  width: 210,
                  height: 'auto',
                  objectFit: 'contain',
                  filter: `drop-shadow(0 18px 36px rgba(0, 0, 0, 0.65)) drop-shadow(0 0 ${14 + auraPulse * 10}px rgba(186, 133, 94, 0.24))`,
                }}
              />
            ) : (
              <SabeelInlineLogoFallback width={210} />
            )}

            {/* Golden sweep highlight */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                transform: `translateX(${lightSweepX}%) skewX(-20deg)`,
                background:
                  'linear-gradient(90deg, rgba(230,201,168,0) 0%, rgba(230,201,168,0.28) 50%, rgba(230,201,168,0) 100%)',
              }}
            />
          </div>
        </div>

        {/* Ornamental divider rule */}
        <div
          style={{
            width: 260,
            height: 2,
            background: `linear-gradient(90deg, rgba(186,133,94,0) 0%, ${BRAND_THEME.colors.primary} 50%, rgba(186,133,94,0) 100%)`,
            transform: `scaleX(${dividerScaleX})`,
          }}
        />

        {/* Arabic tagline with generous Tashkeel padding */}
        <MaskedReveal delay={14} direction="up" distance={34} paddingY={20}>
          <div
            style={{
              fontFamily: BRAND_THEME.fonts.headingFont,
              fontSize: 42,
              fontWeight: 700,
              color: BRAND_THEME.colors.accentGold,
              lineHeight: 1.75,
              textAlign: 'center',
            }}
          >
            {subtitle}
          </div>
        </MaskedReveal>

        <MaskedReveal delay={22} direction="up" distance={26} paddingY={16}>
          <div
            dir={/[\u0590-\u08FF]/.test(handle) ? 'rtl' : 'ltr'}
            style={{
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 28,
              fontWeight: 700,
              color: BRAND_THEME.colors.textMutedDark,
              lineHeight: 1.7,
              textAlign: 'center',
              unicodeBidi: 'isolate',
            }}
          >
            {handle}
          </div>
        </MaskedReveal>
      </div>
    </CameraRig>
  );
};
