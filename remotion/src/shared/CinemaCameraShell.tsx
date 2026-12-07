import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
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
}

export interface CinemaCameraShellProps {
  sceneIndex: number;
  sceneStartSec: number;
  getRms?: (globalSec: number) => number;
  themeMode?: CinemaThemeMode;
  /** v8.0 Vocal-mood-synced lighting preset (`serenity` | `sorrow` | `awe` | `hope` | `comedic` | `neutral`) */
  moodPreset?: VocalMoodLighting;
  skyGradient?: string;
  horizonGlowColor?: string;
  /** Hybrid Cinema backdrop plate (relative to public/, e.g. 'inputs/.../bg/bg-01.jpg') rendered with deep 0.24x parallax */
  bgImage?: string;
  bgImageOpacity?: number;
  bgImageFilter?: string;
  bgImageBlendMode?: React.CSSProperties['mixBlendMode'];
  bgImageScale?: number;
  particleColor?: string;
  particleSecondary?: string;
  particleCount?: number;
  particleSpeed?: number;
  filmGrainOpacity?: number;
  vignetteStrength?: number;
  showLightShafts?: boolean;
  lightShaftColor?: string;
  /** Optional subtle translucent Arabic background watermark word for dramatic depth */
  watermarkText?: string;
  watermarkOpacity?: number;
  /** Render function returning camera state + 3 parallax depth planes (background, hero midground, optical-blurred foreground) */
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
    /** Optional dynamic contrast lift (`0..0.18`) for high-contrast warning / awe moments */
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

/**
 * Sabeel v5.0 Pure Visual Cinema Camera Shell
 * - Multi-angle 3D camera rig (zoom, pan, dutch tilt, impact shake, organic handheld breath)
 * - 3-Plane Optical Parallax (environment plate 0.24x, deep background 0.32x, hero midground 1.0x, blurred foreground 1.55x)
 * - Audio-reactive volumetric horizon glow & cathedral light shafts
 * - Fast pre-baked 24fps film grain (zero live SVG feTurbulence overhead, zero network font dependencies)
 * - 100% Zero On-Screen Text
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
  filmGrainOpacity = 0.065,
  vignetteStrength,
  showLightShafts = true,
  lightShaftColor,
  watermarkText,
  watermarkOpacity = 0.075,
  renderScene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localSec = frame / fps;
  const globalSec = sceneStartSec + localSec;
  const rms = getRms ? getRms(globalSec) : 0;

  const preset = DEFAULT_THEME_STYLES[themeMode];
  const mood = moodPreset ? MOOD_LIGHTING_PRESETS[moodPreset] : undefined;
  const isLightMode = moodPreset === 'hope' || preset.isLight;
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
  const totalContrast = (mood?.contrastBoost ?? 1.0) + contrastBoost;

  const breathT = localSec * 1.5 + sceneIndex * 1.7;
  const baseZoom = camera.zoom ?? 1.0 + localSec * 0.012;
  const panX = (camera.panX ?? 0) + Math.sin(breathT * 0.7) * 5 + (camera.shakeX ?? 0);
  const panY = (camera.panY ?? 0) + Math.cos(breathT * 0.6) * 4 + (camera.shakeY ?? 0);
  const rotZ = camera.rotateDeg ?? 0;
  const tiltX = (camera.tiltX ?? 0) + Math.sin(breathT) * 0.65;
  const tiltY = (camera.tiltY ?? 0) + Math.cos(breathT * 0.8) * 0.75;

  const grainStep = Math.floor(localSec * 18);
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
        filter: Math.abs(totalContrast - 1) > 0.005 ? `contrast(${totalContrast.toFixed(3)})` : undefined,
      }}
    >
      {/* 0. FULL-BLEED ATMOSPHERIC SKY */}
      <AbsoluteFill style={{ background: resolvedSky, pointerEvents: 'none' }} />

      {/* 0.5. HYBRID CINEMA ENVIRONMENT PLATE (0.24x deep parallax with overscan) */}
      {bgImage && resolvedBgOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            opacity: resolvedBgOpacity,
            mixBlendMode: bgImageBlendMode,
            transform: `translate3d(${panX * 0.24}px, ${panY * 0.24}px, 0px) scale(${bgImageScale + (baseZoom - 1) * 0.28}) rotate(${rotZ * 0.25}deg)`,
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

      {/* Audio-reactive Volumetric Horizon Glow */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '42%',
            width: 1240,
            height: 1240,
            transform: `translate(-50%, -50%) scale(${glowScale})`,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${resolvedGlow} 0%, transparent 70%)`,
          }}
        />
      </AbsoluteFill>

      {showLightShafts && (
        <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
          {/* v9.0 Fast feathered radial/linear light shafts — zero expensive per-frame CSS blur() repaints! */}
          <div
            style={{
              position: 'absolute',
              top: -260,
              left: '50%',
              width: 460,
              height: 1750,
              transform: `translateX(-76%) rotate(${-11 + beamAngle}deg)`,
              background: `linear-gradient(90deg, transparent 0%, ${resolvedShaft} 36%, ${resolvedShaft} 64%, transparent 100%)`,
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0) 92%)',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0) 92%)',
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
              transform: `translateX(-24%) rotate(${11 + beamAngle * 0.7}deg)`,
              background: `linear-gradient(90deg, transparent 0%, ${resolvedShaft} 38%, ${resolvedShaft} 62%, transparent 100%)`,
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.58) 45%, rgba(0,0,0,0) 90%)',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.58) 45%, rgba(0,0,0,0) 90%)',
              opacity: 0.48 + rms * 0.2,
            }}
          />
        </AbsoluteFill>
      )}

      {/* 1. DEEP BACKGROUND PARALLAX PLANE (0.32x camera movement + optional Dramatic Watermark Typography) */}
      {(background || watermarkText) && (
        <AbsoluteFill
          style={{
            transform: `translate3d(${panX * 0.32}px, ${panY * 0.32}px, 0px) scale(${1 + (baseZoom - 1) * 0.38}) rotate(${rotZ * 0.35}deg)`,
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

      {/* Ambient Atmospheric Dust / Starfield */}
      <ParticleField
        color={resolvedParticleColor}
        secondaryColor={particleSecondary}
        count={particleCount}
        speed={particleSpeed}
        seedOffset={sceneIndex * 23 + 5}
      />

      {/* 2. HERO MIDGROUND STAGE (1.0x full camera choreography) */}
      <AbsoluteFill
        style={{
          transformStyle: 'preserve-3d',
          transform: `translate3d(${panX}px, ${panY}px, 0px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotateZ(${rotZ}deg) scale(${baseZoom})`,
          transformOrigin: '50% 50%',
        }}
      >
        {midground}
      </AbsoluteFill>

      {/* 3. FOREGROUND PARALLAX PLANE (1.55x speed + optical Depth-of-Field lens blur) */}
      {foreground && (
        <AbsoluteFill
          style={{
            transform: `translate3d(${panX * 1.55}px, ${panY * 1.55}px, 0px) scale(${1 + (baseZoom - 1) * 1.35}) rotate(${rotZ * 1.2}deg)`,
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

      {/* 5. CINEMATIC VIGNETTE (Dynamic vocal-mood & Quick Punch-In reactive!) */}
      {effectiveVignetteStrength > 0.01 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background: `radial-gradient(ellipse at 50% 48%, transparent 50%, ${resolvedVignetteColor} 100%)`,
            opacity: Math.min(1, effectiveVignetteStrength),
          }}
        />
      )}

      {/* 4. SCREEN-SPACE OVERLAYS (Kinetic Hook Title, Peak Keywords, light flashes — crisp above vignette!) */}
      {overlay}

      {/* 6. ULTRA-FAST TACTILE 24fps FILM GRAIN TEXTURE */}
      {filmGrainOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: filmGrainOpacity,
            mixBlendMode: isLightMode ? 'multiply' : 'overlay',
            backgroundImage: `url(${staticFile('shared/cinema-grain-256.png')})`,
            backgroundRepeat: 'repeat',
            backgroundSize: '256px 256px',
            backgroundPosition: `${grainPosX}px ${grainPosY}px`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
