import React, { useEffect } from 'react';
import {
  AbsoluteFill,
  Img,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MOOD_LIGHTING_PRESETS, type VocalMoodLighting } from './brandTheme';
import { WatermarkTypography } from './KineticTypography';
import { ParticleField } from './ParticleField';

export type CinemaThemeMode = 'dark' | 'cosmos' | 'crimson' | 'dawnLight' | 'parchmentLight';

export interface CinemaCameraState {
  zoom?: number;
  panX?: number;
  panY?: number;
  rotateDeg?: number;
  tiltX?: number;
  tiltY?: number;
  shakeX?: number;
  shakeY?: number;
  /** Set by `computePatternInterruptCamera` / `transitionBetweenShots` to prevent double-stacked handheld wobble */
  hasOwnMotion?: boolean;
}

export interface CinemaCameraShellProps {
  sceneIndex: number;
  sceneStartSec: number;
  getRms?: (globalSec: number) => number;
  themeMode?: CinemaThemeMode;
  /** Vocal-mood-synced lighting preset (`serenity` | `sorrow` | `awe` | `hope` | `comedic` | `neutral`) */
  moodPreset?: VocalMoodLighting;
  skyGradient?: string;
  horizonGlowColor?: string;
  /** Matte painterly / illustrated backdrop plate (relative to public/) rendered with deep 0.24x parallax */
  bgImage?: string;
  bgImageOpacity?: number;
  bgImageFilter?: string;
  bgImageBlendMode?: React.CSSProperties['mixBlendMode'];
  bgImageScale?: number;
  particleColor?: string;
  particleSecondary?: string;
  particleCount?: number;
  particleSpeed?: number;
  /** Optional soft feathered foreground bokeh dust count (`1.35x` parallax, zero CSS blur cost!) */
  foregroundDustCount?: number;
  filmGrainOpacity?: number;
  vignetteStrength?: number;
  showLightShafts?: boolean;
  lightShaftColor?: string;
  /** Disable automatic ambient camera breath completely for rock-steady framing */
  disableAutoBreath?: boolean;
  /**
   * @deprecated Forbidden in Sabeel v10.0 (`100% Pure Visual — ZERO On-Screen Text`).
   * Retained solely for backward compatibility with archived pre-v9 compositions.
   */
  watermarkText?: string;
  /** @deprecated Legacy prop paired with `watermarkText` */
  watermarkOpacity?: number;
  /** Render function returning camera state + 3 parallax depth planes (background, hero midground, foreground) */
  renderScene: (ctx: {
    frame: number;
    fps: number;
    localSec: number;
    globalSec: number;
    rms: number;
  }) => {
    camera?: CinemaCameraState;
    background?: React.ReactNode;
    midground: React.ReactNode;
    foreground?: React.ReactNode;
    foregroundBlurPx?: number;
    overlay?: React.ReactNode;
    /** Dynamic override for bgImage opacity (e.g. cross-dissolving environments mid-shot) */
    bgImageOpacityOverride?: number;
    /** Optional mid-shot atmospheric color grade / warmth wash (rgba string) */
    moodTint?: string;
    /** Dynamic additive vignette boost for Quick Punch-In / awe / shock moments (`0..0.42`) */
    vignetteBoost?: number;
    /** Optional absolute dynamic vignette strength override (`0..1.35`) */
    vignetteStrengthOverride?: number;
    /** Optional dynamic contrast lift (`0..0.18`) rendered via blend layer (preserves 3D transforms!) */
    contrastBoost?: number;
  };
}

const DEFAULT_THEME_STYLES: Record<
  CinemaThemeMode,
  { sky: string; glow: string; vignette: string; isLight: boolean }
