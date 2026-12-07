import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { type KineticTextTone, STUDIO_DEFAULTS } from '../../../shared';
import { HYBRID_CAPTIONS, SABEEL_HUKM_CONFIG } from '../config';

const TONE_STYLES: Record<
  KineticTextTone,
  {
    text: string;
    activeWord: string;
    activeGlow: string;
    rule: string;
    badgeBg: string;
    badgeText: string;
  }
> = {
  gold: {
    text: '#F6F1EA',
    activeWord: '#FFE49C',
    activeGlow: 'rgba(255, 224, 138, 0.45)',
    rule: 'linear-gradient(90deg, transparent 0%, #E6C9A8 50%, transparent 100%)',
    badgeBg: 'rgba(186, 133, 94, 0.22)',
    badgeText: '#FFE49C',
  },
  warm: {
    text: '#F6F1EA',
    activeWord: '#F3D9B5',
    activeGlow: 'rgba(230, 201, 168, 0.36)',
    rule: 'linear-gradient(90deg, transparent 0%, #BA855E 50%, transparent 100%)',
    badgeBg: 'rgba(230, 201, 168, 0.16)',
    badgeText: '#E6C9A8',
  },
  frost: {
    text: '#ECF2FA',
    activeWord: '#B8D4F7',
    activeGlow: 'rgba(140, 182, 240, 0.40)',
    rule: 'linear-gradient(90deg, transparent 0%, #8CB6F0 50%, transparent 100%)',
    badgeBg: 'rgba(140, 182, 240, 0.16)',
    badgeText: '#C9DFFA',
  },
  crimson: {
    text: '#FFF2F0',
    activeWord: '#FF9E94',
    activeGlow: 'rgba(217, 48, 42, 0.45)',
    rule: 'linear-gradient(90deg, transparent 0%, #D96B63 50%, transparent 100%)',
    badgeBg: 'rgba(217, 48, 42, 0.24)',
    badgeText: '#FFB4AC',
  },
  emerald: {
    text: '#F0FAF5',
    activeWord: '#8CE0C0',
    activeGlow: 'rgba(78, 201, 155, 0.38)',
    rule: 'linear-gradient(90deg, transparent 0%, #4EC99B 50%, transparent 100%)',
    badgeBg: 'rgba(78, 201, 155, 0.20)',
    badgeText: '#A8EBD1',
  },
};

const FONT_STACK = STUDIO_DEFAULTS.typography.fontFamily;

/**
 * Sabeel-branded animated Arabic Captions layer driven directly by `scenes.json`.
 * - Clears YouTube Shorts / Reels bottom UI (`bottom: 432px > 420px`) and right action buttons.
 * - Uses Sabeel's `'Dubai'` Arabic typography stack, espresso glass pill & bronze/gold accent hairline.
 * - Highlights spoken words progressively with gentle luminosity (never flashy karaoke spam).
 * - Automatically fades out before the 1.00s `SnappyStingOutro`.
 */
export const HybridCaptionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const outroStart = SABEEL_HUKM_CONFIG.outro.startFrame;

  // Fade completely before outro emblem blooms
  const globalOutroOpacity = interpolate(frame, [outroStart - 12, outroStart - 2], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (globalOutroOpacity <= 0.01) return null;

  // Display actual spoken lines & crisp audience verbal answer ("حرام."); let laughter breathe purely visually!
  const active = HYBRID_CAPTIONS.find((seg) => {
    if (seg.type === 'ambient_event') return false;
    if (seg.type === 'audience_response' && seg.text.startsWith('[')) return false;
    const padOut = 4; // subtle 0.13s visual carry so phrases never blink abruptly
    return frame >= seg.startFrame && frame <= seg.endFrame + padOut;
  });

  if (!active) return null;

  const localFrame = frame - active.startFrame;
  const totalSegFrames = Math.max(10, active.endFrame - active.startFrame);
  const segProgress = Math.max(0, Math.min(1, localFrame / totalSegFrames));

  const enterSpring = spring({
    fps,
    frame: localFrame,
    config: { damping: 16, stiffness: 185, mass: 0.72 },
    durationInFrames: 11,
  });

  const exitOpacity = interpolate(
    frame,
    [active.endFrame - 2, active.endFrame + 4],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) }
  );

  const opacity = enterSpring * exitOpacity * globalOutroOpacity;
  if (opacity <= 0.01) return null;

  const translateY = (1 - enterSpring) * 18;
  const scale = 0.965 + enterSpring * 0.035;
  const palette = TONE_STYLES[active.tone] ?? TONE_STYLES.warm;

  const words = active.text.trim().split(/\s+/);
  const activeWordIdx = Math.min(
    words.length - 1,
    Math.floor(segProgress * words.length * 1.04)
  );
  const isAudienceAnswer = active.type === 'audience_response';
  const isShortPunch = words.length <= 2;

  return (
    <AbsoluteFill
      dir="rtl"
      lang="ar"
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom:
          active.sceneId === 'scene_09'
            ? STUDIO_DEFAULTS.safeZones.bottomUiInset + 158
            : STUDIO_DEFAULTS.safeZones.bottomUiInset + 16,
        paddingLeft: STUDIO_DEFAULTS.safeZones.leftMargin + 8,
        paddingRight: STUDIO_DEFAULTS.safeZones.rightButtonsInset - 12,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          opacity,
          transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
          maxWidth: 856,
        }}
      >
        {isAudienceAnswer && (
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 22,
              fontWeight: 600,
              color: palette.badgeText,
              backgroundColor: palette.badgeBg,
              border: `1px solid ${palette.activeWord}44`,
              padding: '3px 16px',
              borderRadius: 999,
              letterSpacing: 0,
            }}
          >
            {active.speaker}
          </div>
        )}

        <div
          style={{
            background:
              'linear-gradient(180deg, rgba(20, 17, 15, 0.68) 0%, rgba(14, 11, 9, 0.78) 100%)',
            border: '1px solid rgba(230, 201, 168, 0.22)',
            borderRadius: 22,
            padding: isShortPunch ? '16px 40px' : '18px 34px',
            boxShadow:
              '0 14px 36px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 240, 210, 0.08)',
            textAlign: 'center',
            lineHeight: 1.48,
            fontFamily: FONT_STACK,
            fontSize: isShortPunch ? 56 : words.length >= 7 ? 42 : 48,
            fontWeight: 700,
            color: palette.text,
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.65)',
          }}
        >
          {words.map((word, idx) => {
            const isCurrent = idx === activeWordIdx;
            const isSpoken = idx <= activeWordIdx;
            return (
              <span
                key={`${active.id}-${idx}`}
                style={{
                  color: isCurrent ? palette.activeWord : palette.text,
                  opacity: isSpoken ? 1 : 0.68,
                  textShadow: isCurrent
                    ? `0 0 22px ${palette.activeGlow}, 0 2px 10px rgba(0,0,0,0.7)`
                    : '0 2px 10px rgba(0,0,0,0.6)',
                  marginLeft: idx < words.length - 1 ? 11 : 0,
                  display: 'inline-block',
                  transform: isCurrent ? 'translateY(-1.5px)' : 'none',
                }}
              >
                {word}
              </span>
            );
          })}

          {/* Signature thin bronze/gold underline expanding with vocal phrase progress */}
          <div
            style={{
              height: 2.5,
              width: `${Math.round(32 + segProgress * 62)}%`,
              margin: '10px auto 0',
              borderRadius: 2,
              background: palette.rule,
              opacity: 0.78,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
