import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeDepthWalk,
  computeHeadNod,
  computeQuickPunchIn,
  computeStartleRecoil,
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
  MosqueRiwaqFarSky,
  MosqueRiwaqStage,
} from '../components/SceneBackdrops';
import {
  CharacterEmotionAura,
  ComedicPressureGauge,
  ParachuteImportCrate,
  SculptedRopeKnot,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 8 (54.00s – 67.33s · 400f):
 * «وأنا بقول كده برضه للشباب الصفوف الأولى دي اللي مش متجوزين عشان تبقى عامل حسابك من دلوقتي:
 *   يا إما تجيب الضغط دلوقتي، يا إما إيه.. تستورده يعني! بحيث إنك أنت تبقى داخل بيه متمرس.»
 *
 * Comedic Front-Row Bachelors Finale + 2.5D Perspective Depth Walk + Clean Upper Outro Vault:
 *  - 0.00s–3.50s: Center bachelor strides forward in true 2.5D `computeDepthWalk` (`viewAngle="front"`)
 *    joining his two carefree bachelor friends (harmonious `ivory`, `sand`, `slate` thobes) in the sunlit mosque riwaq!
 *  - 3.55s–5.90s: All 3 listen attentively (`chinReflect` / `dialogueListen`) as the Sheikh warns them.
 *  - 5.95s–7.20s: Brass Pressure Gauge pops RIGHT ("تجيب الضغط دلوقتي!") -> bachelors glance right startled!
 *  - 7.20s–9.65s: Wooden Import Crate floats down on swaying linen parachute LEFT ("تستورده يعني!") ->
 *    all 3 recoil in hilarious synchronized shock (`startledRecoil` + `surprise` rays)!
 *  - 9.65s–13.33s: Center hero straightens with comedic brave resolve ("داخل بيه متمرس") with a glowing miniature
 *    Golden Knot over his heart, while the calm twilight-gold upper arch (`y = 24%..44%`) opens cleanly for
 *    `<SnappyStingOutro mode="luminous-float" anchorYPercent={34} />`!
 */
export const Scene08FrontRowBachelors: React.FC = () => {
  const sceneStartSec = SABEEL_UQDAT_ALHABL_CONFIG.starts.s8 / SABEEL_UQDAT_ALHABL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={8}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelUqdatAlhablRmsAtTime}
      moodPreset="comedic"
      particleColor="#FFE8B2"
      particleSecondary="#6C9EA6"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.62}
      filmGrainOpacity={0.046}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1528;

        // 1. Center Bachelor True 2.5D Depth Walk (`computeDepthWalk` toward camera into Front Row!)
        const depthWalk = computeDepthWalk({
          localSec,
          startSec: -0.25,
          endSec: 2.35,
          fromX: 540,
          toX: 540,
          fromGroundY: 1418,
          toGroundY: floorY,
          fromScale: 1.5,
          toScale: 1.94,
          direction: 'toward',
          stepsPerSec: 2.25,
          restPose: V3_POSES.frontStanding,
        });

        // 2. Comedic Beat Curves (`localSec = globalSec - 54.00`)
        const listenAttentive = smoothStep(localSec, 3.35, 4.1); // 57.35s ("عشان تبقى عامل حسابك")
        const gaugePopRight =
          smoothStep(localSec, 5.85, 6.28) * (1 - smoothStep(localSec, 9.75, 10.4)); // 59.85s ("تجيب الضغط دلوقتي")
        const crateDropLeft = smoothStep(localSec, 7.05, 8.55); // 61.05s ("تستورده يعني!")
        const crateVisible =
          smoothStep(localSec, 6.9, 7.35) * (1 - smoothStep(localSec, 9.9, 10.55));
        const veteranResolve = smoothStep(localSec, 9.55, 10.45); // 63.55s ("داخل بيه متمرس")
        const outroSerenity = smoothStep(localSec, 11.4, 12.6);

        // Parachute crate gentle swinging descent on left (`x = 306`, inside safe zone `x >= 176`!)
        const crateY = 580 + crateDropLeft * 448;
        const crateSwayDeg = Math.sin(localSec * 4.4) * (1 - crateDropLeft * 0.65) * 9.5;
        const chuteOpen = 1 - smoothStep(localSec, 8.75, 9.45) * 0.55;

        // 3. Synchronized Comedic Head Glances & Recoils across all 3 Front-Row Bachelors!
        // Look RIGHT when gauge pops (`6.0s–7.1s`), snap LEFT when parachute crate descends (`7.2s–9.5s`), then straight ahead (`9.6s+`)
        const lookRightAmt =
          smoothStep(localSec, 5.95, 6.22) * (1 - smoothStep(localSec, 7.05, 7.32));
        const lookLeftAmt =
          smoothStep(localSec, 7.12, 7.42) * (1 - smoothStep(localSec, 9.45, 9.95));
        const sharedYaw = lookRightAmt * 0.9 - lookLeftAmt * 0.92;

        const recoilGauge = computeStartleRecoil(localSec, 6.02, -1, {
          durationSec: 0.72,
          strength: 0.85,
        });
        const recoilCrate = computeStartleRecoil(localSec, 7.22, 1, {
          durationSec: 0.95,
          strength: 1.15,
        });

        // Center Bachelor (`viewAngle="front"` -> heroic veteran resolve!)
        const centerListenPose: V3Pose = {
          ...V3_POSES.frontStanding,
          headTilt: 5,
          rShoulder: 46,
          rElbow: 108,
          rHandGesture: 'chinReflect',
        };
        const centerShockPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -4,
          lShoulder: 52,
          lElbow: 86,
          rShoulder: 52,
          rElbow: 86,
          lHandGesture: 'palmStop',
          rHandGesture: 'palmStop',
        };
        const centerBravePose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -2,
          headTilt: -6,
          lShoulder: 16,
          lElbow: 46,
          rShoulder: 36,
          rElbow: 108,
          lHandGesture: 'openSpread',
          rHandGesture: 'heartRest',
        };

        const shockAmt = Math.max(lookRightAmt, lookLeftAmt);
        const cp1 = lerpV3Pose(depthWalk.pose, centerListenPose, listenAttentive);
        const cp2 = lerpV3Pose(cp1, centerShockPose, shockAmt * 0.85);
        const centerBase = lerpV3Pose(cp2, centerBravePose, veteranResolve);
        const centerNod = computeHeadNod(localSec, 9.85, { count: 2, durationSec: 0.85, depthDeg: 11 });
        const centerPose = applyMicroActing(
          { ...centerBase, headYaw: sharedYaw },
          recoilGauge,
          recoilCrate,
          centerNod
        );

        // Right Bachelor (`sand` thobe, `x = 768`, `facing = -1`)
        const sideCheerfulPose: V3Pose = {
          ...V3_POSES.handsBehindBackWalk,
          torsoLean: 2,
          headTilt: -4,
        };
        const sideThinkPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: 8,
          headTilt: 4,
          rShoulder: 44,
          rElbow: 108,
          rHandGesture: 'chinReflect',
        };
        const sideShockPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -10,
          lHandGesture: 'palmStop',
          rHandGesture: 'palmStop',
        };
        const sideApprovePose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 2,
          headTilt: -4,
        };

        const rp1 = lerpV3Pose(sideCheerfulPose, sideThinkPose, listenAttentive);
        const rp2 = lerpV3Pose(rp1, sideShockPose, shockAmt * 0.9);
        const rightBase = lerpV3Pose(rp2, sideApprovePose, veteranResolve);
        const rightPose = applyMicroActing(
          { ...rightBase, headYaw: sharedYaw * 0.85 },
          recoilGauge,
          recoilCrate
        );

        // Left Bachelor (`slate` thobe, `x = 312`, `facing = 1`)
        const leftBase = lerpV3Pose(
          lerpV3Pose(
            lerpV3Pose(V3_POSES.idle, sideThinkPose, listenAttentive),
            sideShockPose,
            shockAmt * 0.9
          ),
          sideApprovePose,
          veteranResolve
        );
        const leftPose = applyMicroActing(
          { ...leftBase, headYaw: sharedYaw * 0.85 },
          recoilGauge,
          recoilCrate
        );

        // 4. Camera Choreography: Wide Establish -> Gentle Medium Push -> Comedic Punch-Ins -> Calm Pullback for Outro!
        const pushMid = smoothStep(localSec, 2.2, 5.6) * (1 - smoothStep(localSec, 10.2, 12.2));
        const gaugePunch = computeQuickPunchIn(localSec, {
          atSec: 6.02,
          zoomBoost: 0.05,
          panX: -18,
          panY: -14,
          attackSec: 0.14,
          holdSec: 0.48,
          releaseSec: 0.85,
          vignetteBoost: 0.14,
          microShakePx: 2.8,
        });
        const cratePunch = computeQuickPunchIn(localSec, {
          atSec: 7.25,
          zoomBoost: 0.06,
          panX: 18,
          panY: -14,
          attackSec: 0.14,
          holdSec: 0.55,
          releaseSec: 0.95,
          vignetteBoost: 0.16,
          microShakePx: 3.2,
        });

        const baseZoom = 1.02 + pushMid * 0.08;
        const basePanY = -10 - pushMid * 54;

        return {
          camera: {
            zoom: baseZoom + gaugePunch.zoomDelta + cratePunch.zoomDelta,
            panX: gaugePunch.panXDelta + cratePunch.panXDelta,
            panY: basePanY + gaugePunch.panYDelta + cratePunch.panYDelta,
            shakeX: gaugePunch.shakeX + cratePunch.shakeX,
            shakeY: gaugePunch.shakeY + cratePunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(gaugePunch.vignetteBoost, cratePunch.vignetteBoost),
          contrastBoost: 0.02 + veteranResolve * 0.03,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MosqueRiwaqFarSky timeSec={localSec} serenityBoost={veteranResolve * 0.6 + outroSerenity * 0.4} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MosqueRiwaqStage floorY={floorY} />

              {/* Left Front-Row Bachelor (`slate` thobe, comfortably inside safe band even during recoil!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset="slate"
                moodPreset="comedic"
                viewAngle="threeQuarter"
                pose={leftPose}
                x={354}
                y={floorY}
                groundY={floorY}
                scale={1.76}
                facing={1}
                lightSide="top"
                gazeBounceColor="#FFE5A8"
                gazeBounceIntensity={0.3}
                timeSec={localSec + 0.5}
              />

              {/* Right Front-Row Bachelor (`sand` thobe, comfortably inside safe band even during recoil!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset="sand"
                moodPreset="comedic"
                viewAngle="threeQuarter"
                pose={rightPose}
                x={726}
                y={floorY}
                groundY={floorY}
                scale={1.76}
                facing={-1}
                lightSide="top"
                gazeBounceColor="#FFE5A8"
                gazeBounceIntensity={0.3}
                timeSec={localSec + 1.1}
              />

              {/* Center Hero Front-Row Bachelor (`ivory` thobe — true 2.5D depth walk `computeDepthWalk`!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={UQDAT_PALETTES.husband.thobePreset}
                hairColor={UQDAT_PALETTES.husband.hairColor}
                moodPreset="comedic"
                viewAngle={depthWalk.viewAngle}
                depthWalkPhase={depthWalk.depthWalkPhase}
                depthWalkBlend={depthWalk.depthWalkBlend}
                depthHaze={depthWalk.depthHaze}
                pose={centerPose}
                x={depthWalk.x}
                y={depthWalk.groundY}
                groundY={depthWalk.groundY}
                scale={depthWalk.scale}
                facing={-1}
                lightSide="top"
                gazeBounceColor={veteranResolve > 0.4 ? '#FFE8A6' : '#FFDCA2'}
                gazeBounceIntensity={0.34 + veteranResolve * 0.25}
                innerHeartGlow={veteranResolve * 0.85}
                timeSec={localSec}
              />

              {/* Comedic Prop 1 (RIGHT): Popping Brass Pressure Gauge ("يا إما تجيب الضغط دلوقتي!") */}
              <ComedicPressureGauge
                x={734}
                y={935}
                scale={0.84}
                pressure={0.9}
                timeSec={localSec}
                opacity={gaugePopRight}
              />

              {/* Comedic Prop 2 (LEFT): Parachuting "Imported Pressure" Crate ("يا إما تستورده يعني!") */}
              <ParachuteImportCrate
                x={344}
                y={crateY}
                swayDeg={crateSwayDeg}
                chuteOpen={chuteOpen}
                scale={0.94}
                opacity={crateVisible}
              />

              {/* Miniature Warm Golden Knot glowing proudly over Center Hero's heart on "داخل بيه متمرس!" */}
              {veteranResolve > 0.15 && (
                <g opacity={veteranResolve * (1 - outroSerenity * 0.35)}>
                  <SculptedRopeKnot
                    x={540}
                    y={floorY - 312}
                    scale={0.36}
                    tieProgress={1}
                    radiance={0.85}
                    leftLength={95}
                    rightLength={95}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Expressive Emotion Auras lifted cleanly ABOVE head crowns across all 3 Front-Row Bachelors! */}
              <CharacterEmotionAura
                x={540}
                y={depthWalk.groundY - 492}
                emotion="joy"
                intensity={smoothStep(localSec, 0.8, 1.8) * (1 - listenAttentive) + veteranResolve * (1 - outroSerenity * 0.85) * 0.85}
                timeSec={localSec}
                scale={0.9}
              />
              <CharacterEmotionAura
                x={540}
                y={floorY - 498}
                emotion="surprise"
                intensity={shockAmt}
                timeSec={localSec}
                scale={1.0}
              />
              <CharacterEmotionAura
                x={354}
                y={floorY - 472}
                emotion="surprise"
                intensity={lookLeftAmt * 0.92}
                timeSec={localSec}
                scale={0.86}
              />
              <CharacterEmotionAura
                x={726}
                y={floorY - 472}
                emotion="surprise"
                intensity={lookRightAmt * 0.92}
                timeSec={localSec}
                scale={0.86}
              />

              <SubtleBottomGroundingFade floorY={floorY + 14} topColor="#3D1C21" bottomColor="#14090B" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ForegroundFramingPiers color="#18110C" trimColor="#C99D6B" opacity={0.72} />
            </svg>
          ),
        };
      }}
    />
  );
};
