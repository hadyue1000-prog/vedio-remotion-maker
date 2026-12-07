export {
  BRAND_THEME,
  MOOD_LIGHTING_PRESETS,
  STUDIO_DEFAULTS,
  THOBE_PALETTES,
  VISUAL_STYLE_TOKENS,
  getHeadDiameterPx,
  getProportionalPropScale,
  secToFrames,
} from './brandTheme';
export type {
  BrandTheme,
  ProportionalPropKind,
  ThobePreset,
  VocalMoodLighting,
} from './brandTheme';
export { CameraRig } from './CameraRig';
export type { CameraRigProps } from './CameraRig';
export {
  SHOT_PRESETS,
  computePatternInterruptCamera,
  computeQuickPunchIn,
  transitionBetweenShots,
} from './CameraChoreography';
export type {
  CameraPunchBeat,
  PatternInterruptCameraOptions,
  PatternInterruptCameraResult,
  ShotFrameSpec,
  ShotPresetName,
  ShotTransitionOptions,
} from './CameraChoreography';
export { ParticleField, wrapParticleCoord } from './ParticleField';
export type { ParticleFieldProps } from './ParticleField';
export { TopCornerSignature } from './TopCornerSignature';
export type { TopCornerSignatureProps } from './TopCornerSignature';
/** @deprecated Legacy pre-v10 text overlays — forbidden in v10.0 Pure Visual videos */
export {
  HookTitleBanner,
  KineticKeywordOverlay,
  WatermarkTypography,
} from './KineticTypography';
export type {
  HookTitleBannerProps,
  KineticKeywordOverlayProps,
  KineticTextTone,
  PeakKeywordItem,
  WatermarkTypographyProps,
} from './KineticTypography';
export {
  STAGE_Z_LAYERS,
  applyMicroActing,
  buildKneelToStandingPose,
  buildSujoodToStandingPose,
  computeAnticipation,
  computeBallisticArc,
  computeBreathSigh,
  computeDepthWalk,
  computeGravityDrop,
  computeHeadNod,
  computeHeadShake,
  computeSmoothPivot,
  computeStartleRecoil,
  computeWalkLocomotion,
} from './MotionPhysics';
export type {
  BallisticArcOptions,
  BallisticArcResult,
  DepthWalkOptions,
  DepthWalkResult,
  GravityDropOptions,
  MicroActingOffsets,
  SmoothPivotResult,
  WalkLocomotionOptions,
  WalkLocomotionResult,
  WalkObstacle,
} from './MotionPhysics';
export {
  StudioSceneTransition,
  computeMaskRevealMetrics,
  dipToEspressoTransition,
  glitchTearTransition,
  irisSilhouetteTransition,
  maskRevealTransition,
  rtlBackSlideTransition,
  rtlForwardSlideTransition,
  sliceTransition,
  softPushSlideTransition,
  staggerTransition,
  warmLightWashTransition,
  whipPanTransition,
  zoomThroughTransition,
} from './StudioTransitions';
export type {
  DipToEspressoProps,
  GlitchTearProps,
  MaskRevealTransitionProps,
  SliceProps,
  SoftPushSlideProps,
  StaggerProps,
  WarmLightWashProps,
  WhipPanProps,
  ZoomThroughProps,
} from './StudioTransitions';
export { CinemaCameraShell } from './CinemaCameraShell';
export type {
  CinemaCameraShellProps,
  CinemaCameraState,
  CinemaThemeMode,
} from './CinemaCameraShell';
export {
  ExpressiveHand,
  SculptedAniconicHead,
  SculptedFoot,
  SculptedSilhouette,
  SoftGroundShadow,
  V3_POSES,
  buildV3WalkPose,
  buildV3SprintPose,
  computeV3Joints,
  lerpV3Pose,
  offsetV3Joints,
  resolveAniconicHeadOrientation,
  v3Lerp,
} from './SculptedSilhouetteRig';
export type {
  CharacterViewAngle,
  FootContactPoint,
  SculptedAniconicHeadProps,
  SculptedSilhouetteProps,
  SoftGroundShadowProps,
  V3Pose,
  V3Joints,
  Vec2,
  HandGesture,
  HeadCueMode,
  HeadwearStyle,
  GarmentMode,
} from './SculptedSilhouetteRig';
export {
  GuidingLantern,
  ShatteringChains,
  SproutingTreeOfLight,
  CelestialHourglass,
  MonumentalPortalGate,
  HeartLightCore,
  FlockOfBirds,
  SanctuaryRidaPillar,
  WorldlyIllusionsToDust,
} from './VisualMetaphors';
export type {
  GuidingLanternProps,
  ShatteringChainsProps,
  SproutingTreeOfLightProps,
  CelestialHourglassProps,
  MonumentalPortalGateProps,
  HeartLightCoreProps,
  FlockOfBirdsProps,
  SanctuaryRidaPillarProps,
  WorldlyIllusionsToDustProps,
} from './VisualMetaphors';
export {
  LivingPulsingHeart,
  computeCardiacPulse,
  LivingFlame,
  LivingTearDrop,
  SculptedOpenMushaf,
  computeMushafPageTurnX,
  LivingBalanceScales,
  SculptedKeyAndLock,
  LivingSeedToBlossom,
  SculptedCompass,
} from './LivingArtisanProps';
export type {
  HeartEmotionalState,
  LivingPulsingHeartProps,
  LivingFlameProps,
  LivingTearDropProps,
  SculptedOpenMushafProps,
  LivingBalanceScalesProps,
  SculptedKeyAndLockProps,
  LivingSeedToBlossomProps,
  SculptedCompassProps,
} from './LivingArtisanProps';
export {
  ArchitecturalSkylightShaft,
  WaterRippleMirror,
  OrganicStoneCrack,
  ShadowVeilCurtain,
} from './SacredMetaphors';
export type {
  ArchitecturalSkylightShaftProps,
  WaterRippleMirrorProps,
  OrganicStoneCrackProps,
  ShadowVeilCurtainProps,
} from './SacredMetaphors';
export {
  WallCastShadow,
  PropGroundShadow,
  GlowingSmartphone,
  ModernWorkDesk,
  CarWindshieldScene,
  ModernWallClock,
  LockedRoomDoor,
  ModernWindowBlinds,
  PrayerMatSanctuary,
  NotificationSwarm,
  ModernSeatingFurniture,
} from './ContemporaryLifeProps';
export type {
  WallCastShadowProps,
  PropGroundShadowProps,
  GlowingSmartphoneProps,
  ModernWorkDeskProps,
  CarWindshieldSceneProps,
  ModernWallClockProps,
  LockedRoomDoorProps,
  ModernWindowBlindsProps,
  PrayerMatSanctuaryProps,
  NotificationSwarmProps,
  ModernSeatingFurnitureProps,
} from './ContemporaryLifeProps';
export {
  DuckedAtmosphereBed,
  FadedSfxTrack,
  computeSfxEnvelope,
  createRmsLookup,
} from './AudioEngine';
export type {
  AudioEnvelopeData,
  DuckedAtmosphereBedProps,
  FadedSfxTrackProps,
  StudioSfxCue,
} from './AudioEngine';
export { SnappyStingOutro } from './SnappyStingOutro';
export type { SnappyStingOutroProps } from './SnappyStingOutro';
