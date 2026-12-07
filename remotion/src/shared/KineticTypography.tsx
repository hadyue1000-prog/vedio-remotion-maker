import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, STUDIO_DEFAULTS } from './brandTheme';

const FONT_STACK = STUDIO_DEFAULTS.typography.fontFamily;

export type KineticTextTone = 'gold' | 'warm' | 'frost' | 'crimson' | 'emerald';

const TONE_PALETTES: Record<
  KineticTextTone,
  { color: string; glow: string; bar: string }
> = {
  gold: {
    color: '#FFF6E4',
    glow: 'rgba(255, 224, 138, 0.42)',
    bar: 'linear-gradient(90deg, transparent 0%, #FFE49C 50%, transparent 100%)',
  },
  warm: {
    color: '#F6F1EA',
    glow: 'rgba(230, 201, 168, 0.36)',
    bar: 'linear-gradient(90deg, transparent 0%, #E6C9A8 50%, transparent 100%)',
  },
  frost: {
    color: '#EAF4FF',
    glow: 'rgba(130, 194, 255, 0.44)',
    bar: 'linear-gradient(90deg, transparent 0%, #8CB6F0 50%, transparent 100%)',
  },
  crimson: {
    color: '#FFF0EE',
    glow: 'rgba(255, 107, 99, 0.46)',
    bar: 'linear-gradient(90deg, transparent 0%, #FF6B63 50%, transparent 100%)',
  },
  emerald: {
    color: '#ECFFF7',
    glow: 'rgba(78, 201, 155, 0.42)',
    bar: 'linear-gradient(90deg, transparent 0%, #4EC99B 50%, transparent 100%)',
  },
};

/* ============================================================================
 * 1. HOOK TITLE BANNER — First 2 Seconds Upper-Third Safe Zone (3–5 Arabic Words)
 * ============================================================================ */

export interface HookTitleBannerProps {
  /** Short vocalized Arabic hook title (3–5 words max, with clean Tashkeel) */
  title: string;
  /** Optional single word inside `title` to accent in champagne gold */
  highlightWord?: string;
  /** Optional concise 1–3 word micro-subtitle beneath the thin gold hairline */
  kicker?: string;
  /** Start time in local scene seconds (default 0 — visible from Frame 0/1!) */
  startSec?: number;
  /** Visible duration in seconds (default 2.15s — crisp first-2-seconds retention hook) */
  durationSec?: number;
  /** Vertical position inside YouTube Shorts upper-third safe zone (default 248) */
  top?: number;
  /** Visual color tone synced with scene lighting mood */
  tone?: KineticTextTone;
  /** Font size in px (default 62) */
  fontSize?: number;
  /** Optional override for local time in seconds (defaults to current Remotion frame/fps) */
  timeSec?: number;
}