> = {
  dark: {
    sky: 'radial-gradient(ellipse at 50% 34%, #261C15 0%, #14110F 58%, #080706 100%)',
    glow: 'rgba(230, 201, 168, 0.25)',
    vignette: 'rgba(6, 5, 4, 0.62)',
    isLight: false,
  },
  cosmos: {
    sky: 'radial-gradient(ellipse at 50% 32%, #131F3A 0%, #0A0E1B 56%, #04050A 100%)',
    glow: 'rgba(130, 195, 255, 0.28)',
    vignette: 'rgba(3, 5, 11, 0.68)',
    isLight: false,
  },
  crimson: {
    sky: 'radial-gradient(ellipse at 50% 38%, #3B1216 0%, #160A0B 56%, #070404 100%)',
    glow: 'rgba(255, 92, 84, 0.26)',
    vignette: 'rgba(7, 3, 4, 0.70)',
    isLight: false,
  },
  dawnLight: {
    sky: 'radial-gradient(ellipse at 50% 24%, #FFFDF8 0%, #F7ECDA 54%, #E6CFAF 100%)',
    glow: 'rgba(255, 210, 118, 0.42)',
    vignette: 'rgba(110, 74, 42, 0.24)',
    isLight: true,
  },
  parchmentLight: {
    sky: 'radial-gradient(ellipse at 50% 32%, #FBF7F0 0%, #F0E4D3 58%, #DCC4A4 100%)',
    glow: 'rgba(186, 133, 94, 0.28)',
    vignette: 'rgba(84, 56, 34, 0.28)',
    isLight: true,
  },
};

const FILM_GRAIN_SRC = staticFile('shared/cinema-grain-256.png');
let filmGrainPreloaded = false;

/**
 * Sabeel v10.0 Pure Visual Expressive Cinema Camera Shell
 * - True unflattened 3D perspective stage (no root CSS `filter:` breaking `preserve-3d`!)
 * - Depth-coupled multi-plane optical parallax:
 *   plate `0.24x` -> background `0.32x` -> light shafts `0.42x` -> dust `0.58x` -> hero midground `1.0x` -> fg bokeh `1.35x` -> fg `1.55x`
 * - Smart single-source camera breath (zero double-stacked handheld wobble with `computePatternInterruptCamera`)
 * - Unclipped dynamic vignette overdrive (`> 1.0` tightens clear inner ellipse instead of clamping flat!)
 * - `delayRender`-safe preloaded 24fps film grain tile (`1:1` native crispness, zero Frame-0 pop-in)
 */
