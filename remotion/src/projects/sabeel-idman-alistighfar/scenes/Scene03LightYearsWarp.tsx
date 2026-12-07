import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import {
  CelestialHourglass,
  CinemaCameraShell,
  MonumentalPortalGate,
  SculptedSilhouette,
  ShatteringChains,
  V3_POSES,
  buildV3SprintPose,
  buildV3WalkPose,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getVoiceRmsAtTime, SABEEL_ISTIGHFAR_CONFIG } from '../config';

/**
 * Scene 3 (16.50s - 24.25s) — Pure Visual Storytelling (ZERO Text):
 * Spoken: "يختصر سنواتٍ ضوئية عمّن لا يستغفر... تبي تقولي كيف؟"
 * Visual Parable:
 * - Act A (0.00s - 3.45s): Blazing diagonal comet-sprint across the cosmic nebula highway.
 * - Act B (3.45s - 5.85s): Wordless Split-World Parable:
 *     * Top world: Radiant traveler soaring effortlessly into an open golden `MonumentalPortalGate`.
 *     * Bottom world: Dim weary figure trudging inches while tethered by dark `ShatteringChains` to a stone anchor
 *       beside a draining `CelestialHourglass`!
 * - Act C (5.85s - 7.75s): On "تبي تقولي كيف؟", camera snaps into a macro rotating golden astrolabe
 *   whose central ornate keyhole unlocks with a beam of light!
 */