export const HookTitleBanner: React.FC<HookTitleBannerProps> = ({
  title,
  highlightWord,
  kicker,
  startSec = 0,
  durationSec = 2.15,
  top = STUDIO_DEFAULTS.safeZones.upperThirdTop + 28,
  tone = 'gold',
  fontSize = STUDIO_DEFAULTS.typography.hookTitleSize,
  timeSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tSec = timeSec !== undefined ? timeSec : frame / Math.max(1, fps);
  const relSec = tSec - startSec;

  if (relSec < -0.02 || relSec > durationSec + 0.05) return null;

  const pal = TONE_PALETTES[tone];

  // Immediate Frame-0 motion: starts already legible (0.82 opacity) and snaps smoothly into full focus in 0.28s
  const enterProgress = spring({
    frame: Math.max(0, Math.round(relSec * fps)),
    fps,
    config: { damping: 14, stiffness: 175, mass: 0.72 },
  });

  const exitStart = Math.max(0.45, durationSec - 0.3);
  const exitT = Easing.in(Easing.cubic)(
    interpolate(relSec, [exitStart, durationSec], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Zero dark fade-in at Frame 0 when startSec === 0
  const enterOpacity =
    startSec <= 0.02
      ? interpolate(enterProgress, [0, 1], [0.84, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : interpolate(enterProgress, [0, 0.65, 1], [0, 0.92, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const opacity = enterOpacity * (1 - exitT);
  const translateY = (1 - enterProgress) * 18 - exitT * 22;
  const scale = 0.96 + enterProgress * 0.04 - exitT * 0.03;
  const barWidth = interpolate(enterProgress, [0, 1], [32, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }) * (1 - exitT * 0.7);

  const renderTitleText = () => {
    if (!highlightWord || !title.includes(highlightWord)) return title;
    const parts = title.split(highlightWord);
    return (
      <>
        {parts.map((part, idx) => (
          <React.Fragment key={idx}>
            {part}
            {idx < parts.length - 1 && (
              <span
                style={{
                  color: '#FFE49C',
                  textShadow: `0 0 28px ${pal.glow}, 0 6px 20px rgba(0, 0, 0, 0.85)`,
                }}
              >
                {highlightWord}
              </span>
            )}
          </React.Fragment>
        ))}
      </>
    );
  };

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'absolute',
        top,
        left: STUDIO_DEFAULTS.safeZones.leftMargin + 20,
        right: STUDIO_DEFAULTS.safeZones.leftMargin + 20,
        zIndex: 38,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        pointerEvents: 'none',
        opacity,
        transform: `translate3d(0px, ${translateY.toFixed(1)}px, 0px) scale(${scale.toFixed(4)})`,
        overflow: 'visible',
      }}
    >
      {/* Soft radial legibility aura — zero hard subtitle box */}
      <div
        style={{
          position: 'absolute',
          inset: '-56px -80px',
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(12, 9, 7, 0.56) 0%, rgba(12, 9, 7, 0.22) 52%, transparent 78%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          fontFamily: FONT_STACK,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.42,
          color: pal.color,
          letterSpacing: '0px',
          padding: '8px 24px',
          textShadow: `0 4px 22px rgba(0, 0, 0, 0.88), 0 0 34px ${pal.glow}`,
        }}
      >
        {renderTitleText()}
      </div>

      {/* Minimalist luminous hairline underline */}
      <div
        style={{
          position: 'relative',
          marginTop: 6,
          width: barWidth,
          height: 3,
          borderRadius: 99,
          background: pal.bar,
          boxShadow: `0 0 18px ${pal.glow}`,
        }}
      />

      {kicker && (
        <div
          style={{
            position: 'relative',
            marginTop: 12,
            fontFamily: FONT_STACK,
            fontSize: Math.round(fontSize * 0.46),
            fontWeight: 500,
            lineHeight: 1.35,
            color: BRAND_THEME.colors.accentGold,
            opacity: 0.9,
            textShadow: '0 3px 14px rgba(0, 0, 0, 0.88)',
          }}
        >
          {kicker}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 2. PEAK-SYNCED KINETIC KEYWORD OVERLAY (Vocal Peak Words ONLY — No Subtitle Spam!)
 * ============================================================================ */

export interface PeakKeywordItem {
  /** Short impactful vocalized Arabic keyword or 2–3 word phrase */
  text: string;
  /** Exact timestamp in local scene seconds (aligned with vocal emphasisPeak) */
  startSec: number;
  /** Short punchy visible duration in seconds (default 1.25s) */
  durationSec?: number;
  /** Visual accent tone matching the vocal mood */
  tone?: KineticTextTone;
  /** Safe-zone vertical anchor */
  position?: 'upper' | 'centerUpper' | 'lowerSafe';
  /** Optional font size override (default 74) */
  fontSize?: number;
}

export interface KineticKeywordOverlayProps {
  cues: PeakKeywordItem[];
  /** Optional local scene seconds override */
  timeSec?: number;
}

const KEYWORD_TOP_BY_POS: Record<NonNullable<PeakKeywordItem['position']>, number> = {
  upper: 285,
  centerUpper: 430,
  lowerSafe: 1365, // Safely above YouTube Shorts bottom UI (1920 - 420 = 1500)
};

export const KineticKeywordOverlay: React.FC<KineticKeywordOverlayProps> = ({ cues, timeSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tSec = timeSec !== undefined ? timeSec : frame / Math.max(1, fps);

  return (
    <>
      {cues.map((cue, idx) => {
        const dur = cue.durationSec ?? 1.25;
        const relSec = tSec - cue.startSec;
        if (relSec < 0 || relSec > dur) return null;

        const pal = TONE_PALETTES[cue.tone ?? 'gold'];
        const pop = spring({
          frame: Math.max(0, Math.round(relSec * fps)),
          fps,
          config: BRAND_THEME.physics.snappySpring,
        });

        const exitStart = Math.max(0.32, dur - 0.24);
        const exitT = Easing.in(Easing.cubic)(
          interpolate(relSec, [exitStart, dur], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );

        const opacity =
          interpolate(pop, [0, 0.35, 1], [0, 0.92, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }) *
          (1 - exitT);
        const scale =
          interpolate(pop, [0, 1], [0.84, 1.0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }) *
          (1 - exitT * 0.04);
        const yShift = (1 - pop) * 16 - exitT * 14;
        const top = KEYWORD_TOP_BY_POS[cue.position ?? 'upper'];

        return (
          <div
            key={`${cue.startSec}-${idx}`}
            dir="rtl"
            lang="ar"
            style={{
              position: 'absolute',
              top,
              left: STUDIO_DEFAULTS.safeZones.leftMargin + 24,
              right: STUDIO_DEFAULTS.safeZones.rightButtonsInset,
              zIndex: 36,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              pointerEvents: 'none',
              opacity,
              transform: `translate3d(0px, ${yShift.toFixed(1)}px, 0px) scale(${scale.toFixed(4)})`,
              overflow: 'visible',
            }}
          >
            <div
              style={{
                position: 'relative',
                padding: '12px 34px',
                fontFamily: FONT_STACK,
                fontSize: cue.fontSize ?? STUDIO_DEFAULTS.typography.peakKeywordSize,
                fontWeight: 700,
                lineHeight: 1.38,
                color: pal.color,
                textShadow: `0 6px 26px rgba(0, 0, 0, 0.9), 0 0 36px ${pal.glow}`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: '-64px -110px',
                  zIndex: -1,
                  background:
                    'radial-gradient(ellipse at 50% 50%, rgba(8, 10, 14, 0.44) 0%, rgba(8, 10, 14, 0.14) 44%, transparent 72%)',
                }}
              />
              {cue.text}
            </div>
          </div>
        );
      })}
    </>
  );
};

/* ============================================================================
 * 3. WATERMARK TYPOGRAPHY — Subtle Translucent Background Depth in Dramatic Scenes
 * ============================================================================ */

export interface WatermarkTypographyProps {
  /** Single monumental Arabic word or short 2-word poetic motif for deep visual depth */
  text: string;
  /** Vertical center in px (default 620 — upper-mid architectural backdrop) */
  y?: number;
  /** Subtle low opacity for atmospheric depth (default 0.075, strictly subtle <= 0.14) */
  opacity?: number;
  /** Font size in px (default 205) */
  fontSize?: number;
  /** Tint color (default champagne gold `#F6E6CE`) */
  color?: string;
  /** Gentle horizontal drift speed in px/sec (default 10) */
  driftSpeedPx?: number;
  /** Optional local scene seconds override */
  timeSec?: number;
}

export const WatermarkTypography: React.FC<WatermarkTypographyProps> = ({
  text,
  y = 580,
  opacity = 0.075,
  fontSize = STUDIO_DEFAULTS.typography.watermarkSize,
  color = '#F6E6CE',
  driftSpeedPx = 10,
  timeSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tSec = timeSec !== undefined ? timeSec : frame / Math.max(1, fps);

  const clampedOpacity = Math.max(0.02, Math.min(0.15, opacity));
  const driftX = Math.sin(tSec * 0.42) * driftSpeedPx * 1.4;
  const breathScale = 1 + Math.sin(tSec * 0.6) * 0.015;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'absolute',
        top: y,
        left: 0,
        right: 0,
        transform: `translate3d(${driftX.toFixed(1)}px, -50%, 0px) scale(${breathScale.toFixed(4)})`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        pointerEvents: 'none',
        userSelect: 'none',
        opacity: clampedOpacity,
        overflow: 'visible',
      }}
    >
      <div
        style={{
          fontFamily: FONT_STACK,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.25,
          color,
          whiteSpace: 'nowrap',
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 72% at 50% 50%, rgba(0,0,0,1) 38%, rgba(0,0,0,0) 100%)',
          maskImage:
            'radial-gradient(ellipse 82% 72% at 50% 50%, rgba(0,0,0,1) 38%, rgba(0,0,0,0) 100%)',
        }}
      >
        {text}
      </div>
    </div>
  );
};
