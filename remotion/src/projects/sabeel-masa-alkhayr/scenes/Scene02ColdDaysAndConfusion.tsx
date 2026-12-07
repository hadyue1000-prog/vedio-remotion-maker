import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  buildV3WalkPose,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { SABEEL_MASA_ALKHAYR_CONFIG, getMasaRmsAtTime } from '../config';
import { ModestWifeSilhouette, WIFE_POSES, lerpWifePose } from '../components/ModestWifeSilhouette';
import { DayNightTimeArc, FrostGreetingWave, SwirlingConfusionArcs } from '../components/StoryMotifs';

/**
 * Scene 2 (13.83s - 23.23s | 292f @ 30fps) — «أيام البرود والحيرة»
 * Moody Arab home hallway:
 *   - localSec 0.00s–2.60s: Calm lingering harmony, then cool dusk falls as husband enters through central archway
 *   - localSec 2.60s–6.00s: Rapid Evening -> Morning chilly greetings ("مساء الخير يا أم أحمد! صباح الخير يا أم أحمد!")
 *                           with arched skylight flipping crescent -> frosty sun & chilly waves brushing past her!
 *   - localSec 6.00s–9.73s: Husband turns away stubbornly; camera pushes in tight on Wife's classic puzzled shrug
 *                           ("والمرأة لا تدري: طب أنا عملت إيه؟ طب يقول لي! ما حصلش.") with swirling zero-text confusion arcs!
 */
