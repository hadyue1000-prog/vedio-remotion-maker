import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  ModernWallClock,
  SculptedSilhouette,
  V3_POSES,
  computeBallisticArc,
  computePatternInterruptCamera,
  computeSmoothPivot,
  computeWalkLocomotion,
  getProportionalPropScale,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_WASWASAT_ALNAFS_CONFIG,
  V9_THOBE_STYLE,
  getWaswasahRmsAtTime,
} from '../config';
import {
  MinimalFlatPhone,
  MinimalNightSideTable,
  MinimalNostalgiaHalo,
  MinimalWarningEmbersFloor,
} from '../components/StoryVisuals';

/**
 * Scene 3 (16.43s – 30.40s | 429f @ 30fps) — 100% Pure Visual (ZERO Text!)
 * Spoken:
 *  - 0.00–1.55s (16.43–17.98s): «تسكت شوية..» (quiet ticking calm)
 *  - 1.55–6.80s (17.98–23.23s): «تلاقيها شوية تقولك: الله! فين أيام فلانة؟ مكنش حد أحنّ عليك منها!»
 *  - 6.80–10.47s (23.23–26.90s): «ما تتصل كده التليفون قدامك أهو! — يا بنتي تُبت!»
 *  - 10.47–13.97s (26.90–30.40s): «(ضحكة) الله يخرب بيتك! هتودينا جهنم!»
 *
 * Comedic-Realistic Visual Parable + Real Ballistic Phone Toss (`computeBallisticArc`):
 * - Hero (`ivory` thobe) stands calmly reading (`holdingBook`) thinking peace has returned.
 * - Translucent Nafs-Shadow tiptoes stealthily back (`1.3..3.4s`, slow sneaky short steps!) right to the EXACT SAME
 *   table & phone, reviving it with a dreamy rose-gold `MinimalNostalgiaHalo` (`1.7s` peak!) and pointing insistently!
 * - At `8.6s` («يا بنتي تُبت!» — Quick Punch-In!): Hero snaps back toward the table, steps briskly (`8.6..9.3s`),
 *   and tosses the phone cleanly away leftward in a real parabolic arc (`computeBallisticArc` with 2 soft floor bounces!)!
 * - At `11.4s` («الله يخرب بيتك! هتودينا جهنم!»): Brief fiery crimson floor ember flicker (`MinimalWarningEmbersFloor`)
 *   while Hero grips his head in comedic exasperation shaking it left-right (`headYaw` oscillation) as Nafs backs off!
 */
