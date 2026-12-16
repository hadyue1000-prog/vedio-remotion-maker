import React from 'react';
import { AbsoluteFill, Easing, interpolate, useVideoConfig } from 'remotion';
import {
  TransitionSeries,
  type TransitionPresentation,
  type TransitionPresentationComponentProps,
  type TransitionTiming,
} from '@remotion/transitions';
import { computeMaskRevealMetrics } from './transitions/math';

/**
 * Strongly-typed wrapper around `TransitionSeries.Transition` that accepts
 * any custom `TransitionPresentation<P>` without TypeScript narrowing errors.
 */
export const StudioSceneTransition = TransitionSeries.Transition as unknown as <
  P extends Record<string, unknown>,
>(props: {
  presentation?: TransitionPresentation<P>;
  timing: TransitionTiming;
}) => React.ReactElement;

/* 1. WHIP PAN — High-velocity directional camera sweep + motion blur + streaks */
export type WhipPanProps = {
  direction: 'left' | 'right' | 'down' | 'up';
  accentColor?: string;
};

const WhipPanComponent: React.FC<TransitionPresentationComponentProps<WhipPanProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  if (presentationProgress <= 0.001) {
    return presentationDirection === 'exiting' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return presentationDirection === 'entering' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  const { direction, accentColor = '#E6C9A8' } = passedProps;
  const eased = Easing.inOut(Easing.exp)(presentationProgress);
  const velocityPeak = Math.sin(presentationProgress * Math.PI);
  const isEntering = presentationDirection === 'entering';

  let tx = 0;
  let ty = 0;
  if (direction === 'left') tx = isEntering ? (1 - eased) * 1080 : -eased * 1080;
  else if (direction === 'right') tx = isEntering ? -(1 - eased) * 1080 : eased * 1080;
  else if (direction === 'down') ty = isEntering ? -(1 - eased) * 1920 : eased * 1920;
  else ty = isEntering ? (1 - eased) * 1920 : -eased * 1920;

  const isHoriz = direction === 'left' || direction === 'right';
  const stretchX = isHoriz ? 1 + velocityPeak * 0.22 : 1 - velocityPeak * 0.04;
  const stretchY = isHoriz ? 1 - velocityPeak * 0.03 : 1 + velocityPeak * 0.16;
  const blurPx = velocityPeak * 15;

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${stretchX}, ${stretchY})`,
        filter: blurPx > 0.4 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
      }}
    >
      {children}
      {isEntering && velocityPeak > 0.08 && (
        <AbsoluteFill style={{ pointerEvents: 'none', opacity: velocityPeak * 0.72 }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {Array.from({ length: 12 }).map((_, i) => {
              const pos = 120 + i * 155;
              const len = 340 + (i % 3) * 180;
              return isHoriz ? (
                <rect
                  key={i}
                  x={((i * 197 + presentationProgress * 1200) % 1080) - 200}
                  y={pos}
                  width={len}
                  height={i % 2 === 0 ? 5 : 2.5}
                  rx={3}
                  fill={accentColor}
                  opacity={0.45 + (i % 3) * 0.15}
                />
              ) : (
                <rect
                  key={i}
                  x={70 + i * 86}
                  y={((i * 231 + presentationProgress * 1600) % 1920) - 300}
                  width={i % 2 === 0 ? 5 : 2.5}
                  height={len * 1.2}
                  rx={3}
                  fill={accentColor}
                  opacity={0.45 + (i % 3) * 0.15}
                />
              );
            })}
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const whipPanTransition = (props: WhipPanProps): TransitionPresentation<WhipPanProps> => ({
  component: WhipPanComponent,
  props,
});

/* 2. RAZOR SLICE — Clean split halves sliding apart + luminous cut seam */
export type SliceProps = {
  orientation: 'diagonal' | 'horizontal';
  accentColor?: string;
};

const SliceComponent: React.FC<TransitionPresentationComponentProps<SliceProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  if (presentationProgress <= 0.001) {
    return presentationDirection === 'exiting' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return presentationDirection === 'entering' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  const { orientation, accentColor = '#E6C9A8' } = passedProps;
  const eased = Easing.inOut(Easing.cubic)(presentationProgress);
  const isEntering = presentationDirection === 'entering';

  if (isEntering) {
    const scale = interpolate(eased, [0, 1], [0.92, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const brightness = interpolate(eased, [0, 0.4, 1], [0.55, 0.9, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return (
      <AbsoluteFill style={{ transform: `scale(${scale})`, filter: `brightness(${brightness.toFixed(2)})`, zIndex: 1 }}>
        {children}
      </AbsoluteFill>
    );
  }

  const splitDist = eased * 1180;
  const flash = Math.sin(Math.min(1, presentationProgress * 2.1) * Math.PI);
  const halfAClip =
    orientation === 'diagonal'
      ? 'polygon(0% 0%, 100% 0%, 100% 42%, 0% 58%)'
      : 'polygon(0% 0%, 100% 0%, 100% 50%, 0% 50%)';
  const halfBClip =
    orientation === 'diagonal'
      ? 'polygon(0% 58%, 100% 42%, 100% 100%, 0% 100%)'
      : 'polygon(0% 50%, 100% 50%, 100% 100%, 0% 100%)';

  const shiftA =
    orientation === 'diagonal'
      ? `translate3d(${-splitDist * 0.88}px, ${-splitDist * 0.45}px, 0)`
      : `translate3d(0px, ${-splitDist}px, 0)`;
  const shiftB =
    orientation === 'diagonal'
      ? `translate3d(${splitDist * 0.88}px, ${splitDist * 0.45}px, 0)`
      : `translate3d(0px, ${splitDist}px, 0)`;

  return (
    <AbsoluteFill style={{ zIndex: 2, pointerEvents: 'none' }}>
      <AbsoluteFill style={{ clipPath: halfAClip, transform: shiftA }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: halfBClip, transform: shiftB }}>{children}</AbsoluteFill>
      {flash > 0.05 && (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, opacity: flash }}>
          {orientation === 'diagonal' ? (
            <line x1="0" y1={1920 * 0.58} x2="1080" y2={1920 * 0.42} stroke={accentColor} strokeWidth={12 * flash} />
          ) : (
            <line x1="0" y1="960" x2="1080" y2="960" stroke={accentColor} strokeWidth={12 * flash} />
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};

export const sliceTransition = (props: SliceProps): TransitionPresentation<SliceProps> => ({
  component: SliceComponent,
  props,
});

/* 3. MASK REVEAL — Iris / Diamond / Diagonal Wipe with pixel-exact luminous edge trace */
export type MaskRevealTransitionProps = {
  shape: 'iris' | 'diamond' | 'diagonalWipe';
  originX?: number;
  originY?: number;
  ringColor?: string;
  /** Sweep direction for `diagonalWipe`: `'rtl'` (default, Right -> Left for Arabic cinema) or `'ltr'` */
  direction?: 'rtl' | 'ltr';
};

export { computeMaskRevealMetrics };

const MaskRevealComponent: React.FC<TransitionPresentationComponentProps<MaskRevealTransitionProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height } = useVideoConfig();
  if (presentationProgress <= 0.001) {
    return presentationDirection === 'exiting' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return presentationDirection === 'entering' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  const { shape, originX = 50, originY = 46, ringColor = '#FFD678', direction = 'rtl' } = passedProps;
  const eased = Easing.inOut(Easing.cubic)(presentationProgress);
  const isEntering = presentationDirection === 'entering';

  if (!isEntering) {
    const dim = interpolate(eased, [0, 1], [1, 0.58], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const rec = interpolate(eased, [0, 1], [1, 0.96], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return (
      <AbsoluteFill style={{ transform: `scale(${rec})`, filter: `brightness(${dim.toFixed(2)})`, zIndex: 1 }}>
        {children}
      </AbsoluteFill>
    );
  }

  const m = computeMaskRevealMetrics(width, height, eased, originX, originY, direction);

  let clipPath = 'none';
  if (shape === 'iris') {
    clipPath = `circle(${m.irisPct.toFixed(2)}% at ${originX}% ${originY}%)`;
  } else if (shape === 'diamond') {
    clipPath = `polygon(${originX}% ${(originY - m.diamondPct).toFixed(2)}%, ${(originX + m.diamondPct).toFixed(2)}% ${originY}%, ${originX}% ${(originY + m.diamondPct).toFixed(2)}%, ${(originX - m.diamondPct).toFixed(2)}% ${originY}%)`;
  } else if (direction === 'ltr') {
    clipPath = `polygon(0% 0%, ${m.wipeTopPct.toFixed(2)}% 0%, ${m.wipeBottomPct.toFixed(2)}% 100%, 0% 100%)`;
  } else {
    clipPath = `polygon(${m.wipeTopPct.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${m.wipeBottomPct.toFixed(2)}% 100%)`;
  }

  const ringOpacity = Math.sin(presentationProgress * Math.PI) * 0.9;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>
      {ringOpacity > 0.04 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: ringOpacity }}
        >
          {shape === 'iris' && (
            <circle cx={m.cx} cy={m.cy} r={m.irisRadiusPx} fill="none" stroke={ringColor} strokeWidth="6" />
          )}
          {shape === 'diamond' && (
            <polygon
              points={`${m.cx},${m.cy - m.diamondDyPx} ${m.cx + m.diamondDxPx},${m.cy} ${m.cx},${m.cy + m.diamondDyPx} ${m.cx - m.diamondDxPx},${m.cy}`}
              fill="none"
              stroke={ringColor}
              strokeWidth="6"
            />
          )}
          {shape === 'diagonalWipe' && (
            <line
              x1={m.wipeTopX}
              y1={0}
              x2={m.wipeBottomX}
              y2={height}
              stroke={ringColor}
              strokeWidth="6"
            />
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};

export const maskRevealTransition = (
  props: MaskRevealTransitionProps
): TransitionPresentation<MaskRevealTransitionProps> => ({
  component: MaskRevealComponent,
  props,
});

/* 4. STAGGER PANELS — Cascading Venetian studio ribbons with glowing edges */
export type StaggerProps = {
  direction: 'vertical' | 'horizontal';
  bars?: number;
  accentColor?: string;
};

const StaggerComponent: React.FC<TransitionPresentationComponentProps<StaggerProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  if (presentationProgress <= 0.001) {
    return presentationDirection === 'exiting' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return presentationDirection === 'entering' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  const { direction, bars = 6, accentColor = '#E6C9A8' } = passedProps;
  const isEntering = presentationDirection === 'entering';

  if (!isEntering) {
    const scale = interpolate(presentationProgress, [0, 1], [1, 0.94], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const opacity = interpolate(presentationProgress, [0.4, 1], [1, 0.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return <AbsoluteFill style={{ transform: `scale(${scale})`, opacity, zIndex: 1 }}>{children}</AbsoluteFill>;
  }

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      {Array.from({ length: bars }).map((_, idx) => {
        const staggerSpan = 0.42;
        const barStart = (idx / Math.max(1, bars - 1)) * staggerSpan;
        const barEnd = Math.min(1, barStart + (1 - staggerSpan));
        const raw = interpolate(presentationProgress, [barStart, barEnd], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const p = Easing.out(Easing.cubic)(raw);
        const segSize = 100 / bars;
        const a = idx * segSize;
        const b = Math.max(0, 100 - (idx + 1) * segSize);

        const clip =
          direction === 'vertical'
            ? `inset(0% ${b.toFixed(2)}% 0% ${a.toFixed(2)}%)`
            : `inset(${a.toFixed(2)}% 0% ${b.toFixed(2)}% 0%)`;
        const shift =
          direction === 'vertical'
            ? `translate3d(0px, ${(1 - p) * (idx % 2 === 0 ? -1920 : 1920)}px, 0px)`
            : `translate3d(${(1 - p) * (idx % 2 === 0 ? 1080 : -1080)}px, 0px, 0px)`;

        return (
          <AbsoluteFill
            key={idx}
            style={{
              clipPath: clip,
              transform: shift,
              opacity: interpolate(p, [0, 0.15, 1], [0, 1, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            {children}
            {p > 0.04 && p < 0.96 && (
              <div
                style={{
                  position: 'absolute',
                  ...(direction === 'vertical'
                    ? { left: `${a}%`, width: `${segSize}%`, top: idx % 2 === 0 ? undefined : 0, bottom: idx % 2 === 0 ? 0 : undefined, height: 6 }
                    : { top: `${a}%`, height: `${segSize}%`, left: idx % 2 === 0 ? 0 : undefined, right: idx % 2 === 0 ? undefined : 0, width: 6 }),
                  background: accentColor,
                  boxShadow: `0 0 18px ${accentColor}`,
                }}
              />
            )}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * @deprecated Legacy transition that mounts `{children}` `bars` times (6× DOM/CPU cost).
 * Prefer v10 single-mount transitions: `dipToEspressoTransition`, `warmLightWashTransition`,
 * `softPushSlideTransition`, or `irisSilhouetteTransition` (or clean hard cuts!).
 */
export const staggerTransition = (props: StaggerProps): TransitionPresentation<StaggerProps> => ({
  component: StaggerComponent,
  props,
});

/* 5. ZOOM THROUGH — Camera plunges through focal portal with radial burst rays */
export type ZoomThroughProps = {
  focalX?: number;
  focalY?: number;
  glowColor?: string;
};

const ZoomThroughComponent: React.FC<TransitionPresentationComponentProps<ZoomThroughProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  if (presentationProgress <= 0.001) {
    return presentationDirection === 'exiting' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return presentationDirection === 'entering' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  const { focalX = 50, focalY = 44, glowColor = '#FFD678' } = passedProps;
  const eased = Easing.inOut(Easing.exp)(presentationProgress);
  const peak = Math.sin(presentationProgress * Math.PI);
  const isEntering = presentationDirection === 'entering';

  if (!isEntering) {
    const scale = interpolate(eased, [0, 1], [1, 4.2], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const opacity = interpolate(presentationProgress, [0, 0.52, 0.88], [1, 0.72, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const blur = peak * 14;
    return (
      <AbsoluteFill
        style={{
          transformOrigin: `${focalX}% ${focalY}%`,
          transform: `scale(${scale})`,
          opacity,
          filter: blur > 0.5 ? `blur(${blur.toFixed(1)}px)` : undefined,
          zIndex: 2,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const scale = interpolate(eased, [0, 1], [0.42, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = interpolate(presentationProgress, [0.12, 0.62, 1], [0, 0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const blur = (1 - eased) * 10;

  return (
    <AbsoluteFill
      style={{
        transformOrigin: `${focalX}% ${focalY}%`,
        transform: `scale(${scale})`,
        opacity,
        filter: blur > 0.5 ? `blur(${blur.toFixed(1)}px)` : undefined,
        zIndex: 1,
      }}
    >
      {children}
      {peak > 0.1 && (
        <AbsoluteFill style={{ pointerEvents: 'none', opacity: peak * 0.65 }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i / 16) * Math.PI * 2;
              const cx = (focalX / 100) * 1080;
              const cy = (focalY / 100) * 1920;
              const r1 = 180 + peak * 220;
              const r2 = 960;
              return (
                <line
                  key={i}
                  x1={cx + Math.cos(angle) * r1}
                  y1={cy + Math.sin(angle) * r1}
                  x2={cx + Math.cos(angle) * r2}
                  y2={cy + Math.sin(angle) * r2}
                  stroke={glowColor}
                  strokeWidth={i % 2 === 0 ? 4 : 2}
                  strokeLinecap="round"
                  opacity={0.5}
                />
              );
            })}
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const zoomThroughTransition = (props: ZoomThroughProps): TransitionPresentation<ZoomThroughProps> => ({
  component: ZoomThroughComponent,
  props,
});

/* 6. GLITCH TEAR — High-tension chromatic scanline tear strips */
export type GlitchTearProps = {
  accentColor?: string;
};

const GlitchTearComponent: React.FC<TransitionPresentationComponentProps<GlitchTearProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  if (presentationProgress <= 0.001) {
    return presentationDirection === 'exiting' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return presentationDirection === 'entering' ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  const { accentColor = '#FF5555' } = passedProps;
  const isEntering = presentationDirection === 'entering';
  const peak = Math.sin(presentationProgress * Math.PI);
  const bands = 8;

  if (!isEntering) {
    if (presentationProgress >= 0.58) return null;
    const jitter = Math.sin(presentationProgress * 46) * 28 * peak;
    return (
      <AbsoluteFill
        style={{
          transform: `translate3d(${jitter}px, 0, 0) scale(${1 + peak * 0.05})`,
          opacity: interpolate(presentationProgress, [0.35, 0.58], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          zIndex: 1,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      {Array.from({ length: bands }).map((_, i) => {
        const y0 = (i / bands) * 100;
        const y1 = Math.max(0, 100 - ((i + 1) / bands) * 100);
        const dir = i % 2 === 0 ? 1 : -1;
        const settle = Easing.out(Easing.cubic)(
          interpolate(presentationProgress, [0.18 + (i % 3) * 0.06, 0.92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const shiftX = dir * (1 - settle) * (160 + (i % 4) * 55);
        return (
          <AbsoluteFill
            key={i}
            style={{
              clipPath: `inset(${y0.toFixed(1)}% 0% ${y1.toFixed(1)}% 0%)`,
              transform: `translate3d(${shiftX}px, 0, 0)`,
              opacity: interpolate(presentationProgress, [0.18, 0.42], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            {children}
          </AbsoluteFill>
        );
      })}
      {peak > 0.25 && (
        <AbsoluteFill style={{ pointerEvents: 'none', opacity: peak * 0.55 }}>
          {[220, 610, 980, 1340, 1610].map((y, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                top: y + Math.sin(presentationProgress * 30 + idx) * 24,
                left: 0,
                right: 0,
                height: idx % 2 === 0 ? 7 : 3,
                background: idx % 2 === 0 ? accentColor : '#E6C9A8',
                boxShadow: `0 0 16px ${accentColor}`,
              }}
            />
          ))}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * @deprecated Legacy transition that mounts `{children}` 8 times (8× DOM/CPU cost).
 * Prefer v10 single-mount transitions: `dipToEspressoTransition`, `warmLightWashTransition`,
 * `softPushSlideTransition`, or `irisSilhouetteTransition`.
 */
export const glitchTearTransition = (props: GlitchTearProps): TransitionPresentation<GlitchTearProps> => ({
  component: GlitchTearComponent,
  props,
});

/* ============================================================================
 * v10.0 FAST SINGLE-MOUNT CINEMATIC TRANSITIONS (1× children mount, ZERO blur!)
 * ============================================================================ */

/* 7. DIP TO ESPRESSO — Dignified contemplative breath cut through dark Sabeel espresso */
export type DipToEspressoProps = {
  color?: string;
};

const DipToEspressoComponent: React.FC<TransitionPresentationComponentProps<DipToEspressoProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { color = '#0E0B09' } = passedProps;
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  if (!isEntering) {
    if (presentationProgress >= 0.5) return null;
    const dip = Easing.in(Easing.quad)(presentationProgress / 0.5);
    return (
      <AbsoluteFill style={{ zIndex: 1 }}>
        {children}
        <AbsoluteFill style={{ backgroundColor: color, opacity: dip, pointerEvents: 'none' }} />
      </AbsoluteFill>
    );
  }

  if (presentationProgress < 0.5) return null;
  const reveal = 1 - Easing.out(Easing.quad)((presentationProgress - 0.5) / 0.5);
  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      {children}
      <AbsoluteFill style={{ backgroundColor: color, opacity: reveal, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

export const dipToEspressoTransition = (
  props: DipToEspressoProps = {}
): TransitionPresentation<DipToEspressoProps> => ({
  component: DipToEspressoComponent,
  props,
});

/* 8. WARM LIGHT WASH — Soft radial dawn/mercy bloom between dark reflection and hope */
export type WarmLightWashProps = {
  glowColor?: string;
  coreColor?: string;
};

const WarmLightWashComponent: React.FC<TransitionPresentationComponentProps<WarmLightWashProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { glowColor = '#FFE4A6', coreColor = '#FFF8E8' } = passedProps;
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const mix = Easing.inOut(Easing.cubic)(presentationProgress);
  const bloom = Math.sin(presentationProgress * Math.PI);

  if (!isEntering) {
    return (
      <AbsoluteFill style={{ opacity: 1 - mix, zIndex: 1 }}>
        {children}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ opacity: mix }}>{children}</AbsoluteFill>
      {bloom > 0.02 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: bloom * 0.62,
            background: `radial-gradient(ellipse at 50% 42%, ${coreColor} 0%, ${glowColor} 44%, transparent 88%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const warmLightWashTransition = (
  props: WarmLightWashProps = {}
): TransitionPresentation<WarmLightWashProps> => ({
  component: WarmLightWashComponent,
  props,
});

/* 9. SOFT PUSH SLIDE — Crisp single-mount directional camera slide with subtle hairline edge */
export type SoftPushSlideProps = {
  direction: 'left' | 'right' | 'up' | 'down';
  accentColor?: string;
};

const SoftPushSlideComponent: React.FC<TransitionPresentationComponentProps<SoftPushSlideProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height } = useVideoConfig();
  const { direction, accentColor = 'rgba(230, 201, 168, 0.55)' } = passedProps;
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const eased = Easing.inOut(Easing.cubic)(presentationProgress);
  const edgeAlpha = Math.sin(presentationProgress * Math.PI);

  let tx = 0;
  let ty = 0;
  if (direction === 'left') tx = isEntering ? (1 - eased) * width : -eased * width;
  else if (direction === 'right') tx = isEntering ? -(1 - eased) * width : eased * width;
  else if (direction === 'up') ty = isEntering ? (1 - eased) * height : -eased * height;
  else ty = isEntering ? -(1 - eased) * height : eased * height;

  const scale = isEntering ? 1 : 1 - eased * 0.03;

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
        zIndex: isEntering ? 2 : 1,
      }}
    >
      {children}
      {isEntering && edgeAlpha > 0.05 && (
        <div
          style={{
            position: 'absolute',
            pointerEvents: 'none',
            opacity: edgeAlpha,
            ...(direction === 'left'
              ? { left: 0, top: 0, bottom: 0, width: 3, background: accentColor }
              : direction === 'right'
                ? { right: 0, top: 0, bottom: 0, width: 3, background: accentColor }
                : direction === 'up'
                  ? { top: 0, left: 0, right: 0, height: 3, background: accentColor }
                  : { bottom: 0, left: 0, right: 0, height: 3, background: accentColor }),
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const softPushSlideTransition = (
  props: SoftPushSlideProps
): TransitionPresentation<SoftPushSlideProps> => ({
  component: SoftPushSlideComponent,
  props,
});

/**
 * Arabic RTL forward scene slide: next scene enters from the LEFT pushing the current scene RIGHT
 * (mirrors turning an Arabic book page / camera tracking Right -> Left progression).
 */
export const rtlForwardSlideTransition = (props: { accentColor?: string } = {}): TransitionPresentation<SoftPushSlideProps> =>
  softPushSlideTransition({ direction: 'right', accentColor: props.accentColor });

/**
 * Arabic RTL return / flashback slide: previous/memory scene enters from the RIGHT pushing current scene LEFT.
 */
export const rtlBackSlideTransition = (props: { accentColor?: string } = {}): TransitionPresentation<SoftPushSlideProps> =>
  softPushSlideTransition({ direction: 'left', accentColor: props.accentColor });

/* 10. IRIS SILHOUETTE — Clean pixel-exact circular aperture reveal (1× mount, zero blur) */
export const irisSilhouetteTransition = (props: {
  originX?: number;
  originY?: number;
  ringColor?: string;
} = {}): TransitionPresentation<MaskRevealTransitionProps> =>
  maskRevealTransition({
    shape: 'iris',
    originX: props.originX ?? 50,
    originY: props.originY ?? 46,
    ringColor: props.ringColor ?? '#E6C9A8',
  });

/* ============================================================================
 * OFFICIAL SABEEL 30-TRANSITION LIBRARY (01–30 · Single-Mount · RTL-Aware)
 * See `.agent/rules/transitions-catalog.md` for full selection guidelines.
 * ============================================================================ */
export {
  OFFICIAL_TRANSITION_CATALOG,
  OFFICIAL_TRANSITIONS_BY_ID,
  OFFICIAL_TRANSITIONS_BY_SLUG,
  getOfficialTransitionMeta,
  recommendTransitionsForMood,
  createOfficialTransition,
  // Pure transition math & choreography helpers
  computeDeckleEdgePoints,
  computeDoorwayPolygon,
  computeGraphicMatchPath,
  computeMorphPolygon,
  computePageFlipAngles,
  computeSpeedRampProgress,
  computeSpeedRampTime,
  computeSplitScreenRatio,
  computeTransitionParticles,
  resolveRtlHorizontalSign,
  // 01–10: Character & Camera
  walkInTransition,
  runningMatchTransition,
  doorwayTransition,
  storyRevealTransition,
  lookAndRevealTransition,
  punchZoomTransition,
  zoomOutTransition,
  whipPanOfficialTransition,
  trackingTransition,
  tiltRevealTransition,
  // 11–24: Material & Atmosphere
  morphTransition,
  shapeWipeTransition,
  drawOnTransition,
  paperCutTransition,
  particleTransformationTransition,
  foregroundWipeTransition,
  dayToNightTransition,
  parallaxTransition,
  irisTransition,
  environmentalSweepTransition,
  flashTransition,
  shadowRevealTransition,
  motionBlurTransition,
  silhouetteFadeTransition,
  // 25–30: Editorial, 3D & Match Cuts
  splitScreenTransition,
  rotation3dTransition,
  pageFlipTransition,
  speedRampTransition,
  flyThroughTransition,
  graphicMatchCutTransition,
} from './transitions';
export type {
  HalalTransitionSfxRef,
  OfficialTransitionId,
  OfficialTransitionKey,
  OfficialTransitionMeta,
  OfficialTransitionSlug,
  RecommendTransitionsOptions,
  TransitionCategory,
  TransitionFlowDirection,
  TransitionIntegrationMode,
  TransitionIntensity,
  DecklePoint,
  DoorwayArchStyle,
  GraphicMatchMotif,
  MorphVariant,
  PageFlipMetrics,
  PolygonPair,
  SpeedRampProgressResult,
  TransitionParticleSpec,
  WalkInTransitionProps,
  RunningMatchTransitionProps,
  DoorwayTransitionProps,
  StoryRevealTransitionProps,
  LookAndRevealTransitionProps,
  PunchZoomTransitionProps,
  ZoomOutTransitionProps,
  WhipPanOfficialProps,
  TrackingTransitionProps,
  TiltRevealTransitionProps,
  MorphTransitionProps,
  ShapeWipeKind,
  ShapeWipeTransitionProps,
  DrawOnTransitionProps,
  PaperCutTransitionProps,
  ParticleTransformationTransitionProps,
  ForegroundWipeMotif,
  ForegroundWipeTransitionProps,
  DayToNightTransitionProps,
  ParallaxTransitionProps,
  IrisTransitionProps,
  EnvironmentalElement,
  EnvironmentalSweepTransitionProps,
  FlashTone,
  FlashTransitionProps,
  ShadowRevealTransitionProps,
  MotionBlurTransitionProps,
  SilhouetteFadeTransitionProps,
  SplitScreenTransitionProps,
  Rotation3dTransitionProps,
  PageFlipTransitionProps,
  SpeedRampTransitionProps,
  FlyThroughTransitionProps,
  GraphicMatchCutTransitionProps,
} from './transitions';
