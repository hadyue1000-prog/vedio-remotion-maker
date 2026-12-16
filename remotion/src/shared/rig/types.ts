import type { ThobePreset, VocalMoodLighting } from '../brandTheme';
import type { CharacterEmotionKind } from '../CharacterEmotionAura';

export type HeadwearStyle = 'none' | 'taqiyah' | 'ghutra';
export type GarmentMode = 'thobe' | 'legacy';
export type CharacterViewAngle = 'side' | 'threeQuarter' | 'front' | 'back';

/**
 * v10.0 Faceless Head-Direction Readability Style (100% ZERO facial features — no eyes, nose, mouth, or ears!):
 * - `'sculptedCap'` (default): Minimalist matte sculpted rear hair/cranium mass + open luminous blank face plane
 *   + sculpted forward jaw & nape + under-jaw neck shadow -> instant left/right/up/down/front/back reading!
 * - `'lightPlane'`: Pure aniconic smooth silhouette using Loomis two-tone directional face-plane shading,
 *   asymmetric jaw/occiput profile, under-jaw shadow & bright front rim (ideal for ghosts/inner-Nafs spirits!).
 */
export type HeadCueMode = 'sculptedCap' | 'lightPlane';

export type HandGesture =
  | 'relaxed'
  | 'duaCup'
  | 'openSpread'
  | 'heartRest'
  | 'fist'
  | 'floorFlat'
  // v10.0 Expanded Expressive Faceless Hand Gestures
  | 'indexPoint'
  | 'palmStop'
  | 'chinReflect'
  | 'handsBehindBack'
  | 'gripProp'
  | 'beckon';

export interface V3Pose {
  torsoLean: number;
  spineCurve: number;
  headTilt: number;
  lShoulder: number;
  lElbow: number;
  rShoulder: number;
  rElbow: number;
  lHip: number;
  lKnee: number;
  rHip: number;
  rKnee: number;
  /** Vertical pelvis lowering in local units for kneeling/sitting/prostrating postures */
  pelvisDrop?: number;
  /** Expressive articulated hand silhouettes */
  lHandGesture?: HandGesture;
  rHandGesture?: HandGesture;
  /** Optional subtle wrist pitch offset in degrees */
  lWristPitch?: number;
  rWristPitch?: number;
  /** Clear horizontal head turn (`-1` = look LEFT, `0` = straight, `+1` = look RIGHT) */
  headYaw?: number;
}

export interface Vec2 {
  x: number;
  y: number;
}

export interface V3Joints {
  pelvis: Vec2;
  midSpine: Vec2;
  chest: Vec2;
  shoulder: Vec2;
  lShoulderJoint: Vec2;
  rShoulderJoint: Vec2;
  neck: Vec2;
  head: Vec2;
  headAngleDeg: number;
  lElbow: Vec2;
  lHand: Vec2;
  lForearmDeg: number;
  rElbow: Vec2;
  rHand: Vec2;
  rForearmDeg: number;
  lHipJoint: Vec2;
  lKnee: Vec2;
  lAnkle: Vec2;
  lFoot: Vec2;
  lShinDeg: number;
  lFootDeg: number;
  rHipJoint: Vec2;
  rKnee: Vec2;
  rAnkle: Vec2;
  rFoot: Vec2;
  rShinDeg: number;
  rFootDeg: number;
  lowestY: number;
}

export interface FootContactPoint {
  x: number;
  /** Height of sole above `floorPlaneY` in pixels (`0` = planted firmly) */
  liftPx: number;
  rx: number;
}

export interface SoftGroundShadowProps {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  /** Optional scene vocal mood preset to auto-tint & calibrate shadow lighting */
  moodPreset?: VocalMoodLighting;
  /** Optional explicit shadow color tint (overrides mood preset tint) */
  shadowColor?: string;
  /** Overall shadow opacity intensity `0..1` */
  intensity?: number;
  /** Optional horizontal directional light offset in px (shifts soft penumbra away from key light) */
  lightOffsetX?: number;
  /** Enable SVG Gaussian Blur feathering (default `false` — fast 6-stop radial gradient!) */
  useGaussianBlur?: boolean;
  /** Optional v10 dual-foot tight contact AO shadows directly beneath left & right soles */
  footContacts?: FootContactPoint[];
}

