import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  BRAND_THEME,
  MOOD_LIGHTING_PRESETS,
  computePatternInterruptCamera,
} from '../../../shared';
import {
  type HybridSceneEntry,
  SCENE_MOTION_AND_GRADE,
  getHukmAlmusiqaRmsAtTime,
} from '../config';

export interface HybridScenePlateProps {
  scene: HybridSceneEntry;
  /** Slightly raises lower edge scrim when animated Arabic captions are enabled */
  captionsEnabled: boolean;
}

/**
 * Renders one Veo-generated 9:16 video clip with:
 *  - Audio strictly muted (`muted` + stripped in `clips_ready`)
 *  - Tasteful Pattern-Interrupt micro camera choreography (slow zoom/drift + vocal climax punches)
 *  - Unified Sabeel color grade, mood vignette, voice-reactive sheen & organic 35mm film grain
 *  - Subtle custom optical accents for `scene_08` (ringtone pulse) and `scene_09` (outro landing fade)
 */
export const HybridScenePlate: React.FC<HybridScenePlateProps> = ({
  scene,
  captionsEnabled,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localSec = frame / Math.max(1, fps);
  const globalSec = scene.startSec + localSec;
  const rms = getHukmAlmusiqaRmsAtTime(globalSec);

  const spec = SCENE_MOTION_AND_GRADE[scene.id] ?? SCENE_MOTION_AND_GRADE.scene_01;
  const mood = MOOD_LIGHTING_PRESETS[scene.moodPreset];

  const { camera, vignetteBoost, contrastBoost } = computePatternInterruptCamera({
    localSec,
    sceneDurationSec: scene.sequenceDurationFrames / fps,
    baseMove: spec.baseMove,
    zoomFrom: spec.zoomFrom,
    zoomTo: spec.zoomTo,
    panXFrom: spec.panXFrom ?? 0,
    panXTo: spec.panXTo ?? 0,
    panYFrom: spec.panYFrom ?? 0,
    panYTo: spec.panYTo ?? 0,
    punches: spec.punches,
    interruptCadenceSec: 2.7,
  });

  // Gentle voice-reactive luminosity breathing (subtle, never strobing)
  const voiceLift = Math.min(1, rms * 1.4);
  const dynamicBrightness = 1 + voiceLift * 0.022;
  const dynamicContrast = 1 + contrastBoost * 0.45;
  const totalVignette = Math.min(0.86, spec.vignetteOpacity + vignetteBoost * 0.65);

  // Subtle amber edge ping on `scene_08` right as the real unexpected interruption occurs (~42.0–43.1s)
  let phonePulseOpacity = 0;
  let phoneRippleScale = 0.7;
  if (scene.id === 'scene_08') {
    const p1 = Math.max(0, 1 - Math.abs(localSec - 0.85) / 0.32);
    const p2 = Math.max(0, 1 - Math.abs(localSec - 1.38) / 0.30);
    phonePulseOpacity = Math.max(p1, p2) * 0.32;
    phoneRippleScale = 0.7 + interpolate(localSec, [0.55, 1.75], [0, 0.95], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // Graceful warm darkening on `scene_09` tail so `SnappyStingOutro` logo gleams cleanly
  const outroDim =
    scene.id === 'scene_09'
      ? interpolate(localSec, [3.15, 4.15], [0, 0.48], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Deterministic subtle grain jitter without strobing
  const grainOffsetX = ((frame * 37) % 128) - 64;
  const grainOffsetY = ((frame * 53) % 128) - 64;

  const bottomScrim = captionsEnabled
    ? Math.min(0.74, spec.edgeScrimBottom + 0.16)
    : spec.edgeScrimBottom;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND_THEME.colors.backgroundDark,
        overflow: 'hidden',
      }}
    >
      {/* 1. Muted Veo Video Plate + Micro Pattern-Interrupt Camera Motion */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${(camera.panX ?? 0).toFixed(2)}px, ${(camera.panY ?? 0).toFixed(2)}px, 0) scale(${(camera.zoom ?? 1).toFixed(4)})`,
          transformOrigin: '50% 50%',
          filter: `${spec.cssFilter} brightness(${dynamicBrightness.toFixed(3)}) contrast(${dynamicContrast.toFixed(3)})`,
          willChange: 'transform',
        }}
      >
        <OffthreadVideo
          src={staticFile(scene.readyStaticFile)}
          muted
          volume={0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* 2. Scene 08 Subtle Amber Ringtone Ripple Glow (anchored right over the phone on the left-lower rug) */}
      {phonePulseOpacity > 0.01 && (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
          <div
            style={{
              position: 'absolute',
              left: '40%',
              top: '75.5%',
              width: 390,
              height: 155,
              marginLeft: -195,
              marginTop: -78,
              borderRadius: '50%',
              background:
                'radial-gradient(ellipse, rgba(255, 217, 138, 0.56) 0%, rgba(186, 133, 94, 0.22) 46%, transparent 74%)',
              opacity: phonePulseOpacity,
              mixBlendMode: 'screen',
              transform: `scale(${phoneRippleScale.toFixed(3)})`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* 3. Unifying Sabeel Mood Tint & Voice-Reactive Subtle Volumetric Sheen */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: spec.tintOverlay,
          opacity: 0.85 + voiceLift * 0.25,
        }}
      />

      {spec.lightShaftOpacity > 0 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background: `radial-gradient(ellipse at 50% 10%, ${mood.lightShaftColor} 0%, transparent 56%)`,
            opacity: spec.lightShaftOpacity * (0.8 + voiceLift * 0.45),
            mixBlendMode: 'screen',
          }}
        />
      )}

      {/* 4. Top & Bottom Safe-Zone Scrims (keeps logo watermark & captions crisp without muting hero center) */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: `linear-gradient(180deg, rgba(14, 10, 8, ${spec.edgeScrimTop.toFixed(2)}) 0%, rgba(14, 10, 8, 0.0) 20%, rgba(14, 10, 8, 0.0) 60%, rgba(12, 9, 7, ${bottomScrim.toFixed(2)}) 100%)`,
        }}
      />

      {/* 5. Cinematic Radial Vignette (reacts dynamically to vocal punches) */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: `radial-gradient(ellipse at 50% 48%, transparent 46%, ${mood.vignetteColor} 100%)`,
          opacity: totalVignette,
        }}
      />

      {/* 6. Subtle Tiled 35mm Cinema Grain for Cross-Clip Texture Cohesion */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          opacity: 0.048,
          mixBlendMode: 'overlay',
          overflow: 'hidden',
        }}
      >
        <Img
          src={BRAND_THEME.assets.filmGrainPath}
          style={{
            width: '120%',
            height: '120%',
            objectFit: 'cover',
            transform: `translate3d(${grainOffsetX}px, ${grainOffsetY}px, 0)`,
          }}
        />
      </AbsoluteFill>

      {/* 7. Final Scene Warm Outro Dimming Cushion */}
      {outroDim > 0.005 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            backgroundColor: '#120E0B',
            opacity: outroDim,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
