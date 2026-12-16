import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  PropGroundShadow,
  SculptedOpenMushaf,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeQuickPunchIn,
  lerpV3Pose,
  transitionBetweenShots,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  JIBRILA_PALETTES,
  SABEEL_LAW_SAHABA_JIBRILA_CONFIG,
  V10_THOBE_STYLE,
  getLawSahabaJibrilaRmsAtTime,
} from '../config';
import {
  ArchitecturalForegroundPiers,
  QuranSanctuaryFarSky,
  QuranSanctuaryStage,
} from '../components/SceneBackdrops';
import {
  OrnateFalsehoodRibbons,
  RecitationLightWaves,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (6.70s – 13.87s · 215f):
 * «قد قيلَ في اللهِ أقوالٌ مُدَبَّجةٌ تُتلى / إذا رُتِّلَ القرآنُ ترتيلا»
 *
 * QURANIC SANCTUARY ALCOVE (`mediumHero -> intimate MCU`):
 *  - 0.00s–3.85s («قد قيل في الله أقوال مدبّجة تتلى»): The hero sits humbly with smooth curved posture
 *    (`tashahhudKneel`) on the woven sanctuary rug (`x = 678`, `facing = -1`) facing an elevated
 *    `SculptedOpenMushaf` (`showStand={true}`, `readingDirection="rtl"`). Above in the shadows, dark
 *    hollow ornate ribbons (`OrnateFalsehoodRibbons`, ZERO text!) coil briefly as the hero bows slightly
 *    in solemn **`emotion="sadness"`**.
 *  - 3.85s–7.17s («إذا رُتِّلَ القرآنُ ترتيلا»): Real `transitionBetweenShots` tightens smoothly into
 *    an intimate MCU! The Mushaf turns a luminous page **Left → Right (`readingDirection="rtl"`)**,
 *    pouring warm `RecitationLightWaves` & a golden `ArchitecturalSkylightShaft` that dissolve the
 *    dark falsehood ribbons completely as the hero lifts cupped hands in serene **`emotion="awe"`**!
 */
export const Scene02MushafSanctuary: React.FC = () => {
  const sceneStartSec = SABEEL_LAW_SAHABA_JIBRILA_CONFIG.starts.s2 / SABEEL_LAW_SAHABA_JIBRILA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStartSec}
      getRms={getLawSahabaJibrilaRmsAtTime}
      moodPreset="serenity"
      particleCount={30}
      foregroundDustCount={8}
      particleSpeed={0.56}
      filmGrainOpacity={0.046}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1522;

        // Exact vocal beats (`sceneStartSec = 6.70s`):
        // 0.55s–3.75s (7.25s–10.45s): "قد قيل في الله أقوال مدبّجة تتلى"
        // 4.25s–6.60s (10.95s–13.30s): "إذا رُتِّلَ القرآنُ ترتيلا"
        const ribbonAppear = smoothStep(localSec, 0.4, 1.55);
        const recitationBloom = smoothStep(localSec, 3.85, 5.15);
        const pageTurnProgress = smoothStep(localSec, 4.05, 5.65);

        // Smooth curved kneeling posture transitioning into reverent cupped hands (`humbleDuaKneel`)!
        const seatedSorrowPose: V3Pose = {
          ...V3_POSES.tashahhudKneel,
          torsoLean: 12,
          spineCurve: 8,
          headTilt: 18,
          lShoulder: 10,
          lElbow: 26,
          rShoulder: 16,
          rElbow: 30,
          lHandGesture: 'floorFlat',
          rHandGesture: 'floorFlat',
        };
        const seatedAwePose: V3Pose = {
          ...V3_POSES.humbleDuaKneel,
          torsoLean: 6,
          spineCurve: 5,
          headTilt: -10,
          lShoulder: 38,
          lElbow: 86,
          rShoulder: 46,
          rElbow: 84,
          lHandGesture: 'duaCup',
          rHandGesture: 'duaCup',
        };

        const reverentNod = computeHeadNod(localSec, 4.45, { count: 1, durationSec: 1.05, depthDeg: 9 });
        const heroPose = applyMicroActing(
          lerpV3Pose(seatedSorrowPose, seatedAwePose, recitationBloom),
          reverentNod
        );

        const heroEmotion: CharacterEmotionKind = recitationBloom > 0.35 ? 'awe' : 'sadness';
        const heroEmotionInt =
          recitationBloom > 0.35
            ? 0.55 + recitationBloom * 0.42
            : 0.58 * ribbonAppear * (1 - recitationBloom * 0.5);

        // Real cinematic shot transition: Medium Hero -> Intimate MCU framing Hero + Elevated Open Mushaf!
        const shot = transitionBetweenShots({
          localSec,
          from: { zoom: 1.12, panX: 0, panY: -92, vignetteBoost: 0.04 },
          to: { zoom: 1.32, panX: 12, panY: -185, vignetteBoost: 0.14 },
          startSec: 3.45,
          endSec: 6.4,
        });
        const punchTartil = computeQuickPunchIn(localSec, {
          atSec: 4.35,
          zoomBoost: 0.045,
          panX: 8,
          panY: -12,
          attackSec: 0.18,
          holdSec: 0.65,
          releaseSec: 1.1,
          vignetteBoost: 0.1,
          microShakePx: 0.9,
        });

        const mushafX = 432;
        const mushafY = floorY - 108; // Elevated cleanly on carved wooden Rehal stand (`showStand={true}`, feet at floorY!)

        return {
          camera: {
            ...shot.camera,
            zoom: (shot.camera.zoom ?? 1.12) + punchTartil.zoomDelta,
            panX: (shot.camera.panX ?? 0) + punchTartil.panXDelta,
            panY: (shot.camera.panY ?? -92) + punchTartil.panYDelta,
            shakeX: punchTartil.shakeX,
            shakeY: punchTartil.shakeY,
          },
          vignetteBoost: Math.max(shot.vignetteBoost, punchTartil.vignetteBoost),
          contrastBoost: shot.contrastBoost + recitationBloom * 0.03,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <QuranSanctuaryFarSky timeSec={localSec + 6.7} recitationGlow={recitationBloom} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <QuranSanctuaryStage
                floorY={floorY}
                timeSec={localSec + 6.7}
                recitationGlow={recitationBloom}
              />

              {/* Ornate dark hollow falsehood ribbons ("أقوال مدبّجة") curling then dissolving in Quranic light! */}
              <OrnateFalsehoodRibbons
                timeSec={localSec}
                appear={ribbonAppear}
                dissolve={recitationBloom}
              />

              {/* Sacred Golden Skylight Shaft descending onto the Open Mushaf as «إذا رُتِّلَ القرآنُ ترتيلا» blooms */}
              <ArchitecturalSkylightShaft
                x={mushafX + 65}
                topY={-40}
                floorY={floorY + 24}
                topWidth={140 + recitationBloom * 90}
                bottomWidth={420 + recitationBloom * 140}
                lightColor="#FFE7A6"
                openProgress={0.18 + recitationBloom * 0.82}
                rms={rms}
                timeSec={localSec}
              />

              {/* Concentric warm recitation light waves radiating upward from the open Mushaf */}
              <RecitationLightWaves
                cx={mushafX}
                cy={mushafY - 20}
                timeSec={localSec}
                intensity={0.22 + recitationBloom * 0.78}
              />

              {/* Ground shadow + Elevated SculptedOpenMushaf on carved Rehal stand (`readingDirection="rtl"`, NEVER on bare floor!) */}
              <PropGroundShadow cx={mushafX} cy={floorY - 4} rx={118} ry={22} opacity={0.44} />
              <SculptedOpenMushaf
                x={mushafX}
                y={mushafY}
                scale={1.08}
                pageTurn={pageTurnProgress}
                readingDirection="rtl"
                glowIntensity={0.48 + recitationBloom * 0.52}
                showStand={true}
                timeSec={localSec}
              />

              {/* HERO — Smooth curved kneeling contemplation -> reverent awe bathed in warm Mushaf glow */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...JIBRILA_PALETTES.hero}
                pose={heroPose}
                x={676}
                y={0}
                groundY={floorY}
                scale={2.0}
                facing={-1}
                moodPreset="serenity"
                gazeBounceColor="#FFE7A6"
                gazeBounceIntensity={0.34 + recitationBloom * 0.3}
                innerHeartGlow={0.3 + recitationBloom * 0.52}
                emotion={heroEmotion}
                emotionIntensity={heroEmotionInt}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#070C12" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ArchitecturalForegroundPiers tone="night" />
            </svg>
          ),
        };
      }}
    />
  );
};
