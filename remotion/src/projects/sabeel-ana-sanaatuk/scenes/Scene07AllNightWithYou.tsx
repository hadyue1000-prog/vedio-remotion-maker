import React from 'react';
import {
  CinemaCameraShell,
  LivingTearDrop,
  PrayerMatSanctuary,
  SculptedSilhouette,
  V3_POSES,
  WaterRippleMirror,
  applyMicroActing,
  computeBreathSigh,
  computeGravityDrop,
  lerpV3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelAnaSanaatukRmsAtTime } from '../config';
import {
  ForegroundArchPiers,
  MidnightFajrFarSky,
  MidnightFajrSanctuaryStage,
} from '../components/SceneBackdrops';
import { SubtleBottomGroundingFade, smoothStep } from '../components/StoryVisuals';

/**
 * Scene 7 (20.80s – 24.33s · 106f, Outro overlaps at local `2.53s` = global `700f`):
 * «وليس لي إلا أنت يا سيدي.. طول الليل وأنت قاعد..»
 *
 * Midnight-to-Fajr Sanctuary Finale (True 2.5D Stage-Lock · Clean Upper Vault for Outro!):
 *  1. Starry midnight sky warming gently into golden Fajr blush shines through a genuine `evenodd` pointed arch.
 *  2. Hero kneels on `PrayerMatSanctuary` (`facing = -1`, `groundY = 1520`), rising softly from bowed
 *     `burdenedKneel` into soaring, tranquil `humbleDuaKneel` with a peaceful `computeBreathSigh`.
 *  3. Pure crystal `LivingTearDrop` falls via `computeGravityDrop` (`0.55s -> 1.03s`) and sparks serene golden
 *     `WaterRippleMirror` rings across the stone floor before the prayer mat!
 *  4. Upper darkened vault (`y = 24%..44%`, around `anchorYPercent = 34`) stays calm & uncluttered to frame
 *     `<SnappyStingOutro mode="luminous-float" anchorYPercent={34} />` during the final `30f`!
 */
export const Scene07AllNightWithYou: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={7}
      sceneStartSec={20.8}
      getRms={getSabeelAnaSanaatukRmsAtTime}
      moodPreset="serenity"
      particleCount={34}
      foregroundDustCount={10}
      particleSpeed={0.44}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1520;
        const heroScale = 1.96;

        // 1. Gentle starry midnight warming into tender golden Fajr horizon
        const dawnProgress = 0.14 + smoothStep(localSec, 0.25, 3.35) * 0.8;

        // 2. Smooth rise from bowed `burdenedKneel` into uplifted `humbleDuaKneel`
        const duaRiseP = smoothStep(localSec, 0.12, 1.48);
        const basePose = lerpV3Pose(V3_POSES.burdenedKneel, V3_POSES.humbleDuaKneel, duaRiseP);
        const peacefulSigh = computeBreathSigh(localSec, 1.05, {
          durationSec: 1.7,
          strength: 0.72,
        });
        const heroPose = applyMicroActing(basePose, peacefulSigh);

        // 3. Crystal tear of repentance dropping cleanly into golden WaterRippleMirror (`impactSec = 1.03s`)
        const tearX = 486;
        const tearDrop = computeGravityDrop({
          localSec,
          startSec: 0.55,
          durationSec: 0.48,
          x: tearX,
          driftX: 0,
          startY: floorY - 295,
          groundY: floorY + 2,
          bounces: 0,
        });
        const tearSplashP = smoothStep(localSec, tearDrop.impactSec, tearDrop.impactSec + 0.55);

        // 4. Slow serene pull-back framing hero + mat cleanly in lower half while keeping upper vault peaceful for Outro!
        const settleU = smoothStep(localSec, 0.0, 3.4);
        const baseZoom = 1.09 - settleU * 0.06;
        const basePanY = -82 + settleU * 30;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom),
            panX: Math.sin(localSec * 0.9) * 6,
            panY: basePanY,
            hasOwnMotion: true,
          },
          vignetteBoost: 0.06 + smoothStep(localSec, 2.35, 3.2) * 0.08,
          contrastBoost: 0.02 + dawnProgress * 0.03,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MidnightFajrFarSky dawnProgress={dawnProgress} timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Stage-Locked Midnight-to-Fajr Sanctuary Arch & Floor */}
              <MidnightFajrSanctuaryStage
                floorY={floorY}
                dawnProgress={dawnProgress}
                timeSec={localSec}
                rms={rms}
              />
              <SubtleBottomGroundingFade
                floorY={floorY + 14}
                topColor="#191412"
                bottomColor="#080606"
                opacity={0.78}
              />

              {/* Grounded Woven Prayer Mat Sanctuary pointing left (Arabic RTL forward Qiblah) */}
              <PrayerMatSanctuary
                x={540}
                groundY={floorY}
                facing={-1}
                scale={1.08}
                glow={0.44 + dawnProgress * 0.5}
              />

              {/* Concentric Golden Ripples sparked where the tear of sincerity lands */}
              <WaterRippleMirror
                cx={tearX}
                cy={floorY + 4}
                maxRx={175}
                aspect={0.21}
                ringColor="#FFE6A8"
                rings={4}
                timeSec={localSec}
                dropAtSec={tearDrop.impactSec}
                intensity={0.78}
              />

              {/* Faceless Hero kneeling in quiet intimate Du'a throughout the night */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset="ivory"
                moodPreset="serenity"
                pose={heroPose}
                x={598}
                y={floorY}
                groundY={floorY}
                scale={heroScale}
                facing={-1}
                lightSide="left"
                gazeBounceColor="#FFE6A8"
                gazeBounceIntensity={0.42 + dawnProgress * 0.24 + rms * 0.1}
                innerHeartGlow={0.35 + dawnProgress * 0.5}
                timeSec={localSec}
              />

              {/* Falling Crystal Tear of Sincerity */}
              {tearDrop.isActive && tearSplashP < 0.96 && (
                <LivingTearDrop
                  x={tearDrop.x}
                  y={tearDrop.y}
                  scale={0.34}
                  splashProgress={tearDrop.hasImpacted ? tearSplashP : 0}
                  tint="#D8EEFF"
                  timeSec={localSec}
                />
              )}
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#090708" rimColor="#8C674A" opacity={0.62} />,
        };
      }}
    />
  );
};
