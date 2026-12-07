import React from 'react';
import { AbsoluteFill, Easing, interpolate } from 'remotion';
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';
import type { HybridTransitionKind } from '../config';

export type CinemaDissolveProps = {
  mode: 'warm-dissolve' | 'dip-espresso' | 'slate-push' | 'amber-bloom' | 'zoom-dissolve';
  glowColor?: string;
};

/**
 * High-taste, feature-film transitions crafted specifically for photorealistic Veo plates.
 * Avoids harsh digital stripes or cartoonish distortion; uses natural optical dissolve,
 * subtle espresso dip, gentle push drift, and warm champagne-gold bloom.
 */
const CinemaDissolveComponent: React.FC<TransitionPresentationComponentProps<CinemaDissolveProps>> = ({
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

  const p = Easing.inOut(Easing.cubic)(presentationProgress);
  const peak = Math.sin(presentationProgress * Math.PI);
  const { mode, glowColor = '#FFE2A0' } = passedProps;

  if (mode === 'dip-espresso') {
    const outOpacity = interpolate(presentationProgress, [0, 0.52], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const inOpacity = interpolate(presentationProgress, [0.42, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const scale = isEntering ? interpolate(p, [0, 1], [1.035, 1]) : interpolate(p, [0, 1], [1, 0.985]);
    return (
      <AbsoluteFill
        style={{
          opacity: isEntering ? inOpacity : outOpacity,
          transform: `scale(${scale.toFixed(4)})`,
          zIndex: isEntering ? 2 : 1,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (mode === 'slate-push') {
    const tx = isEntering ? (1 - p) * 64 : -p * 64;
    const scale = isEntering ? 1.05 - p * 0.05 : 1 + p * 0.03;
    return (
      <AbsoluteFill
        style={{
          opacity: isEntering ? p : 1 - p * 0.85,
          transform: `translate3d(${tx.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`,
          zIndex: isEntering ? 2 : 1,
        }}
      >
        {children}
        {isEntering && peak > 0.05 && (
          <AbsoluteFill
            style={{
              pointerEvents: 'none',
              background: `linear-gradient(90deg, transparent 0%, ${glowColor} 50%, transparent 100%)`,
              opacity: peak * 0.14,
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  if (mode === 'amber-bloom') {
    const scale = isEntering ? interpolate(p, [0, 1], [1.03, 1]) : interpolate(p, [0, 1], [1, 1.04]);
    return (
      <AbsoluteFill
        style={{
          opacity: isEntering ? p : 1 - p,
          transform: `scale(${scale.toFixed(4)})`,
          zIndex: isEntering ? 2 : 1,
        }}
      >
        {children}
        {isEntering && peak > 0.04 && (
          <AbsoluteFill
            style={{
              pointerEvents: 'none',
              background: `radial-gradient(ellipse at 45% 36%, ${glowColor} 0%, rgba(230, 201, 168, 0.25) 42%, transparent 78%)`,
              opacity: peak * 0.34,
              mixBlendMode: 'screen',
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  if (mode === 'zoom-dissolve') {
    const scale = isEntering ? interpolate(p, [0, 1], [0.965, 1]) : interpolate(p, [0, 1], [1, 1.065]);
    return (
      <AbsoluteFill
        style={{
          opacity: isEntering ? p : 1 - p,
          transform: `scale(${scale.toFixed(4)})`,
          zIndex: isEntering ? 2 : 1,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  // Default: silky optical warm-dissolve with subtle breathing scale
  const scale = isEntering ? interpolate(p, [0, 1], [1.02, 1]) : interpolate(p, [0, 1], [1, 1.015]);
  return (
    <AbsoluteFill
      style={{
        opacity: isEntering ? p : 1 - p,
        transform: `scale(${scale.toFixed(4)})`,
        zIndex: isEntering ? 2 : 1,
      }}
    >
      {children}
      {isEntering && peak > 0.06 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background: `radial-gradient(ellipse at 50% 45%, ${glowColor} 0%, transparent 72%)`,
            opacity: peak * 0.1,
            mixBlendMode: 'screen',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export function createHybridTransition(
  kind: HybridTransitionKind
): TransitionPresentation<CinemaDissolveProps> {
  switch (kind) {
    case 'dark-fade-through-espresso':
      return {
        component: CinemaDissolveComponent,
        props: { mode: 'dip-espresso', glowColor: '#BA855E' },
      };
    case 'whip-dissolve-slate':
      return {
        component: CinemaDissolveComponent,
        props: { mode: 'slate-push', glowColor: '#8CB6F0' },
      };
    case 'light-bloom-dissolve-warm':
      return {
        component: CinemaDissolveComponent,
        props: { mode: 'amber-bloom', glowColor: '#FFE2A0' },
      };
    case 'smooth-zoom-dissolve':
      return {
        component: CinemaDissolveComponent,
        props: { mode: 'zoom-dissolve', glowColor: '#E6C9A8' },
      };
    case 'warm-amber-dissolve':
      return {
        component: CinemaDissolveComponent,
        props: { mode: 'amber-bloom', glowColor: '#FFD98A' },
      };
    case 'soft-cross-dissolve-warm':
    default:
      return {
        component: CinemaDissolveComponent,
        props: { mode: 'warm-dissolve', glowColor: '#FFE2A0' },
      };
  }
}
