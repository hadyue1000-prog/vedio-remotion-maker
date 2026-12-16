import React, { useId } from 'react';
import { AbsoluteFill, interpolate, useVideoConfig } from 'remotion';
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';
import {
  clamp01,
  computeDeckleEdgePoints,
  computeDoorwayPolygon,
  computeMaskRevealMetrics,
  computeMorphPolygon,
  computeTransitionParticles,
  easeInOutCubic,
  easeOutCubic,
  seededUnit,
  type MorphVariant,
  type TransitionFlowDirection,
} from './math';

/* ============================================================================
 * GROUP 3: SHAPE, VECTOR & MATERIAL CRAFTS (11–15)
 * GROUP 4: ATMOSPHERIC, NATURAL & LIGHTING (16–24)
 * Strictly 1× `{children}` single-mount, hooks called before boundary exits.
 * ============================================================================ */

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/* 11 — MORPH: Fluid organic silhouette morphing from focal motif into full viewport */
export type MorphTransitionProps = {
  variant?: MorphVariant;
  originX?: number;
  originY?: number;
  rimColor?: string;
  glowColor?: string;
};

const MorphComponent: React.FC<TransitionPresentationComponentProps<MorphTransitionProps>> = ({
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
    variant = 'organic',
    originX = 50,
    originY = 46,
    rimColor = '#E6C9A8',
    glowColor = '#FFE4A6',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);

  if (!isEntering) {
    const sx = 1 - peak * 0.05;
    const sy = 1 + peak * 0.04;
    const dim = 1 - eased * 0.36;
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          transformOrigin: `${originX}% ${originY}%`,
          transform: `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`,
          filter: `brightness(${dim.toFixed(3)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const poly = computeMorphPolygon(width, height, originX, originY, p, variant, 44);
  const enterSx = 1 + peak * 0.04;
  const enterSy = 1 - peak * 0.03;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill
        style={{
          clipPath: poly.cssClipPath,
          transformOrigin: `${originX}% ${originY}%`,
          transform: `scale(${enterSx.toFixed(4)}, ${enterSy.toFixed(4)})`,
        }}
      >
        {children}
      </AbsoluteFill>
      {peak > 0.03 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: peak * 0.88 }}
        >
          <polygon
            points={poly.svgPoints}
            fill="none"
            stroke={glowColor}
            strokeWidth={14 * peak}
            opacity={0.28}
            strokeLinejoin="round"
          />
          <polygon
            points={poly.svgPoints}
            fill="none"
            stroke={rimColor}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 11 — Morph */
export const morphTransition = (
  props: MorphTransitionProps = {}
): TransitionPresentation<MorphTransitionProps> => ({
  component: MorphComponent,
  props,
});

/* 12 — SHAPE WIPE: Geometric Islamic & editorial shape wipes (RTL default) */
export type ShapeWipeKind = 'diagonal' | 'diamond' | 'octagon' | 'arch' | 'chevron' | 'crescent';

export type ShapeWipeTransitionProps = {
  shape?: ShapeWipeKind;
  direction?: TransitionFlowDirection;
  originX?: number;
  originY?: number;
  ringColor?: string;
};

const ShapeWipeComponent: React.FC<
  TransitionPresentationComponentProps<ShapeWipeTransitionProps>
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
    shape = 'diagonal',
    direction = 'rtl',
    originX = 50,
    originY = 46,
    ringColor = '#E6C9A8',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const ringOpacity = Math.sin(p * Math.PI) * 0.9;

  if (!isEntering) {
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          transform: `scale(${(1 - eased * 0.03).toFixed(4)})`,
          filter: `brightness(${(1 - eased * 0.34).toFixed(3)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  let clipPath = 'none';
  let strokeNode: React.ReactNode = null;

  if (shape === 'diagonal' || shape === 'diamond') {
    const m = computeMaskRevealMetrics(width, height, eased, originX, originY, direction);
    if (shape === 'diamond') {
      clipPath = `polygon(${originX}% ${(originY - m.diamondPct).toFixed(2)}%, ${(originX + m.diamondPct).toFixed(2)}% ${originY}%, ${originX}% ${(originY + m.diamondPct).toFixed(2)}%, ${(originX - m.diamondPct).toFixed(2)}% ${originY}%)`;
      strokeNode = (
        <polygon
          points={`${m.cx},${m.cy - m.diamondDyPx} ${m.cx + m.diamondDxPx},${m.cy} ${m.cx},${m.cy + m.diamondDyPx} ${m.cx - m.diamondDxPx},${m.cy}`}
          fill="none"
          stroke={ringColor}
          strokeWidth={5.5}
        />
      );
    } else if (direction === 'ltr') {
      clipPath = `polygon(0% 0%, ${m.wipeTopPct.toFixed(2)}% 0%, ${m.wipeBottomPct.toFixed(2)}% 100%, 0% 100%)`;
      strokeNode = (
        <line x1={m.wipeTopX} y1={0} x2={m.wipeBottomX} y2={height} stroke={ringColor} strokeWidth={5.5} />
      );
    } else {
      clipPath = `polygon(${m.wipeTopPct.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${m.wipeBottomPct.toFixed(2)}% 100%)`;
      strokeNode = (
        <line x1={m.wipeTopX} y1={0} x2={m.wipeBottomX} y2={height} stroke={ringColor} strokeWidth={5.5} />
      );
    }
  } else if (shape === 'octagon') {
    // 8-pointed Rub-el-Hizb inspired chamfered octagon expanding around focal point
    const cx = (originX / 100) * width;
    const cy = (originY / 100) * height;
    const r = Math.hypot(width, height) * 1.15 * eased;
    const pts = Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8 + (1 - eased) * 0.25;
      return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
    });
    clipPath = `polygon(${pts.map((pt) => `${((pt.x / width) * 100).toFixed(2)}% ${((pt.y / height) * 100).toFixed(2)}%`).join(', ')})`;
    strokeNode = (
      <polygon
        points={pts.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')}
        fill="none"
        stroke={ringColor}
        strokeWidth={5.5}
      />
    );
  } else if (shape === 'arch') {
    const arch = computeDoorwayPolygon(width, height, p, 'islamicPointed', originX, 88);
    clipPath = arch.cssClipPath;
    strokeNode = (
      <polygon points={arch.svgPoints} fill="none" stroke={ringColor} strokeWidth={5.5} strokeLinejoin="round" />
    );
  } else if (shape === 'chevron') {
    const tipOffset = 34;
    const head = eased * (100 + tipOffset);
    if (direction === 'rtl') {
      const xTip = 100 - head;
      const xEdge = xTip + tipOffset;
      clipPath = `polygon(${xEdge.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${xEdge.toFixed(2)}% 100%, ${xTip.toFixed(2)}% 50%)`;
      strokeNode = (
        <polyline
          points={`${(xEdge / 100) * width},0 ${(xTip / 100) * width},${height * 0.5} ${(xEdge / 100) * width},${height}`}
          fill="none"
          stroke={ringColor}
          strokeWidth={5.5}
          strokeLinejoin="round"
        />
      );
    } else {
      const xTip = head;
      const xEdge = xTip - tipOffset;
      clipPath = `polygon(0% 0%, ${xEdge.toFixed(2)}% 0%, ${xTip.toFixed(2)}% 50%, ${xEdge.toFixed(2)}% 100%, 0% 100%)`;
      strokeNode = (
        <polyline
          points={`${(xEdge / 100) * width},0 ${(xTip / 100) * width},${height * 0.5} ${(xEdge / 100) * width},${height}`}
          fill="none"
          stroke={ringColor}
          strokeWidth={5.5}
          strokeLinejoin="round"
        />
      );
    }
  } else {
    // `'crescent'`: bold sweeping curved crescent bow advancing RTL (or LTR)
    const segs = 22;
    const bow = Math.sin(p * Math.PI) * 38 + 18;
    const base = direction === 'rtl' ? 100 + bow - eased * (100 + bow * 2) : -bow + eased * (100 + bow * 2);
    const curvePts: string[] = [];
    const svgLine: string[] = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const arc = Math.sin(t * Math.PI) * bow * (direction === 'rtl' ? -1 : 1);
      const xPct = base + arc;
      curvePts.push(`${xPct.toFixed(2)}% ${(t * 100).toFixed(2)}%`);
      svgLine.push(`${((xPct / 100) * width).toFixed(1)},${(t * height).toFixed(1)}`);
    }
    clipPath =
      direction === 'rtl'
        ? `polygon(${curvePts.join(', ')}, 105% 100%, 105% 0%)`
        : `polygon(${curvePts.join(', ')}, -5% 100%, -5% 0%)`;
    strokeNode = (
      <polyline points={svgLine.join(' ')} fill="none" stroke={ringColor} strokeWidth={7} strokeLinecap="round" />
    );
  }

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>
      {ringOpacity > 0.03 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: ringOpacity }}
        >
          {strokeNode}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 12 — Shape Wipe */
export const shapeWipeTransition = (
  props: ShapeWipeTransitionProps = {}
): TransitionPresentation<ShapeWipeTransitionProps> => ({
  component: ShapeWipeComponent,
  props,
});

/* 13 — DRAW-ON: Painterly gouache brush strokes sweeping across the canvas (RTL default) */
export type DrawOnTransitionProps = {
  direction?: TransitionFlowDirection;
  brushColor?: string;
  goldTipColor?: string;
  strokes?: number;
};

const DrawOnComponent: React.FC<TransitionPresentationComponentProps<DrawOnTransitionProps>> = ({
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
    brushColor = '#BA855E',
    goldTipColor = '#FFE2A0',
    strokes = 5,
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);

  if (!isEntering) {
    return (
      <AbsoluteFill style={{ zIndex: 1, filter: `brightness(${(1 - eased * 0.25).toFixed(3)})` }}>
        {children}
      </AbsoluteFill>
    );
  }

  // Build organic multi-bristle sweeping edge polygon (bulletproof across all Chromium compositors)
  const samples = 40;
  const cssPts: string[] = [];
  const bandCount = Math.max(3, Math.min(8, Math.round(strokes)));

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const bandIdx = Math.min(bandCount - 1, Math.floor(t * bandCount));
    const localInBand = (t * bandCount) % 1;
    // Slight top-to-bottom painterly stagger across brush bands
    const stagger = (bandIdx / Math.max(1, bandCount - 1)) * 0.24;
    const bandProg = easeOutCubic(clamp01((p - stagger) / (1 - 0.24)));
    const bristle =
      Math.sin(localInBand * Math.PI) * 9 +
      (seededUnit(i, 913) - 0.5) * 4.5 * peak;
    const xPct =
      direction === 'rtl'
        ? 106 - bandProg * 118 - bristle * peak
        : -6 + bandProg * 118 + bristle * peak;
    cssPts.push(`${xPct.toFixed(2)}% ${(t * 100).toFixed(2)}%`);
  }
  const clipPath =
    direction === 'rtl'
      ? `polygon(${cssPts.join(', ')}, 122% 100%, 122% 0%)`
      : `polygon(${cssPts.join(', ')}, -22% 100%, -22% 0%)`;

  const bandH = height / bandCount;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>
      {peak > 0.02 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {Array.from({ length: bandCount }).map((_, idx) => {
            const stagger = (idx / Math.max(1, bandCount - 1)) * 0.24;
            const bp = easeOutCubic(clamp01((p - stagger) / (1 - 0.24)));
            const bandEnv = Math.sin(bp * Math.PI);
            if (bandEnv <= 0.02) return null;
            const yMid = (idx + 0.5) * bandH;
            const headX = direction === 'rtl' ? width * (1.06 - bp * 1.18) : width * (-0.06 + bp * 1.18);
            const tailLen = width * (0.14 + bandEnv * 0.16);
            const tailX = direction === 'rtl' ? headX + tailLen : headX - tailLen;
            return (
              <g key={idx} opacity={bandEnv * 0.85}>
                <line
                  x1={tailX}
                  y1={yMid}
                  x2={headX}
                  y2={yMid + (idx % 2 === 0 ? -12 : 12)}
                  stroke={brushColor}
                  strokeWidth={bandH * 0.62}
                  strokeLinecap="round"
                  opacity={0.34}
                />
                <line
                  x1={headX + (direction === 'rtl' ? 42 : -42)}
                  y1={yMid}
                  x2={headX}
                  y2={yMid}
                  stroke={goldTipColor}
                  strokeWidth={6}
                  strokeLinecap="round"
                  opacity={0.9}
                />
              </g>
            );
          })}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 13 — Draw-On */
export const drawOnTransition = (
  props: DrawOnTransitionProps = {}
): TransitionPresentation<DrawOnTransitionProps> => ({
  component: DrawOnComponent,
  props,
});

/* 14 — PAPER CUT: Tactile editorial torn-paper layered peel (Matte Paper-Cinema aesthetic) */
export type PaperCutTransitionProps = {
  direction?: TransitionFlowDirection;
  orientation?: 'vertical' | 'horizontal';
  layerColors?: readonly [string, string, string];
  tearAmplitudePx?: number;
  seed?: number;
};

const PaperCutComponent: React.FC<
  TransitionPresentationComponentProps<PaperCutTransitionProps>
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
    direction = 'rtl',
    orientation = 'vertical',
    layerColors = ['#F6F1EA', '#D8C1A4', '#BA855E'],
    tearAmplitudePx = 28,
    seed = 71,
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);

  if (!isEntering) {
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          transform: `scale(${(1 - eased * 0.025).toFixed(4)})`,
          filter: `brightness(${(1 - eased * 0.24).toFixed(3)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const isVert = orientation === 'vertical';
  const span = isVert ? width : height;
  const alongLen = isVert ? height : width;
  const pad = tearAmplitudePx * 3 + 60;
  const mainSeam =
    direction === 'rtl'
      ? span + pad - eased * (span + pad * 2)
      : -pad + eased * (span + pad * 2);

  const mainPts = computeDeckleEdgePoints(alongLen, mainSeam, tearAmplitudePx, 30, orientation, seed);
  const buildCssClip = (pts: readonly { x: number; y: number }[]) => {
    const core = pts.map((pt) => `${((pt.x / width) * 100).toFixed(2)}% ${((pt.y / height) * 100).toFixed(2)}%`);
    if (isVert) {
      return direction === 'rtl'
        ? `polygon(${core.join(', ')}, 130% 100%, 130% 0%)`
        : `polygon(${core.join(', ')}, -30% 100%, -30% 0%)`;
    }
    return direction === 'rtl'
      ? `polygon(${core.join(', ')}, 100% 130%, 0% 130%)`
      : `polygon(${core.join(', ')}, 100% -30%, 0% -30%)`;
  };

  const leadSign = direction === 'rtl' ? -1 : 1;
  const strata = [
    { offset: 86, color: layerColors[2], seedOff: 19 },
    { offset: 52, color: layerColors[1], seedOff: 11 },
    { offset: 22, color: layerColors[0], seedOff: 5 },
  ];

  const makeRibbonPolygon = (
    front: readonly { x: number; y: number }[],
    back: readonly { x: number; y: number }[]
  ) =>
    [...front, ...[...back].reverse()]
      .map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
      .join(' ');

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ clipPath: buildCssClip(mainPts) }}>{children}</AbsoluteFill>
      {peak > 0.015 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {strata.map((s, idx) => {
            const frontSeam = mainSeam + leadSign * s.offset * (0.45 + peak * 0.85);
            const backSeam =
              idx === strata.length - 1
                ? mainSeam
                : mainSeam + leadSign * strata[idx + 1].offset * (0.45 + peak * 0.85);
            const frontPts = computeDeckleEdgePoints(
              alongLen,
              frontSeam,
              tearAmplitudePx * (0.9 + idx * 0.08),
              30,
              orientation,
              seed + s.seedOff
            );
            const backPts =
              idx === strata.length - 1
                ? mainPts
                : computeDeckleEdgePoints(
                    alongLen,
                    backSeam,
                    tearAmplitudePx * (0.9 + (idx + 1) * 0.08),
                    30,
                    orientation,
                    seed + strata[idx + 1].seedOff
                  );
            const shadowPts = frontPts.map((pt) => ({
              x: pt.x + (isVert ? leadSign * 14 : 0),
              y: pt.y + (isVert ? 0 : leadSign * 14),
            }));
            return (
              <g key={idx}>
                <polygon
                  points={makeRibbonPolygon(shadowPts, frontPts)}
                  fill="rgba(14, 11, 9, 0.34)"
                />
                <polygon points={makeRibbonPolygon(frontPts, backPts)} fill={s.color} />
              </g>
            );
          })}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 14 — Paper Cut */
export const paperCutTransition = (
  props: PaperCutTransitionProps = {}
): TransitionPresentation<PaperCutTransitionProps> => ({
  component: PaperCutComponent,
  props,
});

/* 15 — PARTICLE TRANSFORMATION: Feathered dissolve erupting deterministic golden motes */
export type ParticleTransformationTransitionProps = {
  direction?: TransitionFlowDirection;
  particleColor?: string;
  accentColor?: string;
  particleCount?: number;
  seed?: number;
};

const ParticleTransformationComponent: React.FC<
  TransitionPresentationComponentProps<ParticleTransformationTransitionProps>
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
    direction = 'rtl',
    particleColor = '#FFE49C',
    accentColor = '#E6C9A8',
    particleCount = 48,
    seed = 404,
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);

  if (!isEntering) {
    const dim = 1 - eased * 0.38;
    return (
      <AbsoluteFill style={{ zIndex: 1, filter: `brightness(${dim.toFixed(3)})`, opacity: 1 - Math.pow(eased, 2.4) }}>
        {children}
      </AbsoluteFill>
    );
  }

  // Smooth feathered directional dissolve frontier
  const feather = 26;
  const frontPct = -feather + eased * (100 + feather * 2);
  const gradAngle = direction === 'rtl' ? '270deg' : '90deg';
  const stopSolid = Math.max(0, Math.min(100, frontPct - feather * 0.6)).toFixed(2);
  const stopClear = Math.max(0, Math.min(100, frontPct + feather * 0.6)).toFixed(2);
  const maskCss = `linear-gradient(${gradAngle}, #000 0%, #000 ${stopSolid}%, transparent ${stopClear}%, transparent 100%)`;

  const particles = computeTransitionParticles(
    Math.max(12, Math.min(90, Math.round(particleCount))),
    width,
    height,
    eased,
    direction,
    seed
  );

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill
        style={{
          WebkitMaskImage: maskCss,
          maskImage: maskCss,
        }}
      >
        {children}
      </AbsoluteFill>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {particles.map((pt) =>
          pt.opacity > 0.02 ? (
            <g key={pt.id} opacity={pt.opacity}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={pt.radius * 2.1}
                fill={pt.isAccent ? accentColor : particleColor}
                opacity={0.22}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={pt.radius}
                fill={pt.isAccent ? '#FFF9EB' : particleColor}
              />
            </g>
          ) : null
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** 15 — Particle Transformation */
export const particleTransformationTransition = (
  props: ParticleTransformationTransitionProps = {}
): TransitionPresentation<ParticleTransformationTransitionProps> => ({
  component: ParticleTransformationComponent,
  props,
});

/* 16 — FOREGROUND WIPE: Invisible filmic wipe hidden behind a close passing occluder */
export type ForegroundWipeMotif = 'pillar' | 'curtain' | 'silhouette' | 'archBeam';

export type ForegroundWipeTransitionProps = {
  direction?: TransitionFlowDirection;
  motif?: ForegroundWipeMotif;
  occluderColor?: string;
  rimColor?: string;
};

const ForegroundWipeComponent: React.FC<
  TransitionPresentationComponentProps<ForegroundWipeTransitionProps>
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

  const {
    direction = 'rtl',
    motif = 'pillar',
    occluderColor = '#0E0B09',
    rimColor = '#BA855E',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);

  if (!isEntering) {
    return <AbsoluteFill style={{ zIndex: 1 }}>{children}</AbsoluteFill>;
  }

  const centerPct = direction === 'rtl' ? 124 - eased * 148 : -24 + eased * 148;
  const cx = (centerPct / 100) * width;
  const bandW = width * (motif === 'curtain' ? 0.44 : 0.36);
  const clipLeft = direction === 'rtl' ? Math.max(0, Math.min(100, centerPct)) : 0;
  const clipRight = direction === 'rtl' ? 0 : Math.max(0, Math.min(100, 100 - centerPct));
  const gradId = `sabeel-fgwipe-${uid}`;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill
        style={{
          clipPath: `inset(0% ${clipRight.toFixed(2)}% 0% ${clipLeft.toFixed(2)}%)`,
        }}
      >
        {children}
      </AbsoluteFill>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={occluderColor} stopOpacity={0} />
            <stop offset="16%" stopColor={occluderColor} stopOpacity={0.98} />
            <stop offset="50%" stopColor={occluderColor} stopOpacity={1} />
            <stop offset="84%" stopColor={occluderColor} stopOpacity={0.98} />
            <stop offset="100%" stopColor={occluderColor} stopOpacity={0} />
          </linearGradient>
        </defs>
        {motif === 'pillar' && (
          <>
            <rect x={cx - bandW * 0.5} y={-20} width={bandW} height={height + 40} fill={`url(#${gradId})`} />
            <rect
              x={cx + (direction === 'rtl' ? -bandW * 0.28 : bandW * 0.24)}
              y={0}
              width={10}
              height={height}
              fill={rimColor}
              opacity={peak * 0.26}
            />
          </>
        )}
        {motif === 'curtain' && (
          <path
            d={`M ${cx - bandW * 0.55} -20
                Q ${cx - bandW * 0.35 + peak * 36} ${height * 0.5} ${cx - bandW * 0.5} ${height + 20}
                L ${cx + bandW * 0.55} ${height + 20}
                Q ${cx + bandW * 0.35 + peak * 42} ${height * 0.5} ${cx + bandW * 0.5} -20 Z`}
            fill={`url(#${gradId})`}
          />
        )}
        {motif === 'silhouette' && (
          <path
            d={`M ${cx - bandW * 0.65} ${height + 40}
                L ${cx - bandW * 0.55} ${height * 0.28}
                Q ${cx} ${-height * 0.12} ${cx + bandW * 0.55} ${height * 0.28}
                L ${cx + bandW * 0.65} ${height + 40} Z`}
            fill={`url(#${gradId})`}
          />
        )}
        {motif === 'archBeam' && (
          <polygon
            points={`${cx - bandW * 0.42},-40 ${cx + bandW * 0.62},-40 ${cx + bandW * 0.42},${height + 40} ${cx - bandW * 0.62},${height + 40}`}
            fill={`url(#${gradId})`}
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** 16 — Foreground Wipe */
export const foregroundWipeTransition = (
  props: ForegroundWipeTransitionProps = {}
): TransitionPresentation<ForegroundWipeTransitionProps> => ({
  component: ForegroundWipeComponent,
  props,
});

/* 17 — DAY TO NIGHT: Atmospheric twilight terminator shifting between dawn/day and starry night */
export type DayToNightTransitionProps = {
  mode?: 'dayToNight' | 'nightToDay';
  showCelestialArc?: boolean;
};

const DayToNightComponent: React.FC<
  TransitionPresentationComponentProps<DayToNightTransitionProps>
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

  const { mode = 'dayToNight', showCelestialArc = true } = passedProps;
  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);
  const toNight = mode === 'dayToNight';

  if (!isEntering) {
    const dim = toNight ? 1 - eased * 0.55 : 1 + peak * 0.22;
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          opacity: 1 - eased,
          filter: `brightness(${dim.toFixed(3)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const gradId = `sabeel-d2n-${uid}`;
  const crescentMaskId = `sabeel-crescent-${uid}`;
  const terminatorY = toNight ? height * (-0.15 + eased * 1.3) : height * (1.15 - eased * 1.3);
  const arcX = width * (toNight ? 0.78 - eased * 0.56 : 0.22 + eased * 0.56);
  const arcY = height * 0.32 - Math.sin(eased * Math.PI) * (height * 0.12);

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ opacity: eased }}>{children}</AbsoluteFill>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: peak * 0.86 }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={toNight ? '#0A1024' : '#FFF4D8'} stopOpacity={0.92} />
            <stop offset="48%" stopColor={toNight ? '#33243B' : '#F3C784'} stopOpacity={0.62} />
            <stop offset="100%" stopColor={toNight ? '#BA855E' : '#13213D'} stopOpacity={0.28} />
          </linearGradient>
          <mask id={crescentMaskId}>
            <rect x={0} y={0} width={width} height={height} fill="#000" />
            <circle cx={arcX} cy={arcY} r={34} fill="#fff" />
            <circle cx={arcX - 13} cy={arcY - 6} r={30} fill="#000" />
          </mask>
        </defs>
        <rect
          x={0}
          y={terminatorY - height * 0.7}
          width={width}
          height={height * 1.4}
          fill={`url(#${gradId})`}
        />
        {/* Gentle twilight stars emerging during dark phase */}
        {Array.from({ length: 18 }).map((_, i) => {
          const sx = seededUnit(i * 2, 202) * width;
          const sy = seededUnit(i * 2 + 1, 202) * height * 0.52;
          const starAlpha = (toNight ? eased : 1 - eased) * peak * (0.45 + 0.55 * Math.sin(p * 12 + i));
          return (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={1.8 + (i % 3) * 1.1}
              fill="#FFF8E6"
              opacity={Math.max(0, starAlpha)}
            />
          );
        })}
        {showCelestialArc &&
          (toNight ? (
            <rect
              x={arcX - 44}
              y={arcY - 44}
              width={88}
              height={88}
              fill="#F5E6C8"
              mask={`url(#${crescentMaskId})`}
              opacity={peak * 0.85}
            />
          ) : (
            <g opacity={peak * 0.88}>
              <circle cx={arcX} cy={arcY} r={66} fill="#FFE49C" opacity={0.25} />
              <circle cx={arcX} cy={arcY} r={32} fill="#FFF8E6" />
            </g>
          ))}
      </svg>
    </AbsoluteFill>
  );
};

/** 17 — Day to Night (also supports `mode: 'nightToDay'` for Fajr dawn transitions) */
export const dayToNightTransition = (
  props: DayToNightTransitionProps = {}
): TransitionPresentation<DayToNightTransitionProps> => ({
  component: DayToNightComponent,
  props,
});

/* 18 — PARALLAX: Multi-plane 2.5D depth slide with differentiated layer velocities */
export type ParallaxTransitionProps = {
  direction?: TransitionFlowDirection;
  ridgeColor?: string;
  bokehColor?: string;
};

const ParallaxComponent: React.FC<TransitionPresentationComponentProps<ParallaxTransitionProps>> = ({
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
    ridgeColor = 'rgba(20, 17, 15, 0.34)',
    bokehColor = '#FFE4A6',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);
  // RTL forward tracking: background drifts RIGHT slower (0.42x), foreground arrives from LEFT (1.0x)
  const slideSign = direction === 'ltr' ? -1 : 1;

  if (!isEntering) {
    const bgTx = slideSign * eased * width * 0.42;
    const scale = 1 - eased * 0.065;
    const dim = 1 - eased * 0.3;
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          transform: `translate3d(${bgTx.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`,
          filter: `brightness(${dim.toFixed(3)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const fgTx = -slideSign * (1 - eased) * width;
  const fgLayerTx = slideSign * (eased - 0.5) * width * 1.45;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${fgTx.toFixed(1)}px, 0, 0)`,
          boxShadow: `${slideSign * 26}px 0 64px rgba(10, 7, 5, 0.58)`,
        }}
      >
        {children}
      </AbsoluteFill>
      {peak > 0.02 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: peak * 0.72,
            transform: `translate3d(${fgLayerTx.toFixed(1)}px, 0, 0)`,
          }}
        >
          {/* Fast 1.45x translucent vertical foreground depth veil & bokeh orbs */}
          <rect x={width * 0.44} y={0} width={width * 0.12} height={height} fill={ridgeColor} />
          {Array.from({ length: 10 }).map((_, i) => {
            const bx = width * (0.1 + seededUnit(i * 2, 515) * 0.8);
            const by = height * (0.08 + seededUnit(i * 2 + 1, 515) * 0.84);
            const br = 12 + (i % 4) * 10;
            return <circle key={i} cx={bx} cy={by} r={br} fill={bokehColor} opacity={0.14 + (i % 3) * 0.06} />;
          })}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 18 — Parallax */
export const parallaxTransition = (
  props: ParallaxTransitionProps = {}
): TransitionPresentation<ParallaxTransitionProps> => ({
  component: ParallaxComponent,
  props,
});

/* 19 — IRIS: Circular optical aperture (`open` or `closeOpen` through espresso cushion) */
export type IrisTransitionProps = {
  mode?: 'open' | 'closeOpen';
  originX?: number;
  originY?: number;
  ringColor?: string;
  backdropColor?: string;
};

const IrisComponent: React.FC<TransitionPresentationComponentProps<IrisTransitionProps>> = ({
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
    mode = 'open',
    originX = 50,
    originY = 46,
    ringColor = '#E6C9A8',
    backdropColor = '#0E0B09',
  } = passedProps;

  const p = clamp01(presentationProgress);

  if (mode === 'closeOpen') {
    if (!isEntering) {
      if (p >= 0.5) return null;
      const closeE = 1 - easeInOutCubic(p / 0.5);
      const m = computeMaskRevealMetrics(width, height, closeE, originX, originY);
      const ringAlpha = Math.sin((p / 0.5) * Math.PI) * 0.88;
      return (
        <AbsoluteFill style={{ zIndex: 1, backgroundColor: backdropColor }}>
          <AbsoluteFill style={{ clipPath: `circle(${m.irisPct.toFixed(2)}% at ${originX}% ${originY}%)` }}>
            {children}
          </AbsoluteFill>
          {ringAlpha > 0.03 && (
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: ringAlpha }}>
              <circle cx={m.cx} cy={m.cy} r={m.irisRadiusPx} fill="none" stroke={ringColor} strokeWidth={5} />
            </svg>
          )}
        </AbsoluteFill>
      );
    }

    if (p < 0.5) return null;
    const openE = easeInOutCubic((p - 0.5) / 0.5);
    const m = computeMaskRevealMetrics(width, height, openE, originX, originY);
    const ringAlpha = Math.sin(((p - 0.5) / 0.5) * Math.PI) * 0.88;
    return (
      <AbsoluteFill style={{ zIndex: 2, backgroundColor: backdropColor }}>
        <AbsoluteFill style={{ clipPath: `circle(${m.irisPct.toFixed(2)}% at ${originX}% ${originY}%)` }}>
          {children}
        </AbsoluteFill>
        {ringAlpha > 0.03 && (
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: ringAlpha }}>
            <circle cx={m.cx} cy={m.cy} r={m.irisRadiusPx} fill="none" stroke={ringColor} strokeWidth={5} />
          </svg>
        )}
      </AbsoluteFill>
    );
  }

  // `'open'` mode
  const eased = easeInOutCubic(p);
  if (!isEntering) {
    return (
      <AbsoluteFill
        style={{
          zIndex: 1,
          transform: `scale(${(1 - eased * 0.04).toFixed(4)})`,
          filter: `brightness(${(1 - eased * 0.4).toFixed(3)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const m = computeMaskRevealMetrics(width, height, eased, originX, originY);
  const ringAlpha = Math.sin(p * Math.PI) * 0.9;
  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ clipPath: `circle(${m.irisPct.toFixed(2)}% at ${originX}% ${originY}%)` }}>
        {children}
      </AbsoluteFill>
      {ringAlpha > 0.03 && (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: ringAlpha }}>
          <circle cx={m.cx} cy={m.cy} r={m.irisRadiusPx} fill="none" stroke={ringColor} strokeWidth={5.5} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 19 — Iris */
export const irisTransition = (
  props: IrisTransitionProps = {}
): TransitionPresentation<IrisTransitionProps> => ({
  component: IrisComponent,
  props,
});

/* 20 — ENVIRONMENTAL SWEEP: Natural sand wind, morning mist, rain curtain, or drifting leaves */
export type EnvironmentalElement = 'sandWind' | 'mist' | 'leaves' | 'rain';

export type EnvironmentalSweepTransitionProps = {
  element?: EnvironmentalElement;
  direction?: TransitionFlowDirection;
  tintColor?: string;
};

const EnvironmentalSweepComponent: React.FC<
  TransitionPresentationComponentProps<EnvironmentalSweepTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const { element = 'sandWind', direction = 'rtl', tintColor } = passedProps;
  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);

  if (!isEntering) {
    return <AbsoluteFill style={{ zIndex: 1, opacity: 1 - Math.pow(eased, 2.2) }}>{children}</AbsoluteFill>;
  }

  const feather = element === 'mist' ? 36 : 24;
  const frontPct = -feather + eased * (100 + feather * 2);
  const angle = element === 'rain' ? '205deg' : direction === 'rtl' ? '270deg' : '90deg';
  const s0 = Math.max(0, Math.min(100, frontPct - feather * 0.65)).toFixed(2);
  const s1 = Math.max(0, Math.min(100, frontPct + feather * 0.65)).toFixed(2);
  const maskCss = `linear-gradient(${angle}, #000 0%, #000 ${s0}%, transparent ${s1}%, transparent 100%)`;

  const resolvedTint =
    tintColor ??
    (element === 'sandWind'
      ? '#DFC29B'
      : element === 'mist'
        ? '#F4EFE6'
        : element === 'rain'
          ? '#9CC0E8'
          : '#BA855E');

  const frontX = direction === 'rtl' ? (1 - eased) * width : eased * width;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ WebkitMaskImage: maskCss, maskImage: maskCss }}>{children}</AbsoluteFill>
      {peak > 0.02 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: peak * 0.85 }}
        >
          {element === 'sandWind' && (
            <>
              {Array.from({ length: 8 }).map((_, i) => {
                const y = height * (0.08 + i * 0.12);
                const wave = Math.sin(p * 6 + i) * 44;
                const rx = frontX + (seededUnit(i, 601) - 0.5) * width * 0.36;
                return (
                  <path
                    key={i}
                    d={`M ${rx - 320} ${y} Q ${rx} ${y + wave} ${rx + 340} ${y - wave * 0.4}`}
                    fill="none"
                    stroke={resolvedTint}
                    strokeWidth={46 + (i % 3) * 26}
                    strokeLinecap="round"
                    opacity={0.22 + (i % 2) * 0.12}
                  />
                );
              })}
            </>
          )}
          {element === 'mist' && (
            <>
              {Array.from({ length: 14 }).map((_, i) => {
                const cx = frontX + (seededUnit(i * 2, 707) - 0.5) * width * 0.48;
                const cy = seededUnit(i * 2 + 1, 707) * height;
                const r = 150 + (i % 4) * 75;
                return <circle key={i} cx={cx} cy={cy} r={r} fill={resolvedTint} opacity={0.18 + (i % 3) * 0.07} />;
              })}
            </>
          )}
          {element === 'rain' && (
            <>
              {Array.from({ length: 34 }).map((_, i) => {
                const rx = seededUnit(i * 2, 809) * (width + 260) - 130;
                const ry = ((seededUnit(i * 2 + 1, 809) * height + p * height * 1.15) % (height + 240)) - 120;
                const len = 90 + (i % 4) * 48;
                return (
                  <line
                    key={i}
                    x1={rx}
                    y1={ry}
                    x2={rx - len * 0.24}
                    y2={ry + len}
                    stroke={resolvedTint}
                    strokeWidth={i % 3 === 0 ? 3.5 : 2}
                    strokeLinecap="round"
                    opacity={0.35 + (i % 3) * 0.16}
                  />
                );
              })}
            </>
          )}
          {element === 'leaves' && (
            <>
              {Array.from({ length: 24 }).map((_, i) => {
                const lx = frontX + (seededUnit(i * 3, 907) - 0.5) * width * 0.56;
                const ly = seededUnit(i * 3 + 1, 907) * height + Math.sin(p * 8 + i) * 52;
                const sz = 14 + seededUnit(i * 3 + 2, 907) * 20;
                const rot = p * (140 + (i % 4) * 55) + i * 37;
                return (
                  <path
                    key={i}
                    d={`M 0 ${-sz} Q ${sz * 0.72} 0 0 ${sz} Q ${-sz * 0.72} 0 0 ${-sz} Z`}
                    transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})`}
                    fill={i % 2 === 0 ? resolvedTint : '#E6C9A8'}
                    opacity={0.62 + (i % 3) * 0.12}
                  />
                );
              })}
            </>
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 20 — Environmental Sweep */
export const environmentalSweepTransition = (
  props: EnvironmentalSweepTransitionProps = {}
): TransitionPresentation<EnvironmentalSweepTransitionProps> => ({
  component: EnvironmentalSweepComponent,
  props,
});

/* 21 — FLASH: Dignified non-strobing radial luminous bloom across the cut */
export type FlashTone = 'warmDawn' | 'ivory' | 'amber' | 'lightning';

export type FlashTransitionProps = {
  tone?: FlashTone;
  originX?: number;
  originY?: number;
  intensity?: number;
};

const FLASH_PALETTES: Record<FlashTone, { core: string; halo: string }> = {
  warmDawn: { core: '#FFFBF0', halo: '#FFE09E' },
  ivory: { core: '#FFFFFF', halo: '#F6F1EA' },
  amber: { core: '#FFF3D1', halo: '#E6A85C' },
  lightning: { core: '#F5FAFF', halo: '#8CB6F0' },
};

const FlashComponent: React.FC<TransitionPresentationComponentProps<FlashTransitionProps>> = ({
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

  const { tone = 'warmDawn', originX = 50, originY = 42, intensity = 0.88 } = passedProps;
  const pal = FLASH_PALETTES[tone];
  const p = clamp01(presentationProgress);
  const peakAt = 0.42;
  const env =
    p <= peakAt
      ? Math.pow(p / peakAt, 1.8)
      : Math.pow(1 - (p - peakAt) / (1 - peakAt), 1.35);
  const bloom = clamp01(env * intensity);

  if (!isEntering) {
    if (p >= peakAt + 0.12) return null;
    const opacity = p <= peakAt ? 1 : clamp01(1 - (p - peakAt) / 0.12);
    return (
      <AbsoluteFill style={{ zIndex: 1, opacity, filter: `brightness(${(1 + bloom * 0.45).toFixed(3)})` }}>
        {children}
      </AbsoluteFill>
    );
  }

  const enterOpacity = interpolate(p, [peakAt - 0.06, peakAt + 0.08], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ opacity: enterOpacity }}>{children}</AbsoluteFill>
      {bloom > 0.015 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: bloom,
            background: `radial-gradient(ellipse at ${originX}% ${originY}%, ${pal.core} 0%, ${pal.halo} 48%, ${pal.halo} 100%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/** 21 — Flash */
export const flashTransition = (
  props: FlashTransitionProps = {}
): TransitionPresentation<FlashTransitionProps> => ({
  component: FlashComponent,
  props,
});

/* 22 — SHADOW REVEAL: Diagonal feathered architectural shadow wedge parting into light */
export type ShadowRevealTransitionProps = {
  direction?: TransitionFlowDirection;
  shadowColor?: string;
  rimLightColor?: string;
};

const ShadowRevealComponent: React.FC<
  TransitionPresentationComponentProps<ShadowRevealTransitionProps>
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

  const {
    direction = 'rtl',
    shadowColor = '#0A0705',
    rimLightColor = '#FFE2A0',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.sin(p * Math.PI);

  if (!isEntering) {
    const dim = 1 - eased * 0.68;
    return (
      <AbsoluteFill style={{ zIndex: 1, filter: `brightness(${dim.toFixed(3)})` }}>
        {children}
      </AbsoluteFill>
    );
  }

  const m = computeMaskRevealMetrics(width, height, eased, 50, 50, direction);
  const clipPath =
    direction === 'rtl'
      ? `polygon(${m.wipeTopPct.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${m.wipeBottomPct.toFixed(2)}% 100%)`
      : `polygon(0% 0%, ${m.wipeTopPct.toFixed(2)}% 0%, ${m.wipeBottomPct.toFixed(2)}% 100%, 0% 100%)`;

  const gradId = `sabeel-shadow-${uid}`;
  const bandHalf = width * 0.24;

  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>
      {peak > 0.02 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: Math.min(1, peak * 1.4) }}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={shadowColor} stopOpacity={0} />
              <stop offset="42%" stopColor={shadowColor} stopOpacity={0.94} />
              <stop offset="56%" stopColor={shadowColor} stopOpacity={0.96} />
              <stop offset="100%" stopColor={shadowColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <polygon
            points={`${m.wipeTopX - bandHalf},0 ${m.wipeTopX + bandHalf},0 ${m.wipeBottomX + bandHalf},${height} ${m.wipeBottomX - bandHalf},${height}`}
            fill={`url(#${gradId})`}
          />
          <line
            x1={m.wipeTopX + (direction === 'rtl' ? 18 : -18)}
            y1={0}
            x2={m.wipeBottomX + (direction === 'rtl' ? 18 : -18)}
            y2={height}
            stroke={rimLightColor}
            strokeWidth={3.5}
            opacity={peak * 0.45}
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 22 — Shadow Reveal */
export const shadowRevealTransition = (
  props: ShadowRevealTransitionProps = {}
): TransitionPresentation<ShadowRevealTransitionProps> => ({
  component: ShadowRevealComponent,
  props,
});

/* 23 — MOTION BLUR: Optical directional smear & streak cross-transition */
export type MotionBlurTransitionProps = {
  axis?: 'horizontal' | 'vertical' | 'radial';
  direction?: TransitionFlowDirection;
  blurIntensity?: number;
  streakColor?: string;
};

const MotionBlurComponent: React.FC<
  TransitionPresentationComponentProps<MotionBlurTransitionProps>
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
    axis = 'horizontal',
    direction = 'rtl',
    blurIntensity = 12,
    streakColor = '#E6C9A8',
  } = passedProps;

  const p = clamp01(presentationProgress);
  const eased = easeInOutCubic(p);
  const peak = Math.pow(Math.sin(p * Math.PI), 1.15);
  const blurPx = Math.min(16, Math.max(0, blurIntensity)) * peak;
  const sign = direction === 'ltr' ? -1 : 1;

  let tx = 0;
  let ty = 0;
  let sx = 1;
  let sy = 1;
  if (axis === 'horizontal') {
    tx = isEntering ? -sign * (1 - eased) * 140 : sign * eased * 140;
    sx = 1 + peak * 0.16;
    sy = 1 - peak * 0.02;
  } else if (axis === 'vertical') {
    ty = isEntering ? -(1 - eased) * 180 : eased * 180;
    sx = 1 - peak * 0.02;
    sy = 1 + peak * 0.14;
  } else {
    sx = isEntering ? 1 + (1 - eased) * 0.16 : 1 + eased * 0.16;
    sy = sx;
  }

  return (
    <AbsoluteFill
      style={{
        zIndex: isEntering ? 2 : 1,
        opacity: isEntering ? eased : 1 - eased,
        transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`,
        filter: blurPx > 0.35 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
      }}
    >
      {children}
      {isEntering && peak > 0.12 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: peak * 0.32 }}
        >
          {Array.from({ length: 8 }).map((_, i) =>
            axis === 'vertical' ? (
              <line
                key={i}
                x1={width * (0.1 + i * 0.11)}
                y1={0}
                x2={width * (0.1 + i * 0.11)}
                y2={height}
                stroke={streakColor}
                strokeWidth={2}
              />
            ) : (
              <line
                key={i}
                x1={0}
                y1={height * (0.1 + i * 0.11)}
                x2={width}
                y2={height * (0.1 + i * 0.11)}
                stroke={streakColor}
                strokeWidth={2}
              />
            )
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** 23 — Motion Blur */
export const motionBlurTransition = (
  props: MotionBlurTransitionProps = {}
): TransitionPresentation<MotionBlurTransitionProps> => ({
  component: MotionBlurComponent,
  props,
});

/* 24 — SILHOUETTE FADE: Signature poetic backlit-silhouette dissolve (never harsh dead black) */
export type SilhouetteFadeTransitionProps = {
  espressoColor?: string;
  haloColor?: string;
  haloYPercent?: number;
};

const SilhouetteFadeComponent: React.FC<
  TransitionPresentationComponentProps<SilhouetteFadeTransitionProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const isEntering = presentationDirection === 'entering';

  if (presentationProgress <= 0.001) {
    return !isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }
  if (presentationProgress >= 0.999) {
    return isEntering ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  }

  const {
    espressoColor = '#0E0B09',
    haloColor = 'rgba(230, 201, 168, 0.34)',
    haloYPercent = 48,
  } = passedProps;

  const p = clamp01(presentationProgress);
  const peak = Math.sin(p * Math.PI);

  if (!isEntering) {
    if (p >= 0.56) return null;
    const u = clamp01(p / 0.5);
    const e = easeInOutCubic(u);
    const brightness = 1 - e * 0.86;
    const contrast = 1 + e * 0.35;
    const opacity = p <= 0.44 ? 1 : clamp01(1 - (p - 0.44) / 0.12);
    return (
      <AbsoluteFill style={{ zIndex: 1, backgroundColor: espressoColor, opacity }}>
        <AbsoluteFill style={{ filter: `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)})` }}>
          {children}
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: peak * 0.85,
            background: `radial-gradient(ellipse at 50% ${haloYPercent}%, ${haloColor} 0%, transparent 62%)`,
          }}
        />
      </AbsoluteFill>
    );
  }

  if (p < 0.44) return null;
  const u = clamp01((p - 0.5) / 0.5);
  const e = easeInOutCubic(u);
  const brightness = 0.14 + e * 0.86;
  const contrast = 1.35 - e * 0.35;
  const opacity = p < 0.5 ? clamp01((p - 0.44) / 0.06) : 1;

  return (
    <AbsoluteFill style={{ zIndex: 2, backgroundColor: espressoColor, opacity }}>
      <AbsoluteFill style={{ filter: `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)})` }}>
        {children}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          opacity: (1 - e) * 0.78,
          background: `radial-gradient(ellipse at 50% ${haloYPercent}%, ${haloColor} 0%, transparent 62%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/** 24 — Silhouette Fade */
export const silhouetteFadeTransition = (
  props: SilhouetteFadeTransitionProps = {}
): TransitionPresentation<SilhouetteFadeTransitionProps> => ({
  component: SilhouetteFadeComponent,
  props,
});
