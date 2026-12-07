import React, { useId } from 'react';
import { SEG, clamp, darkenHex, sculptedLimbPath } from './kinematics';
import type { CharacterViewAngle, HeadCueMode, HeadwearStyle, Vec2 } from './types';

export interface SculptedAniconicHeadProps {
  head: Vec2;
  neck: Vec2;
  shoulder: Vec2;
  headAngleDeg: number;
  headYaw?: number;
  viewAngle?: CharacterViewAngle;
  scale: number;
  facing: 1 | -1;
  fill: string;
  /** Solid base head color (used to auto-derive harmonious matte rear hair cap & shading) */
  baseColor?: string;
  backFill?: string;
  rimHighlight: string;
  showRim: boolean;
  headwear?: HeadwearStyle;
  collarAccent?: string;
  /** v10.0 Faceless head-direction cue (`'sculptedCap'` default | `'lightPlane'` for translucent spirits) */
  headCueMode?: HeadCueMode;
  /** Optional explicit matte hair/cap shade */
  hairColor?: string;
  /** Optional soft environmental light bounce strictly on the FRONT blank face plane */
  gazeBounceColor?: string;
  gazeBounceIntensity?: number;
}

/**
 * Pure helper computing spherical turn parameters for `SculptedAniconicHead`
 * (exported for unit tests and consistent head-direction math).
 */
export function resolveAniconicHeadOrientation(
  viewAngle: CharacterViewAngle,
  facing: 1 | -1,
  headYaw: number
): {
  isBack: boolean;
  turnDir: 1 | -1;
  /** `0` = dead-on front/back, `1` = crisp full side profile */
  turnMag: number;
  /** Signed direction `-1` (screen left) .. `0` (front/back) .. `+1` (screen right) */
  effectiveYaw: number;
} {
  const yaw = clamp(headYaw, -1, 1);
  if (viewAngle === 'back') {
    const turnDir: 1 | -1 = yaw < 0 ? -1 : 1;
    return {
      isBack: true,
      turnDir,
      turnMag: Math.abs(yaw),
      effectiveYaw: yaw,
    };
  }
  if (viewAngle === 'front') {
    const turnDir: 1 | -1 = yaw < 0 ? -1 : 1;
    return {
      isBack: false,
      turnDir,
      turnMag: Math.abs(yaw),
      effectiveYaw: yaw,
    };
  }
  // 'side' defaults to crisp full profile (`1.0`); 'threeQuarter' starts at `0.72`
  const baseProfile = viewAngle === 'threeQuarter' ? 0.72 : 0.96;
  const effectiveYaw =
    Math.abs(yaw) > 0.02
      ? clamp(facing * baseProfile + yaw * 0.95, -1, 1)
      : facing * baseProfile;
  const turnDir: 1 | -1 = effectiveYaw >= 0 ? 1 : -1;
  return {
    isBack: false,
    turnDir,
    turnMag: Math.abs(effectiveYaw),
    effectiveYaw,
  };
}

/**
 * Sabeel v10.0 — 5-Layer Faceless Head-Direction Engine (100% ZERO Facial Features!)
 *
 * Strictly ZERO eyes, ZERO nose protrusion, ZERO mouth, ZERO eyebrows, ZERO ears.
 * Guarantees instant (`< 0.1s`) readability of LEFT / RIGHT / UP / DOWN / FRONT / BACK / 3-QUARTER
 * head orientation even on tiny mobile thumbnails via 5 sculptural cues:
 *  1. Asymmetric anatomical cranium: flat-angled blank face plane, forward-set chin, horizontal under-jaw notch,
 *     higher rounded occiput, rear-shifted neck attachment (`-0.20r`), and crisp sub-jaw neck cast shadow.
 *  2. Minimalist matte rear cranium / hair cap (`headCueMode="sculptedCap"`): wraps crown, temple & back nape,
 *     leaving the smooth blank luminous oval face plane cleanly open toward the gaze direction!
 *  3. Loomis two-tone chiaroscuro split: luminous blank front plane vs softly shaded rear hemisphere
 *     (works even on ghosts/spirits with `headCueMode="lightPlane"`!).
 *  4. Rear-tilted authentic Taqiyah & directional draped Ghutra/Iqal (plus true full rear cover in `back` view!).
 *  5. Front-edge rim highlight + optional `gazeBounceColor` illuminating ONLY the front face plane
 *     when looking at a lantern, smartphone, skylight, or dawn horizon.
 */
