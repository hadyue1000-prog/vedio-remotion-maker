import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BRAND_THEME,
  CameraRig,
  MaskedReveal,
} from '../../../shared';

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const archDraw = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90, mass: 1 },
  });

  const strokeDashoffset = interpolate(archDraw, [0, 1], [1000, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const liveDashPhase = -(frame * 0.65);
  const ornamentScale = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: BRAND_THEME.physics.defaultSpring,
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} showWatermark driftPhaseOffset={0.3}>
      <div
        style={{
          width: '100%',
          height: '100%',
          padding: '130px 76px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 34,
          position: 'relative',
        }}
      >
        {/* Geometric Islamic arch halo behind verse */}
        <svg
          width="860"
          height="1040"
          viewBox="0 0 860 1040"
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        >
          <path
            pathLength={1000}
            d="M430 60 C275 180 120 330 120 560 L120 960 L740 960 L740 560 C740 330 585 180 430 60 Z"
            fill="rgba(31, 26, 22, 0.42)"
            stroke={BRAND_THEME.colors.primary}
            strokeWidth="2.5"
            strokeDasharray="1000"
            strokeDashoffset={strokeDashoffset}
          />
          <path
            d="M430 112 C300 218 164 352 164 560 L164 916 L696 916 L696 560 C696 352 560 218 430 112 Z"
            fill="none"
            stroke="rgba(230, 201, 168, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="14 10"
            strokeDashoffset={liveDashPhase}
          />
        </svg>

        {/* Top badge pill */}
        <MaskedReveal delay={2} direction="down" distance={34} sfx="pop" sfxVolume={0.22}>
          <div
            style={{
              padding: '12px 30px',
              borderRadius: 999,
              border: `1.5px solid ${BRAND_THEME.colors.primary}`,
              backgroundColor: 'rgba(31, 26, 22, 0.85)',
              color: BRAND_THEME.colors.accentGold,
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 28,
              fontWeight: 700,
              lineHeight: 1.65,
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.45)',
            }}
          >
            تَذْكِرَةٌ إِيمَانِيَّة
          </div>
        </MaskedReveal>

        {/* Main Quranic verse headline with generous Tashkeel padding */}
        <MaskedReveal
          delay={16}
          direction="up"
          distance={54}
          paddingY={28}
          sfx="impact"
          sfxVolume={0.32}
        >
          <h1
            style={{
              margin: 0,
              maxWidth: 780,
              textAlign: 'center',
              fontFamily: BRAND_THEME.fonts.headingFont,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.85,
              color: BRAND_THEME.colors.textPrimaryDark,
              textShadow: '0 12px 36px rgba(0, 0, 0, 0.55)',
            }}
          >
            «وَذَكِّرْ فَإِنَّ{' '}
            <span style={{ color: BRAND_THEME.colors.accentGold }}>الذِّكْرَىٰ</span>
            <br />
            تَنفَعُ الْمُؤْمِنِينَ»
          </h1>
        </MaskedReveal>

        {/* Surah badge */}
        <MaskedReveal delay={64} direction="up" distance={32} paddingY={18} sfx="pop" sfxVolume={0.2}>
          <div
            style={{
              fontFamily: BRAND_THEME.fonts.bodyFont,
              fontSize: 30,
              fontWeight: 500,
              color: BRAND_THEME.colors.primary,
              lineHeight: 1.75,
              textAlign: 'center',
            }}
          >
            سُورَةُ الذَّارِيَاتِ · الآيَةُ ٥٥
          </div>
        </MaskedReveal>

        {/* Living bottom accent bar keeping late scene alive */}
        <div
          style={{
            width: 300,
            height: 3,
            borderRadius: 2,
            background: `linear-gradient(90deg, rgba(186,133,94,0) 0%, ${BRAND_THEME.colors.accentGold} 50%, rgba(186,133,94,0) 100%)`,
            transform: `scaleX(${ornamentScale})`,
            opacity: interpolate(ornamentScale, [0, 1], [0, 0.9], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        />
      </div>
    </CameraRig>
  );
};
