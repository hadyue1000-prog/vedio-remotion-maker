/**
 * Sabeel Studio v10.0 — Pure Transition Math, Curves & Geometry Helpers
 * Zero React/DOM runtime dependencies — fully deterministic & unit-tested.
 */

export type TransitionFlowDirection = 'rtl' | 'ltr';

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function clampRange(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

/** Deterministic pseudo-random in [0, 1) using integer hash (never uses Math.random) */
export function seededUnit(index: number, seed = 1337): number {
  let n = Math.imul(index + 1, 374761393) + Math.imul(seed + 17, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/**
 * Arabic RTL forward flow sign:
 * - `'rtl'` -> `-1` (forward visual sweep moves Right -> Left)
 * - `'ltr'` -> `+1` (forward visual sweep moves Left -> Right)
 */
export function resolveRtlHorizontalSign(direction: TransitionFlowDirection = 'rtl'): -1 | 1 {
  return direction === 'ltr' ? 1 : -1;
}

/** Smooth cubic ease-in-out without external runtime dependency */
export function easeInOutCubic(t: number): number {
  const u = clamp01(t);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

export function easeOutCubic(t: number): number {
  const u = clamp01(t);
  return 1 - Math.pow(1 - u, 3);
}

export function easeInCubic(t: number): number {
  const u = clamp01(t);
  return u * u * u;
}

export function easeInOutExpo(t: number): number {
  const u = clamp01(t);
  if (u === 0) return 0;
  if (u === 1) return 1;
  return u < 0.5 ? Math.pow(2, 20 * u - 10) / 2 : (2 - Math.pow(2, -20 * u + 10)) / 2;
}

/**
 * Pixel-exact geometry helper guaranteeing SVG glowing borders align 1:1 with CSS `clip-path` `%` rules:
 * - CSS `circle(r%)` reference length is `hypot(w, h) / sqrt(2)` (1557.24px on 1080x1920)
 * - CSS `polygon(x% y%)` resolves X against `width` and Y against `height`
 * - `diagonalWipe` defaults to `'rtl'` (sweeps RIGHT `100%` -> LEFT `0%` matching Arabic visual flow)
 */
export function computeMaskRevealMetrics(
  width: number,
  height: number,
  eased: number,
  originX = 50,
  originY = 46,
  direction: TransitionFlowDirection = 'rtl'
) {
  const cx = (originX / 100) * width;
  const cy = (originY / 100) * height;
  const irisPct = eased * 135;
  const cssCircleRef = Math.hypot(width, height) / Math.SQRT2;
  const irisRadiusPx = Math.max(4, cssCircleRef * (irisPct / 100));

  const diamondPct = eased * 155;
  const diamondDxPx = width * (diamondPct / 100);
  const diamondDyPx = height * (diamondPct / 100);

  const wipePct = eased * 145;
  const wipeTopPct = direction === 'ltr' ? wipePct : 100 - wipePct;
  const wipeBottomPct = direction === 'ltr' ? wipePct - 35 : 100 - (wipePct - 35);
  const wipeTopX = width * (wipeTopPct / 100);
  const wipeBottomX = width * (wipeBottomPct / 100);

  return {
    cx,
    cy,
    irisPct,
    irisRadiusPx,
    diamondPct,
    diamondDxPx,
    diamondDyPx,
    wipePct,
    wipeTopPct,
    wipeBottomPct,
    wipeTopX,
    wipeBottomX,
  };
}

export interface PageFlipMetrics {
  /** CSS `rotateY` angle in degrees (right-hand rule: RTL `0 -> +96deg` lifts LEFT edge toward viewer around RIGHT spine) */
  rotateYDeg: number;
  /** CSS `transform-origin` for the book spine */
  transformOrigin: '100% 50%' | '0% 50%';
  /** Exiting page visibility alpha (cleans out smoothly past 88deg) */
  pageOpacity: number;
  /** Soft crease cast shadow opacity falling on the revealed entering page */
  underShadowAlpha: number;
  /** Curved-paper specular light band position in percentage `0..100` */
  sheenPositionPct: number;
  /** Subtle self-shading darkness on the curling page as it angles away from light */
  curlShadeAlpha: number;
}

/**
 * Authentic Arabic RTL & English LTR 3D Page Flip math (27 — Page Flip).
 * Verified against CSS 3D right-handed coordinates (`+X` right, `+Y` down, `+Z` toward viewer):
 * - RTL spine sits on the RIGHT (`100% 50%`); positive `rotateY` lifts the LEFT outer edge toward viewer (`+Z`) turning Left -> Right.
 * - LTR spine sits on the LEFT (`0% 50%`); negative `rotateY` lifts the RIGHT outer edge toward viewer (`+Z`) turning Right -> Left.
 */
export function computePageFlipAngles(
  progress: number,
  direction: TransitionFlowDirection = 'rtl'
): PageFlipMetrics {
  const p = easeInOutCubic(progress);
  const maxAngle = 98;
  const sign = direction === 'ltr' ? -1 : 1;
  const rotateYDeg = sign * p * maxAngle;
  const absAngle = Math.abs(rotateYDeg);
  const pageOpacity = absAngle <= 84 ? 1 : clamp01(1 - (absAngle - 84) / 10);
  const underShadowAlpha = Math.sin(clamp01(p) * Math.PI) * 0.56;
  const curlShadeAlpha = clamp01(Math.sin((Math.min(90, absAngle) * Math.PI) / 180) * 0.42);
  const sheenPositionPct = direction === 'ltr' ? 100 - p * 100 : p * 100;

  return {
    rotateYDeg,
    transformOrigin: direction === 'ltr' ? '0% 50%' : '100% 50%',
    pageOpacity,
    underShadowAlpha,
    sheenPositionPct,
    curlShadeAlpha,
  };
}

/**
 * Split Screen plateau ratio curve (25 — Split Screen).
 * Optionally holds briefly near `0.5` so the viewer registers the side-by-side comparison before full reveal.
 */
export function computeSplitScreenRatio(progress: number, holdCenter = 0.28): number {
  const u = clamp01(progress);
  const hold = clampRange(holdCenter, 0, 0.55);
  if (hold <= 0.001) return easeInOutCubic(u);

  const halfSpan = (1 - hold) / 2;
  const lo = 0.485;
  const hi = 0.515;
  if (u <= halfSpan) {
    return lo * easeOutCubic(u / halfSpan);
  }
  if (u >= 1 - halfSpan) {
    return hi + (1 - hi) * easeInCubic((u - (1 - halfSpan)) / halfSpan);
  }
  // Continuous gentle creep across the 50/50 comparison hold (`0.485 -> 0.515`, strictly monotonic!)
  const midU = (u - halfSpan) / hold;
  return lo + midU * (hi - lo);
}

export interface SpeedRampProgressResult {
  warped: number;
  /** Normalized instantaneous velocity indicator in `[0, 1]` peaking at `progress = 0.5` */
  velocityPeak: number;
}

/**
 * Speed Ramp transition curve (28 — Speed Ramp):
 * Accelerates hard into the midpoint cut and decelerates smoothly into calm slow motion.
 */
export function computeSpeedRampProgress(
  progress: number,
  intensity = 1.0
): SpeedRampProgressResult {
  const u = clamp01(progress);
  const blend = clampRange(intensity, 0.2, 1.5);
  const cubic = easeInOutCubic(u);
  const expo = easeInOutExpo(u);
  const mixFactor = clamp01((blend - 0.2) / 1.0);
  const warped = cubic * (1 - mixFactor) + expo * mixFactor;

  // Bell peak sharply concentrated near the cut midpoint
  const bell = Math.pow(Math.sin(u * Math.PI), 1.6 + mixFactor * 1.4);
  return { warped, velocityPeak: clamp01(bell) };
}

/**
 * Monotonic in-scene time remapper for `28 — Speed Ramp` choreography.
 * Smoothly accelerates playback inside `[rampStartSec, rampEndSec]` up to `peakSpeed`
 * using a raised-cosine velocity bump whose exact closed-form integral is strictly increasing.
 */
export function computeSpeedRampTime(
  localSec: number,
  rampStartSec: number,
  rampEndSec: number,
  peakSpeed = 2.6
): number {
  const span = rampEndSec - rampStartSec;
  if (span <= 0.001 || peakSpeed <= 0.1) return localSec;
  const delta = peakSpeed - 1;
  if (localSec <= rampStartSec) return localSec;
  if (localSec >= rampEndSec) return localSec + delta * 0.5 * span;

  const u = (localSec - rampStartSec) / span;
  // Integral of `1 + delta * 0.5 * (1 - cos(2*pi*u))` over `[0, u]`
  const extra = delta * 0.5 * span * (u - Math.sin(2 * Math.PI * u) / (2 * Math.PI));
  return localSec + extra;
}

export interface DecklePoint {
  x: number;
  y: number;
}

/**
 * Deterministic deckle / torn-paper edge points for `14 — Paper Cut`.
 */
export function computeDeckleEdgePoints(
  axisLength: number,
  seamCoord: number,
  amplitude = 26,
  segments = 28,
  orientation: 'vertical' | 'horizontal' = 'vertical',
  seed = 71
): DecklePoint[] {
  const count = Math.max(6, Math.round(segments));
  const pts: DecklePoint[] = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const along = t * axisLength;
    const macroWave = Math.sin(t * Math.PI * 5 + seed * 0.31) * amplitude * 0.48;
    const microTear = (seededUnit(i, seed) - 0.5) * 2 * amplitude * 0.65;
    const offset = i === 0 || i === count ? macroWave * 0.3 : macroWave + microTear;
    if (orientation === 'vertical') {
      pts.push({ x: seamCoord + offset, y: along });
    } else {
      pts.push({ x: along, y: seamCoord + offset });
    }
  }
  return pts;
}

export interface TransitionParticleSpec {
  id: number;
  x: number;
  y: number;
  radius: number;
  opacity: number;
  isAccent: boolean;
}

/**
 * Deterministic drifting luminous motes concentrated along the dissolve frontier
 * for `15 — Particle Transformation` (zero `Math.random()`).
 */
export function computeTransitionParticles(
  count: number,
  width: number,
  height: number,
  progress: number,
  direction: TransitionFlowDirection = 'rtl',
  seed = 404
): TransitionParticleSpec[] {
  const u = clamp01(progress);
  const frontierX = direction === 'ltr' ? u * width : (1 - u) * width;
  const globalEnv = Math.sin(u * Math.PI);
  const dirSign = resolveRtlHorizontalSign(direction);
  const out: TransitionParticleSpec[] = [];

  for (let i = 0; i < count; i++) {
    const ry = seededUnit(i * 3, seed);
    const rx = seededUnit(i * 3 + 1, seed);
    const rr = seededUnit(i * 3 + 2, seed);

    const spread = (rx - 0.5) * width * 0.44;
    const drift = dirSign * (0.3 + rr * 0.7) * u * 180;
    const curlY = Math.sin(u * Math.PI * 2.5 + i * 1.13) * (28 + rr * 36) - u * (45 + rr * 75);

    const x = frontierX + spread + drift * (0.55 - Math.abs(u - 0.5));
    const y = ry * height + curlY;
    const localDist = Math.abs(x - frontierX) / (width * 0.28);
    const prox = clamp01(1 - localDist * 0.72);
    const twinkle = 0.6 + 0.4 * Math.sin(u * 14 + i * 2.39996);
    const radius = (2.6 + rr * 7.8) * (0.5 + 0.5 * prox) * (0.45 + 0.55 * globalEnv);
    const opacity = clamp01(globalEnv * prox * twinkle * (0.55 + rr * 0.45));

    out.push({
      id: i,
      x,
      y,
      radius,
      opacity,
      isAccent: i % 3 === 0,
    });
  }

  return out;
}

export type MorphVariant = 'organic' | 'archToCircle' | 'seedToBloom';

export interface PolygonPair {
  cssClipPath: string;
  svgPoints: string;
}

/**
 * Generates synchronized CSS `clip-path: polygon(...)` (%) and SVG `<polygon points="..." />` (px)
 * for smooth organic shapes in `11 — Morph`.
 */
export function computeMorphPolygon(
  width: number,
  height: number,
  originX: number,
  originY: number,
  progress: number,
  variant: MorphVariant = 'organic',
  samples = 44
): PolygonPair {
  const e = easeInOutCubic(progress);
  const cx = (originX / 100) * width;
  const cy = (originY / 100) * height;
  const maxR = Math.hypot(width, height) * 1.24;
  const baseR = Math.max(4, Math.pow(e, 0.92) * maxR);
  // Morph distortion fades out cleanly as contour fills the entire viewport
  const deformEnv = Math.sin(clamp01(progress) * Math.PI) * (1 - e * 0.45);

  const cssPts: string[] = [];
  const svgPts: string[] = [];

  for (let i = 0; i < samples; i++) {
    const a = (i / samples) * Math.PI * 2;
    let mod = 1;
    let aspectY = 1;

    if (variant === 'organic') {
      mod =
        1 +
        deformEnv *
          (0.24 * Math.sin(a * 3 + e * 3.1) +
            0.14 * Math.cos(a * 5 - e * 2.2) +
            0.08 * Math.sin(a * 2));
      aspectY = 1 + deformEnv * 0.18;
    } else if (variant === 'archToCircle') {
      // Pointed Islamic arch silhouette settling toward open luminous circle
      const topPoint = Math.max(0, -Math.sin(a));
      const flatBase = Math.max(0, Math.sin(a));
      mod = 1 + deformEnv * (0.34 * Math.pow(topPoint, 2.4) - 0.16 * Math.pow(flatBase, 2));
      aspectY = 1 + deformEnv * 0.36;
    } else {
      // `seedToBloom`: teardrop seed blooming into 6-petal rosette
      const petal = Math.cos(a * 6 + e * 1.8);
      const tip = Math.max(0, -Math.sin(a));
      mod = 1 + deformEnv * (0.2 * petal * e + 0.32 * Math.pow(tip, 2) * (1 - e));
      aspectY = 1 + deformEnv * 0.24;
    }

    const px = cx + Math.cos(a) * baseR * mod;
    const py = cy + Math.sin(a) * baseR * mod * aspectY;
    cssPts.push(`${((px / width) * 100).toFixed(2)}% ${((py / height) * 100).toFixed(2)}%`);
    svgPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  return {
    cssClipPath: `polygon(${cssPts.join(', ')})`,
    svgPoints: svgPts.join(' '),
  };
}

export type DoorwayArchStyle = 'islamicPointed' | 'rectangular' | 'doubleLeaves';

/**
 * Generates synchronized CSS `polygon(...)` and SVG points for `03 — Doorway`.
 */
export function computeDoorwayPolygon(
  width: number,
  height: number,
  progress: number,
  archStyle: DoorwayArchStyle = 'islamicPointed',
  centerX = 50,
  floorYPct = 82
): PolygonPair & { leftX: number; rightX: number; topY: number; bottomY: number; springY: number } {
  const e = easeInOutCubic(progress);
  const expand = Math.pow(e, 1.35);
  const cx = (centerX / 100) * width;
  const halfW = width * (0.015 + expand * 1.45);
  const floorY = height * (floorYPct / 100 + expand * 0.45);
  const doorH = height * (0.06 + expand * 2.15);
  const leftX = cx - halfW;
  const rightX = cx + halfW;
  const topY = floorY - doorH;
  const springY = topY + doorH * (archStyle === 'islamicPointed' ? 0.34 : 0);

  const raw: DecklePoint[] = [];
  if (archStyle === 'islamicPointed') {
    raw.push({ x: leftX, y: floorY });
    raw.push({ x: leftX, y: springY });
    const arcSteps = 10;
    for (let i = 1; i <= arcSteps; i++) {
      const t = i / arcSteps;
      const x = leftX + halfW * (1 - Math.pow(1 - t, 1.45));
      const y = springY - (springY - topY) * Math.sin(t * (Math.PI / 2));
      raw.push({ x, y });
    }
    for (let i = 1; i <= arcSteps; i++) {
      const t = i / arcSteps;
      const x = cx + halfW * Math.pow(t, 1.45);
      const y = topY + (springY - topY) * (1 - Math.cos(t * (Math.PI / 2)));
      raw.push({ x, y });
    }
    raw.push({ x: rightX, y: floorY });
  } else {
    raw.push(
      { x: leftX, y: floorY },
      { x: leftX, y: topY },
      { x: rightX, y: topY },
      { x: rightX, y: floorY }
    );
  }

  return {
    cssClipPath: `polygon(${raw
      .map((p) => `${((p.x / width) * 100).toFixed(2)}% ${((p.y / height) * 100).toFixed(2)}%`)
      .join(', ')})`,
    svgPoints: raw.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
    leftX,
    rightX,
    topY,
    bottomY: floorY,
    springY,
  };
}

export type GraphicMatchMotif = 'circle' | 'arch' | 'diamond' | 'frame' | 'teardrop' | 'line';

/**
 * Builds crisp flat-minimal luminous SVG path data for `30 — Graphic Match Cut`.
 */
export function computeGraphicMatchPath(
  motif: GraphicMatchMotif,
  cx: number,
  cy: number,
  radius: number
): string {
  const r = Math.max(8, radius);
  switch (motif) {
    case 'circle':
      return `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
    case 'diamond':
      return `M ${cx} ${cy - r * 1.18} L ${cx + r * 0.92} ${cy} L ${cx} ${cy + r * 1.18} L ${cx - r * 0.92} ${cy} Z`;
    case 'frame': {
      const w = r * 0.78;
      const h = r * 1.32;
      const cr = Math.min(20, r * 0.18);
      return `M ${cx - w + cr} ${cy - h} L ${cx + w - cr} ${cy - h} Q ${cx + w} ${cy - h} ${cx + w} ${cy - h + cr} L ${cx + w} ${cy + h - cr} Q ${cx + w} ${cy + h} ${cx + w - cr} ${cy + h} L ${cx - w + cr} ${cy + h} Q ${cx - w} ${cy + h} ${cx - w} ${cy + h - cr} L ${cx - w} ${cy - h + cr} Q ${cx - w} ${cy - h} ${cx - w + cr} ${cy - h} Z`;
    }
    case 'arch': {
      const w = r * 0.86;
      const bot = cy + r * 1.15;
      const spr = cy - r * 0.15;
      const top = cy - r * 1.25;
      return `M ${cx - w} ${bot} L ${cx - w} ${spr} Q ${cx - w} ${top + r * 0.32} ${cx} ${top} Q ${cx + w} ${top + r * 0.32} ${cx + w} ${spr} L ${cx + w} ${bot} Z`;
    }
    case 'teardrop':
      return `M ${cx} ${cy - r * 1.25} C ${cx + r * 0.95} ${cy - r * 0.15} ${cx + r * 0.98} ${cy + r * 0.98} ${cx} ${cy + r * 1.08} C ${cx - r * 0.98} ${cy + r * 0.98} ${cx - r * 0.95} ${cy - r * 0.15} ${cx} ${cy - r * 1.25} Z`;
    case 'line':
      return `M ${cx - r * 1.4} ${cy} L ${cx + r * 1.4} ${cy}`;
  }
}
