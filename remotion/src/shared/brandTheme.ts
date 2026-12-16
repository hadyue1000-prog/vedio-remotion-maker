import { staticFile } from 'remotion';
import { STUDIO_CONFIG, getVisualFlow } from './studioConfig';

/**
 * Sabeel Studio v10.0 — Canonical 30fps Pure Visual Expressive Cinema Defaults
 * (100% Zero On-Screen Text · 100% Faceless / Aniconic · Native SVG 2.5D Engine)
 */
export const STUDIO_DEFAULTS = {
  version: '10.2',
  codename: 'Pure Visual Expressive Cinema + Faceless Character Emotions',
  fps: 30,
  width: 1080,
  height: 1920,
  /** Legacy v7 outro duration (preserved so archived v7 compositions remain unchanged) */
  outroFrames: 45, // 1.50s @ 30fps
  /** Canonical v8.0 fast 1.00s outro overlapping the final spoken word for maximum retention */
  fastOutroFrames: 30, // 1.00s @ 30fps
  /** Default overlap between the final scene's last word and SnappyStingOutro */
  outroOverlapFrames: 18, // 0.60s @ 30fps
  defaultTransitionFrames: 10, // 0.33s @ 30fps
  /** Pattern Interrupt Law: camera must never remain static longer than 3.0 seconds */
  maxStaticCameraSec: 3.0,
  /** YouTube Shorts / Instagram Reels / TikTok Safe Zones (1080x1920) — calibrated for BOTH Arabic RTL & English LTR UI */
  safeZones: {
    topWatermarkTop: 188,
    topWatermarkRight: 48,
    upperThirdTop: 260,
    upperThirdBottom: 620,
    /** Arabic RTL Shorts & TikTok place engagement buttons (Like/Comment/Share) on the LEFT */
    leftButtonsInset: 176,
    /** English LTR Shorts & Reels place engagement buttons on the RIGHT */
    rightButtonsInset: 176,
    /** Central horizontal band guaranteed free of side buttons on both Arabic RTL & English LTR devices */
    centerSafeLeft: 176,
    centerSafeRight: 904,
    leftMargin: 64,
    /** Reduced bottom UI safe inset (340px -> safe floor at y = 1580) giving generous vertical stage room */
    bottomUiInset: 340,
    /** Maximum vertical Y coordinate for grounded character feet & focal props (`1920 - 340 = 1580`) */
    bottomSafeY: 1580,
  },
  /**
   * Canonical Arabic RTL Visual Storytelling Flow (1080×1920):
   * - Right = start / entry / past / current state / "before" / virtue pan («أصحاب اليمين»)
   * - Left  = progress / goal / future / transformation / "after"
   * All horizontal anchors sit cleanly inside the dual-UI safe band (`x ∈ [176, 904]`).
   */
  rtlVisualFlow: {
    /** Natural forward progression walk in Arabic cinema: Right -> Left */
    forwardFacing: -1 as -1,
    /** Return / hesitation / flashback / walking against the crowd: Left -> Right */
    returnFacing: 1 as 1,
    entryX: 780,
    centerX: 540,
    destinationX: 300,
    beforeX: 720,
    afterX: 360,
    speakerX: 700,
    listenerX: 380,
    virtueScaleSide: 'right' as const,
  },
  /** Modern clear Arabic typography stack (zero network latency, supports full Tashkeel diacritics) */
  typography: {
    fontFamily: "'Dubai', 'IBM Plex Sans Arabic', 'Cairo', 'Tajawal', 'Segoe UI', 'Tahoma', sans-serif",
    hookTitleSize: 64,
    peakKeywordSize: 74,
    watermarkSize: 205,
  },
  /** Realistic scale guidelines relative to a hero character at `scale ~ 2.0` (head diameter ~ 86px) */
  propScaleGuide: {
    headDiameterLocal: 43,
    handheldPhone: 0.8,
    delicateTear: 0.32,
    notificationBadge: 0.42,
    chestHeart: 0.44,
    wallClock: 0.58,
    padlockOrCompass: 0.6,
  },
} as const;

export function secToFrames(sec: number, fps: number = STUDIO_DEFAULTS.fps): number {
  return Math.max(0, Math.round(sec * fps));
}

