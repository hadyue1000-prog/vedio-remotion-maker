import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeGravityDrop,
  computeHeadNod,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_UQDAT_ALHABL_CONFIG,
  UQDAT_PALETTES,
  V10_THOBE_STYLE,
  getSabeelUqdatAlhablRmsAtTime,
} from '../config';
import {
  ForegroundFramingPiers,
  WarmSalonFarSky,
  WarmSalonStage,
} from '../components/SceneBackdrops';
import {
  CharacterEmotionAura,
  ComedicPressureGauge,
  ModestWifeSilhouette,
  SubtleBottomGroundingFade,
  TeaCupAndSugarCubes,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 7 (44.83s – 54.47s · 289f):
 * «يعني لو زهّقتك.. ما أنا بقولك هيبقى فيه ضغط وسكر ده بيجوا منين؟ ما هو من كده! تفضل: والله العظيم.. حاضر.. آه.. يعني ربنا يكون في عونكم في الحقيقة.»
 *
 * Comedic Salon Return — Blood Pressure Gauge, Gravity-Dropped Sugar Cubes & Affectionate Resolution:
 *  - Husband sits slumped on the harmonious sage-teal velvet sofa; Brass Pressure Gauge spikes from emerald -> coral-red steam (`1.8s–5.5s`)
 *  - Two white sugar cubes drop via `computeGravityDrop` into steaming teacup (`2.65s`, `3.15s`) with amber splash beads!
 *  - Husband meekly surrenders ("والله العظيم حاضر آه", `4.75s`) with weary sigh & dizzy stress rings while Wife beams with joyful hearts,
 *    then walks softly closer to comfort his shoulder (`6.9s` "ربنا يكون في عونكم") showing warm love beneath the comedy!
 */
export const Scene07PressureAndSugar: React.FC = () => {
  const sceneStartSec = SABEEL_UQDAT_ALHABL_CONFIG.starts.s7 / SABEEL_UQDAT_ALHABL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={7}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelUqdatAlhablRmsAtTime}
      moodPreset="comedic"
      particleCount={24}
      foregroundDustCount={6}
      particleSpeed={0.74}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const husbandScale = 2.02;
        const wifeScale = 1.88;

        // 1. Beat Progression synced directly to `sermon.wav` (`localSec = globalSec - 44.83`)
        const pressureRise = smoothStep(localSec, 1.45, 2.55); // 46.3s–47.4s ("ضغط!")
        const surrenderBeat = smoothStep(localSec, 4.55, 5.15); // 49.4s–50.0s ("والله العظيم حاضر آه")
        const comfortBeat = smoothStep(localSec, 6.85, 7.65); // 51.7s–52.5s ("ربنا يكون في عونكم")
        const pressureValue =
          0.18 +
          pressureRise * 0.78 -
          surrenderBeat * 0.22 -
          comfortBeat * 0.42;

        // 2. Gravity-Dropped Sugar Cubes into the Coffee-Table Teacup ("وسكر!", ~2.65s & ~3.12s)
        const cupX = 556;
        const cupTopY = floorY - 94 - 22;
        const cube1 = computeGravityDrop({
          localSec,
          startSec: 2.58,
          durationSec: 0.44,
          x: cupX - 6,
          driftX: 3,
          startY: floorY - 410,
          groundY: cupTopY,
          bounces: 0,
          initialRotationDeg: -22,
          restRotationDeg: 18,
        });
        const cube2 = computeGravityDrop({
          localSec,
          startSec: 3.04,
          durationSec: 0.44,
          x: cupX + 8,
          driftX: -4,
          startY: floorY - 430,
          groundY: cupTopY,
          bounces: 0,
          initialRotationDeg: 28,
          restRotationDeg: -15,
        });

        const cubeSplash1 = cube1.hasImpacted ? smoothStep(localSec, cube1.impactSec, cube1.impactSec + 0.48) : 0;
        const cubeSplash2 = cube2.hasImpacted ? smoothStep(localSec, cube2.impactSec, cube2.impactSec + 0.48) : 0;
        const sugarCubes = [
          {
            x: cube1.x,
            y: cube1.y,
            rot: cube1.rotationDeg,
            opacity: cube1.isActive ? (cube1.hasImpacted ? 1 - smoothStep(localSec, cube1.impactSec, cube1.impactSec + 0.14) : 1) : 0,
            splash: cubeSplash1,
          },
          {
            x: cube2.x,
            y: cube2.y,
            rot: cube2.rotationDeg,
            opacity: cube2.isActive ? (cube2.hasImpacted ? 1 - smoothStep(localSec, cube2.impactSec, cube2.impactSec + 0.14) : 1) : 0,
            splash: cubeSplash2,
          },
        ];

        // 3. Husband Seated Poses on Sage-Teal Velvet Sofa (`x = 376`, `facing = 1`)
        const husbSlumpPose: V3Pose = {
          ...V3_POSES.seatedChair,
          torsoLean: -4,
          spineCurve: 10,
          headTilt: 16,
          lShoulder: 18,
          lElbow: 56,
          rShoulder: 22,
          rElbow: 58,
          lHandGesture: 'relaxed',
          rHandGesture: 'relaxed',
        };
        const husbSurrenderPose: V3Pose = {
          ...V3_POSES.seatedChair,
          torsoLean: 8,
          spineCurve: 8,
          headTilt: 18,
          lShoulder: 46,
          lElbow: 74,
          rShoulder: 54,
          rElbow: 76,
          lHandGesture: 'openSpread',
          rHandGesture: 'openSpread',
        };
        const husbExhaustedPose: V3Pose = {
          ...V3_POSES.headInHands,
          torsoLean: 30,
          spineCurve: 16,
          headTilt: 24,
        };

        const hp1 = lerpV3Pose(husbSlumpPose, husbSurrenderPose, surrenderBeat);
        const husbBase = lerpV3Pose(hp1, husbExhaustedPose, comfortBeat);
        const husbNod = computeHeadNod(localSec, 4.85, { count: 3, durationSec: 1.4, depthDeg: 14 });
        const husbSigh = computeBreathSigh(localSec, 6.2, { durationSec: 1.5, strength: 1.1 });
        const husbPose = applyMicroActing(husbBase, husbNod, husbSigh);

        // 4. Wife Poses: Animated teasing chatter -> triumphant joyful smile -> walking gently to comfort his shoulder!
        const wifeWalkComfort = computeWalkLocomotion({
          localSec,
          startSec: 6.45,
          endSec: 7.7,
          fromX: 726,
          toX: 548,
          scale: wifeScale,
          bobPercent: 0.032,
          restPose: V3_POSES.comfortHandOnShoulder,
        });
        const wifeChatterPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 12,
          headTilt: -6 + Math.sin(localSec * 7.5) * 4,
          lShoulder: 34 + Math.sin(localSec * 9.5) * 8,
          lElbow: 76,
          rShoulder: 68 + Math.cos(localSec * 10.5) * 11,
          rElbow: 54,
          lHandGesture: 'openSpread',
          rHandGesture: 'indexPoint',
        };
        const wifeTriumphPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: -2,
          headTilt: -9,
          lShoulder: 22,
          lElbow: 64,
          rShoulder: 36,
          rElbow: 108,
          lHandGesture: 'openSpread',
          rHandGesture: 'heartRest',
        };
        const wifeComfortPose: V3Pose = {
          ...V3_POSES.comfortHandOnShoulder,
          torsoLean: 16,
          headTilt: 10,
          rShoulder: 76,
          rElbow: 24,
          rHandGesture: 'heartRest',
        };

        const wp1 = lerpV3Pose(wifeChatterPose, wifeTriumphPose, surrenderBeat);
        const wifePose =
          localSec < 6.45
            ? wp1
            : lerpV3Pose(wifeWalkComfort.pose, wifeComfortPose, smoothStep(localSec, 7.35, 8.05));
        const wifeX = localSec < 6.45 ? 726 : wifeWalkComfort.x;

        // 5. Camera Choreography with Beat Punch-Ins on Pressure Spike & Surrender!
        const gaugePunch = computeQuickPunchIn(localSec, {
          atSec: 1.95,
          zoomBoost: 0.09,
          panX: 34,
          panY: -22,
          attackSec: 0.16,
          holdSec: 0.55,
          releaseSec: 1.0,
          vignetteBoost: 0.16,
          microShakePx: 3.4,
        });
        const surrenderPunch = computeQuickPunchIn(localSec, {
          atSec: 4.88,
          zoomBoost: 0.08,
          panX: 16,
          panY: -24,
          attackSec: 0.16,
          holdSec: 0.55,
          releaseSec: 1.1,
          vignetteBoost: 0.14,
          microShakePx: 2.0,
        });

        const baseZoom = 1.12 + smoothStep(localSec, 0.0, 7.2) * 0.08;
        const gaugeAppear = smoothStep(localSec, 1.1, 1.65) * (1 - smoothStep(localSec, 7.2, 8.1));

        return {
          camera: {
            zoom: baseZoom + gaugePunch.zoomDelta + surrenderPunch.zoomDelta,
            panX: 6 + gaugePunch.panXDelta + surrenderPunch.panXDelta,
            panY: -98 - smoothStep(localSec, 0.0, 7.2) * 26 + gaugePunch.panYDelta + surrenderPunch.panYDelta,
            shakeX: gaugePunch.shakeX + surrenderPunch.shakeX,
            shakeY: gaugePunch.shakeY + surrenderPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(gaugePunch.vignetteBoost, surrenderPunch.vignetteBoost),
          contrastBoost: 0.03 + pressureRise * 0.03,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <WarmSalonFarSky timeSec={localSec + 44.8} angerHeat={pressureRise * 0.25 * (1 - comfortBeat)} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <WarmSalonStage
                floorY={floorY}
                timeSec={localSec + 44.8}
                showCoffeeTable={true}
                showSofa={true}
                joyGlow={comfortBeat * 0.85 + surrenderBeat * 0.35}
              />

              {/* Arabic Teacup on Coffee Table + Falling Sugar Cubes ("وسكر!") */}
              <TeaCupAndSugarCubes
                x={cupX}
                y={floorY - 94}
                scale={0.88}
                timeSec={localSec}
                cubes={sugarCubes}
              />

              {/* Husband slumped on Cozy Sage-Teal Sofa */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={UQDAT_PALETTES.husband.thobePreset}
                hairColor={UQDAT_PALETTES.husband.hairColor}
                moodPreset="comedic"
                pose={husbPose}
                x={376}
                y={floorY}
                groundY={floorY}
                scale={husbandScale}
                facing={1}
                lightSide="top"
                gazeBounceColor={pressureValue > 0.7 ? '#FF7B66' : '#FFE4A8'}
                gazeBounceIntensity={0.34 + pressureRise * 0.25}
                tremor={pressureValue > 0.72 ? (pressureValue - 0.72) * 2.1 : 0}
                timeSec={localSec + 44.8}
              />

              {/* Wife teasing playfully -> beaming triumph -> gently comforting his shoulder */}
              <ModestWifeSilhouette
                pose={wifePose}
                x={wifeX}
                y={floorY - wifeWalkComfort.bobOffsetPx}
                groundY={floorY}
                scale={wifeScale}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor="#FFE4A6"
                gazeBounceIntensity={0.36 + comfortBeat * 0.2}
                innerHeartGlow={surrenderBeat * 0.55 + comfortBeat * 0.45}
                timeSec={localSec + 44.8}
              />

              {/* Sculptural Brass Blood-Pressure Gauge hovering clearly inside safe zone (`x = 348, y = 925`) */}
              <ComedicPressureGauge
                x={348}
                y={925}
                scale={0.96}
                pressure={pressureValue}
                timeSec={localSec}
                opacity={gaugeAppear}
              />

              {/* Expressive Emotion Auras lifted cleanly ABOVE head crowns (zero face/hijab overlap!) */}
              <CharacterEmotionAura
                x={386}
                y={floorY - 404}
                emotion="stress"
                intensity={smoothStep(localSec, 2.2, 3.0) * (1 - comfortBeat * 0.35)}
                timeSec={localSec}
                scale={0.92}
              />
              <CharacterEmotionAura
                x={wifeX - 24}
                y={floorY - 492}
                emotion="doubt"
                intensity={(1 - surrenderBeat) * 0.88}
                timeSec={localSec}
                scale={0.92}
              />
              <CharacterEmotionAura
                x={wifeX - 10}
                y={floorY - 504}
                emotion="joy"
                intensity={surrenderBeat * 0.78 + comfortBeat * 0.22}
                timeSec={localSec}
                scale={0.96}
              />

              <SubtleBottomGroundingFade floorY={floorY + 14} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ForegroundFramingPiers color="#160E09" trimColor="#9E724E" opacity={0.76} />
            </svg>
          ),
        };
      }}
    />
  );
};