export const Scene02ColdDaysAndConfusion: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_MASA_ALKHAYR_CONFIG.starts.s2 / SABEEL_MASA_ALKHAYR_CONFIG.fps}
      getRms={getMasaRmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_MASA_ALKHAYR_CONFIG.plates.duskHallway}
      bgImageOpacity={0.93}
      bgImageScale={1.15}
      skyGradient="radial-gradient(ellipse at 50% 42%, #1C2B42 0%, #0F1724 58%, #070B12 100%)"
      horizonGlowColor="rgba(122, 176, 232, 0.20)"
      particleColor="#A8D0F5"
      particleSecondary="#6D86A8"
      particleCount={16}
      particleSpeed={0.75}
      filmGrainOpacity={0.045}
      vignetteStrength={0.82}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const groundY = 1605;

        // Warm archway start -> chilly arrival (2.2s) -> morning flip (4.6s) -> bewildered close-up (6.0s)
        const chillArrival = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.1, 3.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const dayFlip = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.4, 5.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const confusionPush = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.95, 7.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const stalledEnd = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.1, 8.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Camera choreography: Wide hallway -> subtle dolly -> tight comic push onto bewildered Wife!
        const zoom = 1.02 + chillArrival * 0.04 + confusionPush * 0.3;
        const panX = confusionPush * 138;
        const panY = -confusionPush * 95;

        // Husband emerges from the central hallway archway (x=545 -> x=760 -> walks off right x=910 turning back)
        const walkInT = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.85, 3.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const walkAwayT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.85, 7.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const husbandX = 550 + walkInT * 205 + walkAwayT * 175;
        const husbandGroundY = 1465 + walkInT * 140;
        const husbandScale = 1.62 + walkInT * 0.44;
        const husbandFacing: 1 | -1 = localSec >= 6.05 ? 1 : -1;

        const walkPose = buildV3WalkPose(localSec * 5.8, false);
        const stiffWavePose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -4,
          headTilt: -6,
          lShoulder: -6,
          lElbow: 18,
          rShoulder: 62 + Math.sin(localSec * 7.5) * 8,
          rElbow: 64,
          lHandGesture: 'relaxed',
          rHandGesture: 'openSpread',
        };

        const isWalkingIn = interpolate(localSec, [1.85, 3.15, 3.55], [1, 1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const isWalkingOut = interpolate(localSec, [5.8, 6.2, 7.6], [0, 1, 0.25], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        let husbandPose = lerpV3Pose(stiffWavePose, walkPose, Math.max(isWalkingIn, isWalkingOut));
        if (localSec < 1.85) {
          husbandPose = V3_POSES.idle;
        }

        // Wife: calm waiting -> startled curious tilt -> full puzzled shrug ("طب أنا عملت إيه؟!")
        const curiousT = Easing.out(Easing.cubic)(
          interpolate(localSec, [3.2, 4.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        let wifePose = lerpWifePose(WIFE_POSES.listeningStanding, WIFE_POSES.curiousTilt, curiousT);
        const shrugPose = {
          ...WIFE_POSES.puzzledShrug,
          headTilt: -10 + Math.sin(localSec * 5.2) * (1 - stalledEnd * 0.85) * 6,
        };
        wifePose = lerpWifePose(wifePose, shrugPose, confusionPush);

        // Chilly waves synced to "مساء الخير يا أم أحمد!" (3.3s-4.5s) and "صباح الخير يا أم أحمد!" (4.65s-5.95s)
        const eveningWave =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [3.25, 3.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [4.25, 4.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));
        const morningWave =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [4.65, 5.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [5.65, 6.08], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        const skylightOpacity =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [2.75, 3.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 - confusionPush);

        const confusionOpacity = Easing.out(Easing.cubic)(
          interpolate(localSec, [6.2, 6.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const husbandOpacity = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.5, 2.3], [0.22, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: { zoom, panX, panY },
          moodTint:
            localSec < 2.2
              ? `rgba(255, 196, 118, ${(0.12 * (1 - chillArrival)).toFixed(3)})`
              : `rgba(18, 42, 78, ${(0.18 + eveningWave * 0.14 + morningWave * 0.12 + stalledEnd * 0.14).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Arched Clerestory Day/Night Medallion flipping Crescent -> Frosty Sun cleanly above the hallway arch */}
              <DayNightTimeArc
                x={540}
                y={590}
                dayMix={dayFlip}
                opacity={skylightOpacity}
                timeSec={localSec}
              />

              {/* HUSBAND entering from hallway arch in Slate Thobe, brushing past with cold waves, then turning away */}
              <g opacity={husbandOpacity}>
                <SculptedSilhouette
                  pose={husbandPose}
                  x={husbandX}
                  y={husbandGroundY}
                  groundY={husbandGroundY}
                  scale={husbandScale}
                  facing={husbandFacing}
                  thobePreset="slate"
                  headwear="taqiyah"
                  rimHighlight="#C8E4FF"
                  glowColor="#7AB8F0"
                  innerHeartGlow={0.04}
                  timeSec={localSec}
                />
              </g>

              {/* Rapid cold waves drifting past her ("مساء الخير! صباح الخير!") */}
              <FrostGreetingWave
                x={560}
                y={960}
                direction={-1}
                variant="evening"
                progress={eveningWave}
                scale={1.06}
                timeSec={localSec}
              />
              <FrostGreetingWave
                x={560}
                y={960}
                direction={-1}
                variant="morning"
                progress={morningWave}
                scale={1.06}
                timeSec={localSec}
              />

              {/* WIFE standing on left side of hallway -> puzzled open-palm shrug ("طب أنا عملت إيه؟!") */}
              <ModestWifeSilhouette
                pose={wifePose}
                x={350}
                groundY={groundY}
                scale={1.98}
                facing={1}
                rimHighlight={confusionPush > 0.3 ? '#FFE4C8' : '#C8E2FC'}
                glowColor={confusionPush > 0.3 ? '#E6C9A8' : '#7AB8F0'}
                glowStrength={0.18 + confusionPush * 0.14}
                timeSec={localSec}
              />

              {/* Abstract zero-text swirling confusion rings right above bewildered Wife */}
              <SwirlingConfusionArcs
                x={365}
                y={935}
                intensity={confusionOpacity}
                stalled={stalledEnd}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
