import React, { useId } from 'react';
import { AbsoluteFill, interpolate, useVideoConfig } from 'remotion';
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';
import {
  clamp01,
  computeGraphicMatchPath,
  computePageFlipAngles,
  computeSpeedRampProgress,
  computeSplitScreenRatio,
  easeInOutCubic,
  easeInOutExpo,
  type GraphicMatchMotif,
  type TransitionFlowDirection,
} from './math';
import type { OfficialTransitionKey } from './catalog';
import {
  doorwayTransition,
  lookAndRevealTransition,
  punchZoomTransition,
  runningMatchTransition,
  storyRevealTransition,
  tiltRevealTransition,
  trackingTransition,
  walkInTransition,
  whipPanOfficialTransition,
  zoomOutTransition,
} from './groupActionCamera';
import {
  dayToNightTransition,
  drawOnTransition,
  environmentalSweepTransition,
  flashTransition,
  foregroundWipeTransition,
  irisTransition,
  morphTransition,
  motionBlurTransition,
  paperCutTransition,
  parallaxTransition,
  particleTransformationTransition,
  shadowRevealTransition,
  shapeWipeTransition,
  silhouetteFadeTransition,
} from './groupMaterialAtmosphere';

/* ============================================================================
 * GROUP 5: EDITORIAL, 3D & MATCH CUTS (25–30) + UNIFIED DISPATCHER
 * Strictly 1× `{children}` single-mount, hooks called before boundary exits.
 * ============================================================================ */

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/* 25 — SPLIT SCREEN: Comparative side-by-side / top-bottom reveal with 50/50 plateau hold */
export type SplitScreenTransitionProps = {
  layout?: 'vertical' | 'horizontal' | 'diagonal';
  /** In RTL vertical mode: exiting "Before" holds RIGHT half while entering "After" arrives from LEFT */
  direction?: TransitionFlowDirection;
  /** Fraction of transition spent pausing near the 50/50 comparison split (`0..0.55`, default `0.26`) */
  holdCenter?: number;
  dividerColor?: string;
  dividerWidthPx?: number;
};

