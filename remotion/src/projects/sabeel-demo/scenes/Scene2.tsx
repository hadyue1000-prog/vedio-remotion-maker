import React from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BRAND_THEME,
  CameraRig,
  GlassCard,
  MaskedReveal,
} from '../../../shared';

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const connectorProgress = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 16, stiffness: 100, mass: 0.9 },
  });

  // Connector path length = 76px; drawn seamlessly between Card 1 bottom-center & Card 2 top-center
  const dashOffset = interpolate(connectorProgress, [0, 1], [76, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const nodeOpacity = interpolate(connectorProgress, [0, 0.5, 1], [0, 0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig theme="light" zoomFrom={1.0} zoomTo={1.045} driftPhaseOffset={1.1}>
      <div
        style={{
          width: '100%',
          height: '100%',
          padding: '130px 92px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <MaskedReveal delay={4} direction="up" distance={44} paddingY={22}>
          <h2
            style={{
              margin: '0 0 42px 0',
              textAlign: 'center',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.7,
              color: BRAND_THEME.colors.textPrimaryLight,
            }}
          >
            نُقَدِّمُ المَعنَى{' '}
            <span style={{ color: BRAND_THEME.colors.primary }}>بِصَفَاءٍ وَعُمق</span>
          </h2>
        </MaskedReveal>

        {/* Centered diagram axis ensuring symmetric edge midpoint anchors across sibling cards */}
        <div
          style={{
            width: 820,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <GlassCard
            delay={26}
            variant="light"
            tiltY={1.5}
            playSfx
            sfxVolume={0.28}
            style={{ width: '100%' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 20,
                  backgroundColor: 'rgba(186, 133, 94, 0.14)',
                  border: `1.5px solid ${BRAND_THEME.colors.primary}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Compass size={38} color={BRAND_THEME.colors.primary} strokeWidth={2} />
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: BRAND_THEME.fonts.displayFont,
                    fontSize: 34,
                    fontWeight: 700,
                    color: BRAND_THEME.colors.textPrimaryLight,
                    lineHeight: 1.65,
                  }}
                >
                  تَدَبُّرٌ هَادِئ
                </div>
                <div
                  style={{
                    fontFamily: BRAND_THEME.fonts.bodyFont,
                    fontSize: 27,
                    fontWeight: 500,
                    color: '#5A4D41',
                    lineHeight: 1.75,
                  }}
                >
                  قِرَاءَةٌ عَمِيقَةٌ تَلْمَسُ القَلْبَ بِعِيداً عَنِ الصَّخَب
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Exact bottom-center (x=32, y=0) to top-center (x=32, y=76) symmetric connector */}
          <svg
            width="64"
            height="76"
            viewBox="0 0 64 76"
            style={{ display: 'block', margin: '0 auto', overflow: 'visible' }}
          >
            <line
              x1="32"
              y1="0"
              x2="32"
              y2="76"
              stroke={BRAND_THEME.colors.primary}
              strokeWidth="3"
              strokeDasharray="76"
              strokeDashoffset={dashOffset}
            />
            <circle
              cx="32"
              cy="38"
              r="7"
              fill={BRAND_THEME.colors.accentGold}
              stroke={BRAND_THEME.colors.primary}
              strokeWidth="2.5"
              opacity={nodeOpacity}
            />
          </svg>

          <GlassCard
            delay={88}
            variant="light"
            tiltY={-1.5}
            playSfx
            sfxVolume={0.28}
            style={{ width: '100%' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 20,
                  backgroundColor: 'rgba(186, 133, 94, 0.14)',
                  border: `1.5px solid ${BRAND_THEME.colors.primary}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Sparkles size={38} color={BRAND_THEME.colors.primary} strokeWidth={2} />
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: BRAND_THEME.fonts.displayFont,
                    fontSize: 34,
                    fontWeight: 700,
                    color: BRAND_THEME.colors.textPrimaryLight,
                    lineHeight: 1.65,
                  }}
                >
                  أَثَرٌ يَبْقَى
                </div>
                <div
                  style={{
                    fontFamily: BRAND_THEME.fonts.bodyFont,
                    fontSize: 27,
                    fontWeight: 500,
                    color: '#5A4D41',
                    lineHeight: 1.75,
                  }}
                >
                  بَصْرِيَّاتٌ مُتْقَنَةٌ تَخْدِمُ الخُشُوعَ وَتَحْفَظُ وَقَارَ الرِّسَالَة
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Late beat pill ensuring crisp snappy hold (~44f) before transition */}
        <MaskedReveal delay={148} direction="up" distance={28} paddingY={18} sfx="pop" sfxVolume={0.2}>
          <div
            style={{
              marginTop: 46,
              padding: '12px 34px',
              borderRadius: 999,
              backgroundColor: BRAND_THEME.colors.backgroundDark,
              color: BRAND_THEME.colors.accentGold,
              fontFamily: BRAND_THEME.fonts.headingFont,
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.75,
              boxShadow: '0 14px 32px rgba(20, 17, 15, 0.2)',
            }}
          >
            سَكِينَةٌ فِي الصُّورَةِ وَالنَّص
          </div>
        </MaskedReveal>
      </div>
    </CameraRig>
  );
};
