import React from 'react';
import {
  CinemaCameraShell,
  LivingBalanceScales,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  AYNA_ALLAH_PALETTES,
  SABEEL_WA_AYNA_ALLAH_CONFIG,
  V10_THOBE_STYLE,
  getSabeelWaAynaAllahRmsAtTime,
} from '../config';
import {
  DesertForegroundFraming,
  DesertPastureFarSky,
  DesertPastureStage,
} from '../components/SceneBackdrops';
import {
  DesertWolfShadow,
  ShepherdWoodenStaff,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (27.40s – 40.53s · 394f):
 * «(عبد الله بن عمر بيختبره، وفي رواية إن سيدنا عمر عمل كده نفسه رضي الله عنهما)... قول لصاحبها الديب كلها، بتحصل يعني على طول مع بتوع الغنم عادي.»
 *
 * The Visual Parable of the Test & Boiling Righteous Anger:
 *  - 0.00s–6.50s: High above the ember dusk pasture glows the symbolic `LivingBalanceScales`
 *    (Left = dark wolf-excuse temptation; Right «أصحاب اليمين» = pure radiant Amanah!).
 *  - 6.50s–13.13s: On "قول لصاحبها الديب كلها، بتحصل عادي", Ibn Umar waves casually (`dismissiveWave`),
 *    while the young shepherd's noble `indignation` escalates into simmering righteous `anger` (`10.2–13.13s`) —
 *    clenched fists, trembling shoulders, crimson-ember glow building right up to the explosive pivot in Scene 5!
 */
export const Scene04TheTemptationWeight: React.FC = () => {
  const sceneStartSec = SABEEL_WA_AYNA_ALLAH_CONFIG.starts.s4 / SABEEL_WA_AYNA_ALLAH_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelWaAynaAllahRmsAtTime}
      moodPreset="awe"
      particleCount={26}
      foregroundDustCount={8}
      particleSpeed={0.85}
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const ibnScale = 2.02;
        const boyScale = 1.9;

        const scaleReveal = smoothStep(localSec, 0.2, 1.35);
        const casualExcuse = smoothStep(localSec, 7.6, 8.7); // ~35.0s "قول لصاحبها الديب كلها"
        const normalWave = smoothStep(localSec, 9.6, 10.6); // ~37.0s "بتحصل يعني على طول عادي"
        const angerBoil = smoothStep(localSec, 10.2, 11.4); // Boiling into righteous `anger`!

        // Balance scale tilts toward dark temptation during excuse, then swings decisively RIGHT ("أصحاب اليمين" — Amanah!)
        const scaleTiltDeg =
          -14 * smoothStep(localSec, 0.8, 3.2) * (1 - smoothStep(localSec, 9.2, 11.4)) +
          18 * smoothStep(localSec, 9.8, 12.2);

        const tensionHeat = 0.25 + casualExcuse * 0.35 + angerBoil * 0.4;

        // Ibn Umar: Watchful tester (`handsBehindBackWalk`) -> casual shrugging excuse ("بتحصل عادي")
        const ibnWatchPose: V3Pose = {
          ...V3_POSES.handsBehindBackWalk,
          torsoLean: 2,
          headTilt: 2,
        };
        const ibnCasualPose: V3Pose = {
          ...V3_POSES.dismissiveWave,
          torsoLean: 6,
          headTilt: 4,
          headYaw: 0,
          lShoulder: 18,
          lElbow: 56,
          rShoulder: 64 + Math.sin(localSec * 6.5) * 6,
          rElbow: 36,
          lHandGesture: 'openSpread',
          rHandGesture: 'openSpread',
        };
        const ibnPose = lerpV3Pose(ibnWatchPose, ibnCasualPose, casualExcuse);

        // Shepherd Boy: Tense resolute stand -> clenched fists simmering -> blazing righteous anger stance!
        const boyTensePose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: 6,
          spineCurve: 4,
          headTilt: 6,
          lShoulder: 12,
          lElbow: 68,
          rShoulder: 18,
          rElbow: 74,
          lHandGesture: 'fist',
          rHandGesture: 'fist',
        };
        const boyBoilPose: V3Pose = {
          ...V3_POSES.trappedPush,
          torsoLean: 14,
          spineCurve: 7,
          headTilt: -4,
          lShoulder: 22,
          lElbow: 96,
          rShoulder: 36,
          rElbow: 102,
          lHip: -11,
          lKnee: -8,
          rHip: 13,
          rKnee: -10,
          pelvisDrop: 2,
          lHandGesture: 'fist',
          rHandGesture: 'fist',
        };
        const boyShake = computeHeadShake(localSec, 9.9, { cycles: 2, durationSec: 1.0, intensity: 0.7 });
        const boyPose = applyMicroActing(lerpV3Pose(boyTensePose, boyBoilPose, angerBoil), boyShake);

        const boyX = 376;
        const ibnX = 702;

        // Expressive Emotion Escalation: `indignation` builds through the test -> erupts into `anger` at 10.2s!
        const boyEmotion: CharacterEmotionKind = angerBoil > 0.38 ? 'anger' : 'indignation';
        const boyEmotionInt =
          angerBoil > 0.38
            ? 0.55 + angerBoil * 0.45
            : 0.42 + casualExcuse * 0.48;

        // Camera: Wide-medium framing showing Balance Scales above, tightening on shepherd's boiling anger
        const glide = smoothStep(localSec, 0, 12.8);
        const testPunch = computeQuickPunchIn(localSec, {
          atSec: 4.2,
          zoomBoost: 0.08,
          panX: 0,
          panY: 48, // Briefly glances slightly up toward the glowing Balance Scales!
          attackSec: 0.2,
          holdSec: 0.75,
          releaseSec: 1.2,
          vignetteBoost: 0.1,
          microShakePx: 1.2,
        });
        const excusePunch = computeQuickPunchIn(localSec, {
          atSec: 8.65,
          zoomBoost: 0.1,
          panX: 28,
          panY: -24,
          attackSec: 0.14,
          holdSec: 0.65,
          releaseSec: 1.1,
          vignetteBoost: 0.16,
          microShakePx: 2.5,
        });
        const boilPunch = computeQuickPunchIn(localSec, {
          atSec: 11.6,
          zoomBoost: 0.14,
          panX: 54,
          panY: -40,
          attackSec: 0.14,
          holdSec: 0.9,
          releaseSec: 1.2,
          vignetteBoost: 0.22,
          microShakePx: 4.0,
        });

        return {
          camera: {
            zoom: 1.04 + glide * 0.16 + testPunch.zoomDelta + excusePunch.zoomDelta + boilPunch.zoomDelta,
            panX: glide * 18 + testPunch.panXDelta + excusePunch.panXDelta + boilPunch.panXDelta,
            panY: -42 - glide * 52 + testPunch.panYDelta + excusePunch.panYDelta + boilPunch.panYDelta,
            shakeX: testPunch.shakeX + excusePunch.shakeX + boilPunch.shakeX,
            shakeY: testPunch.shakeY + excusePunch.shakeY + boilPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(testPunch.vignetteBoost, excusePunch.vignetteBoost, boilPunch.vignetteBoost),
          contrastBoost: 0.03 + tensionHeat * 0.08,
          moodTint: `rgba(148, 42, 32, ${(tensionHeat * 0.15).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureFarSky
                timeSec={localSec + 27.4}
                timeOfDay="emberDusk"
                tensionHeat={tensionHeat}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureStage
                floorY={floorY}
                timeSec={localSec + 27.4}
                timeOfDay="emberDusk"
                tensionHeat={tensionHeat}
                acaciaSide="none"
                showSandstoneRidge={true}
              />

              {/* Symbolic Parable Above the Pasture: Living Balance Scales (Amanah Right vs Temptation Left!) */}
              <g opacity={scaleReveal * (0.86 + normalWave * 0.14)}>
                <LivingBalanceScales
                  x={540}
                  y={665}
                  scale={0.86}
                  tiltDeg={scaleTiltDeg}
                  lightPan="right"
                  timeSec={localSec}
                />
              </g>

              {/* Lingering wolf shadow on far left ridge during "قول لصاحبها الديب كلها" */}
              <DesertWolfShadow
                x={210}
                y={floorY - 224}
                scale={0.96}
                opacity={casualExcuse * (1 - angerBoil * 0.45) * 0.85}
                timeSec={localSec + 10}
              />

              <ShepherdWoodenStaff x={boyX - 58} bottomY={floorY - 4} height={306} tiltDeg={-12} />

              {/* Young Shepherd Boy (Left): Simmering Noble Indignation -> Blazing Righteous Anger! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.shepherd.thobePreset}
                hairColor={AYNA_ALLAH_PALETTES.shepherd.hairColor}
                moodPreset="awe"
                pose={boyPose}
                x={boyX}
                y={floorY}
                groundY={floorY}
                scale={boyScale}
                facing={1}
                emotion={boyEmotion}
                emotionIntensity={boyEmotionInt}
                tremor={0.2 + casualExcuse * 0.35 + angerBoil * 0.65}
                timeSec={localSec + 27.4}
              />

              {/* Abdullah ibn Umar (Right): Deliberate calm tester */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.ibnUmar.thobePreset}
                headwear={AYNA_ALLAH_PALETTES.ibnUmar.headwear}
                collarAccent={AYNA_ALLAH_PALETTES.ibnUmar.collarAccent}
                hairColor={AYNA_ALLAH_PALETTES.ibnUmar.hairColor}
                moodPreset="awe"
                pose={ibnPose}
                x={ibnX}
                y={floorY}
                groundY={floorY}
                scale={ibnScale}
                facing={-1}
                gazeBounceColor="#F4BE76"
                gazeBounceIntensity={0.34}
                timeSec={localSec + 27.4}
              />

              <SubtleBottomGroundingFade floorY={floorY + 16} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertForegroundFraming color="#190E0C" accentColor="#BF6E4B" opacity={0.8} />
            </svg>
          ),
        };
      }}
    />
  );
};
