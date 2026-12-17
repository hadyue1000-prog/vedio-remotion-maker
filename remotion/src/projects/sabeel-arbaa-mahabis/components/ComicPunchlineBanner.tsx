import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COMEDY_FONT_FAMILY } from '../config';

export type ComicBannerTone = 'gold' | 'crimson' | 'aqua' | 'coral' | 'cafe' | 'smoke';

export interface ComicPunchlineBannerProps {
  /** Primary bold Arabic punchline text (rendered inside safe zones x ∈ [184, 896]) */
  text: string;
  /** Optional smaller tag line above or below */
  subText?: string;
  /** Local scene second when the comic sticker pops in */
  enterSec: number;
  /** Optional local scene second when the sticker pops out cleanly */
  exitSec?: number;
  /** Vertical top offset in px (default `248`, cleanly below top watermark `188` & above heads!) */
  topPx?: number;
  /** Playful slight comic tilt in degrees */
  tiltDeg?: number;
  tone?: ComicBannerTone;
  fontSize?: number;
}

const TONE_STYLES: Record<
  ComicBannerTone,
  { bg: string; border: string; text: string; shadow: string; subBg: string; subText: string }
> = {
  gold: {
    bg: 'linear-gradient(135deg, #FFE89E 0%, #F0BC52 100%)',
    border: '#3A2310',
    text: '#231409',
    shadow: '0 12px 0 #3A2310, 0 22px 36px rgba(0,0,0,0.45)',
    subBg: '#231409',
    subText: '#FFE89E',
  },
  crimson: {
    bg: 'linear-gradient(135deg, #FF6454 0%, #C82B27 100%)',
    border: '#FFF3DC',
    text: '#FFFBF2',
    shadow: '0 12px 0 #4B1010, 0 22px 38px rgba(0,0,0,0.48)',
    subBg: '#FFE89E',
    subText: '#2A110C',
  },
  aqua: {
    bg: 'linear-gradient(135deg, #6CE0FF 0%, #2492D4 100%)',
    border: '#FFF9EC',
    text: '#FFFFFF',
    shadow: '0 12px 0 #0E3757, 0 22px 38px rgba(0,0,0,0.45)',
    subBg: '#FFE58F',
    subText: '#0E2D45',
  },
  coral: {
    bg: 'linear-gradient(135deg, #FF9966 0%, #E0533C 100%)',
    border: '#FFF6E5',
    text: '#FFFDF7',
    shadow: '0 12px 0 #4D1A12, 0 22px 38px rgba(0,0,0,0.45)',
    subBg: '#1D2B42',
    subText: '#FFE89E',
  },
  cafe: {
    bg: 'linear-gradient(135deg, #B53345 0%, #7A1E2D 100%)',
    border: '#FFE8AD',
    text: '#FFF8EA',
    shadow: '0 12px 0 #2D0D13, 0 22px 38px rgba(0,0,0,0.48)',
    subBg: '#FFE8AD',
    subText: '#3A151B',
  },
  smoke: {
    bg: 'linear-gradient(135deg, #2D2624 0%, #161211 100%)',
    border: '#FF8A4C',
    text: '#FFF4DE',
    shadow: '0 12px 0 #090707, 0 22px 40px rgba(0,0,0,0.56)',
    subBg: '#FF7038',
    subText: '#FFFDF8',
  },
};

/** Native offline system Arabic font (`Noto Naskh Arabic Bold`) — zero HTTP font fetch or delayRender block */
export const OfflineArabicFontFace: React.FC = () => null;

/**
 * Spring-driven Comic Punchline Callout Banner (100% Remotion frame-deterministic, ZERO CSS animations).
 * Always stays strictly inside Dual-UI Safe Zones (`x ∈ [184, 896]`, top >= 235px).
 */
export const ComicPunchlineBanner: React.FC<ComicPunchlineBannerProps> = ({
  text,
  subText,
  enterSec,
  exitSec,
  topPx = 256,
  tiltDeg = -2.2,
  tone = 'gold',
  fontSize = 62,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enterFrame = Math.round(enterSec * fps);
  const exitFrame = exitSec !== undefined ? Math.round(exitSec * fps) : Infinity;

  if (frame < enterFrame - 1 || frame > exitFrame + 10) return null;

  const pop = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 11, stiffness: 230, mass: 0.72 },
  });

  const exitFade =
    exitSec !== undefined
      ? interpolate(frame, [exitFrame - 6, exitFrame + 4], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const scale = interpolate(pop, [0, 1], [0.42, 1]) * interpolate(exitFade, [0, 1], [0.82, 1]);
  const translateY = interpolate(pop, [0, 1], [-44, 0]) + interpolate(exitFade, [0, 1], [-22, 0]);
  const wobble = Math.sin((frame - enterFrame) * 0.22) * 0.75;
  const palette = TONE_STYLES[tone];

  return (
    <div
      dir="rtl"
      style={{
        position: 'absolute',
        top: topPx,
        left: 184,
        right: 184,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: Math.min(1, pop * 1.4) * exitFade,
        transform: `translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(3)}) rotate(${(tiltDeg + wobble).toFixed(2)}deg)`,
        zIndex: 40,
      }}
    >
      {subText && (
        <div
          style={{
            background: palette.subBg,
            color: palette.subText,
            fontFamily: COMEDY_FONT_FAMILY,
            fontSize: Math.round(fontSize * 0.44),
            fontWeight: 700,
            padding: '6px 24px',
            borderRadius: 999,
            marginBottom: -14,
            zIndex: 2,
            boxShadow: '0 6px 16px rgba(0,0,0,0.34)',
            letterSpacing: 0,
            lineHeight: 1.3,
          }}
        >
          {subText}
        </div>
      )}
      <div
        style={{
          background: palette.bg,
          color: palette.text,
          border: `5px solid ${palette.border}`,
          borderRadius: 34,
          padding: subText ? '20px 36px 16px' : '16px 38px',
          fontFamily: COMEDY_FONT_FAMILY,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.28,
          textAlign: 'center',
          boxShadow: palette.shadow,
          maxWidth: '100%',
        }}
      >
        {text}
      </div>
    </div>
  );
};
