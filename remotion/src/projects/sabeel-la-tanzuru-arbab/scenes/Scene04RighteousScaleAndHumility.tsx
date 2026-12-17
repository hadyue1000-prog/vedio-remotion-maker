import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  LivingBalanceScales,
  LivingTearDrop,
  PrayerMatSanctuary,
  SHOT_PRESETS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeDepthWalk,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
  transitionBetweenShots,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  ARBAB_PALETTES,
  SABEEL_LA_TANZURU_ARBAB_CONFIG,
  V10_THOBE_STYLE,
  getLaTanzuruArbabRmsAtTime,
} from '../config';
import {
  ArchitecturalForegroundPiers,
  MihrabSanctuaryFarSky,
  MihrabSanctuaryStage,
} from '../components/SceneBackdrops';
import {
  ScaleStonePlinth,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (14.80s – 23.20s · 252f):
 *  - 0.00s – 4.10s (global 14.80s–18.90s): «والصالحون كانوا دائماً يتهمون أنفسهم»
 *  - 4.10s – 7.93s (global 18.90s–22.73s, peak at local 6.87s): «ويقفون في موقف العبودية والانكسار»
 *  - 7.40s – 8.40s (global 22.20s–23.20s): Calm upper Fajr dome open for Luminous-Float Outro!
 *
 * TANGIBLE PARABLE 4 — THE RIGHTEOUS MAN'S SELF-ACCOUNTABILITY SCALE -> 2.5D WALK INTO HUMBLE PROSTRATION:
 *  - Act A (`0.00s – 4.05s`): Standing before a grounded antique brass balance scale (`LivingBalanceScales`),
 *    the righteous believer inspects his own heart (`heartTouch` + gentle `computeHeadShake` accusing himself,
 *    `emotion="doubt" -> "weeping"`). The scale dips visibly under his sense of shortcoming, and a single
 *    pearlescent tear (`LivingTearDrop`) lands gently on the luminous pan!
 *  - Act B (`4.05s – 8.40s`): He walks deeper into the Mihrab sanctuary using true `2.5D` hyperbolic depth
 *    projection (`computeDepthWalk`), pauses in reverent `qiyamPrayer`, then lowers smoothly with curved
 *    garment contours into `humbleDuaKneel -> prostrationSujood` under a serene dawn skylight (`emotion="awe"`).
 *    Upper `22%..44%` of the frame stays tranquil & open for `<SnappyStingOutro mode="luminous-float" />`!
 */
export const Scene04RighteousScaleAndHumility: React.FC = () => {
  const sceneStartSec =
    SABEEL_LA_TANZURU_ARBAB_CONFIG.starts.s4 / SABEEL_LA_TANZURU_ARBAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStartSec}
      getRms={getLaTanzuruArbabRmsAtTime}
      moodPreset="awe"
      particleCount={32}
      foregroundDustCount={8}
      particleSpeed={0.48}
      filmGrainOpacity={0.044}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1486;

        // Exact phrase beats:
        // 0.00s–4.10s: "والصالحون كانوا دائماً يتهمون أنفسهم"
        // 4.10s–8.40s: "ويقفون في موقف العبودية والانكسار" (climax peak at local 6.87s!)
        const weighSelf = smoothStep(localSec, 0.45, 2.75);
        const tearDropProgress = smoothStep(localSec, 2.35, 3.45);
        const depthWalkActive = smoothStep(localSec, 3.85, 5.15);
        const qiyamSettle = smoothStep(localSec, 4.95, 5.65);
        const kneelLower = smoothStep(localSec, 5.75, 6.55);
        const sujoodLower = smoothStep(localSec, 6.55, 7.35);

        // True 1/z hyperbolic 2.5D depth walk (`computeDepthWalk`) stepping softly toward the Mihrab!
        const depthWalk = computeDepthWalk({
          localSec,
          startSec: 3.9,
          endSec: 5.1,
          fromX: 656,
          toX: 536,
          fromGroundY: floorY,
          toGroundY: floorY - 40,
          fromScale: 2.0,
          toScale: 1.82,
          direction: 'away',
          stepsPerSec: 1.85,
          projection: 'perspective',
        });

        // Stage A: Self-accountability standing pose before the brass balance scale
        const weighPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 8 + weighSelf * 6,
          spineCurve: 8 + weighSelf * 4,
          headTilt: 14 + weighSelf * 10,
          rShoulder: 36,
          rElbow: 112,
          lShoulder: 38 + weighSelf * 14,
          lElbow: 52,
          rHandGesture: 'heartRest',
          lHandGesture: 'chinReflect',
        };
        const qiyamHumilityPose: V3Pose = {
          ...V3_POSES.qiyamPrayer,
          torsoLean: 6,
          spineCurve: 6,
          headTilt: 18,
        };
        const humbleKneelPose: V3Pose = {
          ...V3_POSES.humbleDuaKneel,
          torsoLean: 18,
          spineCurve: 14,
          headTilt: 24,
          rHandGesture: 'duaCup',
          lHandGesture: 'duaCup',
        };
        const sujoodPose: V3Pose = {
          ...V3_POSES.prostrationSujood,
        };

        const pA = lerpV3Pose(weighPose, qiyamHumilityPose, qiyamSettle);
        const pB = lerpV3Pose(pA, humbleKneelPose, kneelLower);
        const pC = lerpV3Pose(pB, sujoodPose, sujoodLower);

        const selfAccuseShake = computeHeadShake(localSec, 1.55, {
          durationSec: 1.1,
          intensity: 0.65,
        });
        const deepSigh = computeBreathSigh(localSec, 5.4, {
          durationSec: 1.8,
          strength: 0.85,
        });
        const heroPose = applyMicroActing(applyMicroActing(pC, selfAccuseShake), deepSigh);

        // Character emotion arc: humble self-doubt -> sincere weeping -> serene awe of servitude!
        const heroEmotion: CharacterEmotionKind =
          qiyamSettle > 0.35 ? 'awe' : tearDropProgress > 0.15 ? 'weeping' : 'doubt';
        const heroEmotionInt =
          sujoodLower > 0.55
            ? 0.62 * (1 - smoothStep(localSec, 7.35, 7.85) * 0.5) // fades softly as Outro enters
            : qiyamSettle > 0.35
              ? 0.84
              : 0.72;

        // Balance scale tilts visibly as the righteous man accuses himself (`+16°` -> settles on tear),
        // then fades completely out (`0`) as he enters the Mihrab so the prostration frame stays 100% pure!
        const scaleTiltDeg = -6 + weighSelf * 22 - smoothStep(localSec, 3.2, 4.1) * 14;
        const scaleOpacity = 1 - smoothStep(localSec, 4.15, 5.15);

        // Camera grammar: mediumHero on scale & self-accountability -> calm wide Mihrab on servitude!
        const shotTransition = transitionBetweenShots({
          localSec,
          startSec: 4.1,
          endSec: 5.9,
          from: {
            ...SHOT_PRESETS.mediumHero,
            zoom: 1.12,
            panX: 12,
            panY: -44,
          },
          to: {
            zoom: 1.03,
            panX: 0,
            panY: -18,
          },
        }).camera;
        const punchServitude = computeQuickPunchIn(localSec, {
          atSec: 6.85, // global 21.65s climax on "العبودية والانكسار"
          zoomBoost: 0.045,
          panX: 0,
          panY: 8,
          attackSec: 0.24,
          holdSec: 0.65,
          releaseSec: 0.9,
          vignetteBoost: 0.08,
          microShakePx: 0.4,
        });

        const skylightOpen = 0.38 + smoothStep(localSec, 4.2, 6.8) * 0.62;
        const useBackAngle = depthWalkActive > 0.12 && qiyamSettle < 0.78;

        return {
          camera: {
            zoom: (shotTransition.zoom ?? 1.03) + punchServitude.zoomDelta,
            panX: (shotTransition.panX ?? 0) + punchServitude.panXDelta,
            panY: (shotTransition.panY ?? 0) + punchServitude.panYDelta,
            shakeX: punchServitude.shakeX,
            shakeY: punchServitude.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: punchServitude.vignetteBoost,
          moodTint:
            sujoodLower > 0.1
              ? `rgba(248, 224, 166, ${(sujoodLower * 0.08).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MihrabSanctuaryFarSky timeSec={localSec} dawnLift={skylightOpen} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MihrabSanctuaryStage
                floorY={floorY}
                timeSec={localSec}
                humilityGlow={skylightOpen}
              />

              {/* Serene Fajr skylight beam descending into the Mihrab */}
              <ArchitecturalSkylightShaft
                x={540}
                topY={0}
                floorY={floorY - 12}
                topWidth={175}
                bottomWidth={470}
                openProgress={skylightOpen}
                lightColor="#FFF0C4"
                rms={rms}
                timeSec={localSec}
              />

              {/* Grounded Prayer Mat facing RTL (`facing = -1`) inside the Mihrab light pool */}
              <PrayerMatSanctuary
                x={526}
                groundY={depthWalk.groundY + 6}
                scale={0.96}
                glow={0.58 + sujoodLower * 0.36}
                color="#1F4B43"
                facing={-1}
              />

              {/* TANGIBLE PARABLE: Grounded carved plinth + Antique Brass Balance Scale sitting flush on plinth top! */}
              {scaleOpacity > 0.01 && (
                <g opacity={scaleOpacity}>
                  <ScaleStonePlinth cx={364} floorY={floorY} height={116} />
                  <LivingBalanceScales
                    x={364}
                    y={floorY - 116 - 122 * 1.02}
                    scale={1.02}
                    tiltDeg={scaleTiltDeg}
                    lightPan={tearDropProgress > 0.6 ? 'both' : 'right'}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Delicate sincere tear falling from the bowed righteous man onto the luminous balance pan */}
              {localSec >= 2.3 && localSec <= 4.15 && (
                <LivingTearDrop
                  x={468}
                  y={1095 + tearDropProgress * 118}
                  scale={0.35}
                  splashProgress={smoothStep(localSec, 3.35, 4.05)}
                  tint="#D6EEFF"
                  timeSec={localSec}
                />
              )}

              {/* RIGHTEOUS HERO: Weighing himself -> walking deeper in 2.5D -> humble qiyam -> sujood! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...ARBAB_PALETTES.humbleHero}
                pose={heroPose}
                x={depthWalk.x}
                y={0}
                groundY={depthWalk.groundY}
                scale={depthWalk.scale}
                facing={-1}
                viewAngle={useBackAngle ? 'back' : 'side'}
                depthWalkPhase={depthWalk.depthWalkPhase}
                depthWalkBlend={depthWalk.depthWalkBlend}
                depthHaze={depthWalk.depthHaze * 0.45}
                depthHazeColor="#16353B"
                moodPreset="awe"
                gazeBounceColor="#FFE9B3"
                gazeBounceIntensity={0.48}
                innerHeartGlow={0.34 + sujoodLower * 0.42}
                emotion={heroEmotion}
                emotionIntensity={heroEmotionInt}
                lightSide="top"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#091114" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ArchitecturalForegroundPiers tone="fajr" />
            </svg>
          ),
        };
      }}
    />
  );
};
