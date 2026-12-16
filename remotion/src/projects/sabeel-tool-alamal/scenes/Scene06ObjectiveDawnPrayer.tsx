import React from 'react';
import {
  CelestialHourglass,
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeDepthWalk,
  computeQuickPunchIn,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_TOOL_ALAMAL_CONFIG,
  TOOL_ALAMAL_PALETTES,
  V10_THOBE_STYLE,
  getToolAlamalRmsAtTime,
} from '../config';
import {
  GrandMosqueFarSky,
  MosqueForegroundColumns,
  MosqueMihrabFacingStage,
} from '../components/SceneBackdrops';
import {
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 6 (45.73s – 51.20s · 164f):
 * «ذكر الموت الدائم، بشيء من الموضوعية...» + Luminous-Float Sabeel Outro (`starts.outro = 1506f`)
 *
 * UNIFIED DAWN MOSQUE CONGREGATION & 2.5D DEPTH WALK TOWARD THE CENTRAL MIHRAB:
 *  - Symmetrical Dawn Mosque Hall facing the Central Mihrab (`MosqueMihrabFacingStage`), with a wide open
 *    tranquil golden-teal sky vault (`y = 24%..44%`) kept completely calm & clear for `<SnappyStingOutro />`!
 *  - The Imam stands serenely at the Mihrab (`viewAngle="back"`, `qiyamPrayer`), united rows of worshippers
 *    (including Ma'ruf al-Karkhi in luminous ivory + ghutra) stand shoulder-to-shoulder behind him,
 *    and a worshipper walks smoothly forward in true `1/z` 2.5D perspective depth (`computeDepthWalk`, `viewAngle="back"`)
 *    to fill the front saff in peaceful, objective remembrance (`serenity`)!
 *  - A subtle translucent miniature `CelestialHourglass` glows calmly above the central Mihrab arch (bridging Scene 1's motif),
 *    fading gently away right before `SnappyStingOutro` blooms at `localSec = 4.47s`!
 */
export const Scene06ObjectiveDawnPrayer: React.FC = () => {
  const sceneStartSec = SABEEL_TOOL_ALAMAL_CONFIG.starts.s6 / SABEEL_TOOL_ALAMAL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={sceneStartSec}
      getRms={getToolAlamalRmsAtTime}
      moodPreset="hope"
      particleCount={22}
      foregroundDustCount={8}
      particleSpeed={0.55}
      filmGrainOpacity={0.044}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;

        // 2.5D Perspective Depth-Walk (`computeDepthWalk`): worshipper walks gracefully forward into the left-center saff slot
        // leaving a clear noble sightline straight to the Imam standing in front inside the Mihrab!
        const joinSaff = computeDepthWalk({
          localSec,
          startSec: -0.25,
          endSec: 2.55,
          fromX: 432,
          toX: 446,
          fromGroundY: 1564,
          toGroundY: 1502,
          fromScale: 1.92,
          toScale: 1.62,
          direction: 'away',
          stepsPerSec: 2.05,
          restPose: V3_POSES.qiyamPrayer,
        });

        const settledInPrayer = smoothStep(localSec, 2.35, 3.05);
        const walkerPose = lerpV3Pose(joinSaff.pose, V3_POSES.qiyamPrayer, settledInPrayer);

        // Subtle callback to Scene 1's Hourglass above the Mihrab — fades smoothly before Luminous-Float Outro (`localSec = 4.47s`)
        const hourglassEchoOpacity =
          smoothStep(localSec, 0.35, 1.15) * (1 - smoothStep(localSec, 3.65, 4.35)) * 0.65;

        // Serene slow upward dawn lift + soft beat accent on "بشيء من الموضوعية" (~2.95s)
        const dawnGlide = smoothStep(localSec, 0.0, 5.2);
        const punchObjective = computeQuickPunchIn(localSec, {
          atSec: 2.95,
          zoomBoost: 0.04,
          panX: 0,
          panY: -12,
          attackSec: 0.22,
          holdSec: 0.55,
          releaseSec: 1.1,
          vignetteBoost: 0.05,
          microShakePx: 0.5,
        });

        return {
          camera: {
            zoom: 1.03 + dawnGlide * 0.06 + punchObjective.zoomDelta,
            panX: punchObjective.panXDelta,
            panY: -42 - dawnGlide * 24 + punchObjective.panYDelta,
            shakeX: punchObjective.shakeX,
            shakeY: punchObjective.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: punchObjective.vignetteBoost,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <GrandMosqueFarSky timeSec={localSec + 45.73} timeOfDay="dawnClarity" aweGlow={0.35} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MosqueMihrabFacingStage floorY={floorY} timeSec={localSec + 45.73} />

              {/* Subtle Golden Hourglass Recall hovering calmly right over the Mihrab crest (well below Outro `y=652`) */}
              {hourglassEchoOpacity > 0.01 && (
                <g opacity={hourglassEchoOpacity}>
                  <CelestialHourglass
                    x={540}
                    y={915}
                    scale={0.34}
                    sandProgress={0.54 + localSec * 0.04}
                    glowColor="#FFEAB0"
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* IMAM — Standing serenely & UNOBSTRUCTED inside the glowing Central Qibla Mihrab (`viewAngle="back"`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.imam}
                pose={V3_POSES.qiyamPrayer}
                x={540}
                y={0}
                groundY={1428}
                scale={1.54}
                facing={1}
                viewAngle="back"
                depthHaze={0.08}
                depthHazeColor="#3A4B4E"
                moodPreset="hope"
                innerHeartGlow={0.45}
                lightSide="top"
                timeSec={localSec}
              />

              {/* CONGREGATION SAFF ROW 1 — United rows framing the central Imam cleanly (`viewAngle="back"`) */}
              {[
                { x: 268, preset: TOOL_ALAMAL_PALETTES.worshipperC, delay: 0.1 },
                { x: 356, preset: TOOL_ALAMAL_PALETTES.worshipperA, delay: 0.25 },
                { x: 634, preset: TOOL_ALAMAL_PALETTES.maruf, delay: 0.4, isMaruf: true },
                { x: 724, preset: TOOL_ALAMAL_PALETTES.worshipperB, delay: 0.55 },
                { x: 812, preset: TOOL_ALAMAL_PALETTES.worshipperC, delay: 0.7 },
              ].map((w, idx) => (
                <SculptedSilhouette
                  key={idx}
                  {...V10_THOBE_STYLE}
                  {...w.preset}
                  pose={V3_POSES.qiyamPrayer}
                  x={w.x}
                  y={0}
                  groundY={1502}
                  scale={w.isMaruf ? 1.66 : 1.62}
                  facing={1}
                  viewAngle="back"
                  depthHaze={0.06}
                  depthHazeColor="#3A4B4E"
                  moodPreset="hope"
                  innerHeartGlow={w.isMaruf ? 0.55 : 0}
                  lightSide="top"
                  timeSec={localSec + w.delay}
                />
              ))}

              {/* 2.5D DEPTH-WALKING WORSHIPPER — Steps gracefully forward into the center saff & settles in `serenity`! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...TOOL_ALAMAL_PALETTES.seeker}
                pose={walkerPose}
                x={joinSaff.x}
                y={0}
                groundY={joinSaff.groundY}
                scale={joinSaff.scale}
                facing={1}
                viewAngle={joinSaff.viewAngle}
                depthWalkPhase={joinSaff.depthWalkPhase}
                depthWalkBlend={joinSaff.depthWalkBlend}
                depthHaze={joinSaff.depthHaze * 0.45}
                depthHazeColor="#3A4B4E"
                moodPreset="hope"
                emotion={settledInPrayer > 0.4 ? 'serenity' : undefined}
                emotionIntensity={settledInPrayer * (1 - smoothStep(localSec, 4.0, 4.5)) * 0.72}
                lightSide="top"
                timeSec={localSec + 0.15}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#091513" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MosqueForegroundColumns dark={false} />
            </svg>
          ),
        };
      }}
    />
  );
};
