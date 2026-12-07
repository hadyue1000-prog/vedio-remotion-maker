/**
 * Sabeel v10.0 — Backward-Compatible Barrel for the Modular Character Engine (`src/shared/rig/`)
 * Replaces the previous 3,332-line monolith while preserving 100% API compatibility
 * with all archived compositions.
 */
export { SculptedSilhouette } from './rig/SculptedSilhouette';
export { SoftGroundShadow } from './rig/SoftGroundShadow';
export {
  SculptedAniconicHead,
  resolveAniconicHeadOrientation,
} from './rig/SculptedAniconicHead';
export type { SculptedAniconicHeadProps } from './rig/SculptedAniconicHead';
export { ExpressiveHand, SculptedFoot } from './rig/handsAndFeet';
export { V3_POSES } from './rig/poses';
export {
  SEG,
  buildV3SprintPose,
  buildV3WalkPose,
  computeV3Joints,
  lerpV3Pose,
  offsetV3Joints,
  v3Lerp,
} from './rig/kinematics';
export type {
  CharacterViewAngle,
  FootContactPoint,
  GarmentMode,
  HandGesture,
  HeadCueMode,
  HeadwearStyle,
  SculptedSilhouetteProps,
  SoftGroundShadowProps,
  V3Joints,
  V3Pose,
  Vec2,
} from './rig/types';