/** Returns rendered head diameter in pixels for proportional prop sizing */
export function getHeadDiameterPx(heroScale = 2.0): number {
  return STUDIO_DEFAULTS.propScaleGuide.headDiameterLocal * heroScale;
}

export type ProportionalPropKind =
  | 'handheldPhone'
  | 'delicateTear'
  | 'notificationBadge'
  | 'chestHeart'
  | 'wallClock'
  | 'padlockOrCompass';

/** Computes realistic prop scale proportional to the character's current scale (head-size anchored) */
export function getProportionalPropScale(heroScale: number, kind: ProportionalPropKind): number {
  const ratio = heroScale / 2.0;
  return Number((STUDIO_DEFAULTS.propScaleGuide[kind] * ratio).toFixed(3));
}

/**
 * Vocal-Mood-Synced Lighting Presets
 * Ties palette, vignette, contrast, and ground shadow tint directly to speaker tone:
 * - serenity : warm amber/gold for peace, mercy & affection
 * - sorrow   : cool steel/midnight blue for grief, remorse & sin
 * - awe      : high contrast + dramatic vignette for reverence & warning
 * - hope     : soft radiant dawn for relief & awakening
 * - comedic  : warm lively amber for lighthearted storytelling & punchlines
 * - neutral  : balanced Sabeel minimalist cinema espresso & bronze
 */
export const MOOD_LIGHTING_PRESETS = {
  serenity: {
    skyGradient: 'radial-gradient(ellipse at 50% 30%, #3A291C 0%, #1C140F 56%, #0B0806 100%)',
    horizonGlowColor: 'rgba(255, 224, 152, 0.30)',
    lightShaftColor: 'rgba(255, 232, 174, 0.18)',
    vignetteColor: 'rgba(14, 9, 5, 0.60)',
    vignetteStrength: 0.64,
    contrastBoost: 1.0,
    shadowColor: '#1A0F08',
    shadowIntensity: 0.52,
    accentColor: '#FFE2A0',
    particleColor: '#FFE49C',
  },
  sorrow: {
    skyGradient: 'radial-gradient(ellipse at 50% 32%, #13213D 0%, #0A101E 56%, #04070E 100%)',
    horizonGlowColor: 'rgba(102, 168, 255, 0.24)',
    lightShaftColor: 'rgba(130, 186, 255, 0.13)',
    vignetteColor: 'rgba(3, 7, 18, 0.76)',
    vignetteStrength: 0.8,
    contrastBoost: 1.04,
    shadowColor: '#050C1C',
    shadowIntensity: 0.64,
    accentColor: '#8CB6F0',
    particleColor: '#8CB6F0',
  },
  awe: {
    skyGradient: 'radial-gradient(ellipse at 50% 36%, #331317 0%, #14090B 54%, #050304 100%)',
    horizonGlowColor: 'rgba(255, 110, 94, 0.26)',
    lightShaftColor: 'rgba(255, 190, 146, 0.14)',
    vignetteColor: 'rgba(4, 2, 3, 0.88)',
    vignetteStrength: 0.94,
    contrastBoost: 1.1,
    shadowColor: '#0A0405',
    shadowIntensity: 0.74,
    accentColor: '#FF7B6B',
    particleColor: '#FFD678',
  },
  hope: {
    skyGradient: 'radial-gradient(ellipse at 50% 24%, #FFFBF2 0%, #F5E6CE 54%, #DEC39C 100%)',
    horizonGlowColor: 'rgba(255, 214, 128, 0.42)',
    lightShaftColor: 'rgba(255, 255, 255, 0.42)',
    vignetteColor: 'rgba(92, 62, 36, 0.26)',
    vignetteStrength: 0.44,
    contrastBoost: 1.0,
    shadowColor: '#3D2A19',
    shadowIntensity: 0.36,
    accentColor: '#BA855E',
    particleColor: '#FFF5D6',
  },
  comedic: {
    skyGradient: 'radial-gradient(ellipse at 55% 28%, #473220 0%, #1F1610 56%, #0D0907 100%)',
    horizonGlowColor: 'rgba(255, 218, 138, 0.30)',
    lightShaftColor: 'rgba(255, 228, 162, 0.16)',
    vignetteColor: 'rgba(12, 8, 5, 0.56)',
    vignetteStrength: 0.58,
    contrastBoost: 1.02,
    shadowColor: '#1B1109',
    shadowIntensity: 0.5,
    accentColor: '#FFD98A',
    particleColor: '#FFE6A2',
  },
  neutral: {
    skyGradient: 'radial-gradient(ellipse at 50% 34%, #261C15 0%, #14110F 58%, #080706 100%)',
    horizonGlowColor: 'rgba(230, 201, 168, 0.25)',
    lightShaftColor: 'rgba(255, 224, 138, 0.16)',
    vignetteColor: 'rgba(6, 5, 4, 0.64)',
    vignetteStrength: 0.68,
    contrastBoost: 1.0,
    shadowColor: '#140E0A',
    shadowIntensity: 0.56,
    accentColor: '#E6C9A8',
    particleColor: '#FFE08A',
  },
} as const;

