import React from 'react';
import {
  Anchor,
  CloudOff,
  type LucideIcon,
  Mountain,
  ShieldAlert,
  Sparkles,
  Sun,
  Waves,
} from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, MaskedReveal } from '../../../shared';
import { PhraseConfig, getVoiceRmsAtTime } from '../config';

const ICON_MAP: Record<PhraseConfig['iconName'], LucideIcon> = {
  waves: Waves,
  anchor: Anchor,
  'shield-alert': ShieldAlert,
  mountain: Mountain,
  sparkles: Sparkles,
  tornado: Waves,
  'cloud-off': CloudOff,
  sun: Sun,
};

export interface VisualStageCardProps {
  phrase: PhraseConfig;
  children: React.ReactNode;
}

export const VisualStageCard: React.FC<VisualStageCardProps> = ({ phrase, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const entrance = spring({
    frame,
    fps,
    config: BRAND_THEME.physics.defaultSpring,
  });

  const translateY = interpolate(entrance, [0, 1], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(entrance, [0, 1], [0.96, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const breath = 0.5 + 0.5 * Math.sin(frame * 0.04);
  const TitleIcon = ICON_MAP[phrase.iconName];

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'absolute',
        top: 182,
        left: 46,
        right: 46,
        height: 970,
        borderRadius: 38,
        padding: 2,
        background: `linear-gradient(${135 + breath * 25}deg, ${phrase.accentColor}88 0%, rgba(186, 133, 94, 0.34) 48%, ${phrase.secondaryAccent}66 100%)`,
        boxShadow: `0 34px 90px rgba(0, 0, 0, 0.72), 0 0 ${46 + rms * 30}px ${phrase.glowColor}`,
        opacity: interpolate(entrance, [0, 0.3, 1], [0, 0.88, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        transform: `translate3d(0px, ${translateY}px, 0px) scale(${scale})`,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: 36,
          overflow: 'hidden',
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(36, 29, 24, 0.96) 0%, rgba(18, 15, 14, 0.98) 65%, rgba(12, 10, 9, 1) 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '22px 24px 18px',
          boxSizing: 'border-box',
        }}
      >
        {/* Dynamic Voice-Reactive Spotlight Glow */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '52%',
            width: 820,
            height: 820,
            translate: '-50% -50%',
            borderRadius: '50%',
            pointerEvents: 'none',
            background: `radial-gradient(circle, ${phrase.glowColor.replace(/[\d.]+\)$/, `${0.2 + rms * 0.15})`)} 0%, rgba(186, 133, 94, 0.08) 46%, rgba(20, 17, 15, 0) 74%)`,
          }}
        />

        {/* Animated Architectural Corner Brackets */}
        <svg
          width="960"
          height="940"
          viewBox="0 0 960 940"
          style={{
            position: 'absolute',
            inset: 10,
            width: 'calc(100% - 20px)',
            height: 'calc(100% - 20px)',
            pointerEvents: 'none',
            opacity: 0.55 + breath * 0.25,
          }}
        >
          <path d="M 18 58 L 18 18 L 58 18" fill="none" stroke={phrase.accentColor} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 902 18 L 942 18 L 942 58" fill="none" stroke={phrase.accentColor} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 18 882 L 18 922 L 58 922" fill="none" stroke={phrase.accentColor} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 902 922 L 942 922 L 942 882" fill="none" stroke={phrase.accentColor} strokeWidth="2.5" strokeLinecap="round" />
        </svg>

        {/* Top Thematic Header Pill with Real Vector Icon */}
        <div style={{ position: 'relative', zIndex: 3 }}>
          <MaskedReveal delay={2} direction="down" distance={16} paddingY={8}>
            <div
              style={{
                padding: '6px 26px',
                borderRadius: 999,
                border: `1.5px solid ${phrase.accentColor}`,
                backgroundColor: 'rgba(18, 14, 12, 0.86)',
                color: phrase.accentColor,
                fontFamily: BRAND_THEME.fonts.displayFont,
                fontSize: 25,
                fontWeight: 800,
                lineHeight: 1.65,
                boxShadow: `0 8px 24px rgba(0, 0, 0, 0.5), 0 0 20px ${phrase.glowColor}`,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <TitleIcon size={24} strokeWidth={2.2} color={phrase.accentColor} />
              <span>{phrase.title}</span>
            </div>
          </MaskedReveal>
        </div>

        {/* Massive Expressive Visual Diorama (900 x 820 px) */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: 900,
            height: 820,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
