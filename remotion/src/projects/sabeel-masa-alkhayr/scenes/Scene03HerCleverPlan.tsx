import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  PrayerMatSanctuary,
  SculptedSilhouette,
  V3_POSES,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_MASA_ALKHAYR_CONFIG, getMasaRmsAtTime } from '../config';
import {
  ModestWifeSilhouette,
  WIFE_POSES,
  buildWifeStepPose,
  lerpWifePose,
} from '../components/ModestWifeSilhouette';
import {
  AhaLanternSpark,
  SalamPeaceRibbon,
  SilkPeaceKnot,
  TasleemTwinArcs,
} from '../components/StoryMotifs';

/**
 * Scene 3 (23.23s - 36.80s | 417f @ 30fps) — «صنعة لطافة عن يساره»
 * Tranquil sunlit prayer corner inside their home:
 *   - localSec 0.00s–2.65s: Tight on Wife -> Radiant "Aha!" brass star-spark ignites above her head!
 *   - localSec 2.65s–5.30s: Pull back to reveal Husband praying on PrayerMatSanctuary; Wife tiptoes & kneels eagerly on his LEFT!
 *   - localSec 5.30s–10.60s: Her golden dream rehearsal — Right Tasleem arc -> Left Tasleem arc directly to her ->
 *                            radiant golden Salam Peace Ribbon & joyful open palms ("أقول له: وعليكم السلام يا حبيبي!")
 *   - localSec 10.60s–13.90s: Glowing golden Silk Peace Knot ties cleanly above the couple ("بصنعة لطافة يعني")!
 */