export type VocalMoodLighting = keyof typeof MOOD_LIGHTING_PRESETS;

/** Unified Flat Minimal Luminous visual style tokens (100% Code-Built True 2.5D Stage-Lock Backdrops — ZERO raster plates!) */
export const VISUAL_STYLE_TOKENS = {
  mode: 'flat-minimal-luminous' as const,
  backdropStyle: 'matte-painterly-gouache' as const,
  /** Official adopted standard: build EVERY scene's architectural world 100% in procedural SVG/React code (zero raster plates) */
  backdropSource: 'pure-code-svg-zero-raster' as const,
  /**
   * True 2.5D Stage-Lock Architecture:
   * - `background` (`0.32×`): distant exterior sky / clouds / sunset domes shining through `evenodd` arch/window cutouts
   * - `midground`  (`1.00×`): room walls, shelves, floors, carpets, tables, props & characters locked on ONE unified plane
   * - `foreground` (`1.55×`): optional soft out-of-focus framing piers outside `x ∈ [176, 904]`
   */
  stageArchitecture: 'true-2.5d-stage-lock-procedural-svg' as const,
  /** Official adopted v10.2 faceless character expressive emotion system (anger, indignation, sadness, weeping, awe, surprise, joy, doubt, earnest, stress, serenity) */
  characterEmotionSystem: 'official-faceless-matte-gouache-emotion-aura' as const,
  /** Calibrated audible, click-free halal transition SFX mix defaults for `buildTransitionSfxCues()` */
  transitionSfxDefaults: {
    subtleVolume: 0.14,
    mediumVolume: 0.17,
    dynamicVolume: 0.2,
    hardCutVolume: 0.1,
    preLapSec: 0.06,
    duckStrength: 0.22,
  } as const,
  strokeWidth: {
    hairline: 1.4,
    thin: 1.8,
    base: 2.4,
    bold: 3.2,
  },
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  softGlowOpacity: 0.34,
  /** @deprecated Retained for archived pre-v10.1 projects only — new projects MUST use 100% code-built procedural SVG backdrops */
  backdropPromptAnchor:
    'minimalist matte architectural gouache and soft editorial paper-cinema illustration, flat warm-muted tonal planes, subtle organic brush texture, gentle volumetric skylight, warm espresso bronze and travertine palette, vertical 9:16 composition with clean calm floor plane, NO glossy 3D photorealistic wood, NO specular plastic, NO humans, NO faces, NO silhouettes, NO text, NO calligraphy, NO watermarks',
  forbiddenMotifs: [
    'radar-crosshair',
    'dashed-wireframe-hud',
    'game-lockon-chevron',
    'facial-features',
    'on-screen-text',
    'raster-background-images',
  ] as const,
} as const;

