import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeQuickPunchIn,
  computeStartleRecoil,
  computeWalkLocomotion,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  COMEDY_PALETTES,
  SABEEL_ARBAA_MAHABIS_CONFIG,
  V10_THOBE_STYLE,
  getArbaaMahabisRmsAtTime,
} from '../config';
import { ComicPunchlineBanner } from '../components/ComicPunchlineBanner';
import {
  ComicForegroundPiers,
  SalonStage,
  SalonToSpaceFarSky,
} from '../components/SceneBackdrops';
import {
  AstronautHelmetBubble,
  GroomBouquet,
  PlushSalonArmchair,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 9.90s · 297f):
 *  - 0.00s–5.27s: «يعني تخيل كده شاب يروح يتجوّز.. ويخطب..»
 *  - 5.27s–9.90s: «تلاقي الأب قاعد كده في البيت كأنه مش معانا في الكوكب اللي إحنا فيه ده»
 */
export const Scene01OutOfThisPlanetSalon: React.FC = () => {
  const sceneStartSec =
    SABEEL_ARBAA_MAHABIS_CONFIG.starts.s1 / SABEEL_ARBAA_MAHABIS_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={sceneStartSec}
      getRms={getArbaaMahabisRmsAtTime}
      moodPreset="comedic"
      particleCount={24}
      foregroundDustCount={6}
      particleSpeed={0.65}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1492;

        // Beat A (0..5.27s): Cheerful groom enters RTL with bouquet & ring excitement
        // Beat B (5.27..9.90s): Father literally floats up into Outer Space with Astronaut Helmet!
        const spaceLaunch = smoothStep(localSec, 5.25, 6.65);
        const spaceFloatY =
          spaceLaunch * 275 + Math.sin(localSec * 2.6) * 20 * spaceLaunch;
        const spaceTiltDeg = Math.sin(localSec * 1.9) * 8 * spaceLaunch;

        // Groom walks in immediately from Frame 0 (`startSec = -0.35`, RTL right -> left)
        const groomWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 2.35,
          fromX: 830,
          toX: 678,
          scale: 1.92,
          bobPercent: 0.04,
          restPose: V3_POSES.givingCharity,
        });

        const groomHopefulPose: V3Pose = {
          ...V3_POSES.givingCharity,
          torsoLean: 6,
          headTilt: 4,
          rShoulder: 54,
          rElbow: 52,
          lShoulder: 36,
          lElbow: 74,
          rHandGesture: 'gripProp',
          lHandGesture: 'heartRest',
        };
        const groomLookSpacePose: V3Pose = {
          ...V3_POSES.aweLookUp,
          torsoLean: -10,
          spineCurve: -6,
          headTilt: -30,
          rShoulder: 34,
          rElbow: 78,
          lShoulder: 46,
          lElbow: 58,
          rHandGesture: 'gripProp',
          lHandGesture: 'openSpread',
        };

        const gBase =
          localSec < 2.35
            ? groomWalk.pose
            : lerpV3Pose(groomHopefulPose, groomLookSpacePose, smoothStep(localSec, 5.45, 6.45));
        const gNod = computeHeadNod(localSec, 2.75, { durationSec: 0.85, depthDeg: 11 });
        const gRecoil = computeStartleRecoil(localSec, 5.65, 1, {
          durationSec: 0.72,
          strength: 0.75,
        });
        const groomPose = applyMicroActing(applyMicroActing(gBase, gNod), gRecoil);

        const groomEmotion: CharacterEmotionKind =
          spaceLaunch > 0.45 ? 'surprise' : localSec > 3.8 ? 'doubt' : 'joy';
        const groomEmotionInt = spaceLaunch > 0.45 ? 0.88 : 0.76;

        // Father seated stiffly & aloofly on velvet armchair -> floats serenely in Zero-G!
        const fatherPose: V3Pose = {
          ...V3_POSES.seatedChair,
          pelvisDrop: 42,
          torsoLean: -8 - spaceLaunch * 6,
          headTilt: -6 + Math.sin(localSec * 2.2) * 4,
          rShoulder: 28,
          rElbow: 102,
          lShoulder: 22,
          lElbow: 96,
          rHandGesture: 'chinReflect',
          lHandGesture: 'relaxed',
        };
        const fatherCenterX = 342;
        const fatherGroundY = floorY - 36 - spaceFloatY;

        // Bouquet tracks the groom's hand!
        const bouquetX = groomWalk.x - 86 + spaceLaunch * 18;
        const bouquetY = 1175 - groomWalk.bobOffsetPx + spaceLaunch * 42;

        // Dynamic comedic camera punches synced to exact voice peaks (4.73s & 7.57s!)
        const punchPropose = computeQuickPunchIn(localSec, {
          atSec: 4.72,
          zoomBoost: 0.055,
          panX: 16,
          panY: -12,
          attackSec: 0.14,
          holdSec: 0.35,
          releaseSec: 0.65,
          vignetteBoost: 0.1,
          microShakePx: 1.2,
        });
        const punchPlanet = computeQuickPunchIn(localSec, {
          atSec: 7.52,
          zoomBoost: 0.08,
          panX: 28,
          panY: 36,
          attackSec: 0.14,
          holdSec: 0.55,
          releaseSec: 0.85,
          vignetteBoost: 0.16,
          microShakePx: 2.2,
        });

        return {
          camera: {
            zoom: 1.02 + spaceLaunch * 0.06 + punchPropose.zoomDelta + punchPlanet.zoomDelta,
            panX: -6 + spaceLaunch * 18 + punchPropose.panXDelta + punchPlanet.panXDelta,
            panY: -22 + spaceLaunch * 42 + punchPropose.panYDelta + punchPlanet.panYDelta,
            shakeX: punchPropose.shakeX + punchPlanet.shakeX,
            shakeY: punchPropose.shakeY + punchPlanet.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchPropose.vignetteBoost, punchPlanet.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SalonToSpaceFarSky timeSec={localSec} spaceProgress={spaceLaunch} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SalonStage floorY={floorY} spaceProgress={spaceLaunch} />

              {/* Plush Velvet Armchair levitating smoothly up into Space! */}
              <PlushSalonArmchair
                cx={fatherCenterX}
                floorY={floorY}
                liftY={spaceFloatY}
                tiltDeg={spaceTiltDeg}
              />

              {/* FATHER-IN-LAW sitting like royalty on the levitating armchair! */}
              <g transform={`rotate(${spaceTiltDeg} ${fatherCenterX} ${fatherGroundY - 120})`}>
                <SculptedSilhouette
                  {...V10_THOBE_STYLE}
                  {...COMEDY_PALETTES.father}
                  pose={fatherPose}
                  x={fatherCenterX}
                  y={0}
                  groundY={fatherGroundY}
                  scale={1.84}
                  facing={1}
                  moodPreset="comedic"
                  gazeBounceColor={spaceLaunch > 0.3 ? '#8CE0FF' : '#FFE4A6'}
                  gazeBounceIntensity={0.42}
                  emotion={spaceLaunch > 0.4 ? 'serenity' : 'doubt'}
                  emotionIntensity={0.64}
                  lightSide="right"
                  timeSec={localSec}
                />
                {/* Astronaut Glass Space Helmet centered cleanly over the Father's head in Space! */}
                <AstronautHelmetBubble
                  cx={fatherCenterX - 38}
                  cy={fatherGroundY - 348}
                  scale={0.85 + spaceLaunch * 0.2}
                  opacity={smoothStep(localSec, 5.55, 6.2)}
                />
              </g>

              {/* HOPEFUL GROOM walking in RTL with flowers -> looking way UP in shock! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...COMEDY_PALETTES.groom}
                pose={groomPose}
                x={groomWalk.x + (gRecoil.xOffsetPx ?? 0)}
                y={-groomWalk.bobOffsetPx}
                groundY={floorY}
                scale={1.92}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor={spaceLaunch > 0.4 ? '#9EE4FF' : '#FFE6A8'}
                gazeBounceIntensity={0.44}
                emotion={groomEmotion}
                emotionIntensity={groomEmotionInt}
                lightSide="left"
                timeSec={localSec}
              />

              {/* Groom's bright engagement flower bouquet */}
              <GroomBouquet
                x={bouquetX}
                y={bouquetY}
                rotateDeg={-16 + spaceLaunch * 32}
                scale={1.08}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#120C0A" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ComicForegroundPiers color="#130E0D" />
            </svg>
          ),
          overlay: (
            <>
              <ComicPunchlineBanner
                text="رايح يتجوّز ويخطب!"
                subText="تخيّل كده.."
                enterSec={0.85}
                exitSec={5.05}
                topPx={246}
                tiltDeg={-2.2}
                tone="gold"
                fontSize={58}
              />
              <ComicPunchlineBanner
                text="مش معانا في الكوكب!"
                subText="الأب في عالم تاني"
                enterSec={6.15}
                exitSec={9.45}
                topPx={246}
                tiltDeg={2.4}
                tone="aqua"
                fontSize={62}
              />
            </>
          ),
        };
      }}
    />
  );
};