export const Scene03NafsSneaksBack: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_WASWASAT_ALNAFS_CONFIG.starts.s3 / SABEEL_WASWASAT_ALNAFS_CONFIG.fps}
      getRms={getWaswasahRmsAtTime}
      moodPreset="comedic"
      bgImage={SABEEL_WASWASAT_ALNAFS_CONFIG.plates.nightDeskRoom}
      bgImageOpacity={0.9}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#F3A2BA"
      particleCount={22}
      particleSpeed={0.76}
      filmGrainOpacity={0.05}
      renderScene={({ localSec }) => {
        const groundY = 1565;
        const heroScale = 2.02;
        const tableX = 815;

        // Pattern Interrupt Camera: synced to "الله! فين أيام فلانة" (1.7s), "يا بنتي تبت!" (9.35s), and "هتودينا جهنم!" (12.0s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 13.97,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.1,
          panXFrom: 14,
          panXTo: -14,
          panYFrom: 10,
          panYTo: -14,
          interruptCadenceSec: 2.55,
          punches: [
            {
              atSec: 1.7, // Global 18.13s peak (0.913): Nostalgia halo blooms over phone!
              zoomBoost: 0.06,
              panX: -18,
              attackSec: 0.18,
              holdSec: 0.4,
              releaseSec: 0.9,
              vignetteBoost: 0.1,
              microShakePx: 1.2,
            },
            {
              atSec: 9.35, // Global 25.78s peak (0.826): «يا بنتي تُبت!» + ballistic phone toss!
              zoomBoost: 0.11,
              panX: 16,
              panY: -12,
              attackSec: 0.14,
              holdSec: 0.45,
              releaseSec: 0.95,
              vignetteBoost: 0.18,
              microShakePx: 3.0,
            },
            {
              atSec: 12.0, // Global 28.43s peak: «هتودينا جهنم!»
              zoomBoost: 0.12,
              panY: -18,
              attackSec: 0.15,
              holdSec: 0.55,
              releaseSec: 1.05,
              vignetteBoost: 0.24,
              microShakePx: 3.2,
            },
          ],
        });

        // 1. Hero: Calmly reading (`holdingBook`, center `x = 535`) -> notices phone lighting up -> brisk stride to table -> tosses phone -> comedic exasperation!
        const heroApproach = computeWalkLocomotion({
          localSec,
          startSec: 8.35,
          endSec: 9.25,
          fromX: 535,
          toX: 675,
          scale: heroScale,
          bobPercent: 0.036,
          restPose: V3_POSES.idle,
        });
        const heroPivotBack = computeSmoothPivot(localSec, 10.2, 0.65, 1, -1);

        const hX = heroApproach.x;
        const hBob = heroApproach.bobOffsetPx;
        const hFacing = localSec < 10.2 ? 1 : heroPivotBack.facing;
        const hTurnScale = localSec >= 10.2 && localSec < 10.85 ? heroPivotBack.turnScaleX : 1;

        const peekSideT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.8, 6.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const tossT = Easing.out(Easing.cubic)(
          interpolate(localSec, [9.25, 9.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const exasperatedT = Easing.out(Easing.cubic)(
          interpolate(localSec, [11.1, 11.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let heroPose: V3Pose = V3_POSES.holdingBook;
        if (localSec >= 5.8 && localSec < 8.35) {
          heroPose = lerpV3Pose(
            V3_POSES.holdingBook,
            { ...V3_POSES.dialogueListen, headTilt: 4 },
            peekSideT
          );
        } else if (localSec >= 8.35 && localSec < 9.25) {
          heroPose = heroApproach.pose;
        } else if (localSec >= 9.25 && localSec < 10.2) {
          // Sweeping toss pose launching the phone leftward in a curved ballistic arc!
          heroPose = lerpV3Pose(
            V3_POSES.protectiveEmbraceStand,
            { ...V3_POSES.radiantRelease, torsoLean: -4, rShoulder: 105, lShoulder: 92, headTilt: -10 },
            tossT
          );
        } else if (localSec >= 10.2 && localSec < 11.1) {
          heroPose = lerpV3Pose(V3_POSES.radiantRelease, V3_POSES.idle, heroPivotBack.progress);
        } else if (localSec >= 11.1) {
          // Hilarious exasperated hands-raised / head-shake reaction ("الله يخرب بيتك هتودينا جهنم!")
          heroPose = lerpV3Pose(
            V3_POSES.idle,
            {
              ...V3_POSES.weepingContrition,
              pelvisDrop: 0,
              lHip: -6,
              lKnee: -3,
              rHip: 8,
              rKnee: -3,
              torsoLean: 8,
              headTilt: -6,
              lShoulder: 56,
              lElbow: 108,
              rShoulder: 62,
              rElbow: 112,
              lHandGesture: 'openSpread',
              rHandGesture: 'openSpread',
            },
            exasperatedT
          );
        }

        // Comedic head shake left-right during "الله يخرب بيتك هتودينا جهنم!" (11.2s..13.8s)
        const headYaw =
          localSec >= 11.2
            ? Math.sin((localSec - 11.2) * 8.5) * 0.72 * exasperatedT
            : localSec >= 10.2 && localSec < 10.85
              ? heroPivotBack.headYaw
              : localSec >= 5.5 && localSec < 8.35
                ? 0.55 * peekSideT
                : 0;

        // 2. Translucent Inner Nafs-Shadow: Silent pause (0..1.2s) -> Sneaks quietly right back behind Hero's shoulder (1.2..3.6s) -> Gestures insistently (6.6..9.1s) -> Flees sheepishly!
        const nafsSneak = computeWalkLocomotion({
          localSec,
          startSec: 1.15,
          endSec: 3.65,
          fromX: 115,
          toX: 375,
          scale: 1.92,
          weary: true,
          bobPercent: 0.032,
          restPose: V3_POSES.dialogueExplain,
        });
        const nafsRetreat = computeWalkLocomotion({
          localSec,
          startSec: 9.5,
          endSec: 11.8,
          fromX: 375,
          toX: 195,
          scale: 1.92,
          bobPercent: 0.035,
          phaseOffset: nafsSneak.walkPhase,
          restPose: V3_POSES.heavyTrudge,
        });

        const nafsX = localSec < 9.5 ? nafsSneak.x : nafsRetreat.x;
        const nafsBob = localSec < 9.5 ? nafsSneak.bobOffsetPx : nafsRetreat.bobOffsetPx;
        const nafsFacing: 1 | -1 = localSec < 9.5 ? 1 : -1;
        const nafsAlpha =
          Easing.out(Easing.quad)(
            interpolate(localSec, [1.15, 2.0], [0, 0.48], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [11.4, 13.6], [0, 0.4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        const insistT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.6, 7.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const nafsPose =
          localSec < 3.65
            ? nafsSneak.pose
            : localSec < 9.5
              ? lerpV3Pose(V3_POSES.dialogueExplain, V3_POSES.pointingHorizon, insistT)
              : nafsRetreat.pose;

        // 3. Ballistic Phone Toss (`computeBallisticArc` at 9.35s — curved arc + 2 damped bounces on left floor!)
        const phoneArc = computeBallisticArc({
          localSec,
          startSec: 9.35,
          flightDurationSec: 0.68,
          startX: tableX,
          startY: groundY - 228,
          landX: 225,
          groundY: groundY - 18,
          arcHeightPx: 195,
          bounces: 2,
          restitution: 0.34,
          spinDegPerSec: -290,
          initialRotationDeg: 0,
          restRotationDeg: 86,
        });

        const nostalgiaReveal =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [1.65, 2.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.cubic)(
              interpolate(localSec, [9.15, 9.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        const phoneLit =
          Easing.out(Easing.quad)(
            interpolate(localSec, [1.65, 2.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) * (localSec >= 9.35 ? 0.15 : 1);

        // Brief comedic-dramatic ember warning glow on "هتودينا جهنم!" (11.65s..13.97s)
        const emberGlow = Easing.out(Easing.cubic)(
          interpolate(localSec, [11.65, 12.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const clockScale = getProportionalPropScale(heroScale, 'wallClock') * 1.12;

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost + emberGlow * 0.12,
          contrastBoost: cam.contrastBoost,
          moodTint: emberGlow > 0.05 ? `rgba(255, 86, 60, ${(emberGlow * 0.12).toFixed(3)})` : undefined,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Wall Clock quietly ticking through "تسكت شوية" */}
              <ModernWallClock
                x={820}
                y={690}
                scale={clockScale}
                speedMultiplier={1}
                timeSec={localSec + 10}
              />

              {/* Brief comedic-dramatic floor ember warning glow ("هتودينا جهنم!") */}
              <MinimalWarningEmbersFloor groundY={groundY} intensity={emberGlow} timeSec={localSec} />

              {/* Side Table + Floating Rose-Gold Nostalgia Halo above the EXACT SAME phone */}
              <MinimalNightSideTable x={tableX} groundY={groundY - 4} moodPreset={emberGlow > 0.3 ? 'awe' : 'comedic'} />
              <MinimalNostalgiaHalo cx={tableX} cy={groundY - 375} reveal={nostalgiaReveal} timeSec={localSec} />

              {/* Translucent Inner Nafs-Shadow sneaking right back to the phone -> retreating! */}
              {nafsAlpha > 0.02 && (
                <g opacity={nafsAlpha}>
                  <SculptedSilhouette
                    {...V9_THOBE_STYLE}
                    pose={nafsPose}
                    viewAngle="threeQuarter"
                    facing={nafsFacing}
                    x={nafsX}
                    y={groundY - 14 - nafsBob}
                    groundY={groundY - 14}
                    scale={1.92}
                    color="#6B4258"
                    backColor="#3D2233"
                    rimHighlight="#F6B8C8"
                    glowColor="#F3A2BA"
                    headwear="none"
                    moodPreset="sorrow"
                    showReflection={false}
                    timeSec={localSec + 0.3}
                  />
                </g>
              )}

              {/* Hero Believer: Calm reading -> Brisk stride -> Ballistic phone toss -> Comedic exasperation! */}
              <g
                transform={`translate(${hX.toFixed(1)}, 0) scale(${hTurnScale.toFixed(3)}, 1) translate(${(-hX).toFixed(1)}, 0)`}
              >
                <SculptedSilhouette
                  {...V9_THOBE_STYLE}
                  pose={heroPose}
                  viewAngle="threeQuarter"
                  facing={hFacing}
                  headYaw={headYaw}
                  x={hX}
                  y={groundY - hBob}
                  groundY={groundY}
                  scale={heroScale}
                  thobePreset="ivory"
                  headwear="none"
                  moodPreset={emberGlow > 0.3 ? 'awe' : 'comedic'}
                  rimHighlight={emberGlow > 0.3 ? '#FF9A88' : '#FFF4D2'}
                  innerHeartGlow={0.14}
                  timeSec={localSec}
                />
              </g>

              {/* Glowing Phone launching into true curved parabolic flight (`computeBallisticArc`) with 2 bounces! */}
              <MinimalFlatPhone
                x={phoneArc.x}
                y={phoneArc.y}
                scale={1.15}
                rotationDeg={phoneArc.rotationDeg}
                scaleX={phoneArc.scaleX}
                scaleY={phoneArc.scaleY}
                glowIntensity={phoneLit}
                ringing={localSec < 9.35 ? phoneLit : 0}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