export const THOBE_PALETTES = {
  ivory: {
    color: '#F2ECE1',
    backColor: '#C5B8A5',
    collarAccent: '#FFFFFF',
    foldShadow: '#AA9C89',
    rimHighlight: '#FFFFFF',
    glowColor: '#FFE49C',
  },
  sand: {
    color: '#D8C1A4',
    backColor: '#9E8569',
    collarAccent: '#F8ECD9',
    foldShadow: '#816950',
    rimHighlight: '#FFF4DF',
    glowColor: '#FFE08A',
  },
  midnight: {
    color: '#202430',
    backColor: '#11141C',
    collarAccent: '#8EA8CC',
    foldShadow: '#0A0C12',
    rimHighlight: '#A8C2E6',
    glowColor: '#8CB6F0',
  },
  charcoal: {
    color: '#2C2826',
    backColor: '#181514',
    collarAccent: '#D8BFA4',
    foldShadow: '#0E0C0B',
    rimHighlight: '#E6C9A8',
    glowColor: '#FFE08A',
  },
  slate: {
    color: '#3B4552',
    backColor: '#222831',
    collarAccent: '#C4D4E4',
    foldShadow: '#161B22',
    rimHighlight: '#D9E8F6',
    glowColor: '#A8D0F5',
  },
} as const;

export type ThobePreset = keyof typeof THOBE_PALETTES;