export const Scene03LightYearsWarp: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_ISTIGHFAR_CONFIG.starts.s3 / 60}
      getRms={getVoiceRmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_ISTIGHFAR_CONFIG.plates.s3CosmicNebula}
      bgImageOpacity={0.92}
      bgImageScale={1.2}
      skyGradient="radial-gradient(ellipse at 52% 40%, #162B54 0%, #090F22 54%, #03050C 100%)"
      horizonGlowColor="rgba(130, 198, 255, 0.34)"
      particleColor="#FFE49C"
      particleSecondary="#7BC4FF"
      particleCount={52}
      particleSpeed={2.2}
      filmGrainOpacity={0.06}
      renderScene={({ frame, fps, localSec, rms }) => {
        const toSplit = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.45, 4.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const toHow = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.85, 6.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const warpBoom = spring({
          frame,
          fps,
          config: { damping: 11, stiffness: 170 },
        });
        const warpShake =
          localSec < 0.7 ? Math.sin(frame * 3.4) * (1 - localSec / 0.7) * 14 : 0;

        const zoom =
          localSec < 3.45
            ? interpolate(localSec, [0, 0.5, 3.45], [1.28, 1.04, 1.14], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : localSec < 5.85
              ? v3Lerp(1.14, 1.0, toSplit)
              : v3Lerp(1.0, 1.38, toHow);

        const rotateDeg =
          localSec < 3.45 ? -3.2 * (1 - toSplit) : v3Lerp(-3.2, 0, toSplit);

        const cometX = interpolate(localSec, [0, 3.45], [210, 750], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const cometY = interpolate(localSec, [0, 3.45], [1260, 955], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const sprintPose = lerpV3Pose(buildV3SprintPose(localSec * 14), V3_POSES.warpDash, 0.45);

        const topRunnerX = interpolate(localSec, [3.65, 5.75], [150, 845], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const slowWalkX = interpolate(localSec, [3.65, 5.75], [250, 345], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const wearyPose = buildV3WalkPose(localSec * 2.2, true);
        const wearyJoints = computeV3Joints(wearyPose, slowWalkX, 1345, 1.24, 1);

        const keyPop = spring({
          frame: Math.max(0, frame - Math.round(5.95 * fps)),
          fps,
          config: { damping: 12, stiffness: 155 },
        });
        const keyTurnDeg = interpolate(localSec, [6.1, 7.2], [-45, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return {
          camera: { zoom, rotateDeg, shakeX: warpShake, shakeY: warpShake * 0.6 },
          foregroundBlurPx: 4,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s3CometTrail" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#FFE08A" stopOpacity="0.62" />
                  <stop offset="75%" stopColor="#6EC6FF" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#6EC6FF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="s3WarpBeam" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(110, 198, 255, 0.08)" />
                  <stop offset="55%" stopColor="rgba(255, 228, 156, 0.68)" />
                  <stop offset="100%" stopColor="rgba(255, 255, 255, 0.96)" />
                </linearGradient>
              </defs>

              {/* ACT A (0.00s - 3.65s): HYPER-SPEED COSMIC WARP DASH */}
              {toSplit < 0.99 && (
                <g opacity={1 - toSplit}>
                  {Array.from({ length: 30 }).map((_, i) => {
                    const speed = 34 + (i % 5) * 14;
                    const sx = 1280 - ((frame * speed + i * 197) % 1650);
                    const sy = 210 + ((i * 151) % 1480) + (1280 - sx) * 0.22;
                    const len = 110 + (i % 4) * 85;
                    return (
                      <line
                        key={i}
                        x1={sx}
                        y1={sy}
                        x2={sx + len}
                        y2={sy - len * 0.22}
                        stroke={i % 3 === 0 ? '#FFE49C' : '#96D4FF'}
                        strokeWidth={i % 4 === 0 ? 4.5 : 2.2}
                        strokeLinecap="round"
                        opacity={0.44 + (i % 3) * 0.18}
                      />
                    );
                  })}

                  <polygon
                    points={`${cometX + 40},${cometY - 125} ${cometX - 780},${cometY + 145} ${cometX - 780},${cometY + 295} ${cometX + 20},${cometY + 60}`}
                    fill="url(#s3CometTrail)"
                  />

                  {[0, 1, 2].map((i) => {
                    const p = (localSec * 1.35 + i * 0.33) % 1;
                    const rx = cometX - p * 480;
                    const ry = cometY + p * 125;
                    return (
                      <ellipse
                        key={i}
                        cx={rx}
                        cy={ry}
                        rx={36 + p * 95}
                        ry={130 + p * 195}
                        transform={`rotate(-16 ${rx} ${ry})`}
                        fill="none"
                        stroke={i === 0 ? '#FFFFFF' : '#FFE08A'}
                        strokeWidth={5 * (1 - p)}
                        opacity={(1 - p) * 0.8}
                      />
                    );
                  })}

                  <SculptedSilhouette
                    pose={sprintPose}
                    x={cometX}
                    y={cometY}
                    scale={1.6 * (0.85 + warpBoom * 0.15)}
                    facing={1}
                    color="#FFFDF5"
                    backColor="#BBD8F6"
                    glowColor="#FFE49C"
                    rimHighlight="#FFFFFF"
                    showScarf
                    scarfColor="#FFE08A"
                    scarfLength={205}
                    scarfWind={3.5 + rms * 0.8}
                    showShadow={false}
                    showReflection={false}
                    frame={frame}
                  />
                </g>
              )}

              {/* ACT B (3.45s - 6.25s): WORDLESS SPLIT-WORLD CONTRAST */}
              {toSplit > 0.02 && toHow < 0.98 && (
                <g opacity={toSplit * (1 - toHow)}>
                  <rect x="0" y="0" width="1080" height="965" fill="rgba(8, 18, 38, 0.45)" />
                  <rect x="0" y="968" width="1080" height="952" fill="rgba(10, 8, 12, 0.78)" />
                  <line x1="0" y1="965" x2="1080" y2="965" stroke="#FFE08A" strokeWidth="4.5" />

                  {/* TOP WORLD: Radiant traveler sprinting straight into an open golden sanctuary gate */}
                  <rect x="60" y="772" width={Math.max(40, topRunnerX - 40)} height="26" rx="13" fill="url(#s3WarpBeam)" />
                  <line x1="60" y1="785" x2="950" y2="785" stroke="rgba(255, 228, 156, 0.42)" strokeWidth="2.5" strokeDasharray="16 12" />
                  <g transform="translate(935, 785) scale(0.54)">
                    <MonumentalPortalGate x={0} bottomY={0} openProgress={0.92} />
                  </g>
                  <SculptedSilhouette
                    pose={sprintPose}
                    x={topRunnerX}
                    y={652}
                    scale={1.26}
                    facing={1}
                    color="#FFFDF5"
                    backColor="#BBD8F6"
                    glowColor="#FFE49C"
                    showScarf
                    scarfColor="#FFE08A"
                    scarfLength={170}
                    scarfWind={3.5}
                    shadowY={785}
                    showReflection
                    reflectionOpacity={0.28}
                    frame={frame}
                  />

                  {/* BOTTOM WORLD: Dim chained walker dragging heavy iron links while hourglass drains */}
                  <line x1="60" y1="1490" x2="960" y2="1490" stroke="rgba(160, 148, 138, 0.35)" strokeWidth="3" strokeDasharray="10 14" />
                  {/* Heavy iron anchor block behind walker */}
                  <polygon
                    points="95,1490 120,1425 182,1425 205,1490"
                    fill="#1D1A21"
                    stroke="#524C5A"
                    strokeWidth="3"
                  />
                  <ShatteringChains
                    from={{ x: 185, y: 1455 }}
                    to={wearyJoints.pelvis}
                    links={7}
                    breakProgress={0}
                    tensionShake={0.6}
                    frame={frame}
                  />
                  <SculptedSilhouette
                    pose={wearyPose}
                    x={slowWalkX}
                    y={1345}
                    scale={1.24}
                    facing={1}
                    color="#8F8792"
                    backColor="#5A545E"
                    glowColor="#58525B"
                    rimHighlight="rgba(255,255,255,0.14)"
                    showScarf={false}
                    shadowY={1492}
                    showReflection
                    reflectionOpacity={0.14}
                    frame={frame}
                  />
                  {/* Draining hourglass ahead in the dim lower world */}
                  <CelestialHourglass
                    x={840}
                    y={1310}
                    scale={0.86}
                    sandProgress={interpolate(localSec, [3.6, 5.8], [0.25, 0.92], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    })}
                    glowColor="#8A8294"
                    frame={frame}
                  />
                </g>
              )}

              {/* ACT C (5.85s - 7.75s): UNLOCKING CELESTIAL KEYHOLE ASTROLABE (Visual curiosity without words!) */}
              {toHow > 0.02 && (
                <g transform={`translate(540, 1020) scale(${0.65 + keyPop * 0.38})`} opacity={toHow}>
                  <circle cx="0" cy="0" r={260 + rms * 36} fill="rgba(255, 224, 138, 0.18)" />
                  <circle cx="0" cy="0" r="205" fill="rgba(9, 14, 28, 0.9)" stroke="#FFE49C" strokeWidth="5" />
                  <circle
                    cx="0"
                    cy="0"
                    r="238"
                    fill="none"
                    stroke="#7BC4FF"
                    strokeWidth="2.8"
                    strokeDasharray="18 14"
                    strokeDashoffset={-frame * 2.6}
                  />
                  <g transform={`rotate(${frame * 1.4})`}>
                    <polygon
                      points="0,-158 26,-26 158,0 26,26 0,158 -26,26 -158,0 -26,-26"
                      fill="rgba(255, 224, 138, 0.22)"
                      stroke="#FFE49C"
                      strokeWidth="3.5"
                    />
                  </g>
                  {/* Unlocking Golden Keyhole Silhouette glowing bright from within */}
                  <g transform={`rotate(${keyTurnDeg})`}>
                    <circle cx="0" cy="-22" r="36" fill="#FFE49C" />
                    <polygon points="-18,-2 18,-2 28,68 -28,68" fill="#FFE49C" />
                    <circle cx="0" cy="-22" r="18" fill="#FFFDF5" />
                  </g>
                </g>
              )}
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {toSplit < 0.8 &&
                [310, 740, 1180, 1590].map((y, i) => {
                  const fx = 1320 - ((frame * (52 + i * 11) + i * 310) % 1920);
                  return (
                    <line
                      key={i}
                      x1={fx}
                      y1={y}
                      x2={fx + 320}
                      y2={y - 68}
                      stroke="#FFE49C"
                      strokeWidth="9"
                      strokeLinecap="round"
                      opacity={0.34 * (1 - toSplit)}
                    />
                  );
                })}
            </svg>
          ),
        };
      }}
    />
  );
};
