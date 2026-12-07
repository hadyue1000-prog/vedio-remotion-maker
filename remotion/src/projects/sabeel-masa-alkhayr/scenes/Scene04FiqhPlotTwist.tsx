import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  PrayerMatSanctuary,
  SculptedSilhouette,
  V3_POSES,
} from '../../../shared';
import { SABEEL_MASA_ALKHAYR_CONFIG, getMasaRmsAtTime } from '../config';
import { TasleemTwinArcs } from '../components/StoryMotifs';

/**
 * Scene 4 (36.80s - 44.33s | 238f @ 30fps) — «الفقه ينتصر: التسليمة الأولى فقط!»
 * Dramatic scholarly comedic plot-twist spotlight centered tightly on the Husband:
 *   - localSec 0.00s–3.10s: Crisp chiaroscuro push-in onto calm Husband seated in Tashahhud; Twin Tasleem Arcs appear above him
 *   - localSec 3.10s–4.30s: "التسليمة الأولى بس!" -> Radiant Golden Fard Seal locks onto RIGHT arc with subtle camera punch!
 *   - localSec 4.30s–7.93s: "ممكن ما تقولش التانية!" -> LEFT arc zips shut & dissolves with crisp silver cross-dismiss
 *                           while camera holds a hilarious serene hero beat during audience laughter!
 */
export const Scene04FiqhPlotTwist: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_MASA_ALKHAYR_CONFIG.starts.s4 / SABEEL_MASA_ALKHAYR_CONFIG.fps}
      getRms={getMasaRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_MASA_ALKHAYR_CONFIG.plates.prayerCorner}
      bgImageOpacity={0.62}
      bgImageFilter="brightness(0.68) contrast(1.12)"
      bgImageScale={1.22}
      skyGradient="radial-gradient(ellipse at 50% 34%, #322419 0%, #140F0C 56%, #070504 100%)"
      horizonGlowColor="rgba(255, 220, 132, 0.30)"
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={16}
      particleSpeed={0.55}
      filmGrainOpacity={0.048}
      vignetteStrength={0.92}
      showLightShafts={true}
      lightShaftColor="rgba(255, 228, 156, 0.20)"
      renderScene={({ localSec, rms }) => {
        const groundY = 1545;

        // 1. Twin Arc reveal -> Right Fard Seal punch (3.10s) -> Left Sunnah Dismiss (4.35s)
        const arcsReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.35, 1.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const fardSeal = Easing.out(Easing.back(1.5))(
          interpolate(localSec, [3.05, 3.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const leftDismiss = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.3, 5.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Crisp subtle punch on "التسليمة الأولى بس!"
        const sealPulse =
          Math.exp(-Math.pow((localSec - 3.22) * 5.2, 2)) * 0.045;

        // Dramatic smooth push-in centering on the unfazed scholarly Husband
        const pushT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.0, 5.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 1.14 + pushT * 0.2 + sealPulse;
        const panY = -55 - pushT * 32;

        // Calm, dignified, completely unfazed Tashahhud pose — slight confident chin lift on the punchline
        const husbandPose = {
          ...V3_POSES.tashahhudKneel,
          torsoLean: 2 - fardSeal * 4,
          headTilt: 8 - fardSeal * 12,
        };

        // Golden spotlight beam shifts strongly onto the RIGHT side when the First Tasleem seals!
        const rightShaftOpacity = 0.2 + fardSeal * 0.34;

        return {
          camera: { zoom, panX: 0, panY },
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s4RightSpot" cx="50%" cy="46%" r="50%">
                  <stop offset="0%" stopColor="#FFF7D6" stopOpacity={rightShaftOpacity * 0.85} />
                  <stop offset="52%" stopColor="#FFE08C" stopOpacity={rightShaftOpacity * 0.32} />
                  <stop offset="100%" stopColor="#FFE08C" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s4HeroHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE8A8" stopOpacity={0.28 + fardSeal * 0.16 + rms * 0.08} />
                  <stop offset="100%" stopColor="#140E0A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft volumetric golden spotlight halo focusing smoothly on the Right Fard Tasleem (zero hard edges!) */}
              <ellipse cx="725" cy="940" rx="370" ry="620" fill="url(#s4RightSpot)" />
              <circle cx="540" cy="1180" r="320" fill="url(#s4HeroHalo)" />

              {/* Grounded prayer rug */}
              <PrayerMatSanctuary x={540} groundY={groundY + 8} scale={1.24} glow={0.78 + fardSeal * 0.22} color="#254C40" />

              {/* Bespoke Fiqh Twin-Arc Tasleem Diagram right above the calm Husband (100% Zero Text!) */}
              <TasleemTwinArcs
                x={540}
                y={965}
                rightProgress={arcsReveal}
                leftProgress={arcsReveal}
                fardSeal={fardSeal}
                leftDismiss={leftDismiss}
                scale={1.34}
                timeSec={localSec}
              />

              {/* Subtle golden radial pulse ring on "التسليمة الأولى بس!" */}
              {fardSeal > 0.04 && fardSeal < 0.99 && (
                <circle
                  cx={540 + 152 * 1.34}
                  cy={965 - 74 * 1.34}
                  r={(26 + fardSeal * 95).toFixed(1)}
                  fill="none"
                  stroke="#FFF5CC"
                  strokeWidth="3"
                  opacity={(1 - fardSeal) * 0.85}
                />
              )}

              {/* HERO HUSBAND: Serene, dignified, utterly unfazed in Ivory Thobe & Taqiyah */}
              <SculptedSilhouette
                pose={husbandPose}
                x={540}
                y={groundY}
                groundY={groundY}
                scale={2.18}
                facing={1}
                thobePreset="ivory"
                headwear="taqiyah"
                rimHighlight="#FFF8E2"
                glowColor="#FFE49C"
                innerHeartGlow={0.18 + fardSeal * 0.22}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
