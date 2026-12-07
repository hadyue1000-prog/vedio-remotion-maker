import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  KineticKeywordOverlay,
  SculptedSilhouette,
  V3_POSES,
  computeBallisticArc,
  computePatternInterruptCamera,
  getProportionalPropScale,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_FULUSAK_CONFIG, getFulusakRmsAtTime } from '../config';
import { MinimalGoldCoin } from '../components/StoryVisuals';

/**
 * Scene 3 (8.40s – 12.60s | 136f @ 30fps) — «والفلوس اللي في جيبك النهارده.. في جيب غيرك بكره..»
 * - Crystal-clear spatial Left (Today) -> Right (Tomorrow) storytelling
 * - Golden coin launches in a true curved parabolic arc (`computeBallisticArc`) with gravity Ease-in & subtle catch bounce
 * - Left owner's warm rim light drains into cool blue as glow transfers completely to tomorrow's recipient
 */
export const Scene03CoinsPassToAnother: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_FULUSAK_CONFIG.starts.s3 / SABEEL_FULUSAK_CONFIG.fps}
      getRms={getFulusakRmsAtTime}
      moodPreset="sorrow"
      bgImage={SABEEL_FULUSAK_CONFIG.plates.twilightHall}
      bgImageOpacity={0.82}
      bgImageScale={1.16}
      watermarkText="بُكْرَه"
      watermarkOpacity={0.08}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={20}
      particleSpeed={0.75}
      filmGrainOpacity={0.048}
      renderScene={({ localSec }) => {
        const groundY = 1525;
        const heroScale = 1.92;

        // Pattern Interrupt Camera: slow push + Quick Punch-in when wealth transfers to another (1.55s local = 9.95s global)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 4.53,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.07,
          panXFrom: 24,
          panXTo: -26,
          punches: [
            {
              atSec: 1.55,
              zoomBoost: 0.1,
              panX: -24,
              attackSec: 0.18,
              holdSec: 0.55,
              releaseSec: 1.05,
              vignetteBoost: 0.2,
              microShakePx: 2.2,
            },
          ],
        });

        // Curved Parabolic Ballistic Arc of gold coin from Today's owner (left) to Tomorrow's stranger (right)
        const coinArc = computeBallisticArc({
          localSec,
          startSec: 1.15,
          flightDurationSec: 0.78,
          startX: 358,
          startY: 1218,
          landX: 705,
          groundY: 1228,
          arcHeightPx: 165,
          bounces: 1,
          restitution: 0.24,
          bounceDriftPx: 8,
          spinDegPerSec: 320,
          restRotationDeg: 0,
        });

        const transferProgress = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.15, 2.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Pose Discipline: Left owner offers/loses coin then lowers hand in quiet realization (`idle`);
        // Right recipient stands calm (`idle`), then catches coin neatly in palm (`givingCharity` cupped reach -> `heartTouch`)
        const leftPose =
          localSec < 1.35
            ? lerpV3Pose(
                V3_POSES.idle,
                { ...V3_POSES.givingCharity, torsoLean: 6, rShoulder: 54, rElbow: 48 },
                Easing.out(Easing.cubic)(Math.min(1, localSec / 0.55))
              )
            : lerpV3Pose(
                { ...V3_POSES.givingCharity, torsoLean: 6, rShoulder: 54, rElbow: 48 },
                { ...V3_POSES.idle, headTilt: 14 },
                Easing.inOut(Easing.cubic)(
                  interpolate(localSec, [1.35, 2.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
                )
              );

        const rightCatchT = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.45, 2.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const rightPocketT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.45, 3.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const rightPose =
          localSec < 2.45
            ? lerpV3Pose(
                V3_POSES.idle,
                { ...V3_POSES.givingCharity, torsoLean: 4, rShoulder: 46, rElbow: 56, rHandGesture: 'duaCup' },
                rightCatchT
              )
            : lerpV3Pose(
                { ...V3_POSES.givingCharity, torsoLean: 4, rShoulder: 46, rElbow: 56, rHandGesture: 'duaCup' },
                V3_POSES.heartTouch,
                rightPocketT
              );

        const coinScale = getProportionalPropScale(heroScale, 'notificationBadge') * 2.15;
        const coinOpacity =
          1 -
          Easing.in(Easing.quad)(
            interpolate(localSec, [2.75, 3.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s3LeftWarm" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity={(1 - transferProgress) * 0.24} />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s3RightWarm" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity={transferProgress * 0.3} />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft ambient lighting pools shifting visibly from Left (Today) -> Right (Tomorrow) */}
              <circle cx="295" cy="1220" r="260" fill="url(#s3LeftWarm)" />
              <circle cx="785" cy="1220" r="270" fill="url(#s3RightWarm)" />

              {/* Subtle minimal timeline hairline separating Today (left) and Tomorrow (right) */}
              <line
                x1="540"
                y1="940"
                x2="540"
                y2={groundY + 12}
                stroke="#8CB6F0"
                strokeOpacity="0.24"
                strokeWidth="2"
                strokeDasharray="10 10"
              />

              {/* Subtle curved parabolic dotted guide trail behind the flying coin */}
              {localSec >= 1.15 && localSec <= 2.6 && (
                <path
                  d="M 358 1218 Q 535 900 705 1228"
                  fill="none"
                  stroke="#FFE49C"
                  strokeOpacity={0.34 * (1 - Math.max(0, (localSec - 2.05) / 0.55))}
                  strokeWidth="2.2"
                  strokeDasharray="8 10"
                />
              )}

              {/* LEFT FIGURE — Today's Owner (warm gold fades into cool twilight blue as coin leaves!) */}
              <SculptedSilhouette
                pose={leftPose}
                x={275}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                thobePreset="charcoal"
                headwear="taqiyah"
                moodPreset="sorrow"
                rimHighlight={transferProgress > 0.45 ? '#8CB6F0' : '#FFE49C'}
                glowColor={transferProgress > 0.45 ? '#6E94C4' : '#FFE49C'}
                opacity={1 - transferProgress * 0.22}
                timeSec={localSec}
              />

              {/* RIGHT FIGURE — Tomorrow's Recipient (illuminates warmly as the gold arrives!) */}
              <SculptedSilhouette
                pose={rightPose}
                x={805}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={-1}
                thobePreset="slate"
                headwear="none"
                moodPreset="sorrow"
                rimHighlight={transferProgress > 0.45 ? '#FFE49C' : '#96B2D4'}
                glowColor="#FFE49C"
                innerHeartGlow={transferProgress * 0.2}
                timeSec={localSec}
              />

              {/* Parabolic Ballistic Gold Coin transferring across the timeline */}
              {coinOpacity > 0.02 && (
                <MinimalGoldCoin
                  x={coinArc.x}
                  y={coinArc.y}
                  scale={coinScale}
                  rotationDeg={coinArc.rotationDeg}
                  scaleX={coinArc.scaleX}
                  scaleY={coinArc.scaleY}
                  opacity={coinOpacity}
                />
              )}
            </svg>
          ),
          overlay: (
            <KineticKeywordOverlay
              cues={[
                {
                  text: 'فِي جَيْبِ غَيْرِك بُكْرَه',
                  startSec: 1.55,
                  durationSec: 1.85,
                  tone: 'frost',
                  position: 'upper',
                },
              ]}
              timeSec={localSec}
            />
          ),
        };
      }}
    />
  );
};
