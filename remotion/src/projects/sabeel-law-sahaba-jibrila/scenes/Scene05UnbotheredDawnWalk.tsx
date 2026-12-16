import React from 'react';
import {
  CinemaCameraShell,
  FlockOfBirds,
  SculptedSilhouette,
  V3_POSES,
  computeDepthWalk,
  computeQuickPunchIn,
  lerpV3Pose,
} from '../../../shared';
import {
  JIBRILA_PALETTES,
  SABEEL_LAW_SAHABA_JIBRILA_CONFIG,
  V10_THOBE_STYLE,
  getLawSahabaJibrilaRmsAtTime,
} from '../config';
import {
  ArchitecturalForegroundPiers,
  OpenDawnHorizonFarSky,
  SunlitPromenadeStage,
} from '../components/SceneBackdrops';
import {
  DissolvingWhisperSpecks,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 5 (24.47s – 28.40s · 118f):
 * «فكيفَ إن قيلَ فينا بعضُ ما قيلا» + Luminous-Float Sabeel Outro (`starts.outro = 822f`)
 *
 * UNBOTHERED 2.5D DEPTH WALK INTO THE WIDE SUNLIT DAWN (`wideEstablishing + computeDepthWalk`):
 *  - Sweeping turquoise-gold morning sky leaves the upper third (`y = 20%..44%`) 100% open, calm,
 *    and pristine to receive `<SnappyStingOutro mode="luminous-float" anchorYPercent={34} />`!
 *  - 0.00s–1.10s: The final few tiny grey whisper-specks behind the hero burst cleanly into ascending
 *    golden dawn motes as his posture opens (`dropBurdenRelief -> sereneRida`), radiating **`emotion="serenity"`**.
 *  - 0.35s–3.75s: He strides effortlessly forward into true `1/z` 2.5D horizon depth (`computeDepthWalk`,
 *    `viewAngle="back"`) toward the distant sunlit stone archway completely unbothered by human talk,
 *    as a quiet flock of dawn birds (`FlockOfBirds`) glides peacefully across the golden horizon!
 */
export const Scene05UnbotheredDawnWalk: React.FC = () => {
  const sceneStartSec = SABEEL_LAW_SAHABA_JIBRILA_CONFIG.starts.s5 / SABEEL_LAW_SAHABA_JIBRILA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={sceneStartSec}
      getRms={getLawSahabaJibrilaRmsAtTime}
      moodPreset="hope"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.56}
      filmGrainOpacity={0.042}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1540;

        // Release remaining whisper dust right at scene entry -> serene 2.5D walk into the dawn arch!
        const releaseU = smoothStep(localSec, 0.05, 1.35);
        // Fade serenity crown aura smoothly BEFORE Luminous-Float Outro arrives (`localSec = 2.93s`)
        const serenityAlpha =
          smoothStep(localSec, 0.15, 0.75) * (1 - smoothStep(localSec, 2.2, 2.8)) * 0.85;

        // True `1/z` 2.5D Perspective Depth Walk (`viewAngle="back"` receding toward the distant sunlit arch!)
        const dawnWalk = computeDepthWalk({
          localSec,
          startSec: 0.25,
          endSec: 3.75,
          fromX: 554,
          toX: 540,
          fromGroundY: 1546,
          toGroundY: 1438,
          fromScale: 1.9,
          toScale: 1.36,
          direction: 'away',
          stepsPerSec: 2.05,
          restPose: V3_POSES.sereneRida,
        });

        const heroPose = lerpV3Pose(
          V3_POSES.dropBurdenRelief,
          V3_POSES.sereneRida,
          smoothStep(localSec, 0.1, 1.1)
        );

        // Gentle airy upward dawn lift + soft rhythmic accent on «بعض ما قيلا» (`1.85s`)
        const lift = smoothStep(localSec, 0.0, 3.8);
        const punchPeace = computeQuickPunchIn(localSec, {
          atSec: 1.75,
          zoomBoost: 0.038,
          panX: 0,
          panY: -10,
          attackSec: 0.22,
          holdSec: 0.45,
          releaseSec: 1.0,
          vignetteBoost: 0.04,
          microShakePx: 0.4,
        });

        return {
          camera: {
            zoom: 1.02 + lift * 0.05 + punchPeace.zoomDelta,
            panX: punchPeace.panXDelta,
            panY: -26 - lift * 20 + punchPeace.panYDelta,
            shakeX: punchPeace.shakeX,
            shakeY: punchPeace.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: punchPeace.vignetteBoost,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <OpenDawnHorizonFarSky timeSec={localSec + 24.47} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SunlitPromenadeStage floorY={floorY} timeSec={localSec + 24.47} />

              {/* Quiet distant flock of dawn birds drifting peacefully RTL across the horizon (staying clear of Outro!) */}
              <g opacity={0.58}>
                <FlockOfBirds
                  originX={840}
                  originY={1210}
                  direction={-1}
                  progress={0.14 + localSec * 0.16}
                  color="#3F6068"
                  count={5}
                  timeSec={localSec}
                />
              </g>

              {/* Final dissolving whisper specks turning to golden light and drifting away into the dawn breeze */}
              <DissolvingWhisperSpecks
                cx={dawnWalk.x}
                cy={dawnWalk.groundY - 260}
                timeSec={localSec}
                releaseProgress={0.35 + releaseU * 0.65}
              />

              {/* HERO — Walking calmly & unbothered into the sunlit dawn horizon (`2.5D Depth Walk`, `viewAngle="back"`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...JIBRILA_PALETTES.hero}
                pose={heroPose}
                x={dawnWalk.x}
                y={0}
                groundY={dawnWalk.groundY}
                scale={dawnWalk.scale}
                facing={1}
                viewAngle={dawnWalk.viewAngle}
                depthWalkPhase={dawnWalk.depthWalkPhase}
                depthWalkBlend={dawnWalk.depthWalkBlend}
                depthHaze={dawnWalk.depthHaze * 0.42}
                depthHazeColor="#7FA5A8"
                moodPreset="hope"
                innerHeartGlow={0.58}
                emotion={serenityAlpha > 0.05 ? 'serenity' : undefined}
                emotionIntensity={serenityAlpha}
                lightSide="top"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#1C1510" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ArchitecturalForegroundPiers tone="dawn" />
            </svg>
          ),
        };
      }}
    />
  );
};