export const CinemaCameraShell: React.FC<CinemaCameraShellProps> = ({
  sceneIndex,
  sceneStartSec,
  getRms,
  themeMode = 'dark',
  moodPreset,
  skyGradient,
  horizonGlowColor,
  bgImage,
  bgImageOpacity = 0.82,
  bgImageFilter,
  bgImageBlendMode,
  bgImageScale = 1.18,
  particleColor,
  particleSecondary = '#BA855E',
  particleCount = 34,
  particleSpeed = 1.0,
  foregroundDustCount = 0,
  filmGrainOpacity = 0.065,
  vignetteStrength,
  showLightShafts = true,
  lightShaftColor,
  disableAutoBreath = false,
  watermarkText,
  watermarkOpacity = 0.075,
  renderScene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Preload the 50KB film-grain tile once via native Image.onload (avoids Chromium 158 headless
  // img.decode() deadlocks on culled 2x2 opacity:0.001 <Img> elements while guaranteeing Frame-0 crispness).
  useEffect(() => {
    if (filmGrainOpacity <= 0.005 || filmGrainPreloaded || typeof window === 'undefined') return;
    const handle = delayRender('Preload film grain tile');
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      filmGrainPreloaded = true;
      continueRender(handle);
    };
    const img = new window.Image();
    const fallbackTimer = window.setTimeout(finish, 2500);
    img.onload = finish;
    img.onerror = finish;
    img.src = FILM_GRAIN_SRC;
    if (img.complete && img.naturalWidth > 0) {
      finish();
    }
    return () => {
      window.clearTimeout(fallbackTimer);
      finish();
    };
  }, [filmGrainOpacity]);
  const localSec = frame / fps;
  const globalSec = sceneStartSec + localSec;
  const rms = getRms ? getRms(globalSec) : 0;

  const preset = DEFAULT_THEME_STYLES[themeMode];
  const mood = moodPreset ? MOOD_LIGHTING_PRESETS[moodPreset] : undefined;
  // Precedence fix: explicit `moodPreset` governs light/dark mode over default `themeMode`
  const isLightMode = moodPreset ? moodPreset === 'hope' : preset.isLight;
  const resolvedSky = skyGradient ?? mood?.skyGradient ?? preset.sky;
  const resolvedGlow = horizonGlowColor ?? mood?.horizonGlowColor ?? preset.glow;
  const resolvedVignetteColor = mood?.vignetteColor ?? preset.vignette;
  const resolvedParticleColor = particleColor ?? mood?.particleColor ?? '#FFE08A';
  const resolvedShaft =
    lightShaftColor ??
    mood?.lightShaftColor ??
    (isLightMode ? 'rgba(255, 255, 255, 0.45)' : 'rgba(255, 224, 138, 0.16)');

  const {
    camera = {},
    background,
    midground,
    foreground,
    foregroundBlurPx = 3.5,
    overlay,
    bgImageOpacityOverride,
    moodTint,
    vignetteBoost = 0,
    vignetteStrengthOverride,
    contrastBoost = 0,
  } = renderScene({ frame, fps, localSec, globalSec, rms });

  const resolvedBgOpacity = bgImageOpacityOverride ?? bgImageOpacity;
  const baseVignetteStrength = vignetteStrengthOverride ?? vignetteStrength ?? mood?.vignetteStrength ?? 1;
  const effectiveVignetteStrength = Math.max(0, Math.min(1.35, baseVignetteStrength + vignetteBoost));
  const vignetteOpacity = Math.min(1, effectiveVignetteStrength);
  // Values above 1.0 tighten the clear center ellipse so punch-ins stay dramatic even on dark `awe` preset
  const vignetteOverdrive = Math.max(0, effectiveVignetteStrength - 1);
  const vignetteInnerStop = Math.max(28, 50 - vignetteOverdrive * 52);

  const totalContrast = (mood?.contrastBoost ?? 1.0) + contrastBoost;
  const softContrastAlpha = Math.max(0, Math.min(0.28, (totalContrast - 1.0) * 1.15));

  // Avoid double-stacking handheld wobble when caller already drives choreography
  const breathT = localSec * 1.5 + sceneIndex * 1.7;
  const breathPanFactor = disableAutoBreath || camera.hasOwnMotion ? 0 : 1;
  const breathTiltFactor = disableAutoBreath ? 0 : camera.hasOwnMotion ? 0.35 : 1;

  const baseZoom = camera.zoom ?? 1.0 + localSec * 0.012;
  const panX = (camera.panX ?? 0) + Math.sin(breathT * 0.7) * 5 * breathPanFactor + (camera.shakeX ?? 0);
  const panY = (camera.panY ?? 0) + Math.cos(breathT * 0.6) * 4 * breathPanFactor + (camera.shakeY ?? 0);
  const rotZ = camera.rotateDeg ?? 0;
  const tiltX = (camera.tiltX ?? 0) + Math.sin(breathT) * 0.65 * breathTiltFactor;
  const tiltY = (camera.tiltY ?? 0) + Math.cos(breathT * 0.8) * 0.75 * breathTiltFactor;

  // True 24fps film grain cadence (matches docblock)
  const grainStep = Math.floor(localSec * 24);
  const grainPosX = (grainStep * 73) % 256;
  const grainPosY = (grainStep * 131) % 256;

  const glowScale = 0.96 + rms * 0.15 + Math.sin(localSec * 3.0) * 0.04;
  const beamAngle = Math.sin(localSec * 1.08 + sceneIndex) * 5;

  return (
    <AbsoluteFill
      dir="rtl"
      lang="ar"
      style={{
        overflow: 'hidden',
        perspective: 1200,
        backgroundColor: isLightMode ? '#F6F1EA' : '#090807',
      }}
    >
      {/* 0. FULL-BLEED ATMOSPHERIC SKY */}
      <AbsoluteFill style={{ background: resolvedSky, pointerEvents: 'none' }} />

      {/* 0.5. MATTE ENVIRONMENT PLATE (0.24x deep parallax with overscan) */}
      {bgImage && resolvedBgOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            opacity: resolvedBgOpacity,
            mixBlendMode: bgImageBlendMode,
            transform: `translate3d(${(panX * 0.24).toFixed(2)}px, ${(panY * 0.24).toFixed(2)}px, 0px) scale(${(bgImageScale + (baseZoom - 1) * 0.28).toFixed(4)}) rotate(${(rotZ * 0.25).toFixed(3)}deg)`,
            transformOrigin: '50% 50%',
            pointerEvents: 'none',
          }}
        >
          <Img
            src={staticFile(bgImage)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: bgImageFilter,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Audio-reactive Volumetric Horizon Glow (0.30x gentle parallax) */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          transform: `translate3d(${(panX * 0.3).toFixed(2)}px, ${(panY * 0.3).toFixed(2)}px, 0px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '42%',
            width: 1240,
            height: 1240,
            transform: `translate(-50%, -50%) scale(${glowScale.toFixed(4)})`,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${resolvedGlow} 0%, transparent 70%)`,
          }}
        />
      </AbsoluteFill>

      {/* 1. DEEP BACKGROUND PARALLAX PLANE (0.32x camera movement) */}
      {(background || watermarkText) && (
        <AbsoluteFill
          style={{
            transform: `translate3d(${(panX * 0.32).toFixed(2)}px, ${(panY * 0.32).toFixed(2)}px, 0px) scale(${(1 + (baseZoom - 1) * 0.38).toFixed(4)}) rotate(${(rotZ * 0.35).toFixed(3)}deg)`,
            transformOrigin: '50% 50%',
            pointerEvents: 'none',
          }}
        >
          {watermarkText && (
            <WatermarkTypography
              text={watermarkText}
              opacity={watermarkOpacity}
              color={mood?.accentColor ?? '#F6E6CE'}
              timeSec={localSec}
            />
          )}
          {background}
        </AbsoluteFill>
      )}

      {/* 1.25. DEPTH-COUPLED VOLUMETRIC LIGHT SHAFTS (0.42x parallax — zero CSS blur cost!) */}
      {showLightShafts && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            overflow: 'hidden',
            transform: `translate3d(${(panX * 0.42).toFixed(2)}px, ${(panY * 0.42).toFixed(2)}px, 0px) scale(${(1 + (baseZoom - 1) * 0.42).toFixed(4)})`,
            transformOrigin: '50% 10%',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -260,
              left: '50%',
              width: 460,
              height: 1750,
              transform: `translateX(-76%) rotate(${(-11 + beamAngle).toFixed(2)}deg)`,
              background: `linear-gradient(90deg, transparent 0%, ${resolvedShaft} 36%, ${resolvedShaft} 64%, transparent 100%)`,
              WebkitMaskImage:
                'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0) 92%)',
              maskImage:
                'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0) 92%)',
              opacity: 0.56 + rms * 0.2,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: -260,
              left: '50%',
              width: 420,
              height: 1750,
              transform: `translateX(-24%) rotate(${(11 + beamAngle * 0.7).toFixed(2)}deg)`,
              background: `linear-gradient(90deg, transparent 0%, ${resolvedShaft} 38%, ${resolvedShaft} 62%, transparent 100%)`,
              WebkitMaskImage:
                'linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.58) 45%, rgba(0,0,0,0) 90%)',
              maskImage:
                'linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.58) 45%, rgba(0,0,0,0) 90%)',
              opacity: 0.48 + rms * 0.2,
            }}
          />
        </AbsoluteFill>
      )}

      {/* 1.5. AMBIENT ATMOSPHERIC DUST / STARFIELD (0.58x parallax coupled to camera!) */}
      <ParticleField
        color={resolvedParticleColor}
        secondaryColor={particleSecondary}
        count={particleCount}
        speed={particleSpeed}
        seedOffset={sceneIndex * 23 + 5}
        parallaxX={panX * 0.58}
        parallaxY={panY * 0.58}
        depthScale={1 + (baseZoom - 1) * 0.55}
      />

      {/* 2. HERO MIDGROUND STAGE (1.0x full camera choreography, true preserve-3d!) */}
      <AbsoluteFill
        style={{
          transformStyle: 'preserve-3d',
          transform: `translate3d(${panX.toFixed(2)}px, ${panY.toFixed(2)}px, 0px) rotateX(${tiltX.toFixed(3)}deg) rotateY(${tiltY.toFixed(3)}deg) rotateZ(${rotZ.toFixed(3)}deg) scale(${baseZoom.toFixed(4)})`,
          transformOrigin: '50% 50%',
        }}
      >
        {midground}
      </AbsoluteFill>

      {/* 2.5. OPTIONAL SOFT FOREGROUND BOKEH DUST (1.35x parallax, radial gradient — zero blur filter!) */}
      {foregroundDustCount > 0 && (
        <ParticleField
          color={resolvedParticleColor}
          secondaryColor={particleSecondary}
          count={foregroundDustCount}
          speed={particleSpeed * 1.25}
          seedOffset={sceneIndex * 41 + 19}
          parallaxX={panX * 1.35}
          parallaxY={panY * 1.35}
          depthScale={1 + (baseZoom - 1) * 1.22}
          softBokeh
        />
      )}

      {/* 3. FOREGROUND PARALLAX PLANE (1.55x speed + optical Depth-of-Field lens blur) */}
      {foreground && (
        <AbsoluteFill
          style={{
            transform: `translate3d(${(panX * 1.55).toFixed(2)}px, ${(panY * 1.55).toFixed(2)}px, 0px) scale(${(1 + (baseZoom - 1) * 1.35).toFixed(4)}) rotate(${(rotZ * 1.2).toFixed(3)}deg)`,
            transformOrigin: '50% 50%',
            filter: foregroundBlurPx > 0.2 ? `blur(${foregroundBlurPx}px)` : undefined,
            pointerEvents: 'none',
          }}
        >
          {foreground}
        </AbsoluteFill>
      )}

      {/* Optional Mid-Shot Atmospheric Color Tint */}
      {moodTint && (
        <AbsoluteFill style={{ backgroundColor: moodTint, pointerEvents: 'none' }} />
      )}

      {/* Non-flattening Tonal Contrast Lift (replaces root CSS `filter: contrast(...)`) */}
      {softContrastAlpha > 0.008 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            mixBlendMode: 'soft-light',
            opacity: softContrastAlpha,
            background:
              'radial-gradient(ellipse at 50% 38%, rgba(255,255,255,0.65) 0%, rgba(128,128,128,0) 54%, rgba(0,0,0,0.85) 100%)',
          }}
        />
      )}

      {/* 4. CINEMATIC VIGNETTE (Unclipped overdrive tightens inner stop on dramatic punch-ins!) */}
      {effectiveVignetteStrength > 0.01 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background: `radial-gradient(ellipse at 50% 48%, transparent ${vignetteInnerStop.toFixed(1)}%, ${resolvedVignetteColor} 100%)`,
            opacity: vignetteOpacity,
          }}
        />
      )}

      {/* 5. SCREEN-SPACE OVERLAYS (light flashes, atmospheric fades — crisp above vignette!) */}
      {overlay}

      {/* 6. ULTRA-FAST TACTILE 24fps FILM GRAIN TEXTURE (preloaded via hidden Img above!) */}
      {filmGrainOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: filmGrainOpacity,
            mixBlendMode: isLightMode ? 'multiply' : 'overlay',
            backgroundImage: `url(${FILM_GRAIN_SRC})`,
            backgroundRepeat: 'repeat',
            backgroundSize: '256px 256px',
            backgroundPosition: `${grainPosX}px ${grainPosY}px`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
