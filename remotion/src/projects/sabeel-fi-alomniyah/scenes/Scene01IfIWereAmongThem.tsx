import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import {
  CinemaCameraShell,
  HeartLightCore,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getOmniyahRmsAtTime, SABEEL_OMNIYAH_CONFIG } from '../config';

/**
 * Scene 1 (0.00s - 10.45s) — Animated Short Film Act 1 (ZERO Text):
 * Audio: "وأنا لو كنت في وسط الناس اللي ماتوا إمبارح يا نفس دول... لو أنا كنت معاهم،
 *         كان زماني دلوقتي قاعد أبكي وأعيط في القبر وأصوّت وأقول: طلّعوني بس يوم واحد! صح؟"
 *
 * Visual Film Direction:
 * - 0.00s - 4.30s (Hillside Overlooking Yesterday's Graves):
 *   Immediate Frame-0 dramatic composition on the twilight hillside path (`bg-01-twilight-graves-mist.jpg`).
 *   From the 5 earthen burial mounds, 5 pale translucent departed silhouettes gently dissolve upward into
 *   silver mist, while our cloaked Protagonist (`x=675`) and his trembling smoky-indigo Soul-double (`x=535`) watch in awe.
 * - 4.30s - 10.45s (Plunging Underground Into the Imagined Grave):
 *   Camera plunges vertically through the earth cross-section into a claustrophobic sealed stone grave chamber!
 *   Trapped beneath heavy stone slabs, our Protagonist drops to his knees and pounds desperately upward on the
 *   stone ceiling at vocal peaks `8.12s` & `9.33s` ("طلّعوني بس يوم واحد!") as dust rains down and a single
 *   golden Sun-Day orb gleams impossibly out of reach above the sealed stone!
 */
