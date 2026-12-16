import React, { useId } from 'react';
import { AbsoluteFill, Easing, interpolate, useVideoConfig } from 'remotion';
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';
import {
  clamp01,
  computeDoorwayPolygon,
  easeInOutCubic,
  easeInOutExpo,
  easeOutCubic,
  type DoorwayArchStyle,
  type TransitionFlowDirection,
} from './math';

/* ============================================================================
 * GROUP 1: CHARACTER & ACTION CONTINUITY (01–05)
 * GROUP 2: CAMERA & LENS MOVES (06–10)
 * Strictly 1× `{children}` single-mount, hooks called before boundary exits.
 * ============================================================================ */

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/* 01 — WALK-IN: Natural walking pass-wipe with subtle stride cadence (RTL: Right -> Left) */
export type WalkInTransitionProps = {
  direction?: TransitionFlowDirection;
  silhouetteColor?: string;
  rimColor?: string;
  strideBobPx?: number;
};

const WalkInComponent: React.FC<TransitionPresentationComponentProps<WalkInTransitionProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height } = useVideoConfig();
  const uid = sanitizeId(useId());
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const {
    direction = 'rtl',
    silhouetteColor = '#0E0B09',
    rimColor = '#E6C9A8',
    strideBobPx = 10,
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);
  // Subtle natural double-step vertical bob carrying walking cadence across the cut
  const bobY = Math.sin(p * Math.PI * 2) * strideBobPx * peak;
  const sweepDir = direction === 'ltr' ? 1 : -1;

  // Exiting scene drifts subtly opposite the walking pass and dims gently
  if (!isEntering) {
    const shiftX = sweepDir * eased * 44;
    const scale = 1 - eased * 0.03;
    const shade = 1 - eased * 0.34;
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          transform: `translate3d(${shiftX.toFixed(1)}px, ${(bobY * 0.45).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
          filter: `brightness(${shade.toFixed(3)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  // Sweep edge stays tucked inside a passing dark shoulder/thobe silhouette veil
  const seamPct = direction === 'ltr' ? eased * 124 - 12 : 112 - eased * 124;
  const seamX = (seamPct / 100) * width;
  const veilHalfW = width * (0.2 + peak * 0.14);
  const clipLeft = direction === 'ltr' ? 0 : Math.max(0, Math.min(100, seamPct));
  const clipRight = direction === 'ltr' ? Math.max(0, Math.min(100, 100 - seamPct)) : 0;
  const arriveX = -sweepDir * (1 - eased) * 52;
  const arriveScale = 1.035 - eased * 0.035;
  const gradId = `sabeel-walkin-${uid}`;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill
        style={{
          clipPath: `inset(0% ${clipRight.toFixed(2)}% 0% ${clipLeft.toFixed(2)}%)`,
          transform: `translate3d(${arriveX.toFixed(1)}px, ${bobY.toFixed(1)}px, 0) scale(${arriveScale.toFixed(4)})`,
        }}
      >
        {children}
      </AbsoluteFill>
      {peak > 0.02 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={silhouetteColor} stopOpacity={0} />
              <stop offset="28%" stopColor={silhouetteColor} stopOpacity={0.94} />
              <stop offset="50%" stopColor={silhouetteColor} stopOpacity={0.99} />
              <stop offset="72%" stopColor={silhouetteColor} stopOpacity={0.94} />
              <stop offset="100%" stopColor={silhouetteColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          {/* Organic curved shoulder/thobe silhouette passing close across camera lens */}
          <path
            d={`M ${(seamX - veilHalfW).toFixed(1)} ${height + 40}
                Q ${(seamX - veilHalfW * 0.85).toFixed(1)} ${(height * 0.34).toFixed(1)} ${seamX.toFixed(1)} ${(-40 + Math.abs(bobY) * 1.4).toFixed(1)}
                Q ${(seamX + veilHalfW * 0.85).toFixed(1)} ${(height * 0.34).toFixed(1)} ${(seamX + veilHalfW).toFixed(1)} ${height + 40} Z`}
            fill={`url(#${gradId})`}
            opacity={Math.min(1, peak * 1.35)}
          />
          <line
            x1={seamX + sweepDir * veilHalfW * 0.42}
            y1={0}
            x2={seamX + sweepDir * veilHalfW * 0.28}
            y2={height}
            stroke={rimColor}
            strokeWidth={3}
            opacity={peak * 0.32}
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 01 — Walk-In */
export const walkInTransition = (
  props: WalkInTransitionProps = {}
): TransitionPresentation<WalkInTransitionProps> => ({
  component: WalkInComponent,
  props,
});

/* 02 — RUNNING MATCH: High-momentum sprint match cut with forward lean & stride snap */
export type RunningMatchTransitionProps = {
  direction?: TransitionFlowDirection;
  accentColor?: string;
  leanDeg?: number;
};

const RunningMatchComponent: React.FC<
  TransitionPresentationComponentProps<RunningMatchTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const { direction = 'rtl', accentColor = '#E6C9A8', leanDeg = 5.5 } = passedProps;
  const p = clamp01(presentationProgress);
  const eased = easeInOutExpo(p);
  const vel = Math.sin(p * Math.PI);
  // Camera tracking RTL forward runner (moving Right -> Left): backdrop slides RIGHT (+X)
  const slideSign = direction === 'ltr' ? -1 : 1;
  const tx = isEntering ? -slideSign * (1 - eased) * width : slideSign * eased * width;
  const strideDip = Math.sin(p * Math.PI * 3) * 14 * vel;
  const skewX = slideSign * leanDeg * vel;
  const stretchX = 1 + vel * 0.14;
  const scaleY = 1 - vel * 0.025;

  return (
    <AbsoluteFill
      style={{
        zIndex: isEntering ? 2 : 1,
        transform: `translate3d(${tx.toFixed(1)}px, ${strideDip.toFixed(1)}px, 0) skewX(${skewX.toFixed(2)}deg) scale(${stretchX.toFixed(4)}, ${scaleY.toFixed(4)})`,
      }}
    >
      {children}
      {isEntering && vel > 0.06 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: vel * 0.58 }}
        >
          {Array.from({ length: 10 }).map((_, i) => {
            const y = height * (0.14 + i * 0.08);
            const len = width * (0.24 + (i % 3) * 0.16);
            const x = ((i * 211 + p * width * 1.45 * slideSign) % (width + len) + (width + len)) % (width + len) - len;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={len}
                height={i % 2 === 0 ? 4 : 2}
                rx={2}
                fill={accentColor}
                opacity={0.35 + (i % 3) * 0.18}
              />
            );
          })}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 02 — Running Match */
export const runningMatchTransition = (
  props: RunningMatchTransitionProps = {}
): TransitionPresentation<RunningMatchTransitionProps> => ({
  component: RunningMatchComponent,
  props,
});

/* 03 — DOORWAY: Architectural / Islamic pointed arch threshold opening into the next realm */
export type DoorwayTransitionProps = {
  archStyle?: DoorwayArchStyle;
  centerX?: number;
  floorYPct?: number;
  frameColor?: string;
  jambColor?: string;
  glowColor?: string;
};

const DoorwayComponent: React.FC<TransitionPresentationComponentProps<DoorwayTransitionProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height } = useVideoConfig();
  const uid = sanitizeId(useId());
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const {
    archStyle = 'islamicPointed',
    centerX = 50,
    floorYPct = 82,
    frameColor = '#E6C9A8',
    jambColor = '#1C140F',
    glowColor = '#FFE4A6',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);

  if (!isEntering) {
    const pushScale = 1 + eased * 0.24;
    const dim = 1 - eased * 0.48;
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          transformOrigin: `${centerX}% ${Math.min(72, floorYPct - 22)}%`,
          transform: `scale(${pushScale.toFixed(4)})`,
          filter: `brightness(${dim.toFixed(3)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const poly = computeDoorwayPolygon(width, height, p, archStyle, centerX, floorYPct);
  const innerScale = interpolate(eased, [0, 1], [1.14, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const doorW = Math.max(0, (poly.rightX - poly.leftX) * 0.5);
  const leafOpen = Math.max(0, 1 - eased * 1.18);
  const spillId = `sabeel-door-spill-${uid}`;
  const cx = (centerX / 100) * width;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      {/* Soft warm threshold light spilling onto exiting floor before portal fills frame */}
      {peak > 0.04 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: peak * 0.55 }}
        >
          <defs>
            <linearGradient id={spillId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={glowColor} stopOpacity={0.75} />
              <stop offset="100%" stopColor={glowColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <polygon
            points={`${poly.leftX.toFixed(1)},${poly.bottomY.toFixed(1)} ${poly.rightX.toFixed(1)},${poly.bottomY.toFixed(1)} ${(poly.rightX + width * 0.22).toFixed(1)},${height} ${(poly.leftX - width * 0.22).toFixed(1)},${height}`}
            fill={`url(#${spillId})`}
          />
        </svg>
      )}
      <AbsoluteFill
        style={{
          clipPath: poly.cssClipPath,
          transformOrigin: `${centerX}% 55%`,
          transform: `scale(${innerScale.toFixed(4)})`,
        }}
      >
        {children}
      </AbsoluteFill>
      {/* Crisp architectural frame + optional double wooden leaves swinging open */}
      {peak > 0.02 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: Math.min(1, peak * 1.45) }}
        >
          {archStyle === 'doubleLeaves' && leafOpen > 0.02 && (
            <>
              <polygon
                points={`${poly.leftX},${poly.topY} ${poly.leftX + doorW * leafOpen},${poly.topY + 18 * (1 - leafOpen)} ${poly.leftX + doorW * leafOpen},${poly.bottomY - 12 * (1 - leafOpen)} ${poly.leftX},${poly.bottomY}`}
                fill={jambColor}
                stroke={frameColor}
                strokeWidth={3}
                opacity={0.92}
              />
              <polygon
                points={`${poly.rightX},${poly.topY} ${poly.rightX - doorW * leafOpen},${poly.topY + 18 * (1 - leafOpen)} ${poly.rightX - doorW * leafOpen},${poly.bottomY - 12 * (1 - leafOpen)} ${poly.rightX},${poly.bottomY}`}
                fill={jambColor}
                stroke={frameColor}
                strokeWidth={3}
                opacity={0.92}
              />
            </>
          )}
          <polygon
            points={poly.svgPoints}
            fill="none"
            stroke={jambColor}
            strokeWidth={20 * (0.4 + peak * 0.6)}
            strokeLinejoin="round"
            opacity={0.78}
          />
          <polygon
            points={poly.svgPoints}
            fill="none"
            stroke={frameColor}
            strokeWidth={5}
            strokeLinejoin="round"
            opacity={0.92}
          />
          <circle cx={cx} cy={poly.topY} r={5 * peak} fill={glowColor} opacity={peak * 0.9} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 03 — Doorway */
export const doorwayTransition = (
  props: DoorwayTransitionProps = {}
): TransitionPresentation<DoorwayTransitionProps> => ({
  component: DoorwayComponent,
  props,
});

/* 04 — STORY REVEAL: Contemplative curved matte editorial veil rising/sweeping to open a new chapter */
export type StoryRevealTransitionProps = {
  revealFrom?: 'bottom' | 'top' | 'rtl' | 'ltr';
  veilColor?: string;
  accentColor?: string;
};

const StoryRevealComponent: React.FC<
  TransitionPresentationComponentProps<StoryRevealTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const { revealFrom = 'bottom', veilColor = '#1A130E', accentColor = '#E6C9A8' } = passedProps;
  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const crest = Math.sin(p * Math.PI);

  if (!isEntering) {
    const recScale = 1 - eased * 0.045;
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          transform: `scale(${recScale.toFixed(4)})`,
        }}
      >
        {children}
        <AbsoluteFill
          style={{
            backgroundColor: veilColor,
            opacity: eased * 0.56,
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    );
  }

  // Build gentle arched curtain polygon across 18 segments
  const segs = 18;
  const archBow = crest * (revealFrom === 'bottom' || revealFrom === 'top' ? height * 0.09 : width * 0.1);
  const cssPts: string[] = [];
  const linePts: string[] = [];

  if (revealFrom === 'bottom') {
    const baseY = height * (1.06 - eased * 1.18);
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const x = t * width;
      const y = baseY - Math.sin(t * Math.PI) * archBow;
      cssPts.push(`${(t * 100).toFixed(2)}% ${((y / height) * 100).toFixed(2)}%`);
      linePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    cssPts.push('100% 108%', '0% 108%');
  } else if (revealFrom === 'top') {
    const baseY = height * (-0.06 + eased * 1.18);
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const x = t * width;
      const y = baseY + Math.sin(t * Math.PI) * archBow;
      cssPts.push(`${(t * 100).toFixed(2)}% ${((y / height) * 100).toFixed(2)}%`);
      linePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    cssPts.push('100% -8%', '0% -8%');
  } else if (revealFrom === 'rtl') {
    const baseX = width * (1.06 - eased * 1.18);
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const y = t * height;
      const x = baseX - Math.sin(t * Math.PI) * archBow;
      cssPts.push(`${((x / width) * 100).toFixed(2)}% ${(t * 100).toFixed(2)}%`);
      linePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    cssPts.push('108% 100%', '108% 0%');
  } else {
    const baseX = width * (-0.06 + eased * 1.18);
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const y = t * height;
      const x = baseX + Math.sin(t * Math.PI) * archBow;
      cssPts.push(`${((x / width) * 100).toFixed(2)}% ${(t * 100).toFixed(2)}%`);
      linePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    cssPts.push('-8% 100%', '-8% 0%');
  }

  const riseY = revealFrom === 'bottom' ? (1 - eased) * 44 : revealFrom === 'top' ? -(1 - eased) * 44 : 0;
  const arriveScale = 1.04 - eased * 0.04;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill
        style={{
          clipPath: `polygon(${cssPts.join(', ')})`,
          transform: `translate3d(0, ${riseY.toFixed(1)}px, 0) scale(${arriveScale.toFixed(4)})`,
        }}
      >
        {children}
      </AbsoluteFill>
      {crest > 0.03 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: crest * 0.9 }}
        >
          <polyline
            points={linePts.join(' ')}
            fill="none"
            stroke={veilColor}
            strokeWidth={18}
            opacity={0.55}
          />
          <polyline
            points={linePts.join(' ')}
            fill="none"
            stroke={accentColor}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 04 — Story Reveal */
