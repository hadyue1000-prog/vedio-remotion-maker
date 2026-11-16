import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import {
  BRAND_THEME,
  CameraRig,
  MaskedReveal,
  MediaShowcase,
} from '../../../shared';

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const rayOpacity = 0.5 + 0.35 * Math.sin(frame * 0.06);
  const pathDash = -(frame * 1.3);

  return (
    <CameraRig theme="dark" zoomFrom={1.01} zoomTo={1.06} showWatermark driftPhaseOffset={2.2}>
      <div
        style={{
          width: '100%',
          height: '100%',
          padding: '140px 88px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 54,
        }}
      >
        {/* 3D elevated geometric window artwork */}
        <MediaShowcase
          delay={0}
          width={760}
          height={540}
          tiltX={2.5}
          tiltY={-3.2}
          caption="مِحْرَابُ السَّكِينَة · نُورٌ عَلَىٰ نُور"
          playSfx
          sfxVolume={0.24}
          fallbackVisual={
            <svg width="520" height="400" viewBox="0 0 520 400">
              <defs>
                <radialGradient id="s3-glow" cx="50%" cy="46%" r="54%">
                  <stop offset="0%" stopColor={BRAND_THEME.colors.accentGold} stopOpacity={rayOpacity} />
                  <stop offset="52%" stopColor={BRAND_THEME.colors.primary} stopOpacity="0.22" />
                  <stop offset="100%" stopColor={BRAND_THEME.colors.backgroundDark} stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="260" cy="185" r="165" fill="url(#s3-glow)" />
              <path
                d="M260 44 C194 94 148 148 148 230 L148 340 L372 340 L372 230 C372 148 326 94 260 44 Z"
                fill="rgba(20, 17, 15, 0.55)"
                stroke={BRAND_THEME.colors.primary}
                strokeWidth="3.5"
              />
              <path
                d="M260 80 C212 120 180 162 180 226 L180 340 L340 340 L340 226 C340 162 308 120 260 80 Z"
                fill="none"
                stroke={BRAND_THEME.colors.accentGold}
                strokeWidth="1.8"
                strokeDasharray="10 8"
                strokeDashoffset={pathDash}
              />
              {/* Serpentine Sabeel path */}
              <path
                d="M204 340 C216 266 302 246 296 196 C292 162 244 166 248 134"
                fill="none"
                stroke={BRAND_THEME.colors.accentGold}
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity={interpolate(frame, [0, 36], [0.25, 0.95], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })}
              />
            </svg>
          }
        />

        {/* Reflection claim stacked cleanly with safe diacritic clearance */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <MaskedReveal
            delay={42}
            direction="up"
            distance={42}
            paddingY={24}
            sfx="impact"
            sfxVolume={0.3}
          >
            <div
              style={{
                fontFamily: BRAND_THEME.fonts.headingFont,
                fontSize: 60,
                fontWeight: 700,
                lineHeight: 1.8,
                color: BRAND_THEME.colors.textPrimaryDark,
                textAlign: 'center',
              }}
            >
              كُلُّ طَرِيقٍ إِلَى اللَّهِ
            </div>
          </MaskedReveal>

          <MaskedReveal
            delay={94}
            direction="up"
            distance={36}
            paddingY={24}
            sfx="pop"
            sfxVolume={0.22}
          >
            <div
              style={{
                fontFamily: BRAND_THEME.fonts.headingFont,
                fontSize: 64,
                fontWeight: 700,
                lineHeight: 1.85,
                color: BRAND_THEME.colors.accentGold,
                textAlign: 'center',
              }}
            >
              يُزْهِرُ بِالسَّكِينَةِ وَالنُّور
            </div>
          </MaskedReveal>
        </div>
      </div>
    </CameraRig>
  );
};