export const Scene01IfIWereAmongThem: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_OMNIYAH_CONFIG.starts.s1 / 60}
      getRms={getOmniyahRmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_OMNIYAH_CONFIG.plates.s1TwilightGraves}
      bgImageOpacity={0.94}
      bgImageScale={1.18}
      skyGradient="radial-gradient(ellipse at 50% 28%, #1C273D 0%, #0D111C 58%, #040508 100%)"
      horizonGlowColor="rgba(235, 178, 108, 0.24)"
      particleColor="#C8D6EA"
      particleSecondary="#E6C9A8"
      particleCount={38}
      particleSpeed={0.95}
      filmGrainOpacity={0.07}
      vignetteStrength={0.92}
      renderScene={({ frame, fps, localSec, rms }) => {
        // Underground cross-section plunge at 4.30s ("لو أنا كنت معاهم...")
        const plunge = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.15, 5.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Two desperate upward pounds on "طلعوني بس يوم واحد!" (8.12s & 9.33s)
        const pound1 = spring({
          frame: Math.max(0, frame - Math.round(7.95 * fps)),
          fps,
          config: { damping: 9, stiffness: 210 },
        });
        const pound2 = spring({
          frame: Math.max(0, frame - Math.round(9.15 * fps)),
          fps,
          config: { damping: 9, stiffness: 220 },
        });
        const poundHit =
          (localSec > 7.95 && localSec < 8.55 ? Math.sin(((localSec - 7.95) / 0.6) * Math.PI) : 0) +
          (localSec > 9.15 && localSec < 9.85 ? Math.sin(((localSec - 9.15) / 0.7) * Math.PI) * 1.25 : 0);

        const zoom =
          plunge < 0.02
            ? interpolate(localSec, [0, 4.15], [1.14, 1.02], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            : v3Lerp(1.02, 1.26, plunge) + poundHit * 0.08;

        const panY = v3Lerp(-25, 45, plunge);
        const shakeX = poundHit * Math.sin(frame * 3.8) * 14 + (plunge > 0.8 ? Math.sin(frame * 1.9) * rms * 5 : 0);
        const shakeY = poundHit * Math.cos(frame * 3.3) * 11;

        // 5 earthen grave mound coordinates matching bg-01-twilight-graves-mist.jpg
        const graveMounds = [
          { x: 265, y: 865, s: 0.68, delay: 0.0 },
          { x: 505, y: 780, s: 0.56, delay: 0.35 },
          { x: 745, y: 805, s: 0.54, delay: 0.7 },
          { x: 710, y: 1060, s: 0.78, delay: 0.2 },
          { x: 260, y: 1245, s: 0.92, delay: 0.5 },
        ];

        // Act 1B underground grave geometry
        const graveFloorY = 1655;
        const slabY = 925 - poundHit * 10;
        const trappedPose = lerpV3Pose(
          V3_POSES.burdenedKneel,
          V3_POSES.trappedPush,
          0.45 + Math.min(1, pound1 * 0.35 + pound2 * 0.35)
        );
        const trappedHeroY = graveFloorY - v3Lerp(155, 195, Math.min(1, pound1 * 0.5 + pound2 * 0.5)) - poundHit * 18;
        const trappedJoints = computeV3Joints(trappedPose, 540, trappedHeroY, 1.56, 1);

        return {
          camera: { zoom, panY, shakeX, shakeY },
          bgImageOpacityOverride: 0.94 * (1 - plunge * 0.86),
          foregroundBlurPx: 4.5,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s1MistBand" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(195, 212, 235, 0.26)" />
                  <stop offset="55%" stopColor="rgba(195, 212, 235, 0.11)" />
                  <stop offset="100%" stopColor="rgba(195, 212, 235, 0)" />
                </radialGradient>
                <linearGradient id="s1EarthCut" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1D1714" stopOpacity="0.92" />
                  <stop offset="35%" stopColor="#120E0C" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#050404" stopOpacity="0.98" />
                </linearGradient>
                <radialGradient id="s1OneDaySun" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="1" />
                  <stop offset="38%" stopColor="#FFE08A" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* ================= ACT 1A (0.00s - 4.8s): HILLSIDE GRAVES & DEPARTED SOULS ================= */}
              {plunge < 0.98 && (
                <g opacity={1 - plunge} transform={`translate(0, ${-plunge * 950})`}>
                  {/* Drifting twilight mist ribbons across the mounds */}
                  {[890, 1110, 1340].map((my, idx) => {
                    const drift = Math.sin(frame * 0.018 + idx * 1.6) * 95;
                    return (
                      <ellipse
                        key={idx}
                        cx={540 + drift}
                        cy={my}
                        rx="640"
                        ry="62"
                        fill="url(#s1MistBand)"
                      />
                    );
                  })}

                  {/* 5 Pale Departed Silhouettes dissolving upward from yesterday's graves into mist */}
                  {graveMounds.map((m, idx) => {
                    const fadeT = interpolate(localSec, [m.delay, m.delay + 3.6], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    });
                    const riseY = m.y - 95 * m.s - fadeT * 135;
                    const soulOp = (1 - fadeT * 0.85) * 0.56;
                    return (
                      <g key={idx}>
                        <SculptedSilhouette
                          pose={V3_POSES.aweLookUp}
                          x={m.x}
                          y={riseY}
                          scale={m.s}
                          facing={idx % 2 === 0 ? 1 : -1}
                          color="#DCE8F8"
                          backColor="#9BB0CC"
                          glowColor="#B8D2F2"
                          showScarf={false}
                          showShadow={false}
                          showReflection={false}
                          opacity={soulOp}
                          frame={frame + idx * 19}
                        />
                        {/* Rising soul stardust motes */}
                        {[0, 1, 2, 3].map((p) => (
                          <circle
                            key={p}
                            cx={m.x + Math.sin(frame * 0.06 + p * 2 + idx) * 26 * m.s}
                            cy={riseY - p * 38 - fadeT * 65}
                            r={(4.5 - p * 0.8) * m.s}
                            fill="#E6F0FF"
                            opacity={soulOp * 0.9}
                          />
                        ))}
                      </g>
                    );
                  })}

                  {/* Trembling Smoky-Indigo Soul-Double ("يا نفس") standing beside Protagonist */}
                  <SculptedSilhouette
                    pose={V3_POSES.heartTouch}
                    x={520 + Math.sin(frame * 0.45) * 2.5}
                    y={1445}
                    scale={1.34}
                    facing={-1}
                    color="rgba(155, 182, 224, 0.52)"
                    backColor="rgba(96, 118, 156, 0.42)"
                    glowColor="#8CB6F0"
                    rimHighlight="#D8E8FF"
                    showScarf={false}
                    showReflection={false}
                    shadowY={1612}
                    opacity={0.72}
                    frame={frame + 9}
                  />

                  {/* Cloaked Living Protagonist on the foreground sandy path looking toward the graves */}
                  <SculptedSilhouette
                    pose={lerpV3Pose(V3_POSES.idle, V3_POSES.heartTouch, 0.55)}
                    x={685}
                    y={1425}
                    scale={1.48}
                    facing={-1}
                    color="#F7EFE4"
                    backColor="#B49C84"
                    glowColor="#FFE08A"
                    rimHighlight="#FFFFFF"
                    showScarf
                    scarfColor="#C8874B"
                    scarfLength={125}
                    scarfWind={1.3}
                    showCloak
                    cloakColor="#2C211B"
                    showReflection={false}
                    shadowY={1610}
                    frame={frame}
                  />
                </g>
              )}

              {/* ================= ACT 1B (4.30s - 10.45s): TRAPPED INSIDE THE IMAGINED GRAVE ================= */}
              {plunge > 0.02 && (
                <g opacity={plunge} transform={`translate(0, ${(1 - plunge) * 860})`}>
                  {/* Cross-section subterranean earth & stone surround */}
                  <rect x="-120" y="0" width="1320" height="1920" fill="url(#s1EarthCut)" />

                  {/* Upper unreachable living world above the sealed stone slabs: ONE golden Sun-Day ("بس يوم واحد!") */}
                  <g opacity={0.45 + pound1 * 0.55}>
                    <rect x="0" y="0" width="1080" height={slabY - 36} fill="#142038" />
                    <circle
                      cx="540"
                      cy="515"
                      r={210 + poundHit * 42}
                      fill="url(#s1OneDaySun)"
                    />
                    {/* Crisp golden sun-disc with 12 rays symbolizing "Just One Day!" */}
                    <circle cx="540" cy="515" r="74" fill="#FFFDF2" />
                    {Array.from({ length: 12 }).map((_, rIdx) => {
                      const ang = (rIdx / 12) * Math.PI * 2 + frame * 0.008;
                      return (
                        <line
                          key={rIdx}
                          x1={540 + Math.cos(ang) * 94}
                          y1={515 + Math.sin(ang) * 94}
                          x2={540 + Math.cos(ang) * 142}
                          y2={515 + Math.sin(ang) * 142}
                          stroke="#FFE49C"
                          strokeWidth="5"
                          strokeLinecap="round"
                          opacity="0.82"
                        />
                      );
                    })}
                  </g>

                  {/* Hollow carved dark grave chamber with rocky subterranean strata */}
                  <rect
                    x="185"
                    y={slabY + 34}
                    width="710"
                    height={graveFloorY - slabY - 10}
                    rx="18"
                    fill="#080607"
                    stroke="#3B2E28"
                    strokeWidth="10"
                  />
                  {[1080, 1230, 1390, 1540].map((ry, rIdx) => (
                    <g key={rIdx} stroke="#2A201B" strokeWidth="4" fill="none" opacity="0.75">
                      <polyline points={`20, ${ry} 110, ${ry - 18} 182, ${ry + 8}`} />
                      <polyline points={`898, ${ry + 10} 975, ${ry - 14} 1060, ${ry + 6}`} />
                    </g>
                  ))}

                  {/* Heavy Stone Burial Slabs sealing the top of the grave */}
                  {[-270, -90, 90, 270].map((sx, idx) => (
                    <rect
                      key={idx}
                      x={540 + sx - 88}
                      y={slabY - (idx === 1 || idx === 2 ? poundHit * 8 : 0)}
                      width="172"
                      height="52"
                      rx="6"
                      fill="#2B2523"
                      stroke="#5C4E46"
                      strokeWidth="3"
                    />
                  ))}

                  {/* Thin teasing sliver of golden day-light leaking between middle slabs */}
                  <polygon
                    points={`534,${slabY + 48} 546,${slabY + 48} 615,${graveFloorY} 465,${graveFloorY}`}
                    fill="#FFE08A"
                    opacity={0.14 + poundHit * 0.18}
                  />

                  {/* Falling dirt & stone dust shaken loose on every desperate pound */}
                  {Array.from({ length: 20 }).map((_, dIdx) => {
                    const fall = ((frame * (5.5 + (dIdx % 4) * 2) + dIdx * 83) % 680);
                    return (
                      <circle
                        key={dIdx}
                        cx={260 + ((dIdx * 97) % 560)}
                        cy={slabY + 55 + fall}
                        r={2.5 + (dIdx % 3) * 2}
                        fill="#9C8878"
                        opacity={0.32 + poundHit * 0.55}
                      />
                    );
                  })}

                  {/* Shockwave rings at hands when pounding upward ("طلعوني بس يوم واحد!") */}
                  {poundHit > 0.08 && (
                    <g opacity={poundHit}>
                      <circle
                        cx="540"
                        cy={slabY + 62}
                        r={45 + (1 - poundHit) * 180}
                        fill="none"
                        stroke="#FFE49C"
                        strokeWidth="6"
                      />
                    </g>
                  )}

                  {/* Trapped Protagonist inside the grave crying & pushing upward toward the single day above */}
                  <SculptedSilhouette
                    pose={{
                      ...trappedPose,
                      lShoulder: 156 + poundHit * 16,
                      rShoulder: 164 + poundHit * 16,
                      lElbow: 18 - poundHit * 12,
                      rElbow: 14 - poundHit * 12,
                      headTilt: -28,
                    }}
                    x={540}
                    y={trappedHeroY}
                    scale={1.56}
                    facing={1}
                    color="#EDE3D8"
                    backColor="#8E7E72"
                    glowColor="#FF7A68"
                    rimHighlight="#FFE49C"
                    showScarf={false}
                    showReflection={false}
                    shadowY={graveFloorY}
                    frame={frame}
                  />

                  {/* Distressed flickering heart core */}
                  <HeartLightCore
                    x={trappedJoints.chest.x}
                    y={trappedJoints.chest.y + 18}
                    scale={0.68}
                    awakening={0.25 + poundHit * 0.35}
                    frame={frame * 2}
                  />
                </g>
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
