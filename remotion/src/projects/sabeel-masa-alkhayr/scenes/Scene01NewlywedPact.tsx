import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { SABEEL_MASA_ALKHAYR_CONFIG, getMasaRmsAtTime } from '../config';
import { ModestWifeSilhouette, WIFE_POSES, lerpWifePose } from '../components/ModestWifeSilhouette';
import { FrostGreetingWave, SalamPeaceRibbon, WeddingBandsEmblem } from '../components/StoryMotifs';

/**
 * Scene 1 (0.00s - 13.83s | 425f @ 30fps) — «شرط أول الزواج»
 * Newlywed couple in a warm sunlit Arab living room establishing the Two-Mood Greeting Code:
 *   - 0.00s–3.00s: Intertwined golden wedding bands + earnest pact conversation
 *   - 3.10s–8.63s: Chilly slate-blue mood flip -> stiff formal wave + Frost Crescent ("مساء الخير") -> Frosty Sun ("صباح الخير")
 *   - 8.80s–13.83s: Warm honey-amber bloom -> welcoming open arms + Golden Olive Peace Ribbon ("السلام عليكم في الصباح وفي المساء")
 */
export const Scene01NewlywedPact: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_MASA_ALKHAYR_CONFIG.starts.s1 / SABEEL_MASA_ALKHAYR_CONFIG.fps}
      getRms={getMasaRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_MASA_ALKHAYR_CONFIG.plates.warmLivingRoom}
      bgImageOpacity={0.92}
      bgImageScale={1.14}
      skyGradient="radial-gradient(ellipse at 50% 25%, #3B281B 0%, #1B120C 62%, #0C0806 100%)"
      horizonGlowColor="rgba(255, 212, 138, 0.22)"
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={16}
      particleSpeed={0.65}
      filmGrainOpacity={0.045}
      vignetteStrength={0.74}
      showLightShafts={true}
      lightShaftColor="rgba(255, 224, 152, 0.14)"
      renderScene={({ localSec, rms }) => {
        const groundY = 1605;

        // Mood arcs synchronized cleanly to spoken lines
        const coldEnter = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.0, 3.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const warmReturn = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.65, 9.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const coldPhase = coldEnter * (1 - warmReturn);

        const ringsOpacity =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [0.0, 0.45], [0.7, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.cubic)(
              interpolate(localSec, [2.75, 3.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        // Frost greeting waves: Evening Crescent (3.65s-6.8s) -> Morning Frosty Sun (7.05s-8.7s)
        const eveningFrost =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [3.65, 4.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [6.35, 6.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));
        const morningFrost =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [7.0, 7.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [8.45, 8.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        // Warm Salam Peace Ribbon (9.2s-13.83s) + Day/Night golden pair ("في الصباح وفي المساء" @ 11.7s)
        const salamProgress = Easing.out(Easing.cubic)(
          interpolate(localSec, [9.2, 10.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const dayNightPair = Easing.out(Easing.cubic)(
          interpolate(localSec, [11.65, 12.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Camera choreography: Frame-0 action hook (starts closer, reveals couple, subtly shifts during cold vs warm)
        const openReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.0, 2.3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const warmPush = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [9.0, 11.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 1.24 - openReveal * 0.23 + coldPhase * 0.05 + warmPush * 0.08;
        const panX = (1 - openReveal) * -32 - coldPhase * 12 + warmPush * 6;
        const panY = (1 - openReveal) * -75 - warmPush * 24;

        // Bespoke expressive husband acting poses (facing left toward wife)
        const explainPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: 6,
          headTilt: 4 + Math.sin(localSec * 4.5) * 2.5,
          lShoulder: 16,
          lElbow: 54,
          rShoulder: 46 + rms * 14,
          rElbow: 68,
          lHandGesture: 'relaxed',
          rHandGesture: 'openSpread',
        };
        const formalColdPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -5,
          spineCurve: -2,
          headTilt: -8,
          lShoulder: -8,
          lElbow: 22,
          rShoulder: 64 + Math.sin(localSec * 5.2) * 5,
          rElbow: 64,
          lHandGesture: 'relaxed',
          rHandGesture: 'openSpread',
        };
        const warmWelcomePose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: 8,
          headTilt: 2,
          lShoulder: 36,
          lElbow: 52,
          rShoulder: 54 + rms * 10,
          rElbow: 46,
          lHandGesture: 'openSpread',
          rHandGesture: 'heartRest',
        };

        let husbandPose = lerpV3Pose(explainPose, formalColdPose, coldEnter);
        husbandPose = lerpV3Pose(husbandPose, warmWelcomePose, warmReturn);

        // Wife expressive listening -> curious -> warm agreement
        let wifePose = lerpWifePose(WIFE_POSES.listeningStanding, WIFE_POSES.curiousTilt, coldEnter);
        wifePose = lerpWifePose(wifePose, WIFE_POSES.warmAgreement, warmReturn);

        const husbandX = 748 + coldPhase * 22 - warmReturn * 24;
        const wifeX = 328 - coldPhase * 12 + warmReturn * 16;

        const moodTint =
          coldPhase > 0.04
            ? `rgba(22, 52, 96, ${(coldPhase * 0.34).toFixed(3)})`
            : warmReturn > 0.04
              ? `rgba(255, 198, 108, ${(warmReturn * 0.1).toFixed(3)})`
              : undefined;

        return {
          camera: { zoom, panX, panY },
          moodTint,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s1StageGlow" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor={coldPhase > 0.35 ? '#88C0F5' : '#FFE49C'}
                    stopOpacity={0.22 + warmReturn * 0.14}
                  />
                  <stop offset="100%" stopColor="#140E0B" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft ambient halo behind the couple */}
              <ellipse cx="540" cy="1160" rx="410" ry="320" fill="url(#s1StageGlow)" />

              {/* Focal visual story emblem above the couple (1 clean focal metaphor at a time!) */}
              <WeddingBandsEmblem x={540} y={760} scale={1.12} opacity={ringsOpacity} timeSec={localSec} />

              <FrostGreetingWave
                x={560}
                y={885}
                direction={-1}
                variant="evening"
                progress={eveningFrost}
                scale={1.24}
                timeSec={localSec}
              />
              <FrostGreetingWave
                x={560}
                y={885}
                direction={-1}
                variant="morning"
                progress={morningFrost}
                scale={1.24}
                timeSec={localSec}
              />

              <SalamPeaceRibbon
                x={540}
                y={875}
                direction={-1}
                showDayNightPair={dayNightPair}
                progress={salamProgress}
                scale={1.24}
                timeSec={localSec}
              />

              {/* WIFE (أم أحمد): Modest Rosewood Abaya & Pearl-Sand Hijab, facing right */}
              <ModestWifeSilhouette
                pose={wifePose}
                x={wifeX}
                groundY={groundY}
                scale={1.98}
                facing={1}
                rimHighlight={coldPhase > 0.35 ? '#CBE4FF' : '#FFF1DF'}
                glowColor={coldPhase > 0.35 ? '#7CB4ED' : '#FFE49C'}
                glowStrength={0.18 + warmReturn * 0.14}
                timeSec={localSec}
              />

              {/* HUSBAND (أبو أحمد): Consistent Tailored Ivory Arabic Thobe & Taqiyah, facing left (ZERO cape!) */}
              <SculptedSilhouette
                pose={husbandPose}
                x={husbandX}
                y={groundY}
                groundY={groundY}
                scale={2.08}
                facing={-1}
                thobePreset="ivory"
                headwear="taqiyah"
                rimHighlight={coldPhase > 0.35 ? '#BCE2FF' : '#FFF8E2'}
                glowColor={coldPhase > 0.35 ? '#88C2F8' : '#FFE49C'}
                innerHeartGlow={0.08 + warmReturn * 0.24}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
