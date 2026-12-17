import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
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
  JudgmentHallFarSky,
  JudgmentHallStage,
} from '../components/SceneBackdrops';
import {
  BrassMagnifyingLens,
  CrackingStonePedestal,
  MagnifiedWallShadow,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 3.93s · 118f):
 * «لا تنظروا إلى ذنوب الناس كأنكم أرباب»
 *
 * TANGIBLE PARABLE 1 — THE CRACKING PEDESTAL & MAGNIFYING LENS OF PRIDE:
 *  - Frame-0 immediate active motion: A prideful figure stands high atop a carved stone pedestal
 *    on the right (`x = 716`, RTL origin), leaning down with a large antique brass magnifying lens
 *    pointed accusingly at a humbled, afflicted brother kneeling on the low floor on the left (`x = 342`).
 *  - The harsh lens beam projects an exaggerated, looming dark shadow onto the back limestone arch,
 *    making a small slip look monstrous (`MagnifiedWallShadow`).
 *  - Right on «كأنكم أرباب» (`1.92s`), the stone pedestal visibly CRACKS (`OrganicStoneCrack`) with
 *    real falling limestone chips (`computeGravityDrop`), jolting the prideful judge off balance!
 */
export const Scene01PedestalOfPride: React.FC = () => {
  const sceneStartSec =
    SABEEL_LA_TANZURU_ARBAB_CONFIG.starts.s1 / SABEEL_LA_TANZURU_ARBAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={sceneStartSec}
      getRms={getLaTanzuruArbabRmsAtTime}
      moodPreset="sorrow"
      particleCount={22}
      foregroundDustCount={6}
      particleSpeed={0.62}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1496;
        const pedestalHeight = 162;
        const pedestalTopY = floorY - pedestalHeight; // 1334
        const crackStartSec = 1.92;

        // Smooth progressive beats synced to "لا تنظروا إلى ذنوب الناس كأنكم أرباب"
        const inspectPush = smoothStep(localSec, -0.25, 1.45);
        const crackProgress = smoothStep(localSec, crackStartSec, 3.15);
        const recoilBlend = smoothStep(localSec, 2.08, 2.58);

        // Prideful Judge pose: leaning harshly forward inspecting -> jolting back as pedestal cracks!
        const judgeInspectPose: V3Pose = {
          ...V3_POSES.accusingAnger,
          torsoLean: 16 + inspectPush * 9 + Math.sin(localSec * 4.2) * 1.4,
          spineCurve: 8 + inspectPush * 4,
          headTilt: 20 + inspectPush * 6,
          headYaw: -0.18,
          rShoulder: 62 + inspectPush * 14,
          rElbow: 16,
          lShoulder: 36 + inspectPush * 12,
          lElbow: 52,
          rHandGesture: 'gripProp',
          lHandGesture: 'indexPoint',
        };
        const judgeWobblePose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -10 + Math.sin(localSec * 22) * 3.5,
          spineCurve: -4,
          headTilt: 24,
          headYaw: -0.12,
          rShoulder: 46,
          rElbow: 64,
          lShoulder: -24,
          lElbow: 34,
          rHandGesture: 'gripProp',
          lHandGesture: 'openSpread',
        };

        const judgeStartle = computeStartleRecoil(localSec, 2.05, 1, {
          durationSec: 0.85,
          strength: 0.82,
        });
        const judgePose = applyMicroActing(
          lerpV3Pose(judgeInspectPose, judgeWobblePose, recoilBlend),
          judgeStartle
        );

        const judgeEmotion: CharacterEmotionKind =
          recoilBlend > 0.45 ? 'surprise' : inspectPush > 0.52 ? 'anger' : 'indignation';
        const judgeEmotionInt =
          recoilBlend > 0.45
            ? 0.82
            : 0.68 + inspectPush * 0.24;

        // Afflicted brother kneeling humbly on the low stone floor (`x = 342`)
        const afflictedSigh = computeBreathSigh(localSec, 0.85, { durationSec: 2.2, strength: 0.8 });
        const afflictedBase = lerpV3Pose(
          V3_POSES.burdenedKneel,
          {
            ...V3_POSES.headInHands,
            pelvisDrop: 48,
            torsoLean: 24,
            headTilt: 32,
          },
          smoothStep(localSec, 0.35, 1.85) * 0.65
        );
        const afflictedPose = applyMicroActing(afflictedBase, afflictedSigh);

        // Magnifying glass handle sits DIRECTLY inside the judge's extended forward-left hand!
        const lensX = 526 - inspectPush * 16 + recoilBlend * 48;
        const lensY = 1004 + inspectPush * 14 - recoilBlend * 12 + Math.sin(localSec * 3.5) * 4;
        const lensRot = -38 - inspectPush * 8 + recoilBlend * 32;

        // Pattern-interrupt camera: wideEstablishing -> mediumTwoShot + 2 vocal punch-ins!
        const slowZoom = smoothStep(localSec, 0, 3.85);
        const punchInspect = computeQuickPunchIn(localSec, {
          atSec: 1.25,
          zoomBoost: 0.055,
          panX: 16,
          panY: -12,
          attackSec: 0.14,
          holdSec: 0.42,
          releaseSec: 0.72,
          vignetteBoost: 0.12,
          microShakePx: 1.0,
        });
        const punchCrack = computeQuickPunchIn(localSec, {
          atSec: 2.02,
          zoomBoost: 0.085,
          panX: -22,
          panY: -8,
          attackSec: 0.12,
          holdSec: 0.55,
          releaseSec: 0.85,
          vignetteBoost: 0.2,
          microShakePx: 3.4,
        });

        const pedestalShakeX = crackProgress > 0.04 ? Math.sin(localSec * 38) * 3.2 * (1 - recoilBlend * 0.4) : 0;

        return {
          camera: {
            zoom: 1.02 + slowZoom * 0.1 + punchInspect.zoomDelta + punchCrack.zoomDelta,
            panX: 6 - slowZoom * 14 + punchInspect.panXDelta + punchCrack.panXDelta,
            panY: -18 - slowZoom * 24 + punchInspect.panYDelta + punchCrack.panYDelta,
            shakeX: punchInspect.shakeX + punchCrack.shakeX,
            shakeY: punchInspect.shakeY + punchCrack.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchInspect.vignetteBoost, punchCrack.vignetteBoost),
          moodTint:
            crackProgress > 0.05
              ? `rgba(180, 68, 46, ${(crackProgress * 0.11).toFixed(3)})`
              : `rgba(20, 16, 22, 0.08)`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <JudgmentHallFarSky timeSec={localSec} tension={crackProgress} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <JudgmentHallStage
                floorY={floorY}
                timeSec={localSec}
                crackProgress={crackProgress}
              />

              {/* TANGIBLE PARABLE: Looming magnified shadow cast onto center limestone wall by the lens! */}
              <MagnifiedWallShadow
                cx={478}
                floorHorizonY={floorY - 122}
                intensity={0.45 + inspectPush * 0.55 - recoilBlend * 0.3}
                timeSec={localSec}
              />

              {/* Afflicted brother kneeling humbly on the low floor on the left (`x = 342`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...ARBAB_PALETTES.afflicted}
                pose={afflictedPose}
                x={342}
                y={0}
                groundY={floorY}
                scale={1.88}
                facing={1}
                moodPreset="sorrow"
                gazeBounceColor="#8EA8C8"
                gazeBounceIntensity={0.34}
                emotion="sadness"
                emotionIntensity={0.76}
                lightSide="right"
                timeSec={localSec}
              />

              {/* Cracking Stone Pedestal under the prideful judge's feet (`cx = 716`) */}
              <CrackingStonePedestal
                cx={716}
                floorY={floorY}
                width={236}
                height={pedestalHeight}
                crackProgress={crackProgress}
                localSec={localSec}
                crackStartSec={crackStartSec}
              />

              {/* Prideful Judge standing atop the pedestal (`groundY = pedestalTopY = 1362`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...ARBAB_PALETTES.prideful}
                pose={judgePose}
                x={716 + pedestalShakeX + (judgeStartle.xOffsetPx ?? 0)}
                y={0}
                groundY={pedestalTopY + 2}
                scale={1.9}
                facing={-1}
                moodPreset="sorrow"
                gazeBounceColor={recoilBlend > 0.4 ? '#F2B980' : '#E07A5F'}
                gazeBounceIntensity={0.44}
                emotion={judgeEmotion}
                emotionIntensity={judgeEmotionInt}
                lightSide="left"
                tremor={crackProgress > 0.1 ? 0.55 : 0.12}
                timeSec={localSec}
              />

              {/* Antique Brass Magnifying Lens projecting harsh inspection light down onto the brother */}
              <BrassMagnifyingLens
                x={lensX}
                y={lensY}
                rotateDeg={lensRot}
                scale={1.16}
                showBeam={true}
                beamTargetX={342}
                beamTargetY={floorY - 110}
                beamIntensity={0.86 * (1 - recoilBlend * 0.45)}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0D0A09" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ArchitecturalForegroundPiers tone="judgment" />
            </svg>
          ),
        };
      }}
    />
  );
};
