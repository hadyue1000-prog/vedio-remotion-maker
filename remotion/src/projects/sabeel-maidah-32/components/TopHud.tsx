import React from 'react';
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME } from '../../../shared';
import { SABEEL_MAIDAH_32_CONFIG, getVoiceRmsAtTime } from '../config';

export const TopHud: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroStart =
    SABEEL_MAIDAH_32_CONFIG.totalDurationInFrames - SABEEL_MAIDAH_32_CONFIG.scenes.scene7Frames;

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 105, mass: 0.9 },
  });

  const enterY = interpolate(enterSpring, [0, 1], [-24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const outroFade = interpolate(frame, [outroStart - 10, outroStart + 10], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity =
    interpolate(enterSpring, [0, 0.4, 1], [0, 0.85, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) * outroFade;

  const currentSec = frame / fps;
  const rms = getVoiceRmsAtTime(currentSec);
  const progressPct = Math.min(
    100,
    Math.max(0, (frame / Math.max(1, outroStart)) * 100)
  );

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity,
      }}
    >
      {/* Top Safe-Zone Floating Pill Bar (y: 112px -> 196px) */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 60,
          right: 60,
          height: 82,
          borderRadius: 999,
          background:
            'linear-gradient(135deg, rgba(31, 26, 22, 0.86) 0%, rgba(20, 17, 15, 0.92) 100%)',
          border: '1.5px solid rgba(186, 133, 94, 0.42)',
          boxShadow:
            '0 18px 42px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(230, 201, 168, 0.18)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 26px',
          translate: `0px ${enterY}px`,
        }}
      >
        {/* RTL Start: Surah & Ayah Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span
            style={{
              fontFamily: BRAND_THEME.fonts.headingFont,
              fontSize: 30,
              color: BRAND_THEME.colors.accentGold,
              lineHeight: 1.4,
            }}
          >
            ۞
          </span>
          <span
            style={{
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 28,
              fontWeight: 800,
              color: BRAND_THEME.colors.textPrimaryDark,
              lineHeight: 1.5,
            }}
          >
            {SABEEL_MAIDAH_32_CONFIG.surahLabel}
          </span>
          <span
            style={{
              padding: '4px 16px',
              borderRadius: 999,
              backgroundColor: 'rgba(186, 133, 94, 0.18)',
              border: '1px solid rgba(230, 201, 168, 0.28)',
              fontFamily: BRAND_THEME.fonts.bodyFont,
              fontSize: 22,
              fontWeight: 700,
              color: BRAND_THEME.colors.accentGold,
              lineHeight: 1.55,
            }}
          >
            {SABEEL_MAIDAH_32_CONFIG.ayahBadge}
          </span>
        </div>

        {/* RTL End: Voice-Reactive Bars + Official Handle @سبيل-10 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* 5 Voice-Reactive Equalizer Bars */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              height: 28,
            }}
          >
            {[0.65, 1.0, 0.85, 0.95, 0.6].map((weight, i) => {
              const wave = 0.28 + 0.72 * Math.abs(Math.sin(frame * 0.16 + i * 1.15));
              const h = 6 + 20 * rms * weight * wave;
              return (
                <div
                  key={i}
                  style={{
                    width: 4,
                    height: h,
                    borderRadius: 99,
                    background: `linear-gradient(180deg, ${BRAND_THEME.colors.accentGold} 0%, ${BRAND_THEME.colors.primary} 100%)`,
                  }}
                />
              );
            })}
          </div>

          <span
            dir="rtl"
            style={{
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 24,
              fontWeight: 700,
              color: BRAND_THEME.colors.accentGold,
              lineHeight: 1.5,
              unicodeBidi: 'isolate',
            }}
          >
            {BRAND_THEME.handle}
          </span>

          <Img
            src={BRAND_THEME.assets.logoPath}
            style={{
              height: 44,
              width: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.5))',
            }}
          />
        </div>
      </div>

      {/* Bottom Safe-Zone Reading Progress Track (y: ~1725px) */}
      <div
        style={{
          position: 'absolute',
          bottom: 156,
          left: 140,
          right: 140,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            width: '100%',
            height: 3,
            borderRadius: 99,
            backgroundColor: 'rgba(230, 201, 168, 0.14)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              borderRadius: 99,
              background: `linear-gradient(90deg, ${BRAND_THEME.colors.primary} 0%, ${BRAND_THEME.colors.accentGold} 100%)`,
              boxShadow: '0 0 12px rgba(230, 201, 168, 0.55)',
            }}
          />
        </div>

        <div
          style={{
            fontFamily: BRAND_THEME.fonts.bodyFont,
            fontSize: 23,
            fontWeight: 500,
            color: BRAND_THEME.colors.textMutedDark,
            lineHeight: 1.65,
            opacity: 0.85,
          }}
        >
          تِلَاوَةٌ خَاشِعَةٌ · سُورَةُ المَائِدَةِ · ٣٢
        </div>
      </div>
    </div>
  );
};