export const SculptedAniconicHead: React.FC<SculptedAniconicHeadProps> = ({
  head,
  neck,
  shoulder,
  headAngleDeg,
  headYaw = 0,
  viewAngle = 'side',
  scale,
  facing,
  fill,
  baseColor,
  backFill,
  rimHighlight,
  showRim,
  headwear = 'none',
  collarAccent = '#F6F1EA',
  headCueMode = 'sculptedCap',
  hairColor,
  gazeBounceColor,
  gazeBounceIntensity = 0.42,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const r = SEG.headR * scale;
  const { isBack, turnDir, turnMag } = resolveAniconicHeadOrientation(viewAngle, facing, headYaw);

  const isFrontOrBackBase = viewAngle === 'front' || viewAngle === 'back';
  const rotDeg = isFrontOrBackBase ? headAngleDeg * 0.35 * turnDir : headAngleDeg * facing;

  // Harmonious matte rear hair/cap shade derived automatically from character palette (never harsh sticker black)
  const resolvedShadow = backFill ?? '#6A5B4C';
  const resolvedHairColor =
    hairColor ??
    (baseColor && /^#[0-9a-fA-F]{6}$/.test(baseColor)
      ? darkenHex(baseColor, 0.28)
      : darkenHex(resolvedShadow, 0.38));

  const useHairCap = headCueMode === 'sculptedCap' && headwear !== 'ghutra';

  const clipHeadId = `ah-clip-${uid}`;
  const planeGradId = `ah-plane-${uid}`;
  const bounceGradId = `ah-bounce-${uid}`;

  // Rear-shifted neck attachment makes side & 3/4 skull silhouettes IMMEDIATELY asymmetric!
  const neckRearShiftX = isBack
    ? -turnDir * turnMag * 2.4 * scale
    : -turnDir * turnMag * 4.4 * scale;

  /* --------------------------------------------------------------------------
   * TRUE BACK VIEW (`viewAngle="back"`):
   * Shows full sculpted rear cranium/hair down to clean nape above collar.
   * When `|headYaw| > 0.28`, reveals a crisp luminous cheek/jaw slice glancing over shoulder!
   * -------------------------------------------------------------------------- */
  if (isBack) {
    const glance = turnMag; // 0 = straight into horizon, 1 = full over-shoulder glance
    const craniumW = r * (0.9 + glance * 0.14);
    const chinX = glance * r * 0.62;
    const cheekX = craniumW * 0.92 + glance * r * 0.26;
    const rearX = -craniumW - glance * r * 0.08;

    const backHeadPath = [
      `M ${(glance * r * 0.05).toFixed(1)} ${(-r * 1.08).toFixed(1)}`,
      `C ${(cheekX * 0.84).toFixed(1)} ${(-r * 1.04).toFixed(1)}, ${(cheekX * 1.03).toFixed(1)} ${(-r * 0.38).toFixed(1)}, ${cheekX.toFixed(1)} ${(r * 0.14).toFixed(1)}`,
      `C ${(cheekX * 0.92).toFixed(1)} ${(r * 0.66).toFixed(1)}, ${(chinX + r * 0.26).toFixed(1)} ${(r * 1.02).toFixed(1)}, ${chinX.toFixed(1)} ${(r * 1.04).toFixed(1)}`,
      `C ${(chinX - r * 0.56).toFixed(1)} ${(r * 1.0).toFixed(1)}, ${(rearX * 0.86).toFixed(1)} ${(r * 0.68).toFixed(1)}, ${(rearX * 0.96).toFixed(1)} ${(r * 0.08).toFixed(1)}`,
      `C ${(rearX * 1.04).toFixed(1)} ${(-r * 0.54).toFixed(1)}, ${(rearX * 0.68).toFixed(1)} ${(-r * 1.06).toFixed(1)}, ${(glance * r * 0.05).toFixed(1)} ${(-r * 1.08).toFixed(1)}`,
      'Z',
    ].join(' ');

    // On over-shoulder glance (`glance > 0.28`), hair edge pulls slightly back so bright cheek peeks out!
    const capEdgeX = cheekX - clamp((glance - 0.22) / 0.78, 0, 1) * r * 0.56;

    return (
      <g>
        <path
          d={sculptedLimbPath(
            shoulder,
            { x: head.x + neckRearShiftX, y: head.y + 4 * scale },
            10.8 * scale,
            9.2 * scale,
            9.2 * scale,
            7.8 * scale,
            turnDir
          )}
          fill={resolvedShadow}
        />
        <g
          transform={`translate(${head.x.toFixed(1)}, ${head.y.toFixed(1)}) rotate(${rotDeg.toFixed(1)}) scale(${turnDir}, 1)`}
        >
          <defs>
            <clipPath id={clipHeadId}>
              <path d={backHeadPath} />
            </clipPath>
          </defs>

          {/* Base head (exposed nape + peeking luminous cheek on over-shoulder glance) */}
          <path d={backHeadPath} fill={fill} />

          {/* Subtle shaded nape beneath rear skull */}
          {showRim && (
            <path
              d={`M ${(-r * 1.2).toFixed(1)} ${(r * 0.35).toFixed(1)} L ${(r * 1.2).toFixed(1)} ${(r * 0.35).toFixed(1)} L ${(r * 1.2).toFixed(1)} ${(r * 1.25).toFixed(1)} L ${(-r * 1.2).toFixed(1)} ${(r * 1.25).toFixed(1)} Z`}
              fill={resolvedShadow}
              opacity={0.42}
              clipPath={`url(#${clipHeadId})`}
            />
          )}

          {/* Full rear sculpted hair cap wrapping back of head cleanly to nape curve */}
          {useHairCap && (
            <path
              d={[
                `M ${(-r * 1.28).toFixed(1)} ${(-r * 1.25).toFixed(1)}`,
                `L ${(capEdgeX + r * 0.16).toFixed(1)} ${(-r * 1.25).toFixed(1)}`,
                `C ${(capEdgeX + r * 0.08).toFixed(1)} ${(-r * 0.45).toFixed(1)}, ${(capEdgeX - r * 0.08).toFixed(1)} ${(r * 0.18).toFixed(1)}, ${(capEdgeX - r * 0.14).toFixed(1)} ${(r * 0.62).toFixed(1)}`,
                `Q ${(glance * r * 0.05).toFixed(1)} ${(r * 0.86).toFixed(1)} ${(-r * 0.72).toFixed(1)} ${(r * 0.66).toFixed(1)}`,
                `L ${(-r * 1.28).toFixed(1)} ${(r * 0.54).toFixed(1)}`,
                'Z',
              ].join(' ')}
              fill={resolvedHairColor}
              clipPath={`url(#${clipHeadId})`}
            />
          )}

          {/* For pure `lightPlane` spirits in back view: deep shaded rear dome with thin over-shoulder bright rim */}
          {!useHairCap && headwear !== 'ghutra' && (
            <path
              d={`M ${(-r * 1.25).toFixed(1)} ${(-r * 1.2).toFixed(1)} L ${(capEdgeX + r * 0.05).toFixed(1)} ${(-r * 1.2).toFixed(1)} Q ${(capEdgeX - r * 0.15).toFixed(1)} 0 ${(capEdgeX - r * 0.22).toFixed(1)} ${(r * 1.2).toFixed(1)} L ${(-r * 1.25).toFixed(1)} ${(r * 1.2).toFixed(1)} Z`}
              fill={resolvedShadow}
              opacity={0.58}
              clipPath={`url(#${clipHeadId})`}
            />
          )}

          {/* Taqiyah viewed from behind (clean dome + stitched rear band) */}
          {headwear === 'taqiyah' && (
            <path
              d={`M ${(-craniumW * 0.98).toFixed(1)} ${(-r * 0.14).toFixed(1)} C ${(-craniumW * 0.96).toFixed(1)} ${(-r * 1.18).toFixed(1)}, ${(craniumW * 0.96).toFixed(1)} ${(-r * 1.18).toFixed(1)}, ${(craniumW * 0.98).toFixed(1)} ${(-r * 0.14).toFixed(1)} Q 0 ${(r * 0.06).toFixed(1)} ${(-craniumW * 0.98).toFixed(1)} ${(-r * 0.14).toFixed(1)} Z`}
              fill={collarAccent}
              fillOpacity={0.95}
              stroke={resolvedShadow}
              strokeOpacity={0.35}
              strokeWidth={1.2 * scale}
            />
          )}

          {/* Ghutra viewed from behind: full clean cloth drape across skull & upper back! */}
          {headwear === 'ghutra' && (
            <g>
              <path
                d={`M ${(-craniumW * 1.04).toFixed(1)} ${(-r * 0.55).toFixed(1)} C ${(-craniumW * 0.92).toFixed(1)} ${(-r * 1.18).toFixed(1)}, ${(craniumW * 0.92).toFixed(1)} ${(-r * 1.18).toFixed(1)}, ${(craniumW * 1.04).toFixed(1)} ${(-r * 0.55).toFixed(1)} C ${(craniumW * 1.28).toFixed(1)} ${(r * 0.35).toFixed(1)}, ${(craniumW * 1.32).toFixed(1)} ${(r * 1.25).toFixed(1)}, ${(craniumW * 1.12).toFixed(1)} ${(r * 1.85).toFixed(1)} Q 0 ${(r * 2.02).toFixed(1)} ${(-craniumW * 1.12).toFixed(1)} ${(r * 1.85).toFixed(1)} C ${(-craniumW * 1.32).toFixed(1)} ${(r * 1.25).toFixed(1)}, ${(-craniumW * 1.28).toFixed(1)} ${(r * 0.35).toFixed(1)}, ${(-craniumW * 1.04).toFixed(1)} ${(-r * 0.55).toFixed(1)} Z`}
                fill={collarAccent}
                fillOpacity={0.96}
              />
              <path
                d={`M ${(-craniumW * 1.02).toFixed(1)} ${(-r * 0.48).toFixed(1)} Q 0 ${(-r * 0.62).toFixed(1)} ${(craniumW * 1.02).toFixed(1)} ${(-r * 0.48).toFixed(1)}`}
                fill="none"
                stroke="#141110"
                strokeWidth={4.2 * scale}
                strokeLinecap="round"
              />
              <path
                d={`M ${(-craniumW * 0.98).toFixed(1)} ${(-r * 0.32).toFixed(1)} Q 0 ${(-r * 0.46).toFixed(1)} ${(craniumW * 0.98).toFixed(1)} ${(-r * 0.32).toFixed(1)}`}
                fill="none"
                stroke="#1E1B1A"
                strokeWidth={3.1 * scale}
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Subtle crown backlight + bright peeking cheek edge when glancing over shoulder */}
          {showRim && (
            <>
              <path
                d={`M ${(-craniumW * 0.64).toFixed(1)} ${(-r * 0.86).toFixed(1)} Q 0 ${(-r * 1.05).toFixed(1)} ${(craniumW * 0.64).toFixed(1)} ${(-r * 0.86).toFixed(1)}`}
                fill="none"
                stroke={rimHighlight}
                strokeOpacity={0.34}
                strokeWidth={1.8 * scale}
                strokeLinecap="round"
              />
              {glance > 0.32 && (
                <path
                  d={`M ${(cheekX * 0.84).toFixed(1)} ${(-r * 0.55).toFixed(1)} C ${(cheekX * 1.02).toFixed(1)} ${(-r * 0.1).toFixed(1)}, ${(cheekX * 0.94).toFixed(1)} ${(r * 0.48).toFixed(1)}, ${(chinX + r * 0.16).toFixed(1)} ${(r * 0.88).toFixed(1)}`}
                  fill="none"
                  stroke={rimHighlight}
                  strokeOpacity={0.55 * clamp((glance - 0.32) / 0.68, 0, 1)}
                  strokeWidth={2.2 * scale}
                  strokeLinecap="round"
                />
              )}
            </>
          )}
        </g>
      </g>
    );
  }

  /* --------------------------------------------------------------------------
   * UNIFIED SIDE / 3/4 / FRONT SCULPTED ANICONIC HEAD (`turnMag ∈ [0, 1]`)
   * Smooth continuous 3D morph from symmetrical front oval (`0`) -> crisp 3/4 (`0.72`)
   * -> unmistakable anatomical side profile (`0.96..1.0`) — 100% ZERO facial features!
   * -------------------------------------------------------------------------- */
  const craniumW = r * (0.86 + turnMag * 0.12);
  const foreheadX = craniumW * 0.9 + turnMag * r * 0.12;
  // Slightly flatter angled smooth face plane projecting to a clear rounded forward chin!
  const cheekPlaneX = craniumW * 0.88 + turnMag * r * 0.16;
  const chinX = turnMag * r * 0.56;
  const chinY = r * (1.06 + turnMag * 0.04);
  const jawCornerX = -craniumW * (0.68 - turnMag * 0.24);
  const jawCornerY = r * (0.72 - turnMag * 0.08);
  const occiputX = -craniumW - turnMag * r * 0.12;
  const occiputY = -r * (0.04 + turnMag * 0.18); // Back skull sits distinctly higher than jaw!

  const headPath = [
    `M ${(turnMag * r * 0.04).toFixed(1)} ${(-r * 1.07).toFixed(1)}`,
    // Crown -> smooth aniconic forehead -> clean forward face plane (NO nose bump!)
    `C ${(foreheadX * 0.78).toFixed(1)} ${(-r * 1.05).toFixed(1)}, ${(foreheadX * 1.04).toFixed(1)} ${(-r * 0.52).toFixed(1)}, ${(cheekPlaneX * 0.98).toFixed(1)} ${(r * 0.04).toFixed(1)}`,
    // Smooth cheek -> distinct rounded forward chin
    `C ${(cheekPlaneX * 0.94).toFixed(1)} ${(r * 0.54).toFixed(1)}, ${(chinX + r * 0.34).toFixed(1)} ${(chinY - r * 0.08).toFixed(1)}, ${chinX.toFixed(1)} ${chinY.toFixed(1)}`,
    // Crisp underside jaw-to-throat tuck (key directional readability anchor!)
    `C ${(chinX - r * (0.42 + turnMag * 0.16)).toFixed(1)} ${(chinY - r * (0.04 + turnMag * 0.12)).toFixed(1)}, ${(jawCornerX + r * 0.12).toFixed(1)} ${(jawCornerY + r * 0.16).toFixed(1)}, ${jawCornerX.toFixed(1)} ${jawCornerY.toFixed(1)}`,
    // Curved nape -> higher rounded occiput -> crown
    `C ${(occiputX * 0.92).toFixed(1)} ${(jawCornerY - r * 0.24).toFixed(1)}, ${(occiputX * 1.04).toFixed(1)} ${(occiputY + r * 0.24).toFixed(1)}, ${occiputX.toFixed(1)} ${occiputY.toFixed(1)}`,
    `C ${(occiputX * 1.02).toFixed(1)} ${(-r * 0.66).toFixed(1)}, ${(occiputX * 0.64).toFixed(1)} ${(-r * 1.07).toFixed(1)}, ${(turnMag * r * 0.04).toFixed(1)} ${(-r * 1.07).toFixed(1)}`,
    'Z',
  ].join(' ');

  // Sculpted minimalist rear hair / cranium cap boundary rotating smoothly with `turnMag`:
  // Wraps naturally across the upper forehead crown -> soft curved temple -> clean tapered back nape
  // (smooth editorial short-hair silhouette — NEVER a flat swim-cap or visor gap!)
  const crownFrontX = foreheadX * (0.94 - turnMag * 0.04);
  const crownFrontY = -r * (0.50 + turnMag * 0.08);
  const templeX = r * (0.72 * (1 - turnMag) + 0.34 * turnMag);
  const templeY = -r * (0.28 * (1 - turnMag) + 0.34 * turnMag);
  const sideburnX = r * (-0.70 * (1 - turnMag) + 0.04 * turnMag);
  const napeDipY = r * (0.04 * (1 - turnMag) + 0.56 * turnMag);

  const hairCapPath =
    turnMag < 0.16
      ? // Symmetrical clean front crown hairline (with gentle directional shift as turn begins)
        [
          `M ${(-r * 1.25).toFixed(1)} ${(-r * 1.25).toFixed(1)}`,
          `L ${(r * 1.25).toFixed(1)} ${(-r * 1.25).toFixed(1)}`,
          `L ${(r * 1.12).toFixed(1)} ${(-r * 0.22).toFixed(1)}`,
          `C ${(r * 0.88).toFixed(1)} ${(-r * 0.46).toFixed(1)}, ${(r * 0.44).toFixed(1)} ${(-r * 0.60).toFixed(1)}, ${(turnMag * r * 0.35).toFixed(1)} ${(-r * 0.58).toFixed(1)}`,
          `C ${(-r * 0.44).toFixed(1)} ${(-r * 0.60).toFixed(1)}, ${(-r * 0.88).toFixed(1)} ${(-r * 0.42).toFixed(1)}, ${(-r * 1.12).toFixed(1)} ${(-r * (0.18 - turnMag * 0.45)).toFixed(1)}`,
          'Z',
        ].join(' ')
      : // Continuous 3/4 -> Side profile sculpted short hair cap (seamless top crown -> soft temple -> clean nape!)
        [
          `M ${(-r * 1.32).toFixed(1)} ${(-r * 1.28).toFixed(1)}`,
          `L ${(crownFrontX + r * 0.34).toFixed(1)} ${(-r * 1.28).toFixed(1)}`,
          `L ${(crownFrontX + r * 0.24).toFixed(1)} ${crownFrontY.toFixed(1)}`,
          // Natural curved upper hairline leaving smooth luminous forehead open
          `C ${(crownFrontX * 0.88).toFixed(1)} ${(crownFrontY - r * 0.04).toFixed(1)}, ${(templeX + r * 0.28).toFixed(1)} ${(templeY - r * 0.16).toFixed(1)}, ${templeX.toFixed(1)} ${templeY.toFixed(1)}`,
          // Gentle organic temple sweep down behind cheek plane (ZERO ear detail!)
          `C ${(templeX - r * 0.20).toFixed(1)} ${(r * 0.02).toFixed(1)}, ${(sideburnX + r * 0.08).toFixed(1)} ${(r * 0.28).toFixed(1)}, ${(sideburnX - r * 0.16).toFixed(1)} ${napeDipY.toFixed(1)}`,
          // Smooth concave taper neatly along the rear skull into the nape
          `Q ${(jawCornerX * 0.84).toFixed(1)} ${(napeDipY + r * 0.18).toFixed(1)} ${(-r * 1.32).toFixed(1)} ${(napeDipY + r * 0.12).toFixed(1)}`,
          'Z',
        ].join(' ');

  // Loomis two-tone shadow terminator curve separating luminous front face plane from rear cranium
  const shadowSplitX = r * (-0.52 * (1 - turnMag) + 0.12 * turnMag);

  const neckTop: Vec2 = { x: head.x + neckRearShiftX, y: head.y + 4.5 * scale };

  // Rotate-aware sub-jaw neck cast shadow directly beneath the throat (never pokes behind nape on upward tilt!)
  const headRad = (rotDeg * Math.PI) / 180;
  const localJawX = turnDir * (turnMag * r * 0.06);
  const localJawY = r * 0.96;
  const subJawX = head.x + localJawX * Math.cos(headRad) - localJawY * Math.sin(headRad) + neckRearShiftX * 0.55;
  const subJawY = head.y + localJawX * Math.sin(headRad) + localJawY * Math.cos(headRad);

  return (
    <g>
      {/* Continuous anatomically rear-set neck bridging shoulder into skull base */}
      <path
        d={sculptedLimbPath(
          shoulder,
          neckTop,
          (isFrontOrBackBase ? 10.4 : 9.0) * scale,
          (isFrontOrBackBase ? 8.6 : 7.4) * scale,
          (isFrontOrBackBase ? 8.6 : 8.0) * scale,
          7.0 * scale,
          turnDir
        )}
        fill={fill}
      />
      <path
        d={sculptedLimbPath(
          { x: neck.x + neckRearShiftX * 0.45, y: neck.y },
          neckTop,
          7.2 * scale,
          6.8 * scale,
          7.0 * scale,
          6.4 * scale,
          turnDir
        )}
        fill={fill}
      />

      {/* Soft rotate-aware under-jaw cast shadow tucked cleanly on the throat column */}
      {showRim && (
        <ellipse
          cx={subJawX}
          cy={subJawY}
          rx={5.8 * scale}
          ry={2.8 * scale}
          transform={`rotate(${(rotDeg * 0.5).toFixed(1)} ${subJawX.toFixed(1)} ${subJawY.toFixed(1)})`}
          fill={resolvedShadow}
          opacity={0.34 + turnMag * 0.12}
        />
      )}

      <g
        transform={`translate(${head.x.toFixed(1)}, ${head.y.toFixed(1)}) rotate(${rotDeg.toFixed(1)}) scale(${turnDir}, 1)`}
      >
        <defs>
          <clipPath id={clipHeadId}>
            <path d={headPath} />
          </clipPath>
          {/* Loomis directional face-plane gradient: brighter smooth front face, softer shaded rear cranium */}
          <linearGradient id={planeGradId} x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor={resolvedShadow} stopOpacity={0.48 * Math.max(0.25, turnMag)} />
            <stop offset="48%" stopColor={resolvedShadow} stopOpacity={0.14 * turnMag} />
            <stop offset="72%" stopColor={rimHighlight} stopOpacity={0.08 * turnMag} />
            <stop offset="100%" stopColor={rimHighlight} stopOpacity={0.2 * Math.max(0.2, turnMag)} />
          </linearGradient>
          {gazeBounceColor && gazeBounceIntensity > 0.01 && (
            <radialGradient id={bounceGradId} cx="94%" cy="46%" r="64%">
              <stop offset="0%" stopColor={gazeBounceColor} stopOpacity={clamp(gazeBounceIntensity, 0, 0.85)} />
              <stop offset="52%" stopColor={gazeBounceColor} stopOpacity={clamp(gazeBounceIntensity * 0.36, 0, 0.45)} />
              <stop offset="100%" stopColor={gazeBounceColor} stopOpacity="0" />
            </radialGradient>
          )}
        </defs>

        {/* 1. Asymmetric Sculpted Blank Aniconic Head Base */}
        <path d={headPath} fill={fill} />

        {/* 2. Loomis Two-Tone Face-Plane Shading (instant depth even without hair cap!) */}
        {showRim && (
          <>
            <path d={headPath} fill={`url(#${planeGradId})`} />
            {turnMag > 0.14 && (
              <path
                d={`M ${(shadowSplitX - r * 0.08).toFixed(1)} ${(-r * 1.16).toFixed(1)} C ${(shadowSplitX - r * 0.24).toFixed(1)} ${(-r * 0.35).toFixed(1)}, ${(shadowSplitX - r * 0.28).toFixed(1)} ${(r * 0.45).toFixed(1)}, ${(shadowSplitX - r * 0.45).toFixed(1)} ${(r * 1.18).toFixed(1)} L ${(-r * 1.32).toFixed(1)} ${(r * 1.18).toFixed(1)} L ${(-r * 1.32).toFixed(1)} ${(-r * 1.16).toFixed(1)} Z`}
                fill={resolvedShadow}
                opacity={(useHairCap ? 0.22 : 0.42) * turnMag}
                clipPath={`url(#${clipHeadId})`}
              />
            )}
          </>
        )}

        {/* 3. Optional Gaze Bounce Light Catch (illuminates ONLY the front blank face plane!) */}
        {showRim && gazeBounceColor && gazeBounceIntensity > 0.01 && (
          <path d={headPath} fill={`url(#${bounceGradId})`} />
        )}

        {/* 4. Sculpted Minimalist Matte Rear Hair / Cranium Cap (`headCueMode="sculptedCap"`) */}
        {useHairCap && (
          <path
            d={hairCapPath}
            fill={resolvedHairColor}
            clipPath={`url(#${clipHeadId})`}
          />
        )}

        {/* 5a. Authentic Rear-Tilted Taqiyah (leaves open luminous forehead in front, wraps lower on rear occiput!) */}
        {headwear === 'taqiyah' && (
          <g>
            <path
              d={
                turnMag < 0.18
                  ? `M ${(-craniumW * 0.96).toFixed(1)} ${(-r * 0.34).toFixed(1)} C ${(-craniumW * 0.98).toFixed(1)} ${(-r * 1.19).toFixed(1)}, ${(craniumW * 0.98).toFixed(1)} ${(-r * 1.19).toFixed(1)}, ${(craniumW * 0.96).toFixed(1)} ${(-r * 0.34).toFixed(1)} Q 0 ${(-r * 0.18).toFixed(1)} ${(-craniumW * 0.96).toFixed(1)} ${(-r * 0.34).toFixed(1)} Z`
                  : // Authentic rearward cant: sits higher on forehead (`-0.56r`), cups lower over occiput (`-0.06r`)!
                    `M ${(occiputX * 0.98).toFixed(1)} ${(-r * (0.32 - turnMag * 0.26)).toFixed(1)} C ${(occiputX * 1.02).toFixed(1)} ${(-r * 1.16).toFixed(1)}, ${(foreheadX * 0.62).toFixed(1)} ${(-r * 1.22).toFixed(1)}, ${(foreheadX * 0.78).toFixed(1)} ${(-r * (0.34 + turnMag * 0.22)).toFixed(1)} Q ${(-r * 0.14 * turnMag).toFixed(1)} ${(-r * (0.16 + turnMag * 0.04)).toFixed(1)} ${(occiputX * 0.98).toFixed(1)} ${(-r * (0.32 - turnMag * 0.26)).toFixed(1)} Z`
              }
              fill={collarAccent}
              fillOpacity={0.96}
              stroke={resolvedShadow}
              strokeOpacity={0.28}
              strokeWidth={1.1 * scale}
            />
            {showRim && turnMag >= 0.18 && (
              <path
                d={`M ${(occiputX * 0.95).toFixed(1)} ${(-r * (0.3 - turnMag * 0.24)).toFixed(1)} Q ${(-r * 0.14 * turnMag).toFixed(1)} ${(-r * (0.14 + turnMag * 0.04)).toFixed(1)} ${(foreheadX * 0.76).toFixed(1)} ${(-r * (0.32 + turnMag * 0.22)).toFixed(1)}`}
                fill="none"
                stroke={rimHighlight}
                strokeOpacity={0.55}
                strokeWidth={1.4 * scale}
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {/* 5b. Dignified Draped Ghutra & Double-Band Iqal opening cleanly onto blank front face plane */}
        {headwear === 'ghutra' && (
          <g>
            <path
              d={`M ${(occiputX * 0.18).toFixed(1)} ${(-r * 1.15).toFixed(1)} C ${(foreheadX * 0.82).toFixed(1)} ${(-r * 1.13).toFixed(1)}, ${(foreheadX * 1.06).toFixed(1)} ${(-r * 0.64).toFixed(1)}, ${(foreheadX * 0.94).toFixed(1)} ${(-r * 0.30).toFixed(1)} Q ${(r * 0.22 * turnMag).toFixed(1)} ${(-r * 0.46).toFixed(1)} ${(occiputX * 0.08).toFixed(1)} ${(r * 0.12).toFixed(1)} Q ${(occiputX * 0.16).toFixed(1)} ${(r * 1.08).toFixed(1)} ${(r * 0.22 * (1 - turnMag * 0.45)).toFixed(1)} ${(r * 1.68).toFixed(1)} L ${(occiputX * 1.14).toFixed(1)} ${(r * 1.68).toFixed(1)} C ${(occiputX * 1.26).toFixed(1)} ${(r * 0.82).toFixed(1)}, ${(occiputX * 1.24).toFixed(1)} ${(-r * 0.56).toFixed(1)}, ${(occiputX * 0.72).toFixed(1)} ${(-r * 1.04).toFixed(1)} Z`}
              fill={collarAccent}
              fillOpacity={0.96}
            />
            <path
              d={`M ${(occiputX * 0.98).toFixed(1)} ${(-r * 0.50).toFixed(1)} Q ${(r * 0.12 * turnMag).toFixed(1)} ${(-r * 0.70).toFixed(1)} ${(foreheadX * 0.92).toFixed(1)} ${(-r * 0.54).toFixed(1)}`}
              fill="none"
              stroke="#141110"
              strokeWidth={4.1 * scale}
              strokeLinecap="round"
            />
            <path
              d={`M ${(occiputX * 0.94).toFixed(1)} ${(-r * 0.34).toFixed(1)} Q ${(r * 0.12 * turnMag).toFixed(1)} ${(-r * 0.52).toFixed(1)} ${(foreheadX * 0.88).toFixed(1)} ${(-r * 0.38).toFixed(1)}`}
              fill="none"
              stroke="#201C1B"
              strokeWidth={3.0 * scale}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* 6. Subtle Clipped Inner Front-Edge Rim Highlight (hugs forehead -> cheek seamlessly, zero visor bulge!) */}
        {showRim && (
          <path
            d={
              turnMag > 0.18
                ? `M ${(foreheadX * 0.86).toFixed(1)} ${(-r * 0.48).toFixed(1)} C ${(foreheadX * 1.01).toFixed(1)} ${(-r * 0.14).toFixed(1)}, ${(cheekPlaneX * 0.96).toFixed(1)} ${(r * 0.34).toFixed(1)}, ${(chinX + r * 0.16).toFixed(1)} ${(chinY - r * 0.08).toFixed(1)}`
                : `M ${(-craniumW * 0.54).toFixed(1)} ${(-r * 0.88).toFixed(1)} Q 0 ${(-r * 1.04).toFixed(1)} ${(craniumW * 0.54).toFixed(1)} ${(-r * 0.88).toFixed(1)}`
            }
            fill="none"
            stroke={gazeBounceColor && gazeBounceIntensity > 0.25 ? gazeBounceColor : rimHighlight}
            strokeOpacity={0.28 + turnMag * 0.16}
            strokeWidth={1.7 * scale}
            strokeLinecap="round"
            clipPath={`url(#${clipHeadId})`}
          />
        )}
      </g>
    </g>
  );
};
