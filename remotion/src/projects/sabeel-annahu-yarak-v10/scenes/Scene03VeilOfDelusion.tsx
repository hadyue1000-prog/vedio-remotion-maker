import React from 'react';
import { Easing } from 'remotion';
import {
  CinemaCameraShell,
  OrganicStoneCrack,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  ShadowVeilCurtain,
  V3_POSES,
  applyMicroActing,
  computeGravityDrop,
  computeHeadShake,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_ANNAHU_YARAK_V10_CONFIG,
  V10_THOBE_STYLE,
  getSabeelAnnahuYarakV10RmsAtTime,
} from '../config';
import {
  FallingBasaltStone,
  SubtleBottomGroundingFade,
  VeilVerticalLightSlit,
} from '../components/StoryVisuals';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smooth(t: number, a: number, b: number): number {
  return Easing.inOut(Easing.cubic)(clamp((t - a) / Math.max(0.01, b - a), 0, 1));
}

/**
 * Scene 3 (16.20s – 22.10s global · 0.00s – 6.17s local · 185f):
 * «ولئن كنتَ تظنُّ أنه لا يراك... [صمت مهيب] ... فقد كفرت.»
 *
 * Bespoke Visual Parable: **The Drawn Curtain That Cannot Extinguish the Light (`مَثَل الستار المظلم`)**
 *  - Hero stands right-of-center (`x = 610, facing = -1` RTL!) arrogantly waving dismissively & shaking head
 *    as heavy dark `ShadowVeilCurtain` closes inward across the obsidian sanctuary (`partProgress: 0.68 -> 0.04`).
 *  - Even nearly shut during the spine-chilling `3.20s..4.10s` silence (global `19.40s..20.30s`),
 *    a blazing razor-thin vertical slit of golden light pierces straight through (`VeilVerticalLightSlit`)!
 *  - Right on «فقد كفرت» (`4.10s` = global `20.30s`, peak `5.17s` = `21.37s`):
 *    Heavy dark basalt stone drops via real gravity physics (`computeGravityDrop`), splitting the floor
 *    with a glowing crimson-gold `OrganicStoneCrack` as the hero drops heavily to one knee!
 */