const SplitScreenComponent: React.FC<
  TransitionPresentationComponentProps<SplitScreenTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const {
    layout = 'vertical',
    direction = 'rtl',
    holdCenter = 0.26,
    dividerColor = '#E6C9A8',
    dividerWidthPx = 6,
  } = passedProps;

  const p = clamp01(presentationProgress);
  const ratio = computeSplitScreenRatio(p, holdCenter);
  const pct = ratio * 100;
  const seamAlpha = Math.sin(p * Math.PI);

  if (layout === 'vertical') {
    if (!isEntering) {
      // RTL: exiting "Before" sits cleanly on the RIGHT side (`pct%..100%`)
      const clip =
        direction === 'rtl'
          ? `inset(0% 0% 0% ${pct.toFixed(2)}%)`
          : `inset(0% ${pct.toFixed(2)}% 0% 0%)`;
      return <AbsoluteFill style={{ zIndex: 1, clipPath: clip }}>{children}</AbsoluteFill>;
    }

    // RTL: entering "After" enters from LEFT (`0%..pct%`), pauses at 50/50, then claims 100%
    const clip =
      direction === 'rtl'
        ? `inset(0% ${(100 - pct).toFixed(2)}% 0% 0%)`
        : `inset(0% 0% 0% ${(100 - pct).toFixed(2)}%)`;
    const seamX = direction === 'rtl' ? (pct / 100) * width : ((100 - pct) / 100) * width;

    return (
      <AbsoluteFill style={{ zIndex: 2 }}>
        <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>
        {seamAlpha > 0.02 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: seamX - dividerWidthPx * 0.5,
              width: dividerWidthPx,
              backgroundColor: dividerColor,
              boxShadow: '0 0 18px rgba(14, 11, 9, 0.55)',
              opacity: Math.min(1, seamAlpha * 1.6),
              pointerEvents: 'none',
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  if (layout === 'horizontal') {
    if (!isEntering) {
      return (
        <AbsoluteFill style={{ zIndex: 1, clipPath: `inset(0% 0% ${pct.toFixed(2)}% 0%)` }}>
          {children}
        </AbsoluteFill>
      );
    }
    const seamY = ((100 - pct) / 100) * height;
    return (
      <AbsoluteFill style={{ zIndex: 2 }}>
        <AbsoluteFill style={{ clipPath: `inset(${(100 - pct).toFixed(2)}% 0% 0% 0%)` }}>
          {children}
        </AbsoluteFill>
        {seamAlpha > 0.02 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: seamY - dividerWidthPx * 0.5,
              height: dividerWidthPx,
              backgroundColor: dividerColor,
              boxShadow: '0 0 18px rgba(14, 11, 9, 0.55)',
              opacity: Math.min(1, seamAlpha * 1.6),
              pointerEvents: 'none',
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  // `'diagonal'` comparative split
  const skew = 16;
  const topPct = -skew + ratio * (100 + skew * 2);
  const botPct = topPct - skew;
  if (!isEntering) {
    return <AbsoluteFill style={{ zIndex: 1 }}>{children}</AbsoluteFill>;
  }
  const clip =
    direction === 'rtl'
      ? `polygon(0% 0%, ${topPct.toFixed(2)}% 0%, ${botPct.toFixed(2)}% 100%, 0% 100%)`
      : `polygon(${(100 - topPct).toFixed(2)}% 0%, 100% 0%, 100% 100%, ${(100 - botPct).toFixed(2)}% 100%)`;
  const x1 = direction === 'rtl' ? (topPct / 100) * width : ((100 - topPct) / 100) * width;
  const x2 = direction === 'rtl' ? (botPct / 100) * width : ((100 - botPct) / 100) * width;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>
      {seamAlpha > 0.02 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: Math.min(1, seamAlpha * 1.6) }}
        >
          <line x1={x1} y1={0} x2={x2} y2={height} stroke={dividerColor} strokeWidth={dividerWidthPx} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 25 — Split Screen */
export const splitScreenTransition = (
  props: SplitScreenTransitionProps = {}
): TransitionPresentation<SplitScreenTransitionProps> => ({
  component: SplitScreenComponent,
  props,
});

/* 26 — 3D ROTATION: True perspective 3D cube-turn or card-flip with light shading */
export type Rotation3dTransitionProps = {
  variant?: 'cubeTurn' | 'cardFlip';
  axis?: 'y' | 'x';
  direction?: TransitionFlowDirection;
  backdropColor?: string;
  edgeColor?: string;
};

const Rotation3dComponent: React.FC<
  TransitionPresentationComponentProps<Rotation3dTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const {
    variant = 'cubeTurn',
    axis = 'y',
    direction = 'rtl',
    backdropColor = '#0E0B09',
    edgeColor = 'rgba(230, 201, 168, 0.55)',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const sign = direction === 'ltr' ? -1 : 1;

  if (variant === 'cardFlip') {
    const angle = isEntering ? sign * (eased - 1) * 180 : sign * eased * 180;
    const isVisible = isEntering ? eased >= 0.5 : eased <= 0.5;
    if (!isVisible) return null;
    const pullBack = 1 - Math.sin(eased * Math.PI) * 0.14;
    const shade = Math.abs(Math.sin((angle * Math.PI) / 180)) * 0.42;
    const rot = axis === 'y' ? `rotateY(${angle.toFixed(2)}deg)` : `rotateX(${angle.toFixed(2)}deg)`;
    return (
      <AbsoluteFill style={{ perspective: 1800, backgroundColor: backdropColor, zIndex: isEntering ? 2 : 1 }}>
        <AbsoluteFill
          style={{
            transform: `scale(${pullBack.toFixed(4)}) ${rot}`,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            boxShadow: `0 0 0 2px ${edgeColor}`,
          }}
        >
          {children}
          <AbsoluteFill style={{ backgroundColor: '#000', opacity: shade, pointerEvents: 'none' }} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // `'cubeTurn'`: adjacent 90-degree architectural faces pivoting seamlessly across hinge
  const isY = axis === 'y';
  const dim = isY ? width : height;
  const angle = isEntering ? sign * (eased - 1) * 90 : sign * eased * 90;
  const translate = isEntering ? -sign * (1 - eased) * dim : sign * eased * dim;
  const origin = isY
    ? isEntering
      ? sign > 0
        ? '100% 50%'
        : '0% 50%'
      : sign > 0
        ? '0% 50%'
        : '100% 50%'
    : isEntering
      ? sign > 0
        ? '50% 100%'
        : '50% 0%'
      : sign > 0
        ? '50% 0%'
        : '50% 100%';
  const shade = Math.min(0.5, Math.abs(Math.sin((angle * Math.PI) / 180)) * 0.52);
  const transform = isY
    ? `translate3d(${translate.toFixed(1)}px, 0, 0) rotateY(${angle.toFixed(2)}deg)`
    : `translate3d(0, ${translate.toFixed(1)}px, 0) rotateX(${(-angle).toFixed(2)}deg)`;

  return (
    <AbsoluteFill
      style={{
        perspective: 1650,
        zIndex: isEntering ? (eased >= 0.5 ? 2 : 1) : eased < 0.5 ? 2 : 1,
      }}
    >
      <AbsoluteFill
        style={{
          transformOrigin: origin,
          transform,
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        {children}
        <AbsoluteFill style={{ backgroundColor: backdropColor, opacity: shade, pointerEvents: 'none' }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 26 — 3D Rotation */
export const rotation3dTransition = (
  props: Rotation3dTransitionProps = {}
): TransitionPresentation<Rotation3dTransitionProps> => ({
  component: Rotation3dComponent,
  props,
});

/* 27 — PAGE FLIP: Authentic Arabic RTL book/Mushaf page turn around RIGHT spine (Left -> Right) */
export type PageFlipTransitionProps = {
  direction?: TransitionFlowDirection;
  pageEdgeColor?: string;
  spineShadowColor?: string;
};

const PageFlipComponent: React.FC<TransitionPresentationComponentProps<PageFlipTransitionProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const {
    direction = 'rtl',
    pageEdgeColor = '#F6F1EA',
    spineShadowColor = 'rgba(14, 11, 9, 0.72)',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const m = computePageFlipAngles(p, direction);
  const isRtl = direction !== 'ltr';

  if (isEntering) {
    // Revealed page sits flat beneath the turning sheet, catching dynamic soft crease shadow from the spine
    const shadowGrad = isRtl
      ? `linear-gradient(270deg, ${spineShadowColor} 0%, rgba(14, 11, 9, 0.28) 32%, transparent 72%)`
      : `linear-gradient(90deg, ${spineShadowColor} 0%, rgba(14, 11, 9, 0.28) 32%, transparent 72%)`;
    return (
      <AbsoluteFill style={{ zIndex: 1 }}>
        {children}
        {m.underShadowAlpha > 0.01 && (
          <AbsoluteFill
            style={{
              pointerEvents: 'none',
              opacity: m.underShadowAlpha,
              background: shadowGrad,
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  if (m.pageOpacity <= 0.01) return null;

  const sheen = m.sheenPositionPct;
  const sheenLow = Math.max(0, sheen - 18).toFixed(1);
  const sheenHigh = Math.min(100, sheen + 18).toFixed(1);

  return (
    <AbsoluteFill style={{ perspective: 2100, zIndex: 2, pointerEvents: 'none' }}>
      <AbsoluteFill
        style={{
          transformOrigin: m.transformOrigin,
          transform: `rotateY(${m.rotateYDeg.toFixed(2)}deg)`,
          opacity: m.pageOpacity,
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          boxShadow: isRtl
            ? `-14px 0 38px rgba(10, 7, 5, 0.45), inset 5px 0 0 ${pageEdgeColor}`
            : `14px 0 38px rgba(10, 7, 5, 0.45), inset -5px 0 0 ${pageEdgeColor}`,
        }}
      >
        {children}
        {/* Curved-paper light sheen */}
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: m.curlShadeAlpha * 0.9,
            background: `linear-gradient(90deg, transparent ${sheenLow}%, rgba(255, 248, 232, 0.42) ${sheen.toFixed(1)}%, transparent ${sheenHigh}%)`,
          }}
        />
        {/* Natural darkening as sheet turns away from front key light */}
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            backgroundColor: '#14110F',
            opacity: m.curlShadeAlpha * 0.65,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 27 — Page Flip (Arabic RTL right-spine default: lifts LEFT edge turning Left -> Right) */
export const pageFlipTransition = (
  props: PageFlipTransitionProps = {}
): TransitionPresentation<PageFlipTransitionProps> => ({
  component: PageFlipComponent,
  props,
});

/* 28 — SPEED RAMP: Exponential time-warp push accelerating into the cut, landing in stillness */
export type SpeedRampTransitionProps = {
  intensity?: number;
  focalX?: number;
  focalY?: number;
  accentColor?: string;
};

const SpeedRampComponent: React.FC<
  TransitionPresentationComponentProps<SpeedRampTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const { intensity = 1.0, focalX = 50, focalY = 48, accentColor = '#FFE4A6' } = passedProps;
  const p = clamp01(presentationProgress);
  const { warped, velocityPeak } = computeSpeedRampProgress(p, intensity);
  const cx = (focalX / 100) * width;
  const cy = (focalY / 100) * height;

  if (!isEntering) {
    if (p >= 0.56) return null;
    const scale = 1 + warped * 0.52 * intensity;
    const opacity = p <= 0.46 ? 1 : clamp01(1 - (p - 0.46) / 0.1);
    return (
      <AbsoluteFill
        style={{
          zIndex: 2,
          transformOrigin: `${focalX}% ${focalY}%`,
          transform: `scale(${scale.toFixed(4)})`,
          opacity,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const enterScale = interpolate(warped, [0.45, 1], [1.22, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const enterOpacity = interpolate(p, [0.42, 0.54], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ zIndex: 1 }}>
      <AbsoluteFill
        style={{
          transformOrigin: `${focalX}% ${focalY}%`,
          transform: `scale(${enterScale.toFixed(4)})`,
          opacity: enterOpacity,
        }}
      >
        {children}
      </AbsoluteFill>
      {velocityPeak > 0.08 && (
        <AbsoluteFill style={{ pointerEvents: 'none', opacity: velocityPeak * 0.55 }}>
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
            {Array.from({ length: 14 }).map((_, i) => {
              const a = (i / 14) * Math.PI * 2 + 0.12;
              const r1 = 290 + (1 - velocityPeak) * 180;
              const r2 = Math.hypot(width, height) * 0.65;
              return (
                <line
                  key={i}
                  x1={cx + Math.cos(a) * r1}
                  y1={cy + Math.sin(a) * r1}
                  x2={cx + Math.cos(a) * r2}
                  y2={cy + Math.sin(a) * r2}
                  stroke={accentColor}
                  strokeWidth={i % 2 === 0 ? 3.2 : 1.8}
                  strokeLinecap="round"
                  opacity={0.45}
                />
              );
            })}
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** 28 — Speed Ramp (also exports `computeSpeedRampTime()` for in-scene time warping!) */
export const speedRampTransition = (
  props: SpeedRampTransitionProps = {}
): TransitionPresentation<SpeedRampTransitionProps> => ({
  component: SpeedRampComponent,
  props,
});

/* 29 — FLY THROUGH: Deep 3D optical plunge through a focal portal/aperture */
export type FlyThroughTransitionProps = {
  focalX?: number;
  focalY?: number;
  glowColor?: string;
  maxZoom?: number;
};

const FlyThroughComponent: React.FC<
  TransitionPresentationComponentProps<FlyThroughTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const uid = sanitizeId(useId());
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const { focalX = 50, focalY = 44, glowColor = '#FFD678', maxZoom = 3.8 } = passedProps;
  const p = clamp01(presentationProgress);
  const eased = easeInOutExpo(p);
  const peak = Math.sin(p * Math.PI);
  const cx = (focalX / 100) * width;
  const cy = (focalY / 100) * height;
  const haloId = `sabeel-fly-${uid}`;

  if (!isEntering) {
    const scale = 1 + eased * (Math.max(1.8, maxZoom) - 1);
    const opacity = interpolate(p, [0, 0.48, 0.84], [1, 0.78, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    if (opacity <= 0.005) return null;
    return (
      <AbsoluteFill
        style={{
          zIndex: 2,
          transformOrigin: `${focalX}% ${focalY}%`,
          transform: `scale(${scale.toFixed(4)})`,
          opacity,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const scale = interpolate(eased, [0, 1], [0.46, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(p, [0.14, 0.58, 1], [0, 0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ zIndex: 1 }}>
      <AbsoluteFill
        style={{
          transformOrigin: `${focalX}% ${focalY}%`,
          transform: `scale(${scale.toFixed(4)})`,
          opacity,
        }}
      >
        {children}
      </AbsoluteFill>
      {peak > 0.05 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: peak * 0.65 }}
        >
          <defs>
            <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={glowColor} stopOpacity={0} />
              <stop offset="68%" stopColor={glowColor} stopOpacity={0.36} />
              <stop offset="100%" stopColor={glowColor} stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={cx} cy={cy} r={140 + eased * width * 0.72} fill={`url(#${haloId})`} />
          <circle
            cx={cx}
            cy={cy}
            r={90 + eased * width * 0.62}
            fill="none"
            stroke={glowColor}
            strokeWidth={3.5 * peak}
            opacity={0.72}
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 29 — Fly Through */
export const flyThroughTransition = (
  props: FlyThroughTransitionProps = {}
): TransitionPresentation<FlyThroughTransitionProps> => ({
  component: FlyThroughComponent,
  props,
});

/* 30 — GRAPHIC MATCH CUT: Shared geometric anchor glyph aligning two visual metaphors */
export type GraphicMatchCutTransitionProps = {
  motif?: GraphicMatchMotif;
  originX?: number;
  originY?: number;
  radiusPx?: number;
  strokeColor?: string;
  glowColor?: string;
  /** Subtle scale breath across the match cut (e.g. `1.06`) */
  scalePulse?: number;
};

const GraphicMatchCutComponent: React.FC<
  TransitionPresentationComponentProps<GraphicMatchCutTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const {
    motif = 'circle',
    originX = 50,
    originY = 46,
    radiusPx = 115,
    strokeColor = '#E6C9A8',
    glowColor = '#FFE4A6',
    scalePulse = 1.05,
  } = passedProps;

  const p = clamp01(presentationProgress);
  const peak = Math.sin(p * Math.PI);
  const cross = interpolate(p, [0.32, 0.68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cx = (originX / 100) * width;
  const cy = (originY / 100) * height;
  const scale = 1 + peak * (scalePulse - 1);

  if (!isEntering) {
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          opacity: 1 - cross,
          transformOrigin: `${originX}% ${originY}%`,
          transform: `scale(${scale.toFixed(4)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const glyphRadius = radiusPx * (0.94 + peak * 0.1);
  const pathD = computeGraphicMatchPath(motif, cx, cy, glyphRadius);

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill
        style={{
          opacity: cross,
          transformOrigin: `${originX}% ${originY}%`,
          transform: `scale(${scale.toFixed(4)})`,
        }}
      >
        {children}
      </AbsoluteFill>
      {peak > 0.03 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: peak * 0.92 }}
        >
          <path
            d={pathD}
            fill="none"
            stroke={glowColor}
            strokeWidth={14 * peak}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.28}
          />
          <path
            d={pathD}
            fill="none"
            stroke={strokeColor}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 30 — Graphic Match Cut */
export const graphicMatchCutTransition = (
  props: GraphicMatchCutTransitionProps = {}
): TransitionPresentation<GraphicMatchCutTransitionProps> => ({
  component: GraphicMatchCutComponent,
  props,
});

/* ============================================================================
 * UNIFIED DISPATCHER — `createOfficialTransition('01'..'30' | slug, options)`
 * ============================================================================ */

const asAnyPresentation = <P extends Record<string, unknown>>(
  presentation: TransitionPresentation<P>
): TransitionPresentation<Record<string, unknown>> =>
  presentation as unknown as TransitionPresentation<Record<string, unknown>>;

export function createOfficialTransition(
  key: OfficialTransitionKey,
  options: Record<string, unknown> = {}
): TransitionPresentation<Record<string, unknown>> {
  switch (key) {
    case '01':
    case 'walk-in':
      return asAnyPresentation(walkInTransition(options));
    case '02':
    case 'running-match':
      return asAnyPresentation(runningMatchTransition(options));
    case '03':
    case 'doorway':
      return asAnyPresentation(doorwayTransition(options));
    case '04':
    case 'story-reveal':
      return asAnyPresentation(storyRevealTransition(options));
    case '05':
    case 'look-and-reveal':
      return asAnyPresentation(lookAndRevealTransition(options));
    case '06':
    case 'punch-zoom':
      return asAnyPresentation(punchZoomTransition(options));
    case '07':
    case 'zoom-out':
      return asAnyPresentation(zoomOutTransition(options));
    case '08':
    case 'whip-pan':
      return asAnyPresentation(whipPanOfficialTransition(options));
    case '09':
    case 'tracking':
      return asAnyPresentation(trackingTransition(options));
    case '10':
    case 'tilt-reveal':
      return asAnyPresentation(tiltRevealTransition(options));
    case '11':
    case 'morph':
      return asAnyPresentation(morphTransition(options));
    case '12':
    case 'shape-wipe':
      return asAnyPresentation(shapeWipeTransition(options));
    case '13':
    case 'draw-on':
      return asAnyPresentation(drawOnTransition(options));
    case '14':
    case 'paper-cut':
      return asAnyPresentation(paperCutTransition(options));
    case '15':
    case 'particle-transformation':
      return asAnyPresentation(particleTransformationTransition(options));
    case '16':
    case 'foreground-wipe':
      return asAnyPresentation(foregroundWipeTransition(options));
    case '17':
    case 'day-to-night':
      return asAnyPresentation(dayToNightTransition(options));
    case '18':
    case 'parallax':
      return asAnyPresentation(parallaxTransition(options));
    case '19':
    case 'iris':
      return asAnyPresentation(irisTransition(options));
    case '20':
    case 'environmental-sweep':
      return asAnyPresentation(environmentalSweepTransition(options));
    case '21':
    case 'flash':
      return asAnyPresentation(flashTransition(options));
    case '22':
    case 'shadow-reveal':
      return asAnyPresentation(shadowRevealTransition(options));
    case '23':
    case 'motion-blur':
      return asAnyPresentation(motionBlurTransition(options));
    case '24':
    case 'silhouette-fade':
      return asAnyPresentation(silhouetteFadeTransition(options));
    case '25':
    case 'split-screen':
      return asAnyPresentation(splitScreenTransition(options));
    case '26':
    case '3d-rotation':
      return asAnyPresentation(rotation3dTransition(options));
    case '27':
    case 'page-flip':
      return asAnyPresentation(pageFlipTransition(options));
    case '28':
    case 'speed-ramp':
      return asAnyPresentation(speedRampTransition(options));
    case '29':
    case 'fly-through':
      return asAnyPresentation(flyThroughTransition(options));
    case '30':
    case 'graphic-match-cut':
      return asAnyPresentation(graphicMatchCutTransition(options));
  }
}