export interface SculptedSilhouetteProps {
  pose: V3Pose;
  x: number;
  y: number;
  /** Floor Y coordinate: automatically locks lowest foot/knee/forehead contact onto `groundY` */
  groundY?: number;
  /** Optional vertical lift above `groundY` (for jumps/ascension when `groundY` is used) */
  airLift?: number;
  scale?: number;
  facing?: 1 | -1;
  /** Spatial camera angle (`'side'` | `'threeQuarter'` | `'front'` | `'back'`) */
  viewAngle?: CharacterViewAngle;
  /** Walk cycle phase (radians) for 2.5D front/back depth walking (`computeDepthWalk`) */
  depthWalkPhase?: number;
  /** Blend `0..1` for 2.5D front/back stepping animation */
  depthWalkBlend?: number;
  /** Clear horizontal head turn override (`-1` = look LEFT, `0` = straight, `+1` = look RIGHT) */
  headYaw?: number;
  /**
   * v10.0 Faceless head-direction readability cue (100% ZERO facial features!):
   * Defaults to `'sculptedCap'` on opaque characters and auto-switches to `'lightPlane'` on translucent spirits (`opacity < 0.78`).
   */
  headCueMode?: HeadCueMode;
  /** Optional custom matte color for the sculpted rear cranium hair cap (auto-harmonized from palette when omitted) */
  hairColor?: string;
  /** Optional subtle environmental light bounce illuminating ONLY the front blank face plane (e.g. phone blue / dawn gold) */
  gazeBounceColor?: string;
  /** Intensity `0..1` of `gazeBounceColor` (default `0.42` when color is provided) */
  gazeBounceIntensity?: number;
  /** Optional dominant key-light side (`'facing'` | `'left'` | `'right'` | `'top'`) for scene lighting integration */
  lightSide?: 'facing' | 'left' | 'right' | 'top';
  /** Optional atmospheric depth haze `0..0.55` (pass `depthWalk.depthHaze` in 2.5D corridors!) */
  depthHaze?: number;
  /** Optional haze color tint (auto-derived from `moodPreset` when omitted) */
  depthHazeColor?: string;
  /** Show tight dual-foot ambient-occlusion contact shadows under each sole (v10 default `true`) */
  showFootContactAO?: boolean;
  /** Curated Arabic Thobe lighting preset (`ivory` | `sand` | `midnight` | `charcoal` | `slate`) */
  thobePreset?: ThobePreset;
  /** Optional vocal mood preset to auto-harmonize soft ground shadow & haze lighting */
  moodPreset?: VocalMoodLighting;
  shadowColor?: string;
  shadowIntensity?: number;
  lightOffsetX?: number;
  /** Modest headwear (`none` | `taqiyah` | `ghutra`) — default `none` */
  headwear?: HeadwearStyle;
  /** Canonical outfit mode: `thobe` (default) */
  garmentMode?: GarmentMode;
  showThobe?: boolean;
  /** Hem lift in local units (default `34` = raised mid-calf Sunnah length) */
  thobeHemLift?: number;
  /** Locks the Thobe skirt steadily to pelvis (default `true`) */
  steadyThobe?: boolean;
  collarAccent?: string;
  color?: string;
  backColor?: string;
  glowColor?: string;
  rimHighlight?: string;
  opacity?: number;
  showShadow?: boolean;
  shadowY?: number;
  /**
   * Floor reflection (v10 default `false` — avoids mirror look on matte wood/stone/rug & cuts SVG nodes by ~50%!).
   * Set `true` only on wet/marble surfaces; renders with a smooth vertical fade `<mask>`.
   */
  showReflection?: boolean;
  reflectionOpacity?: number;
  /** @deprecated Removed in v7+ — forbidden in v10.0 */
  showScarf?: boolean;
  /** @deprecated Legacy scarf color */
  scarfColor?: string;
  /** @deprecated Legacy scarf length */
  scarfLength?: number;
  /** Gentle ambient breeze for hem movement (v10 default `0` = rock steady) */
  scarfWind?: number;
  /** @deprecated Removed in v7+ — forbidden in v10.0 */
  showCloak?: boolean;
  /** @deprecated Legacy cloak color */
  cloakColor?: string;
  /** Alias for `showThobe` (default `true`) */
  showTunic?: boolean;
  enableBreathing?: boolean;
  tremor?: number;
  innerHeartGlow?: number;
  /**
   * Official v10.2 Faceless Expressive Emotion Cue rendered cleanly ABOVE the character's head crown
   * (`anger` | `indignation` | `sadness` | `weeping` | `awe` | `surprise` | `joy` | `doubt` | `earnest` | `stress` | `serenity`).
   * Automatically tracks head position across walking, kneeling, sitting, turning & camera zooms!
   */
  emotion?: CharacterEmotionKind;
  /** Intensity `0..1` of the active `emotion` aura (defaults to `1` when `emotion` is set) */
  emotionIntensity?: number;
  /** Optional scale override for `CharacterEmotionAura` (auto-scales smoothly with `scale / 2.0` when omitted) */
  emotionScale?: number;
  /** Optional fine X/Y pixel offsets for the crown-anchored emotion aura */
  emotionOffsetX?: number;
  emotionOffsetY?: number;
  /** When `true` (default when `emotion` is set and `gazeBounceColor` is omitted), harmonizes subtle face-plane tint with `emotion` */
  autoEmotionLighting?: boolean;
  /** Native FPS-independent time in seconds (pass `localSec` directly!) */
  timeSec?: number;
  /** Frame counter fallback when `timeSec` is omitted */
  frame?: number;
  /** FPS for `frame` fallback (v10 default `30`) */
  fps?: number;
}