export const storyRevealTransition = (
  props: StoryRevealTransitionProps = {}
): TransitionPresentation<StoryRevealTransitionProps> => ({
  component: StoryRevealComponent,
  props,
});

/* 05 — LOOK & REVEAL: Eyeline-motivated head-turn camera swing revealing off-frame subject */
export type LookAndRevealTransitionProps = {
  /** Gaze look side: `'left'` (RTL forward default), `'right'`, `'up'`, or `'down'` */
  lookDirection?: 'left' | 'right' | 'up' | 'down';
  focalX?: number;
  focalY?: number;
  vignetteColor?: string;
};

const LookAndRevealComponent: React.FC<
  TransitionPresentationComponentProps<LookAndRevealTransitionProps>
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
    lookDirection = 'left',
    focalX = 50,
    focalY = 46,
    vignetteColor = 'rgba(14, 11, 9, 0.72)',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = Easing.bezier(0.32, 0, 0.18, 1)(p);
  const peak = Math.sin(p * Math.PI);

  let tx = 0;
  let ty = 0;
  let rotY = 0;
  let rotX = 0;

  // Looking LEFT pans camera leftward -> exiting drifts RIGHT, entering arrives from LEFT
  if (lookDirection === 'left') {
    tx = isEntering ? -(1 - eased) * width : eased * width;
    rotY = (isEntering ? -1 : 1) * peak * 8;
  } else if (lookDirection === 'right') {
    tx = isEntering ? (1 - eased) * width : -eased * width;
    rotY = (isEntering ? 1 : -1) * peak * 8;
  } else if (lookDirection === 'up') {
    ty = isEntering ? -(1 - eased) * height : eased * height;
    rotX = (isEntering ? 1 : -1) * peak * 6;
  } else {
    ty = isEntering ? (1 - eased) * height : -eased * height;
    rotX = (isEntering ? -1 : 1) * peak * 6;
  }

  const scale = isEntering ? 1.07 - easeOutCubic(p) * 0.07 : 1 + eased * 0.05;

  return (
    <AbsoluteFill style={{ perspective: 1400, zIndex: isEntering ? 2 : 1 }}>
      <AbsoluteFill
        style={{
          transformOrigin: `${focalX}% ${focalY}%`,
          transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
        }}
      >
        {children}
      </AbsoluteFill>
      {isEntering && peak > 0.05 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: peak * 0.55,
            background: `radial-gradient(ellipse at ${focalX}% ${focalY}%, transparent 32%, ${vignetteColor} 100%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/** 05 — Look & Reveal */
export const lookAndRevealTransition = (
  props: LookAndRevealTransitionProps = {}
): TransitionPresentation<LookAndRevealTransitionProps> => ({
  component: LookAndRevealComponent,
  props,
});

/* 06 — PUNCH ZOOM: Rapid exponential impact zoom-in on dramatic beat or punchline */
export type PunchZoomTransitionProps = {
  focalX?: number;
  focalY?: number;
  strength?: number;
  shakePx?: number;
  vignetteTint?: string;
};

const PunchZoomComponent: React.FC<
  TransitionPresentationComponentProps<PunchZoomTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const {
    focalX = 50,
    focalY = 46,
    strength = 1.0,
    shakePx = 5,
    vignetteTint = 'rgba(10, 7, 5, 0.78)',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const cut = 0.48;

  if (!isEntering) {
    if (p >= cut + 0.08) return null;
    const u = clamp01(p / cut);
    const punch = Easing.in(Easing.exp)(u);
    const scale = 1 + punch * 0.95 * strength;
    const opacity = p <= cut ? 1 : clamp01(1 - (p - cut) / 0.08);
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
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: punch * 0.45,
            background: `radial-gradient(ellipse at ${focalX}% ${focalY}%, transparent 28%, ${vignetteTint} 100%)`,
          }}
        />
      </AbsoluteFill>
    );
  }

  if (p < cut - 0.04) return null;
  const u = clamp01((p - cut) / (1 - cut));
  const settle = easeOutCubic(u);
  const startScale = Math.max(0.68, 0.8 - 0.06 * (strength - 1));
  const scale = startScale + (1 - startScale) * settle;
  const damp = Math.pow(1 - u, 2);
  const sx = Math.sin(u * 26) * shakePx * damp;
  const sy = Math.cos(u * 21) * (shakePx * 0.45) * damp;
  const opacity = p < cut ? clamp01((p - (cut - 0.04)) / 0.04) : 1;

  return (
    <AbsoluteFill
      style={{
        zIndex: 1,
        transformOrigin: `${focalX}% ${focalY}%`,
        transform: `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** 06 — Punch Zoom */
export const punchZoomTransition = (
  props: PunchZoomTransitionProps = {}
): TransitionPresentation<PunchZoomTransitionProps> => ({
  component: PunchZoomComponent,
  props,
});

/* 07 — ZOOM OUT: Pull-back optical reveal expanding from intimate detail to wide context */
export type ZoomOutTransitionProps = {
  focalX?: number;
  focalY?: number;
  frameColor?: string;
};

const ZoomOutComponent: React.FC<TransitionPresentationComponentProps<ZoomOutTransitionProps>> = ({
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

  const { focalX = 50, focalY = 48, frameColor = 'rgba(230, 201, 168, 0.42)' } = passedProps;
  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);

  if (!isEntering) {
    const scale = interpolate(eased, [0, 1], [1, 0.52], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const opacity = interpolate(p, [0.08, 0.68], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const radius = eased * 36;
    if (opacity <= 0.005) return null;
    return (
      <AbsoluteFill
        style={{
          zIndex: 2,
          transformOrigin: `${focalX}% ${focalY}%`,
          transform: `scale(${scale.toFixed(4)})`,
          opacity,
          borderRadius: radius,
          overflow: 'hidden',
          boxShadow: `0 0 0 2px ${frameColor}, 0 24px 64px rgba(10, 7, 5, 0.55)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const enterScale = interpolate(eased, [0, 1], [1.46, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const brightness = interpolate(eased, [0, 0.6, 1], [0.7, 0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        zIndex: 1,
        transformOrigin: `${focalX}% ${focalY}%`,
        transform: `scale(${enterScale.toFixed(4)})`,
        filter: `brightness(${brightness.toFixed(3)})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** 07 — Zoom Out */
export const zoomOutTransition = (
  props: ZoomOutTransitionProps = {}
): TransitionPresentation<ZoomOutTransitionProps> => ({
  component: ZoomOutComponent,
  props,
});

/* 08 — WHIP PAN (Official RTL-aware preset wrapper, single-mount responsive) */
export type WhipPanOfficialProps = {
  /** Slide push direction; defaults to `'right'` (Arabic RTL forward pan: next scene arrives from LEFT) */
  direction?: 'left' | 'right' | 'up' | 'down';
  accentColor?: string;
  blurStrength?: number;
};

const WhipPanOfficialComponent: React.FC<
  TransitionPresentationComponentProps<WhipPanOfficialProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const { direction = 'right', accentColor = '#E6C9A8', blurStrength = 12 } = passedProps;
  const p = clamp01(presentationProgress);
  const eased = easeInOutExpo(p);
  const vel = Math.sin(p * Math.PI);

  let tx = 0;
  let ty = 0;
  if (direction === 'left') tx = isEntering ? (1 - eased) * width : -eased * width;
  else if (direction === 'right') tx = isEntering ? -(1 - eased) * width : eased * width;
  else if (direction === 'down') ty = isEntering ? -(1 - eased) * height : eased * height;
  else ty = isEntering ? (1 - eased) * height : -eased * height;

  const isHoriz = direction === 'left' || direction === 'right';
  const stretchX = isHoriz ? 1 + vel * 0.2 : 1 - vel * 0.035;
  const stretchY = isHoriz ? 1 - vel * 0.025 : 1 + vel * 0.15;
  const blurPx = vel * blurStrength;

  return (
    <AbsoluteFill
      style={{
        zIndex: isEntering ? 2 : 1,
        transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${stretchX.toFixed(4)}, ${stretchY.toFixed(4)})`,
        filter: blurPx > 0.4 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
      }}
    >
      {children}
      {isEntering && vel > 0.08 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: vel * 0.68 }}
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const len = (isHoriz ? width : height) * (0.28 + (i % 3) * 0.14);
            if (isHoriz) {
              const x = ((i * 197 + p * width * 1.2) % width) - len * 0.4;
              const y = height * (0.06 + i * 0.08);
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width={len}
                  height={i % 2 === 0 ? 4.5 : 2.2}
                  rx={2.5}
                  fill={accentColor}
                  opacity={0.4 + (i % 3) * 0.14}
                />
              );
            }
            const x = width * (0.06 + i * 0.08);
            const y = ((i * 231 + p * height * 1.1) % height) - len * 0.4;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={i % 2 === 0 ? 4.5 : 2.2}
                height={len}
                rx={2.5}
                fill={accentColor}
                opacity={0.4 + (i % 3) * 0.14}
              />
            );
          })}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 08 — Whip Pan (RTL default: camera sweeps left, next scene enters from left pushing old scene right) */
export const whipPanOfficialTransition = (
  props: WhipPanOfficialProps = {}
): TransitionPresentation<WhipPanOfficialProps> => ({
  component: WhipPanOfficialComponent,
  props,
});

/* 09 — TRACKING: Smooth dignified lateral dolly slide with subtle architectural divider seam */
export type TrackingTransitionProps = {
  direction?: TransitionFlowDirection;
  pillarWidthPx?: number;
  pillarColor?: string;
  trimColor?: string;
};

const TrackingComponent: React.FC<TransitionPresentationComponentProps<TrackingTransitionProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const {
    direction = 'rtl',
    pillarWidthPx = 18,
    pillarColor = '#14110F',
    trimColor = 'rgba(230, 201, 168, 0.5)',
  } = passedProps;

  const p = clamp01(presentationProgress);
  // Steady rail feel: blend 60% smooth linear with 40% gentle cubic easing
  const rail = p * 0.55 + easeInOutCubic(p) * 0.45;
  const edgeAlpha = Math.sin(p * Math.PI);
  const slideSign = direction === 'ltr' ? -1 : 1;
  const tx = isEntering ? -slideSign * (1 - rail) * width : slideSign * rail * width;
  const rotY = slideSign * edgeAlpha * 2.2;

  return (
    <AbsoluteFill style={{ perspective: 1800, zIndex: isEntering ? 2 : 1 }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${tx.toFixed(1)}px, 0, 0) rotateY(${rotY.toFixed(2)}deg)`,
        }}
      >
        {children}
        {isEntering && edgeAlpha > 0.03 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              height,
              width: pillarWidthPx,
              pointerEvents: 'none',
              opacity: Math.min(1, edgeAlpha * 1.4),
              background: pillarColor,
              boxShadow: `0 0 36px rgba(10, 7, 5, 0.65)`,
              ...(slideSign > 0
                ? { right: -pillarWidthPx * 0.5, borderLeft: `2px solid ${trimColor}`, borderRight: `2px solid ${trimColor}` }
                : { left: -pillarWidthPx * 0.5, borderLeft: `2px solid ${trimColor}`, borderRight: `2px solid ${trimColor}` }),
            }}
          />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 09 — Tracking */
export const trackingTransition = (
  props: TrackingTransitionProps = {}
): TransitionPresentation<TrackingTransitionProps> => ({
  component: TrackingComponent,
  props,
});

/* 10 — TILT REVEAL: Vertical crane tilt connecting earth & sky with pitch angle & horizon glow */
export type TiltRevealTransitionProps = {
  /** `'up'` tilts skyward (entering descends from top); `'down'` tilts earthward (entering rises from bottom) */
  tiltDirection?: 'up' | 'down';
  horizonColor?: string;
};

const TiltRevealComponent: React.FC<
  TransitionPresentationComponentProps<TiltRevealTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const { tiltDirection = 'up', horizonColor = 'rgba(255, 224, 156, 0.45)' } = passedProps;
  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);

  const isUp = tiltDirection === 'up';
  const ty = isUp
    ? isEntering
      ? -(1 - eased) * height
      : eased * height
    : isEntering
      ? (1 - eased) * height
      : -eased * height;

  const pitchX = (isUp ? 1 : -1) * (isEntering ? -1 : 1) * peak * 6.5;
  const scale = isEntering ? 1.03 - eased * 0.03 : 1 - eased * 0.025;

  return (
    <AbsoluteFill style={{ perspective: 1500, zIndex: isEntering ? 2 : 1 }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${pitchX.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
        }}
      >
        {children}
        {isEntering && peak > 0.04 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              height: 140,
              pointerEvents: 'none',
              opacity: peak * 0.72,
              ...(isUp
                ? {
                    bottom: -70,
                    background: `linear-gradient(180deg, transparent 0%, ${horizonColor} 50%, transparent 100%)`,
                  }
                : {
                    top: -70,
                    background: `linear-gradient(180deg, transparent 0%, ${horizonColor} 50%, transparent 100%)`,
                  }),
            }}
          />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 10 — Tilt Reveal */
export const tiltRevealTransition = (
  props: TiltRevealTransitionProps = {}
): TransitionPresentation<TiltRevealTransitionProps> => ({
  component: TiltRevealComponent,
  props,
});