export const BRAND_THEME = {
  brandName: STUDIO_CONFIG.channel.name,
  brandNameEn: STUDIO_CONFIG.channel.nameEn,
  studioVersion: STUDIO_DEFAULTS.version,
  direction: STUDIO_CONFIG.channel.direction,
  lang: STUDIO_CONFIG.channel.language,
  channel: STUDIO_CONFIG.channel,
  contentProfile: STUDIO_CONFIG.contentProfile,
  studioConfig: STUDIO_CONFIG,
  visualFlow: getVisualFlow(STUDIO_CONFIG.channel.direction, STUDIO_CONFIG.video.width),
  defaults: STUDIO_DEFAULTS,
  thobePalettes: THOBE_PALETTES,
  moodLighting: MOOD_LIGHTING_PRESETS,
  visualStyle: VISUAL_STYLE_TOKENS,
  colors: {
    primary: STUDIO_CONFIG.brand.colors.primary,
    backgroundDark: STUDIO_CONFIG.brand.colors.backgroundDark,
    surfaceDark: STUDIO_CONFIG.brand.colors.surfaceDark,
    backgroundLight: STUDIO_CONFIG.brand.colors.backgroundLight,
    accentGold: STUDIO_CONFIG.brand.colors.accent,
    glow: STUDIO_CONFIG.brand.colors.glow,
    textPrimaryDark: STUDIO_CONFIG.brand.colors.backgroundLight,
    textMutedDark: '#B8A99A',
    textPrimaryLight: STUDIO_CONFIG.brand.colors.backgroundDark,
  },
  storyAccents: {
    warningCrimson: '#FF6B63',
    warningDeep: '#D9302A',
    livingHeartCrimson: '#DF3042',
    livingHeartDeep: '#7A0E1C',
    emeraldRelief: '#4EC99B',
    emeraldSoft: '#7CC7AC',
    midnightIndigo: '#8CB6F0',
    phoneScreenBlue: '#64B5FF',
    amberGlow: '#FFD678',
  },
  physics: {
    defaultSpring: {
      damping: 15,
      stiffness: 110,
      mass: 0.85,
    },
    snappySpring: {
      damping: 12,
      stiffness: 165,
      mass: 0.78,
    },
    gentleSpring: {
      damping: 20,
      stiffness: 80,
      mass: 1.05,
    },
  },
  assets: {
    logoPath: staticFile(STUDIO_CONFIG.brand.logoFile),
    filmGrainPath: staticFile('shared/cinema-grain-256.png'),
    /** 100% Instrument-Free Halal Real-World Foley & Ambience Library (`public/sfx/halal/`) */
    halalFoley: {
      // Original dramatic foley
      awakeningDawnBreeze: staticFile('sfx/halal/awakening-dawn-breeze.wav'),
      heartbeatLivingPulse: staticFile('sfx/halal/heartbeat-living-pulse.wav'),
      rainStormSplash: staticFile('sfx/halal/rain-storm-splash.wav'),
      sanctuaryDawnOpen: staticFile('sfx/halal/sanctuary-dawn-open.wav'),
      slammingGatesEcho: staticFile('sfx/halal/slamming-gates-echo.wav'),
      vortexChainsShatter: staticFile('sfx/halal/vortex-chains-shatter.wav'),
      // v7.0 Expanded Real-World Contemporary & Organic Foley (Verified CC0 / Public Domain)
      clockTickingSteady: staticFile('sfx/halal/clock-ticking-steady.wav'),
      rainWindowGlass: staticFile('sfx/halal/rain-window-glass.wav'),
      rainThunderFootsteps: staticFile('sfx/halal/rain-thunder-footsteps.wav'),
      doorKnockWood: staticFile('sfx/halal/door-knock-wood.wav'),
      doorKnockerBrass: staticFile('sfx/halal/door-knocker-brass.wav'),
      doorCloseWood: staticFile('sfx/halal/door-close-wood.wav'),
      doorOpenMetalGate: staticFile('sfx/halal/door-open-metal-gate.wav'),
      fireEmbersCrackle: staticFile('sfx/halal/fire-embers-crackle.wav'),
      waterPouringStream: staticFile('sfx/halal/water-pouring-stream.wav'),
      dawnBirdsAwakening: staticFile('sfx/halal/dawn-birds-awakening.wav'),
      coinsWealthDrop: staticFile('sfx/halal/coins-wealth-drop.wav'),
      stonesDustCrumble: staticFile('sfx/halal/stones-dust-crumble.wav'),
      alarmClockWakeup: staticFile('sfx/halal/alarm-clock-wakeup.wav'),
      dullHeavyThud: staticFile('sfx/halal/dull-heavy-thud.wav'),
      roomBedroomNight: staticFile('sfx/halal/room-bedroom-night.wav'),
      roomApartmentLife: staticFile('sfx/halal/room-apartment-life.wav'),
      laptopKeyboardWork: staticFile('sfx/halal/laptop-keyboard-work.wav'),
      /** v8.0 Silky smooth, non-annoying 1.00s halal velvet air-bloom for Sabeel outro logo */
      logoSilkBloom: staticFile('sfx/halal/logo-silk-bloom.wav'),
    },
    /** Tactile Studio Transitions, UI & Micro-Foley (`public/sfx/studio/`) */
    studioSfx: {
      whipPan: staticFile('sfx/studio/whip-pan.wav'),
      sliceChop: staticFile('sfx/studio/slice-chop.wav'),
      swipe: staticFile('sfx/studio/swipe.wav'),
      swooshShort: staticFile('sfx/studio/swoosh-short.wav'),
      zoomThrough: staticFile('sfx/studio/zoom-through.wav'),
      glitchTrans: staticFile('sfx/studio/glitch-trans.wav'),
      riser: staticFile('sfx/studio/riser.wav'),
      shortRiser: staticFile('sfx/studio/short-riser.wav'),
      impactDeep: staticFile('sfx/studio/impact-deep.wav'),
      impactHit: staticFile('sfx/studio/impact-hit.wav'),
      impactSoft: staticFile('sfx/studio/impact-soft.wav'),
      heavyThud: staticFile('sfx/studio/heavy-thud.wav'),
      click: staticFile('sfx/studio/click.wav'),
      switchClick: staticFile('sfx/studio/switch-click.wav'),
      pop: staticFile('sfx/studio/pop.wav'),
      waterDrop: staticFile('sfx/studio/water-drop.wav'),
      /** @deprecated FORBIDDEN in Sabeel v10.0 (`GEMINI.md`). Retained solely for archived pre-v8 compositions. Use `logoSilkBloom`. */
      ding: staticFile('sfx/studio/ding.wav'),
      glassChime: staticFile('sfx/studio/glass-chime.wav'),
      phoneNotify: staticFile('sfx/studio/phone-notify.wav'),
      phoneScroll: staticFile('sfx/studio/phone-scroll.wav'),
      clothWhoosh: staticFile('sfx/studio/cloth-whoosh.wav'),
      tick: staticFile('sfx/studio/tick.wav'),
      rewindErase: staticFile('sfx/studio/rewind-erase.wav'),
      typing: staticFile('sfx/studio/typing.wav'),
      /** v8.0 Silky smooth logo reveal sound (replaces jarring bell ding + thud) */
      logoSilkBloom: staticFile('sfx/halal/logo-silk-bloom.wav'),
    },
  },
} as const;

export type BrandTheme = typeof BRAND_THEME;