export const Scene03HerCleverPlan: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_MASA_ALKHAYR_CONFIG.starts.s3 / SABEEL_MASA_ALKHAYR_CONFIG.fps}
      getRms={getMasaRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_MASA_ALKHAYR_CONFIG.plates.prayerCorner}
      bgImageOpacity={0.93}
      bgImageScale={1.14}
      skyGradient="radial-gradient(ellipse at 65% 24%, #4A3524 0%, #211711 58%, #0E0907 100%)"
      horizonGlowColor="rgba(255, 224, 150, 0.28)"
      particleColor="#FFE6A2"
      particleSecondary="#D4A26A"
      particleCount={18}
      particleSpeed={0.62}
      filmGrainOpacity={0.042}
      vignetteStrength={0.72}
      showLightShafts={true}
      lightShaftColor="rgba(255, 232, 168, 0.16)"
      renderScene={({ localSec }) => {
        const groundY = 1498;

        // 1. "Aha!" spark burst (localSec 0.85s–2.75s)
        const ahaSpark =
          Easing.out(Easing.back(1.6))(
            interpolate(localSec, [0.85, 1.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [2.35, 2.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        // 2. Camera pulls out from Wife's Aha! close-up -> wide prayer corner -> gentle warm push into her dream
        const wideReveal = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.35, 4.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const dreamGlow = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.2, 6.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 1.32 - wideReveal * 0.31 + dreamGlow * 0.08;
        const panX = (1 - wideReveal) * 165;
        const panY = (1 - wideReveal) * -105 - dreamGlow * 28;

        // 3. Husband praying on PrayerMatSanctuary (x = 685): Qiyam -> Tashahhud kneel smoothly
        const sitDownT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.6, 4.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const dreamHeadTurnRight =
          Easing.inOut(Easing.cubic)(
            interpolate(localSec, [5.5, 6.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.inOut(Easing.cubic)(
              interpolate(localSec, [7.1, 7.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));
        const husbandTashahhud = {
          ...V3_POSES.tashahhudKneel,
          headTilt: 10 - dreamHeadTurnRight * 12,
        };
        const husbandPose = lerpV3Pose(V3_POSES.qiyamPrayer, husbandTashahhud, sitDownT);

        // 4. Wife: Aha! Spark -> stealthy graceful walk -> kneels softly on his LEFT (x = 345) -> delighted dream!
        const walkProgress = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.45, 4.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const kneelProgress = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.95, 4.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const delightProgress = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [7.95, 8.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const wifeX = 245 + walkProgress * 105;
        const stepBlend = interpolate(localSec, [2.45, 2.8, 3.8, 4.15], [0, 1, 1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        let wifePose = lerpWifePose(WIFE_POSES.ahaSpark, buildWifeStepPose(localSec * 6.2), stepBlend);
        wifePose = lerpWifePose(wifePose, WIFE_POSES.seatedExpectant, kneelProgress);
        wifePose = lerpWifePose(wifePose, WIFE_POSES.seatedDelight, delightProgress);

        // 5. Dream rehearsal visuals: Right Tasleem Arc (5.5s) -> Left Tasleem Arc to her (7.2s) -> Salam Ribbon (8.0s) -> Silk Knot (10.7s)
        const rightArcP =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [5.5, 6.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [10.4, 11.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));
        const leftArcP =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [7.15, 8.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [10.4, 11.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));
        const dreamSalamP =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [7.95, 8.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [10.55, 11.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));
        const silkKnotP = Easing.out(Easing.cubic)(
          interpolate(localSec, [10.75, 11.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const husbandVisible = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.1, 3.0], [0.25, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: { zoom, panX, panY },
          moodTint: `rgba(255, 212, 132, ${(0.05 + dreamGlow * 0.1).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s3DreamAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF5CC" stopOpacity={0.28 * dreamGlow} />
                  <stop offset="62%" stopColor="#F0BC66" stopOpacity={0.1 * dreamGlow} />
                  <stop offset="100%" stopColor="#F0BC66" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft dream-rehearsal golden vignette cloud behind upper couple */}
              {dreamGlow > 0.02 && <ellipse cx="530" cy="1010" rx="440" ry="310" fill="url(#s3DreamAura)" />}

              {/* Grounded Woven Prayer Rug right in the sunlit travertine pool */}
              <g opacity={husbandVisible}>
                <PrayerMatSanctuary x={690} groundY={groundY + 6} scale={1.12} glow={0.75} color="#254C40" />
              </g>

              {/* HUSBAND praying reverently in Ivory Thobe & Taqiyah */}
              <g opacity={husbandVisible}>
                <SculptedSilhouette
                  pose={husbandPose}
                  x={685}
                  y={groundY}
                  groundY={groundY}
                  scale={2.02}
                  facing={1}
                  thobePreset="ivory"
                  headwear="taqiyah"
                  rimHighlight="#FFF7DE"
                  glowColor="#FFE49C"
                  innerHeartGlow={0.14 + dreamGlow * 0.14}
                  timeSec={localSec}
                />
              </g>

              {/* WIFE approaching gently and kneeling right on his LEFT side */}
              <ModestWifeSilhouette
                pose={wifePose}
                x={wifeX}
                groundY={groundY}
                scale={1.96}
                facing={1}
                rimHighlight="#FFF2DE"
                glowColor="#FFE49C"
                glowStrength={0.22 + ahaSpark * 0.16 + delightProgress * 0.16}
                timeSec={localSec}
              />

              {/* "Aha!" Golden Lantern Spark directly above Wife's head */}
              <AhaLanternSpark x={wifeX + 22} y={925} progress={ahaSpark} timeSec={localSec} />

              {/* Her Imagined Twin-Arc Tasleem Path (Right -> Left directly to her!) */}
              <TasleemTwinArcs
                x={680}
                y={960}
                rightProgress={rightArcP}
                leftProgress={leftArcP}
                scale={0.96}
                timeSec={localSec}
              />

              {/* Dreamed Golden Salam Ribbon flowing warmly between them ("وعليكم السلام يا حبيبي!") */}
              <SalamPeaceRibbon
                x={515}
                y={1125}
                direction={-1}
                progress={dreamSalamP}
                scale={0.94}
                timeSec={localSec}
              />

              {/* Dreamed Golden Silk Infinity Knot ("بصنعة لطافة يعني") */}
              <SilkPeaceKnot x={525} y={965} progress={silkKnotP} scale={1.24} timeSec={localSec} />
            </svg>
          ),
        };
      }}
    />
  );
};