export const Scene03VeilOfDelusion: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_ANNAHU_YARAK_V10_CONFIG.starts.s3 / SABEEL_ANNAHU_YARAK_V10_CONFIG.fps}
      getRms={getSabeelAnnahuYarakV10RmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_ANNAHU_YARAK_V10_CONFIG.plates.obsidianArch}
      bgImageOpacity={0.94}
      bgImageScale={1.16}
      bgImageFilter="brightness(0.86) contrast(1.08)"
      particleCount={28}
      foregroundDustCount={10}
      particleSpeed={0.42}
      particleColor="#FFAD8C"
      filmGrainOpacity={0.058}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1364;
        const heroScale = 2.04;

        // Global 16.20s = local 0.00s
        // Global 16.50s = local 0.30s «ولئن كنت تظن أنه لا يراك...»
        // Global 19.40s..20.30s = local 3.20s..4.10s SPINE-CHILLING SILENCE
        // Global 20.30s = local 4.10s «فقد كفرت.» (second vocal impact peak 5.17s = 21.37s)
        const closeVeilT = smooth(localSec, 0.15, 3.25);
        const silenceTighten = smooth(localSec, 2.85, 4.05);
        const verdictImpact = smooth(localSec, 4.08, 4.42);

        // Camera grammar: slow inexorable inward dread push (1.10x -> 1.38x) keeping stone & crack ABOVE y = 1420!
        const baseZoom = 1.10 + closeVeilT * 0.15 + silenceTighten * 0.13;
        const basePanY = -72 - closeVeilT * 62 - silenceTighten * 64;
        const basePanX = Math.sin(localSec * 0.9) * 3 - closeVeilT * 12;

        const kufrPunch = computeQuickPunchIn(localSec, {
          atSec: 4.10,
          zoomBoost: 0.10,
          panY: -36,
          attackSec: 0.12,
          holdSec: 0.45,
          releaseSec: 1.1,
          vignetteBoost: 0.28,
          microShakePx: 5.2,
        });
        const echoPunch = computeQuickPunchIn(localSec, {
          atSec: 5.14,
          zoomBoost: 0.06,
          attackSec: 0.12,
          holdSec: 0.22,
          releaseSec: 0.7,
          vignetteBoost: 0.14,
          microShakePx: 2.5,
        });

        // Veil draws SHUT from 0.68 -> 0.035 during delusion, leaving ONLY an unquenchable thin light slit
        const veilPart = 0.68 - closeVeilT * 0.645 + verdictImpact * 0.09;
        const slitIntensity =
          0.35 + closeVeilT * 0.75 + Math.sin(localSec * 6.5) * 0.06 + rms * 0.25;

        // Heavy basalt stone weight falls with real gravity & damped bounce on the left (368px) at 4.06s!
        const stoneDrop = computeGravityDrop({
          localSec,
          startSec: 3.74,
          durationSec: 0.36,
          x: 388,
          driftX: -12,
          startY: 540,
          groundY: groundY - 12,
          bounces: 2,
          restitution: 0.22,
          initialRotationDeg: 28,
          restRotationDeg: -12,
        });
        const stoneVisible = localSec >= 3.74;
        const crackProg = Easing.out(Easing.cubic)(clamp((localSec - 4.10) / 0.55, 0, 1));

        // Hero acting: arrogant dismissive wave + head shake -> stunned freeze -> dropping to knee on verdict!
        const dismissT = smooth(localSec, 0.35, 1.35) * (1 - smooth(localSec, 2.9, 3.6));
        const freezeT = smooth(localSec, 3.05, 3.85) * (1 - verdictImpact);
        const kneelDropT = Easing.out(Easing.cubic)(clamp((localSec - 4.14) / 0.68, 0, 1));

        const arrogantBase = lerpV3Pose(
          V3_POSES.idle,
          {
            ...V3_POSES.dismissiveWave,
            torsoLean: -4,
            headTilt: -8,
            rHandGesture: 'palmStop',
          },
          dismissT
        );
        const tenseWait = lerpV3Pose(
          arrogantBase,
          {
            ...V3_POSES.idle,
            torsoLean: 2,
            headTilt: -4,
            headYaw: -0.25,
          },
          freezeT
        );
        const fallenPose = lerpV3Pose(tenseWait, V3_POSES.dropBurdenRelief, kneelDropT * 0.9);

        const denyShake = computeHeadShake(localSec, 1.45, {
          cycles: 2,
          durationSec: 1.15,
          intensity: 0.62,
        });
        const shatterRecoil = computeStartleRecoil(localSec, 4.10, rtl.forwardFacing, {
          durationSec: 0.72,
          strength: 1.2,
        });
        const heroPose = applyMicroActing(fallenPose, denyShake, shatterRecoil);
        const heroX = 612 + (shatterRecoil.xOffsetPx ?? 0);

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + kufrPunch.zoomDelta + echoPunch.zoomDelta),
            panX: basePanX + kufrPunch.panXDelta,
            panY: basePanY + kufrPunch.panYDelta,
            tiltX: 0.5 + silenceTighten * 0.65,
            shakeX: kufrPunch.shakeX + echoPunch.shakeX,
            shakeY: kufrPunch.shakeY + echoPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: clamp(
            0.14 + closeVeilT * 0.14 + kufrPunch.vignetteBoost * 0.7,
            0,
            0.42
          ),
          contrastBoost: clamp(0.04 + verdictImpact * 0.06, 0, 0.1),
          moodTint: `rgba(42, 8, 10, ${(0.08 + verdictImpact * 0.32).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Unquenchable razor-thin vertical light slit leaking behind closing veil */}
              <VeilVerticalLightSlit
                x={540}
                topY={190}
                bottomY={groundY + 10}
                width={verdictImpact > 0.2 ? 12 : 7}
                intensity={slitIntensity}
                color={verdictImpact > 0.35 ? '#FF9A7A' : '#FFE4A2'}
              />

              {/* Heavy dark parting/closing veil curtain of delusion */}
              <ShadowVeilCurtain
                partProgress={veilPart}
                veilColor="#090607"
                edgeGlowColor={verdictImpact > 0.35 ? '#FF7B6B' : '#E6C9A8'}
                timeSec={localSec}
                opacity={0.86}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Deep crimson-ember basalt crack erupting from falling stone impact at 4.10s */}
              <OrganicStoneCrack
                x={392}
                y={groundY + 2}
                scale={1.32}
                progress={crackProg}
                crackColor="#080304"
                innerLight={0.82 * crackProg}
                lightColor="#FF7262"
              />
              <OrganicStoneCrack
                x={540}
                y={groundY + 4}
                scale={0.78}
                rotateDeg={18}
                progress={clamp((crackProg - 0.18) / 0.82, 0, 1)}
                crackColor="#080304"
                innerLight={0.55 * crackProg}
                lightColor="#FFD678"
              />

              {/* Heavy basalt stone of heedlessness falling with real gravity & bounce */}
              {stoneVisible && (
                <FallingBasaltStone
                  x={stoneDrop.x}
                  y={stoneDrop.y}
                  rotationDeg={stoneDrop.rotationDeg}
                  scale={1.28}
                  rimColor="#FF7B6B"
                  opacity={clamp((localSec - 3.74) / 0.1, 0, 1)}
                />
              )}

              <SubtleBottomGroundingFade startY={1408} color="#060405" opacity={0.62} />

              {/* HERO — Right-of-center RTL staging (`facing = -1`), midnight slate thobe catching slit rim & crimson impact */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={rtl.forwardFacing}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="sand"
                moodPreset="awe"
                lightSide="left"
                gazeBounceColor={verdictImpact > 0.3 ? '#FF7E6E' : '#FFE3A0'}
                gazeBounceIntensity={0.34 + slitIntensity * 0.22}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
