import React from 'react';
import { Easing } from 'remotion';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  GuidingLantern,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeHeadNod,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_HAET_ALSADD_CONFIG,
  V10_THOBE_STYLE,
  getSabeelHaetAlsaddRmsAtTime,
} from '../config';
import {
  GouacheSanctuaryBackdrop,
  HangingLanternChain,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (10.60s – 19.50s · 283f · localSec 0..9.43s):
 * «عشان كده ربك عز وجل لما جه عند الزواج بقى الحلال قالك إيه؟
 *  فانكحوا ما طاب لكم من النساء مثنى.. وثلاث.. ورباع!»
 *
 * Entered via Official Transition `03 — Doorway` (islamicPointed arch).
 * Parable: 4 ornate brass Mamluk lanterns suspended inside a serene sunlit golden atrium,
 * igniting in exact voice sync (RTL order Right -> Left!):
 *   1st (tallest warm gold, x=700) ignites at local 1.4s (global 12.0s)
 *   2nd («مثنى», x=592) ignites at local 4.5s (global 15.1s)
 *   3rd («وثلاث», x=478) ignites at local 6.0s (global 16.6s)
 *   4th («ورباع!», x=364) ignites at local 7.4s (global 18.0s)
 */
export const Scene02SanctuaryOfHalal: React.FC = () => {
  const sceneStart = SABEEL_HAET_ALSADD_CONFIG.starts.s2 / 30; // 10.60s

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStart}
      getRms={getSabeelHaetAlsaddRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_HAET_ALSADD_CONFIG.plates.sanctuary || undefined}
      bgImageOpacity={0.94}
      bgImageScale={1.14}
      bgImageFilter="brightness(0.68) contrast(1.06) saturate(1.05)"
      particleCount={36}
      foregroundDustCount={11}
      particleSpeed={0.55}
      filmGrainOpacity={0.046}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1352;
        const heroScale = 1.94;

        // Shot grammar: Wide Establishing (1.02x) -> Medium Hero (1.14x) -> Low-Angle Awe (feet ALWAYS above y=1420!)
        const midZoom = smoothStep(localSec, 0.8, 4.2);
        const aweLift = smoothStep(localSec, 4.4, 8.2);
        const baseZoom = 1.02 + midZoom * 0.12 - aweLift * 0.04;
        const basePanY = -95 * midZoom + 32 * aweLift + Math.cos(localSec * 0.85) * 3;
        const basePanX = Math.sin(localSec * 0.75) * 5;

        // Gentle rhythmic blooms on مثنى / ثلاث / رباع
        const p2 = computeQuickPunchIn(localSec, { atSec: 4.55, zoomBoost: 0.035, panY: -8, attackSec: 0.18, holdSec: 0.25, releaseSec: 0.7, vignetteBoost: 0.04, microShakePx: 0 });
        const p3 = computeQuickPunchIn(localSec, { atSec: 6.05, zoomBoost: 0.04, panY: -10, attackSec: 0.18, holdSec: 0.25, releaseSec: 0.7, vignetteBoost: 0.05, microShakePx: 0 });
        const p4 = computeQuickPunchIn(localSec, { atSec: 7.45, zoomBoost: 0.055, panY: -12, attackSec: 0.16, holdSec: 0.45, releaseSec: 0.9, vignetteBoost: 0.08, microShakePx: 1.4 });

        // 4 suspended brass lanterns arranged Right -> Left (Arabic RTL count!) inside dual safe band
        const lanterns = [
          { x: 694, y: 650, scale: 1.42, onSec: 0.9, col: '#FFE8A8', phase: 0.0 }, // 1st: tallest, warmest
          { x: 582, y: 718, scale: 1.24, onSec: 4.45, col: '#FFE096', phase: 1.1 }, // 2nd: مثنى
          { x: 468, y: 718, scale: 1.24, onSec: 5.95, col: '#FFD985', phase: 2.3 }, // 3rd: ثلاث
          { x: 356, y: 758, scale: 1.18, onSec: 7.35, col: '#FFD478', phase: 3.4 }, // 4th: رباع
        ];

        const litCount = lanterns.reduce(
          (acc, l) => acc + smoothStep(localSec, l.onSec, l.onSec + 0.55),
          0
        );

        // Hero walks gently into the golden atrium (RTL Right -> Center-Right) and looks up in grateful awe
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 2.15,
          fromX: 770,
          toX: 608,
          scale: heroScale,
          bobPercent: 0.032,
          restPose: V3_POSES.sereneRida,
        });

        const aweT = smoothStep(localSec, 2.5, 4.8);
        const expandArms = smoothStep(localSec, 7.1, 8.2);
        const basePose = lerpV3Pose(
          lerpV3Pose(walk.pose, V3_POSES.aweLookUp, aweT * 0.72),
          V3_POSES.radiantRelease,
          expandArms * 0.42
        );
        const nod1 = computeHeadNod(localSec, 4.6, { count: 1, durationSec: 0.6, depthDeg: 9 });
        const nod2 = computeHeadNod(localSec, 7.5, { count: 1, durationSec: 0.65, depthDeg: 11 });
        const sigh = computeBreathSigh(localSec, 2.8, { durationSec: 1.3, strength: 0.75 });
        const heroPose = applyMicroActing(basePose, nod1, nod2, sigh);

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + p2.zoomDelta + p3.zoomDelta + p4.zoomDelta),
            panX: basePanX,
            panY: basePanY + p2.panYDelta + p3.panYDelta + p4.panYDelta,
            tiltX: aweLift * 1.1,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(p2.vignetteBoost, p3.vignetteBoost, p4.vignetteBoost),
          moodTint: `rgba(255, 228, 168, ${(0.05 + litCount * 0.028).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {!SABEEL_HAET_ALSADD_CONFIG.plates.sanctuary && (
                <GouacheSanctuaryBackdrop floorY={groundY} lightVariant="dawnGold" archCenterX={530} archWidth={580} />
              )}
              <ArchitecturalSkylightShaft
                x={540}
                floorY={groundY}
                topWidth={240}
                bottomWidth={560}
                openProgress={0.48 + (litCount / 4) * 0.48}
                lightColor="#FFF0C4"
                rms={rms}
                timeSec={localSec}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Suspended brass cross-beam inside the archway */}
              <rect x={295} y={450} width={470} height={10} rx={5} fill="#4D3524" stroke="#E6C9A8" strokeWidth={1.6} opacity={0.78} />

              {/* 4 Ornate Mamluk Brass Lanterns igniting RTL on exact Quranic beats (soft built-in radial halo, no hard circle edge!) */}
              {lanterns.map((l, idx) => {
                const ign = Easing.out(Easing.back(0.6))(
                  Math.max(0, Math.min(1, (localSec - l.onSec) / 0.55))
                );
                const swing = Math.sin(localSec * (1.35 + idx * 0.14) + l.phase) * (2.6 - idx * 0.25);
                return (
                  <g key={idx}>
                    <HangingLanternChain x={l.x} topY={456} lanternY={l.y} opacity={0.42 + ign * 0.48} />
                    <GuidingLantern
                      x={l.x}
                      y={l.y}
                      scale={l.scale}
                      swingDeg={swing}
                      glowIntensity={0.14 + ign * (1.14 + rms * 0.2)}
                      glowColor={l.col}
                      timeSec={localSec}
                    />
                  </g>
                );
              })}

              {/* Soft warm floor reflection glow pools cast by each lit lantern */}
              {lanterns.map((l, idx) => {
                const ign = smoothStep(localSec, l.onSec, l.onSec + 0.65);
                if (ign <= 0.02) return null;
                return (
                  <ellipse
                    key={`p-${idx}`}
                    cx={l.x}
                    cy={groundY + 14}
                    rx={68 * ign * (idx === 0 ? 1.35 : 1)}
                    ry={14 * ign}
                    fill="#FFE8AE"
                    opacity={0.18 * ign}
                  />
                );
              })}

              {/* Grateful hero figure centered slightly right facing left-upward (-1) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={-1}
                x={walk.x}
                y={groundY - walk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset="charcoal"
                moodPreset="serenity"
                lightSide="top"
                gazeBounceColor="#FFF0C4"
                gazeBounceIntensity={0.32 + (litCount / 4) * 0.25 + rms * 0.12}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 8} topColor="#231911" bottomColor="#0B0806" opacity={0.84} />
            </svg>
          ),
        };
      }}
    />
  );
};
