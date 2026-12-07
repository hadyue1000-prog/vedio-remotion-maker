import React from 'react';
import { AbsoluteFill, Easing, interpolate } from 'remotion';
import {
  TransitionSeries,
  type TransitionPresentation,
  type TransitionPresentationComponentProps,
  type TransitionTiming,
} from '@remotion/transitions';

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

/* 3. MASK REVEAL — Iris / Diamond / Diagonal Wipe with luminous edge trace */
export type MaskRevealTransitionProps = {
  shape: 'iris' | 'diamond' | 'diagonalWipe';
  originX?: number;
  originY?: number;
  ringColor?: string;
};

const MaskRevealComponent: React.FC<TransitionPresentationComponentProps<MaskRevealTransitionProps>> = ({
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
  const { shape, originX = 50, originY = 46, ringColor = '#FFD678' } = passedProps;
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

  let clipPath = 'none';
  if (shape === 'iris') {
    clipPath = `circle(${(eased * 135).toFixed(2)}% at ${originX}% ${originY}%)`;
  } else if (shape === 'diamond') {
    const d = eased * 155;
    clipPath = `polygon(${originX}% ${(originY - d).toFixed(1)}%, ${(originX + d).toFixed(1)}% ${originY}%, ${originX}% ${(originY + d).toFixed(1)}%, ${(originX - d).toFixed(1)}% ${originY}%)`;
  } else {
    const p = eased * 145;
    clipPath = `polygon(0% 0%, ${p.toFixed(1)}% 0%, ${(p - 35).toFixed(1)}% 100%, 0% 100%)`;
  }

  const ringOpacity = Math.sin(presentationProgress * Math.PI) * 0.9;
  const cx = (originX / 100) * 1080;
  const cy = (originY / 100) * 1920;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>
      {ringOpacity > 0.04 && (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: ringOpacity }}>
          {shape === 'iris' && (
            <circle cx={cx} cy={cy} r={Math.max(4, eased * 1460)} fill="none" stroke={ringColor} strokeWidth="8" />
          )}
          {shape === 'diamond' && (() => {
            const dx = eased * 1680;
            const dy = eased * 2100;
            return (
              <polygon
                points={`${cx},${cy - dy} ${cx + dx},${cy} ${cx},${cy + dy} ${cx - dx},${cy}`}
                fill="none"
                stroke={ringColor}
                strokeWidth="8"
              />
            );
          })()}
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

export const glitchTearTransition = (props: GlitchTearProps): TransitionPresentation<GlitchTearProps> => ({
  component: GlitchTearComponent,
  props,
});
