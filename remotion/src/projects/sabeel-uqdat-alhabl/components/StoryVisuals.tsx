import React, { useId } from 'react';
import {
  ExpressiveHand,
  LivingPulsingHeart,
  MOOD_LIGHTING_PRESETS,
  SculptedAniconicHead,
  SculptedFoot,
  SoftGroundShadow,
  computeV3Joints,
  offsetV3Joints,
  resolveAniconicHeadOrientation,
  type FootContactPoint,
  type V3Pose,
  type VocalMoodLighting,
} from '../../../shared';
import {
  SEG,
  drapedSleevePath,
  thobeForearmSleevePath,
} from '../../../shared/rig/kinematics';
import { UQDAT_PALETTES } from '../config';

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function smoothStep(value: number, edge0: number, edge1: number): number {
  const t = clamp((value - edge0) / Math.max(1e-5, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/* ============================================================================
 * 1. MODEST FACELESS ARAB WIFE SILHOUETTE (`ModestWifeSilhouette`)
 * 100% Faceless / Aniconic · Flowing Modest Abaya + Layered Sculpted Hijab/Khimar
 * Built directly on Sabeel's `computeV3Joints` + `SculptedAniconicHead` + `ExpressiveHand`
 * ============================================================================ */

export interface ModestWifeSilhouetteProps {
  pose: V3Pose;
  x: number;
  y: number;
  groundY?: number;
  scale?: number;
  facing?: 1 | -1;
  headYaw?: number;
  moodPreset?: VocalMoodLighting;
  abayaColor?: string;
  abayaBackColor?: string;
  hijabColor?: string;
  hijabShadow?: string;
  trimGold?: string;
  gazeBounceColor?: string;
  gazeBounceIntensity?: number;
  innerHeartGlow?: number;
  tremor?: number;
  enableBreathing?: boolean;
  timeSec?: number;
  opacity?: number;
}

export const ModestWifeSilhouette: React.FC<ModestWifeSilhouetteProps> = ({
  pose,
  x,
  y,
  groundY,
  scale = 1.88,
  facing = 1,
  headYaw,
  moodPreset = 'comedic',
  abayaColor = UQDAT_PALETTES.wife.abayaColor,
  abayaBackColor = UQDAT_PALETTES.wife.abayaBackColor,
  hijabColor = UQDAT_PALETTES.wife.hijabColor,
  hijabShadow = UQDAT_PALETTES.wife.hijabShadow,
  trimGold = UQDAT_PALETTES.wife.trimGold,
  gazeBounceColor,
  gazeBounceIntensity = 0.42,
  innerHeartGlow = 0,
  tremor = 0,
  enableBreathing = true,
  timeSec = 0,
  opacity = 1,
}) => {
  const uid = uidClean(useId());
  if (opacity <= 0.01) return null;

  const pal = UQDAT_PALETTES.wife;
  const resolvedHeadYaw = clamp(headYaw ?? pose.headYaw ?? 0, -1, 1);
  const breathCycle = enableBreathing ? Math.sin(timeSec * 4.1 + 1.1) : 0;
  const trembleWave = tremor > 0.01 ? Math.sin(timeSec * 29.0) * tremor : 0;

  const livedPose: V3Pose = {
    ...pose,
    torsoLean: pose.torsoLean + breathCycle * 0.5 + trembleWave * 0.75,
    headTilt: pose.headTilt - breathCycle * 0.75 + trembleWave * 1.2,
    rShoulder: pose.rShoulder + breathCycle * 0.85 + trembleWave * 1.6,
    lShoulder: pose.lShoulder - breathCycle * 0.65 - trembleWave * 1.4,
    headYaw: resolvedHeadYaw,
  };

  const jitterX = trembleWave * 1.4 * scale;
  const baseJoints = computeV3Joints(livedPose, x + jitterX, groundY !== undefined ? 0 : y, scale, facing);
  const j =
    groundY !== undefined
      ? offsetV3Joints(baseJoints, 0, groundY - baseJoints.lowestY)
      : baseJoints;

  const floorPlaneY = groundY ?? j.lowestY + 3 * scale;
  const headR = SEG.headR * scale;
  const dirBack = -facing;

  const spineDx = j.shoulder.x - j.pelvis.x;
  const spineDy = j.shoulder.y - j.pelvis.y;
  const spineLen = Math.hypot(spineDx, spineDy) || 1;
  const backNx = (spineDy / spineLen) * facing;
  const backNy = (-spineDx / spineLen) * facing;
  const frontNx = -backNx;
  const frontNy = -backNy;

  // Graceful modest full-length A-line Abaya silhouette (steady, dignified, reaches neatly just above shoes)
  const hemY = Math.min(floorPlaneY - 9 * scale, j.pelvis.y + 114 * scale);
  const frontHemX = j.pelvis.x + facing * 31 * scale;
  const backHemX = j.pelvis.x + dirBack * 34 * scale;
  const midHemX = (frontHemX + backHemX) * 0.5;

  const shFrontX = j.shoulder.x + frontNx * 13.5 * scale;
  const shFrontY = j.shoulder.y + frontNy * 13.5 * scale + 2 * scale;
  const shBackX = j.shoulder.x + backNx * 14.8 * scale;
  const shBackY = j.shoulder.y + backNy * 14.8 * scale + 2 * scale;
  const waistFrontX = j.midSpine.x + frontNx * 13.8 * scale;
  const waistFrontY = j.midSpine.y + frontNy * 13.8 * scale;
  const waistBackX = j.midSpine.x + backNx * 14.5 * scale;
  const waistBackY = j.midSpine.y + backNy * 14.5 * scale;

  const abayaPath = [
    `M ${shBackX.toFixed(1)} ${shBackY.toFixed(1)}`,
    `Q ${j.shoulder.x.toFixed(1)} ${(j.shoulder.y - 6 * scale).toFixed(1)} ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
    `C ${(shFrontX + frontNx * 4 * scale).toFixed(1)} ${(j.chest.y).toFixed(1)}, ${waistFrontX.toFixed(1)} ${waistFrontY.toFixed(1)}, ${frontHemX.toFixed(1)} ${hemY.toFixed(1)}`,
    `Q ${midHemX.toFixed(1)} ${(hemY + 5 * scale).toFixed(1)} ${backHemX.toFixed(1)} ${hemY.toFixed(1)}`,
    `C ${(waistBackX + dirBack * 12 * scale).toFixed(1)} ${(j.pelvis.y + 42 * scale).toFixed(1)}, ${waistBackX.toFixed(1)} ${waistBackY.toFixed(1)}, ${shBackX.toFixed(1)} ${shBackY.toFixed(1)}`,
    'Z',
  ].join(' ');

  // Sculpted modest Hijab / Khimar drape wrapping crown, occiput, neck & upper chest gracefully
  const { turnDir, turnMag } = resolveAniconicHeadOrientation('side', facing, resolvedHeadYaw);
  const headRotDeg = j.headAngleDeg * facing;

  const lSleeve = thobeForearmSleevePath(j.lElbow, j.lHand, scale * 0.96, facing);
  const rSleeve = thobeForearmSleevePath(j.rElbow, j.rHand, scale * 0.96, facing);

  const lSoleY = Math.max(j.lAnkle.y + 5.5 * scale, j.lFoot.y + 1.5 * scale);
  const rSoleY = Math.max(j.rAnkle.y + 5.5 * scale, j.rFoot.y + 1.5 * scale);
  const footContacts: FootContactPoint[] = [
    { x: (j.lAnkle.x + j.lFoot.x) * 0.5, liftPx: Math.max(0, floorPlaneY - lSoleY), rx: 16 * scale },
    { x: (j.rAnkle.x + j.rFoot.x) * 0.5, liftPx: Math.max(0, floorPlaneY - rSoleY), rx: 16 * scale },
  ];

  const mood = MOOD_LIGHTING_PRESETS[moodPreset];

  return (
    <g opacity={opacity}>
      <defs>
        <linearGradient id={`wf-ab-${uid}`} x1={facing === 1 ? '0%' : '100%'} y1="0%" x2={facing === 1 ? '100%' : '0%'} y2="92%">
          <stop offset="0%" stopColor={abayaBackColor} />
          <stop offset="52%" stopColor={abayaColor} />
          <stop offset="100%" stopColor="#85485E" />
        </linearGradient>
        <linearGradient id={`wf-hj-${uid}`} x1={turnDir === 1 ? '0%' : '100%'} y1="0%" x2={turnDir === 1 ? '100%' : '0%'} y2="100%">
          <stop offset="0%" stopColor={hijabShadow} />
          <stop offset="58%" stopColor={hijabColor} />
          <stop offset="100%" stopColor="#FFF7ED" />
        </linearGradient>
        <radialGradient id={`wf-hg-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE2A4" stopOpacity={0.58 * clamp(innerHeartGlow, 0, 1)} />
          <stop offset="100%" stopColor="#FFE2A4" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* 1. Grounded Soft Shadow + Dual-Foot Contact AO */}
      <SoftGroundShadow
        cx={j.pelvis.x}
        cy={floorPlaneY}
        rx={62 * scale}
        ry={12 * scale}
        moodPreset={moodPreset}
        intensity={mood.shadowIntensity}
        footContacts={footContacts}
      />

      {/* 2. Far Arm (behind Abaya torso) */}
      <g>
        <path d={drapedSleevePath(j.lShoulderJoint, j.lElbow, scale * 0.92, facing)} fill={abayaBackColor} />
        <path d={lSleeve.sleeveD} fill={abayaBackColor} />
        <line
          x1={lSleeve.cuffLine.x1}
          y1={lSleeve.cuffLine.y1}
          x2={lSleeve.cuffLine.x2}
          y2={lSleeve.cuffLine.y2}
          stroke={trimGold}
          strokeWidth={1.5 * scale}
          opacity={0.75}
        />
        <ExpressiveHand
          wrist={j.lHand}
          forearmDeg={j.lForearmDeg}
          wristPitch={livedPose.lWristPitch ?? 0}
          scale={scale * 0.9}
          facing={facing}
          gesture={livedPose.lHandGesture ?? 'relaxed'}
          fill={pal.faceShadow}
        />
      </g>

      {/* 3. Modest Grounded Shoes peeking neatly beneath Abaya hem */}
      <SculptedFoot
        ankle={j.lAnkle}
        footDeg={j.lFootDeg}
        scale={scale * 0.88}
        facing={facing}
        fill={pal.abayaFoldShadow}
      />
      <SculptedFoot
        ankle={j.rAnkle}
        footDeg={j.rFootDeg}
        scale={scale * 0.88}
        facing={facing}
        fill={abayaBackColor}
      />

      {/* 4. Flowing Sculpted Modest Abaya Dress */}
      <path d={abayaPath} fill={`url(#wf-ab-${uid})`} />
      {/* Soft vertical fabric drape crease & subtle gold embroidery hem line */}
      <path
        d={`M ${(j.pelvis.x + dirBack * 4 * scale).toFixed(1)} ${(j.pelvis.y - 8 * scale).toFixed(1)} Q ${(j.pelvis.x + dirBack * 12 * scale).toFixed(1)} ${(j.pelvis.y + 52 * scale).toFixed(1)} ${(j.pelvis.x + dirBack * 15 * scale).toFixed(1)} ${(hemY - 2 * scale).toFixed(1)}`}
        fill="none"
        stroke={pal.abayaFoldShadow}
        strokeWidth={2.2 * scale}
        opacity={0.42}
        strokeLinecap="round"
      />
      <path
        d={`M ${frontHemX.toFixed(1)} ${(hemY - 3 * scale).toFixed(1)} Q ${midHemX.toFixed(1)} ${(hemY + 2 * scale).toFixed(1)} ${backHemX.toFixed(1)} ${(hemY - 3 * scale).toFixed(1)}`}
        fill="none"
        stroke={trimGold}
        strokeWidth={1.8 * scale}
        opacity={0.72}
        strokeLinecap="round"
      />

      {/* Optional Warm Inner Heart Glow */}
      {innerHeartGlow > 0.04 && (
        <circle cx={j.chest.x} cy={j.chest.y} r={34 * scale} fill={`url(#wf-hg-${uid})`} />
      )}

      {/* 5. 100% Faceless Head Base (`lightPlane` — ZERO facial features, ZERO male hair cap!) */}
      <SculptedAniconicHead
        head={j.head}
        neck={j.neck}
        shoulder={j.shoulder}
        headAngleDeg={j.headAngleDeg}
        headYaw={resolvedHeadYaw}
        viewAngle="side"
        scale={scale * 0.96}
        facing={facing}
        fill={pal.faceBase}
        baseColor={pal.faceBase}
        backFill={pal.faceShadow}
        rimHighlight={pal.rimHighlight}
        showRim={true}
        headCueMode="lightPlane"
        gazeBounceColor={gazeBounceColor}
        gazeBounceIntensity={gazeBounceIntensity}
      />

      {/* 6. Sculpted Layered Modest Hijab & Khimar Drape (frames open blank face plane cleanly!) */}
      <g>
        {/* Flowing lower Khimar shawl draping smoothly over shoulders & upper chest */}
        <path
          d={[
            `M ${(j.head.x - turnDir * headR * 0.72).toFixed(1)} ${(j.head.y + headR * 0.2).toFixed(1)}`,
            `C ${(j.shoulder.x + backNx * 23 * scale).toFixed(1)} ${(j.shoulder.y + 8 * scale).toFixed(1)}, ${(j.midSpine.x + backNx * 25 * scale).toFixed(1)} ${(j.midSpine.y + 18 * scale).toFixed(1)}, ${(j.midSpine.x + backNx * 16 * scale).toFixed(1)} ${(j.midSpine.y + 28 * scale).toFixed(1)}`,
            `Q ${(j.chest.x + frontNx * 4 * scale).toFixed(1)} ${(j.midSpine.y + 24 * scale).toFixed(1)} ${(j.chest.x + frontNx * 19 * scale).toFixed(1)} ${(j.chest.y + 14 * scale).toFixed(1)}`,
            `C ${(j.chest.x + frontNx * 18 * scale).toFixed(1)} ${(j.shoulder.y + 2 * scale).toFixed(1)}, ${(j.neck.x + turnDir * headR * 0.45).toFixed(1)} ${(j.neck.y + 4 * scale).toFixed(1)}, ${(j.head.x + turnDir * headR * 0.36).toFixed(1)} ${(j.head.y + headR * 0.96).toFixed(1)}`,
            'Z',
          ].join(' ')}
          fill={`url(#wf-hj-${uid})`}
        />
        {/* Sculpted Hijab Hood wrapping head crown, temple & chin under-wrap while leaving blank face plane open */}
        <g
          transform={`translate(${j.head.x.toFixed(1)}, ${j.head.y.toFixed(1)}) rotate(${headRotDeg.toFixed(1)}) scale(${turnDir}, 1)`}
        >
          <path
            d={[
              `M ${(-headR * 1.12).toFixed(1)} ${(headR * 0.12).toFixed(1)}`,
              `C ${(-headR * 1.18).toFixed(1)} ${(-headR * 0.86).toFixed(1)}, ${(-headR * 0.42).toFixed(1)} ${(-headR * 1.24).toFixed(1)}, ${(headR * 0.28).toFixed(1)} ${(-headR * 1.16).toFixed(1)}`,
              `C ${(headR * 0.88).toFixed(1)} ${(-headR * 1.08).toFixed(1)}, ${(headR * 1.05).toFixed(1)} ${(-headR * 0.62).toFixed(1)}, ${(headR * (0.86 - turnMag * 0.04)).toFixed(1)} ${(-headR * 0.44).toFixed(1)}`,
              // Elegant curved Hijab edge framing the smooth luminous oval blank face plane
              `C ${(headR * 0.38).toFixed(1)} ${(-headR * 0.46).toFixed(1)}, ${(headR * 0.14).toFixed(1)} ${(headR * 0.14).toFixed(1)}, ${(headR * 0.28).toFixed(1)} ${(headR * 0.94).toFixed(1)}`,
              `C ${(headR * 0.46).toFixed(1)} ${(headR * 1.04).toFixed(1)}, ${(headR * 0.64).toFixed(1)} ${(headR * 1.18).toFixed(1)}, ${(headR * 0.48).toFixed(1)} ${(headR * 1.38).toFixed(1)}`,
              `Q ${(-headR * 0.35).toFixed(1)} ${(headR * 1.56).toFixed(1)} ${(-headR * 1.18).toFixed(1)} ${(headR * 1.28).toFixed(1)}`,
              `C ${(-headR * 1.34).toFixed(1)} ${(headR * 0.78).toFixed(1)}, ${(-headR * 1.24).toFixed(1)} ${(headR * 0.42).toFixed(1)}, ${(-headR * 1.12).toFixed(1)} ${(headR * 0.12).toFixed(1)}`,
              'Z',
            ].join(' ')}
            fill={`url(#wf-hj-${uid})`}
          />
          {/* Soft Hijab inner pleat line & delicate gold trim edging */}
          <path
            d={`M ${(headR * 0.82).toFixed(1)} ${(-headR * 0.44).toFixed(1)} C ${(headR * 0.36).toFixed(1)} ${(-headR * 0.46).toFixed(1)}, ${(headR * 0.12).toFixed(1)} ${(headR * 0.14).toFixed(1)}, ${(headR * 0.28).toFixed(1)} ${(headR * 0.94).toFixed(1)}`}
            fill="none"
            stroke={trimGold}
            strokeWidth={1.6 * scale}
            opacity={0.78}
            strokeLinecap="round"
          />
          <path
            d={`M ${(-headR * 0.82).toFixed(1)} ${(-headR * 0.56).toFixed(1)} Q ${(-headR * 0.52).toFixed(1)} ${(headR * 0.35).toFixed(1)} ${(-headR * 0.78).toFixed(1)} ${(headR * 1.26).toFixed(1)}`}
            fill="none"
            stroke={hijabShadow}
            strokeWidth={1.5 * scale}
            opacity={0.45}
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* 7. Near Arm (in front of Khimar & Abaya for crisp expressive comedic gestures!) */}
      <g>
        <path d={drapedSleevePath(j.rShoulderJoint, j.rElbow, scale * 0.94, facing)} fill={`url(#wf-ab-${uid})`} />
        <path d={rSleeve.sleeveD} fill={`url(#wf-ab-${uid})`} />
        <line
          x1={rSleeve.cuffLine.x1}
          y1={rSleeve.cuffLine.y1}
          x2={rSleeve.cuffLine.x2}
          y2={rSleeve.cuffLine.y2}
          stroke={trimGold}
          strokeWidth={1.7 * scale}
          opacity={0.85}
        />
        <ExpressiveHand
          wrist={j.rHand}
          forearmDeg={j.rForearmDeg}
          wristPitch={livedPose.rWristPitch ?? 0}
          scale={scale * 0.92}
          facing={facing}
          gesture={livedPose.rHandGesture ?? 'relaxed'}
          fill={pal.faceBase}
        />
      </g>
    </g>
  );
};

/* ============================================================================
 * 2. ORGANIC MATTE-GOUACHE FACELESS EMOTION ENGINE (`CharacterEmotionAura`)
 * Conveys Joy, Playful Doubt, Earnest Oath, Comedic Anger, Stress & Surprise
 * 100% ZERO Text · 100% ZERO Facial Features · 100% ZERO Sci-Fi HUDs!
 * ============================================================================ */

export type CharacterEmotionKind = 'joy' | 'doubt' | 'earnest' | 'anger' | 'stress' | 'surprise';

export const CharacterEmotionAura: React.FC<{
  x: number;
  y: number;
  emotion: CharacterEmotionKind;
  intensity: number;
  timeSec: number;
  scale?: number;
}> = ({ x, y, emotion, intensity, timeSec, scale = 1 }) => {
  const uid = uidClean(useId());
  const p = clamp(intensity, 0, 1);
  if (p <= 0.02) return null;

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`} opacity={p} pointerEvents="none">
      {/* JOY / AFFECTION: Rising sculpted warm rosy-gold hearts & 4-point golden light stars */}
      {emotion === 'joy' && (
        <g>
          <defs>
            <radialGradient id={`em-joy-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFDFA0" stopOpacity={0.44} />
              <stop offset="100%" stopColor="#FF96A0" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-16} r={96} fill={`url(#em-joy-${uid})`} />
          {[
            { ox: -48, oy: -42, s: 0.9, ph: 0.2, col: '#F07882' },
            { ox: 42, oy: -58, s: 0.72, ph: 1.5, col: '#F4C674' },
            { ox: 4, oy: -82, s: 1.05, ph: 2.6, col: '#E86270' },
          ].map((h, i) => {
            const floatY = -((timeSec * 28 + i * 24) % 44);
            const bobX = Math.sin(timeSec * 3.8 + h.ph) * 7;
            const pulse = 0.92 + Math.sin(timeSec * 6.5 + h.ph) * 0.12;
            return (
              <path
                key={i}
                transform={`translate(${(h.ox + bobX).toFixed(1)}, ${(h.oy + floatY).toFixed(1)}) scale(${(h.s * pulse).toFixed(3)})`}
                d="M 0 -5 C -4 -14, -15 -14, -15 -4 C -15 4, 0 14, 0 14 C 0 14, 15 4, 15 -4 C 15 -14, 4 -14, 0 -5 Z"
                fill={h.col}
                opacity={0.92}
              />
            );
          })}
          {/* Soft warm 4-point golden sparkle stars */}
          {[
            { sx: -68, sy: -8, r: 10, ph: 0.5 },
            { sx: 66, sy: -22, r: 12, ph: 2.1 },
            { sx: -16, sy: -102, r: 9, ph: 3.4 },
          ].map((st, i) => {
            const tw = 0.65 + 0.35 * Math.sin(timeSec * 7.2 + st.ph);
            const r = st.r * tw;
            return (
              <path
                key={i}
                d={`M ${st.sx} ${st.sy - r} Q ${st.sx} ${st.sy} ${st.sx + r} ${st.sy} Q ${st.sx} ${st.sy} ${st.sx} ${st.sy + r} Q ${st.sx} ${st.sy} ${st.sx - r} ${st.sy} Q ${st.sx} ${st.sy} ${st.sx} ${st.sy - r} Z`}
                fill="#FFF1C2"
                opacity={0.9}
              />
            );
          })}
        </g>
      )}

      {/* PLAYFUL DOUBT / TEASING: Pure non-verbal matte-gouache thought cloud containing a wobbling heart & curiosity ripples (ZERO text/punctuation!) */}
      {emotion === 'doubt' && (
        <g>
          {(() => {
            const bobY = Math.sin(timeSec * 4.8) * 5;
            const heartTilt = Math.sin(timeSec * 6.5) * 14;
            return (
              <g transform={`translate(0, ${bobY.toFixed(1)})`}>
                {/* Ascending soft thought-trail pearls */}
                <circle cx={-12} cy={18} r={4.5} fill="#F7EAD6" opacity={0.82} />
                <circle cx={-4} cy={4} r={7} fill="#F7EAD6" opacity={0.88} />
                {/* Matte-gouache scalloped thought bubble */}
                <path
                  d="M -32 -12 C -46 -12, -50 -32, -34 -38 C -36 -56, -12 -64, 2 -52 C 18 -64, 42 -54, 38 -36 C 52 -30, 48 -10, 32 -10 C 26 2, -26 2, -32 -12 Z"
                  fill="#FBF1E1"
                  stroke="#DFB574"
                  strokeWidth={2.6}
                  opacity={0.95}
                />
                {/* Playfully tilting rosy-gold mini-heart + wavy curiosity rings inside cloud */}
                <g transform={`translate(2, -31) rotate(${heartTilt.toFixed(1)})`}>
                  <path
                    d="M 0 -4 C -3 -12, -13 -12, -13 -3 C -13 4, 0 12, 0 12 C 0 12, 13 4, 13 -3 C 13 -12, 3 -12, 0 -4 Z"
                    fill="#DF6874"
                  />
                </g>
                <path
                  d="M -24 -32 Q -20 -40 -16 -32"
                  fill="none"
                  stroke="#C98F48"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
                <path
                  d="M 18 -32 Q 22 -40 26 -32"
                  fill="none"
                  stroke="#C98F48"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
              </g>
            );
          })()}
        </g>
      )}

      {/* EARNEST / SINCERE OATH: Warm radiating sunburst lines & sincere golden aura */}
      {emotion === 'earnest' && (
        <g>
          <defs>
            <radialGradient id={`em-ear-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE6A2" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#FFE6A2" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-26} r={104} fill={`url(#em-ear-${uid})`} />
          {[-68, -42, -16, 16, 42, 68].map((deg, i) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const pulse = 0.8 + 0.25 * Math.sin(timeSec * 9.5 + i * 0.9);
            const r1 = 56;
            const r2 = 56 + 34 * pulse;
            return (
              <line
                key={i}
                x1={Math.cos(rad) * r1}
                y1={-22 + Math.sin(rad) * r1}
                x2={Math.cos(rad) * r2}
                y2={-22 + Math.sin(rad) * r2}
                stroke="#FFE39B"
                strokeWidth={4.2}
                strokeLinecap="round"
                opacity={0.86}
              />
            );
          })}
        </g>
      )}

      {/* COMEDIC ANGER: Billowing coral-crimson steam puffs + sharp kinetic frustration bursts! */}
      {emotion === 'anger' && (
        <g>
          <defs>
            <radialGradient id={`em-ang-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF5247" stopOpacity={0.52} />
              <stop offset="55%" stopColor="#C82824" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#C82824" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-22} r={118} fill={`url(#em-ang-${uid})`} />

          {/* Rising comedic gouache steam clouds from left & right temples/shoulders */}
          {[-1, 1].map((side) =>
            [0, 1, 2].map((idx) => {
              const life = (timeSec * 1.45 + idx * 0.33 + (side === 1 ? 0.16 : 0)) % 1;
              const px = side * (46 + life * 48) + Math.sin(timeSec * 12 + idx) * 4;
              const py = -18 - life * 94;
              const r = 11 + life * 16;
              return (
                <g key={`${side}-${idx}`} opacity={(1 - life) * 0.88}>
                  <circle cx={px} cy={py} r={r} fill="#F2E2D4" />
                  <circle cx={px + side * 7} cy={py - 4} r={r * 0.72} fill="#FF9E8A" opacity={0.55} />
                </g>
              );
            })
          )}

          {/* Sharp kinetic coral-crimson frustration sparks & crossed-vein anger glyph (pure abstract geometric wedges) */}
          {[-56, -24, 24, 56].map((deg, i) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const jolt = Math.sin(timeSec * 24 + i * 1.8) * 5;
            const r1 = 54 + jolt;
            const r2 = 94 + jolt;
            return (
              <line
                key={i}
                x1={Math.cos(rad) * r1}
                y1={-28 + Math.sin(rad) * r1}
                x2={Math.cos(rad) * r2}
                y2={-28 + Math.sin(rad) * r2}
                stroke={i % 2 === 0 ? '#FF5A4E' : '#FFB86B'}
                strokeWidth={5.2}
                strokeLinecap="round"
              />
            );
          })}
          {/* Classic comedic 4-corner tension mark tucked neatly above brow area */}
          <g transform={`translate(48, -68) scale(${(0.92 + Math.sin(timeSec * 18) * 0.14).toFixed(3)})`} stroke="#FF5E52" strokeWidth={4.2} fill="none" strokeLinecap="round">
            <path d="M -12 -4 Q -4 -4 -4 -12" />
            <path d="M 12 -4 Q 4 -4 4 -12" />
            <path d="M -12 4 Q -4 4 -4 12" />
            <path d="M 12 4 Q 4 4 4 12" />
          </g>
        </g>
      )}

      {/* STRESS / EXHAUSTED SURRENDER: Soft swirling dizzy loops & comedic falling sweat pearl */}
      {emotion === 'stress' && (
        <g>
          {/* Swirling weary stress rings hovering softly above head */}
          <ellipse
            cx={0}
            cy={-68}
            rx={44}
            ry={11}
            fill="none"
            stroke="#94B2D8"
            strokeWidth={3}
            strokeDasharray="18 10"
            transform={`rotate(${(Math.sin(timeSec * 3.5) * 9).toFixed(1)} 0 -68)`}
            opacity={0.78}
          />
          <ellipse
            cx={0}
            cy={-84}
            rx={30}
            ry={8}
            fill="none"
            stroke="#E8BE7D"
            strokeWidth={2.4}
            strokeDasharray="14 9"
            transform={`rotate(${(-Math.sin(timeSec * 4.2) * 10).toFixed(1)} 0 -84)`}
            opacity={0.72}
          />
          {/* Animated falling crystalline sweat bead */}
          {(() => {
            const dropU = (timeSec * 1.05) % 1;
            const sy = -36 + dropU * 48;
            return (
              <path
                transform={`translate(48, ${sy.toFixed(1)}) scale(${(0.85 + dropU * 0.15).toFixed(2)})`}
                d="M 0 -13 C 4 -5, 9 1, 9 7 C 9 12, 5 16, 0 16 C -5 16, -9 12, -9 7 C -9 1, -4 -5, 0 -13 Z"
                fill="#B8DEF8"
                stroke="#FFFFFF"
                strokeWidth={1.3}
                opacity={(1 - dropU * 0.85) * 0.9}
              />
            );
          })()}
        </g>
      )}

      {/* SURPRISE / SHOCK: Crisp popping amber-ivory shock rays */}
      {emotion === 'surprise' && (
        <g>
          {[-72, -38, 0, 38, 72].map((deg, i) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const pop = 0.78 + 0.26 * Math.sin(timeSec * 14 + i);
            const r1 = 52;
            const r2 = 52 + 38 * pop;
            return (
              <line
                key={i}
                x1={Math.cos(rad) * r1}
                y1={-28 + Math.sin(rad) * r1}
                x2={Math.cos(rad) * r2}
                y2={-28 + Math.sin(rad) * r2}
                stroke={i % 2 === 0 ? '#FFE296' : '#FF866B'}
                strokeWidth={5}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 3. HERO VISUAL PARABLE: SCULPTED BRAIDED GOLDEN ROPE KNOT (`SculptedRopeKnot`)
 * «كعقدة الحبل — هي كحالها» (Scenes 4, 5 & 6)
 * ============================================================================ */

export const SculptedRopeKnot: React.FC<{
  x: number;
  y: number;
  scale?: number;
  /** `0` = two cords approaching from right & left, `1` = fully intertwined & pulled taut! */
  tieProgress?: number;
  /** `0..1` comedic tug-of-war strain on right rope (Scene 5) */
  tensionPull?: number;
  /** `0..1` serene golden radiance glow */
  radiance?: number;
  /** Show warm pulsing heart core nestled behind the knot */
  showHeartCore?: boolean;
  /** Optional custom rope endpoints in local coords (for connecting to pillar / hands in Scene 5!) */
  leftLength?: number;
  rightLength?: number;
  /** Optional exact stage-space coordinate where the right rope meets gripping hands */
  rightEndStage?: { x: number; y: number };
  timeSec?: number;
}> = ({
  x,
  y,
  scale = 1,
  tieProgress = 1,
  tensionPull = 0,
  radiance = 0.7,
  showHeartCore = false,
  leftLength = 240,
  rightLength = 240,
  rightEndStage,
  timeSec = 0,
}) => {
  const uid = uidClean(useId());
  const tp = clamp(tieProgress, 0, 1);
  const pull = clamp(tensionPull, 0, 1);
  const rad = clamp(radiance, 0, 1);
  const pal = UQDAT_PALETTES.heritage;

  // As `tp` goes 0 -> 1, the two cord halves slide inward & cinch tightly into the center Reef Knot!
  const spread = (1 - tp) * 145;
  const cinchScaleX = 1 - pull * 0.08;
  const cinchScaleY = 1 + pull * 0.05;
  const vibY = pull > 0.1 ? Math.sin(timeSec * 38) * pull * 3.2 : Math.sin(timeSec * 2.2) * 1.5;

  // Render helper for a sculpted braided rope segment with helical diagonal strand ridges
  const renderBraidedStrand = (d: string, width: number, keyId: string) => (
    <g key={keyId}>
      <path d={d} fill="none" stroke={pal.ropeDark} strokeWidth={width + 5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={`url(#rk-body-${uid})`} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
      {/* Helical rope-twist texture dashes */}
      <path
        d={d}
        fill="none"
        stroke="#664018"
        strokeWidth={width * 0.72}
        strokeDasharray="6 11"
        strokeLinecap="butt"
        opacity={0.46}
      />
      {/* Warm specular top sheen */}
      <path
        d={d}
        fill="none"
        stroke="#FFF4D4"
        strokeWidth={width * 0.24}
        strokeDasharray="9 12"
        strokeLinecap="round"
        opacity={0.55 + rad * 0.25}
      />
    </g>
  );

  return (
    <g transform={`translate(${x.toFixed(1)}, ${(y + vibY).toFixed(1)}) scale(${scale.toFixed(3)})`}>
      <defs>
        <linearGradient id={`rk-body-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={pal.ropeLight} />
          <stop offset="52%" stopColor={pal.ropeMid} />
          <stop offset="100%" stopColor={pal.ropeDark} />
        </linearGradient>
        <radialGradient id={`rk-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7DB" stopOpacity={0.58 * rad} />
          <stop offset="48%" stopColor="#F5C36C" stopOpacity={0.28 * rad} />
          <stop offset="100%" stopColor="#E6A94A" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Radiant Golden Aura Halo */}
      {rad > 0.04 && <circle cx={0} cy={0} r={168 + Math.sin(timeSec * 2.8) * 10} fill={`url(#rk-glow-${uid})`} />}

      {/* Optional Living Pulsing Heart shining clearly & unmistakably just above the knot's core */}
      {showHeartCore && tp > 0.55 && (
        <g opacity={smoothStep(tp, 0.55, 1) * 0.96}>
          <LivingPulsingHeart
            x={0}
            y={-114}
            scale={0.62}
            state="illuminated"
            timeSec={timeSec}
          />
        </g>
      )}

      {/* Left Incoming Braided Cord */}
      {renderBraidedStrand(
        `M ${(-leftLength - spread).toFixed(1)} ${(16 * (1 - pull)).toFixed(1)} Q ${(-leftLength * 0.5 - spread * 0.5).toFixed(1)} ${(26 * (1 - pull)).toFixed(1)} ${(-42 - spread).toFixed(1)} 0`,
        24,
        'left-cord'
      )}

      {/* Right Incoming Braided Cord (snaps mathematically to gripping hands when `rightEndStage` is given!) */}
      {(() => {
        const endX = rightEndStage ? (rightEndStage.x - x) / Math.max(0.1, scale) : rightLength + spread;
        const endY = rightEndStage ? (rightEndStage.y - (y + vibY)) / Math.max(0.1, scale) : 14 * (1 - pull);
        const sagY = (1 - pull) * 20;
        return renderBraidedStrand(
          `M ${(42 + spread).toFixed(1)} 0 Q ${((42 + spread + endX) * 0.5).toFixed(1)} ${(endY * 0.5 + sagY).toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`,
          24,
          'right-cord'
        );
      })()}

      {/* Sculpted Interlocking Reef / Square Knot Centerpiece */}
      <g transform={`scale(${cinchScaleX.toFixed(3)}, ${cinchScaleY.toFixed(3)})`}>
        {/* Left Bight Loop (under-strand) */}
        <g transform={`translate(${(-spread * 0.72).toFixed(1)}, 0)`}>
          {renderBraidedStrand(
            'M -52 0 C -58 -44, 6 -52, 24 -16 C 36 8, 18 46, -24 42 C -50 38, -56 18, -46 0',
            26,
            'knot-loop-L'
          )}
        </g>
        {/* Right Bight Loop (interlocking over/under strand) */}
        <g transform={`translate(${(spread * 0.72).toFixed(1)}, 0)`}>
          {renderBraidedStrand(
            'M 52 0 C 58 44, -6 52, -24 16 C -36 -8, -18 -46, 24 -42 C 50 -38, 56 -18, 46 0',
            26,
            'knot-loop-R'
          )}
        </g>
        {/* Central cinching collar wrap that locks tight as `tieProgress -> 1` */}
        {tp > 0.35 && (
          <g opacity={smoothStep(tp, 0.35, 0.85)}>
            {renderBraidedStrand('M -18 -38 C -4 -22, 6 22, 18 38', 25, 'knot-over-1')}
            {renderBraidedStrand('M 18 -38 C 4 -18, -8 18, -18 38', 25, 'knot-over-2')}
          </g>
        )}
      </g>

      {/* Shimmering Golden Glint Sparkles on the locked knot */}
      {tp > 0.85 && rad > 0.25 && (
        <g opacity={smoothStep(tp, 0.85, 1) * rad}>
          {[
            { sx: -22, sy: -30, ph: 0.4, sz: 12 },
            { sx: 28, sy: 24, ph: 2.1, sz: 10 },
            { sx: 0, sy: -2, ph: 3.7, sz: 14 },
          ].map((gl, i) => {
            const gPulse = 0.55 + 0.45 * Math.sin(timeSec * 5.2 + gl.ph);
            const r = gl.sz * gPulse;
            return (
              <path
                key={i}
                d={`M ${gl.sx} ${gl.sy - r} Q ${gl.sx} ${gl.sy} ${gl.sx + r} ${gl.sy} Q ${gl.sx} ${gl.sy} ${gl.sx} ${gl.sy + r} Q ${gl.sx} ${gl.sy} ${gl.sx - r} ${gl.sy} Q ${gl.sx} ${gl.sy} ${gl.sx} ${gl.sy - r} Z`}
                fill="#FFFDF2"
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 4. COMEDIC ANTIQUE BRASS PRESSURE GAUGE (`ComedicPressureGauge`)
 * «هيبقى فيه ضغط وسكر!» — ZERO Numbers, ZERO Letters, Pure Color-Arc Dial + Steam!
 * ============================================================================ */

export const ComedicPressureGauge: React.FC<{
  x: number;
  y: number;
  scale?: number;
  /** `0` = calm emerald green, `0.5` = warm amber, `1.0` = redline vibrating with steam puffs! */
  pressure: number;
  timeSec: number;
  opacity?: number;
}> = ({ x, y, scale = 1, pressure, timeSec, opacity = 1 }) => {
  const uid = uidClean(useId());
  const pr = clamp(pressure, 0, 1);
  if (opacity <= 0.02) return null;

  const isRedline = pr > 0.72;
  const jitterX = isRedline ? Math.sin(timeSec * 46) * 3.8 * ((pr - 0.72) / 0.28) : 0;
  const jitterY = isRedline ? Math.cos(timeSec * 52) * 2.4 * ((pr - 0.72) / 0.28) : 0;
  // Needle sweeps smoothly from -125 deg (calm left) -> +125 deg (redline right)
  const needleDeg = -125 + pr * 250 + (isRedline ? Math.sin(timeSec * 36) * 7 : 0);

  return (
    <g
      transform={`translate(${(x + jitterX).toFixed(1)}, ${(y + jitterY).toFixed(1)}) scale(${scale.toFixed(3)})`}
      opacity={opacity}
      pointerEvents="none"
    >
      <defs>
        <radialGradient id={`pg-face-${uid}`} cx="45%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#FFFDF6" />
          <stop offset="72%" stopColor="#EFE3CE" />
          <stop offset="100%" stopColor="#CBB492" />
        </radialGradient>
        <linearGradient id={`pg-rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4D392" />
          <stop offset="50%" stopColor="#B88342" />
          <stop offset="100%" stopColor="#6B441C" />
        </linearGradient>
      </defs>

      {/* Top brass pressure-relief valve & comical redline steam puffs */}
      <rect x={-12} y={-88} width={24} height={22} rx={4} fill={`url(#pg-rim-${uid})`} stroke="#4D2F12" strokeWidth={2} />
      <rect x={-20} y={-96} width={40} height={10} rx={4} fill="#D9A862" stroke="#4D2F12" strokeWidth={1.8} />

      {isRedline &&
        [0, 1, 2].map((i) => {
          const life = (timeSec * 1.8 + i * 0.33) % 1;
          const sx = Math.sin(timeSec * 10 + i * 2) * 14 * life;
          const sy = -104 - life * 72;
          return (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={8 + life * 16}
              fill="#FFF2E6"
              opacity={(1 - life) * 0.85}
            />
          );
        })}

      {/* Redline danger aura pulse behind brass bezel */}
      {isRedline && (
        <circle
          cx={0}
          cy={0}
          r={88 + Math.sin(timeSec * 16) * 8}
          fill="#FF4A42"
          opacity={0.28 + Math.sin(timeSec * 16) * 0.1}
        />
      )}

      {/* Sculpted Brass Outer Bezel & Warm Ivory Dial Face */}
      <circle cx={0} cy={0} r={74} fill={`url(#pg-rim-${uid})`} stroke="#3B240E" strokeWidth={3} />
      <circle cx={0} cy={0} r={60} fill={`url(#pg-face-${uid})`} stroke="#8C6235" strokeWidth={2} />

      {/* 3 Pure Color Zones along the dial arc (Emerald Safe -> Amber Caution -> Coral-Red Danger) */}
      <path d="M -41 29 A 50 50 0 0 1 -25 -43" fill="none" stroke="#44B288" strokeWidth={11} strokeLinecap="round" />
      <path d="M -20 -46 A 50 50 0 0 1 25 -43" fill="none" stroke="#EDA942" strokeWidth={11} strokeLinecap="round" />
      <path d="M 30 -39 A 50 50 0 0 1 41 29" fill="none" stroke="#DE3D38" strokeWidth={11} strokeLinecap="round" />

      {/* Minimalist radial tick marks (ZERO digits!) */}
      {[-120, -80, -40, 0, 40, 80, 120].map((deg, idx) => {
        const r = ((deg - 90) * Math.PI) / 180;
        return (
          <line
            key={idx}
            x1={Math.cos(r) * 34}
            y1={Math.sin(r) * 34}
            x2={Math.cos(r) * 42}
            y2={Math.sin(r) * 42}
            stroke="#3B291B"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        );
      })}

      {/* Sculpted Sweeping Crimson-Brass Gauge Needle */}
      <g transform={`rotate(${needleDeg.toFixed(1)})`}>
        <polygon points="-4,10 0,-46 4,10" fill={isRedline ? '#D42626' : '#342318'} />
        <circle cx={0} cy={0} r={9} fill="#B88342" stroke="#3B240E" strokeWidth={2} />
      </g>
    </g>
  );
};

/* ============================================================================
 * 5. ARABIC TEA CUP & FALLING SUGAR CUBES (`TeaCupAndSugarCubes`)
 * «ضغط وسكر!» (Scene 7 — Gravity-dropped sugar cubes splashing into warm tea!)
 * ============================================================================ */

export const TeaCupAndSugarCubes: React.FC<{
  x: number;
  y: number;
  scale?: number;
  timeSec: number;
  /** Optional dropping sugar cube positions in stage coordinates */
  cubes?: Array<{ x: number; y: number; rot: number; opacity: number; splash: number }>;
}> = ({ x, y, scale = 1, timeSec, cubes = [] }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      {/* Dropping Sugar Cubes (pure warm ivory isometric cubes) */}
      {cubes.map((c, idx) =>
        c.opacity > 0.02 ? (
          <g key={idx} opacity={c.opacity}>
            <g transform={`translate(${c.x.toFixed(1)}, ${c.y.toFixed(1)}) rotate(${c.rot.toFixed(1)})`}>
              <rect x={-11} y={-11} width={22} height={22} rx={3} fill="#FAF4EA" stroke="#D4C2AA" strokeWidth={1.6} />
              <line x1={-11} y1={-3} x2={11} y2={-3} stroke="#FFFFFF" strokeWidth={1.2} opacity={0.7} />
            </g>
            {c.splash > 0.02 && c.splash < 0.98 && (
              <g transform={`translate(${x}, ${y - 26 * scale})`} opacity={1 - c.splash}>
                <circle cx={-16 * c.splash} cy={-26 * Math.sin(c.splash * Math.PI)} r={4} fill="#E6A954" />
                <circle cx={14 * c.splash} cy={-30 * Math.sin(c.splash * Math.PI)} r={3.5} fill="#F4CE86" />
                <ellipse cx={0} cy={0} rx={12 + c.splash * 18} ry={4 + c.splash * 4} fill="none" stroke="#FFE2A4" strokeWidth={1.6} />
              </g>
            )}
          </g>
        ) : null
      )}

      {/* Ceramic Tea Cup & Saucer resting solidly on coffee table */}
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <defs>
          <linearGradient id={`tc-cup-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C49A74" />
            <stop offset="55%" stopColor="#F2E4D2" />
            <stop offset="100%" stopColor="#B88A64" />
          </linearGradient>
        </defs>
        {/* Soft rising tea steam curls */}
        {[0, 1].map((s) => {
          const ph = timeSec * 2.2 + s * 1.9;
          const ox = -6 + s * 12;
          return (
            <path
              key={s}
              d={`M ${ox} -34 Q ${ox + Math.sin(ph) * 8} -50 ${ox - Math.sin(ph) * 6} -66`}
              fill="none"
              stroke="#FFF3DF"
              strokeWidth={2.2}
              strokeLinecap="round"
              opacity={0.34}
            />
          );
        })}
        {/* Saucer */}
        <ellipse cx={0} cy={0} rx={30} ry={7} fill="#B8874B" stroke="#F0D098" strokeWidth={1.4} />
        {/* Cup handle */}
        <path d="M 18 -24 C 30 -24, 30 -8, 16 -8" fill="none" stroke="#E5CEB3" strokeWidth={4.2} strokeLinecap="round" />
        {/* Sculpted cup body */}
        <path d="M -20 -28 L 20 -28 C 20 -6, 12 0, 0 0 C -12 0, -20 -6, -20 -28 Z" fill={`url(#tc-cup-${uid})`} stroke="#8C623D" strokeWidth={1.6} />
        {/* Warm amber tea surface */}
        <ellipse cx={0} cy={-28} rx={19} ry={5} fill="#A65224" stroke="#F4CE92" strokeWidth={1.2} />
      </g>
    </g>
  );
};

/* ============================================================================
 * 6. COMEDIC "IMPORTED PRESSURE" PARACHUTE CRATE (`ParachuteImportCrate`)
 * «يا إما تستورده يعني!» (Scene 8 — ZERO Text, pure iconic heart+gauge brass seal!)
 * ============================================================================ */

export const ParachuteImportCrate: React.FC<{
  x: number;
  y: number;
  swayDeg?: number;
  chuteOpen?: number;
  scale?: number;
  opacity?: number;
}> = ({ x, y, swayDeg = 0, chuteOpen = 1, scale = 1, opacity = 1 }) => {
  const uid = uidClean(useId());
  if (opacity <= 0.02) return null;
  const co = clamp(chuteOpen, 0, 1);

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${swayDeg.toFixed(1)}) scale(${scale.toFixed(3)})`}
      opacity={opacity}
      pointerEvents="none"
    >
      <defs>
        <linearGradient id={`pc-wood-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A67449" />
          <stop offset="52%" stopColor="#7C5130" />
          <stop offset="100%" stopColor="#4F311B" />
        </linearGradient>
      </defs>

      {/* Swaying Cream & Sage-Teal Linen Parachute Canopy */}
      {co > 0.05 && (
        <g opacity={co} transform={`scale(${(0.4 + co * 0.6).toFixed(3)}, ${co.toFixed(3)})`}>
          {/* Suspension cords */}
          <g stroke="#E6D2B8" strokeWidth={1.8} opacity={0.82}>
            <line x1={-66} y1={-118} x2={-28} y2={-38} />
            <line x1={-22} y1={-122} x2={-10} y2={-38} />
            <line x1={22} y1={-122} x2={10} y2={-38} />
            <line x1={66} y1={-118} x2={28} y2={-38} />
          </g>
          {/* Scalloped parachute dome */}
          <path
            d="M -72 -118 C -72 -182, 72 -182, 72 -118 Q 48 -130 24 -118 Q 0 -130 -24 -118 Q -48 -130 -72 -118 Z"
            fill="#F1E2CC"
            stroke="#B68B5E"
            strokeWidth={2.2}
          />
          {/* Harmonious sage-teal & terracotta canopy panels */}
          <path d="M -24 -118 C -22 -166, 22 -166, 24 -118 Q 0 -130 -24 -118 Z" fill="#2E5356" opacity={0.9} />
          <path d="M -72 -118 C -66 -164, -34 -172, -24 -118 Q -48 -130 -72 -118 Z" fill="#9E5242" opacity={0.85} />
        </g>
      )}

      {/* Carved Wooden Shipping Crate (ZERO text — iconic miniature brass pressure-dial seal!) */}
      <rect x={-44} y={-40} width={88} height={80} rx={7} fill={`url(#pc-wood-${uid})`} stroke="#DFB482" strokeWidth={2.4} />
      <line x1={-44} y1={-16} x2={44} y2={-16} stroke="#452A16" strokeWidth={2} opacity={0.7} />
      <line x1={-44} y1={16} x2={44} y2={16} stroke="#452A16" strokeWidth={2} opacity={0.7} />
      {/* Corner brass brackets */}
      <rect x={-44} y={-40} width={14} height={14} rx={2} fill="#D9A862" />
      <rect x={30} y={-40} width={14} height={14} rx={2} fill="#D9A862" />
      <rect x={-44} y={26} width={14} height={14} rx={2} fill="#D9A862" />
      <rect x={30} y={26} width={14} height={14} rx={2} fill="#D9A862" />
      {/* Iconic mini pressure-dial medallion stamped on crate front (ZERO letters/digits!) */}
      <circle cx={0} cy={0} r={19} fill="#F7EBD6" stroke="#C88E46" strokeWidth={2.6} />
      <path d="M -11 7 A 13 13 0 0 1 11 7" fill="none" stroke="#DE3D38" strokeWidth={4} strokeLinecap="round" />
      <line x1={0} y1={2} x2={9} y2={-7} stroke="#2B1A10" strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={0} cy={2} r={3} fill="#C88E46" />
    </g>
  );
};

/* ============================================================================
 * 7. SUBTLE BOTTOM GROUNDING FADE
 * ============================================================================ */

export const SubtleBottomGroundingFade: React.FC<{
  floorY?: number;
  topColor?: string;
  bottomColor?: string;
  opacity?: number;
}> = ({ floorY = 1540, topColor = '#18110C', bottomColor = '#090604', opacity = 0.72 }) => {
  const id = `sbg-${uidClean(useId())}`;
  return (
    <g pointerEvents="none" opacity={opacity}>
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topColor} stopOpacity={0} />
          <stop offset="52%" stopColor={topColor} stopOpacity={0.55} />
          <stop offset="100%" stopColor={bottomColor} stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <rect x={-260} y={floorY} width={1600} height={1920 - floorY + 260} fill={`url(#${id})`} />
    </g>
  );
};
