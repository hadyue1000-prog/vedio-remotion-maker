import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  buildV3WalkPose,
  lerpV3Pose,
} from '../../../shared';
import { getTaibanRmsAtTime, SABEEL_TAIBAN_CONFIG } from '../config';

interface SideDoorProps {
  id: string;
  x: number;
  bottomY: number;
  width: number;
  height: number;
  skewY: number;
  closeProgress: number;
  dustProgress: number;
  side: 'left' | 'right';
}

/**
 * Architectural Carved Bronze & Timber Corridor Door fitted inside the stone colonnade perspective arches.
 * Renders warm mirage glow before slamming shut, carved vertical wood planks, recessed brass moldings,
 * and heavy iron locking bar when slammed.
 */
const CorridorEarthlyDoor: React.FC<SideDoorProps> = ({
  id,
  x,
  bottomY,
  width,
  height,
  skewY,
  closeProgress,
  dustProgress,
  side,
}) => {
  const c = Math.max(0, Math.min(1, closeProgress));
  const openAmt = 1 - c;
  const halfW = width / 2;
  const dir = side === 'left' ? 1 : -1;
  const leafSpan = width * (0.24 + c * 0.76);

  return (
    <g transform={`translate(${x}, ${bottomY}) skewY(${skewY})`}>
      <defs>
        <linearGradient id={`wood-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B2E26" />
          <stop offset="52%" stopColor="#261E19" />
          <stop offset="100%" stopColor="#171311" />
        </linearGradient>
        <radialGradient id={`mirage-${id}`} cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#FFE4A0" stopOpacity={0.9 * openAmt} />
          <stop offset="58%" stopColor="#E6A962" stopOpacity={0.45 * openAmt} />
          <stop offset="100%" stopColor="#1B181C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Seductive warm amber mirage light pouring across stone corridor floor while ajar */}
      {openAmt > 0.02 && (
        <polygon
          points={`${-halfW},0 ${halfW},0 ${halfW + dir * 160 * openAmt},90 ${-halfW + dir * 85 * openAmt},90`}
          fill="#FFCF7C"
          opacity={openAmt * 0.36}
        />
      )}

      {/* Pointed gothic/Islamic archway opening behind door */}
      <path
        d={`M ${-halfW} 0 L ${-halfW} ${-height * 0.68} Q 0 ${-height * 1.08} ${halfW} ${-height * 0.68} L ${halfW} 0 Z`}
        fill="#0B0C10"
      />
      {openAmt > 0.04 && (
        <path
          d={`M ${-halfW} 0 L ${-halfW} ${-height * 0.68} Q 0 ${-height * 1.08} ${halfW} ${-height * 0.68} L ${halfW} 0 Z`}
          fill={`url(#mirage-${id})`}
        />
      )}

      {/* Heavy carved dark timber door leaf swinging shut into the arch */}
      <path
        d={`M ${-halfW} 0 L ${-halfW} ${-height * 0.68} Q ${-halfW + leafSpan * 0.5} ${-height * (0.82 + c * 0.24)} ${-halfW + leafSpan} ${-height * 0.68} L ${-halfW + leafSpan} 0 Z`}
        fill={`url(#wood-${id})`}
        stroke="#7D6856"
        strokeWidth="3.5"
      />

      {/* Vertical timber plank seams & forged brass stud trim */}
      {c > 0.25 && (
        <g opacity={0.55}>
          {[0.33, 0.66].map((frac, k) => (
            <line
              key={k}
              x1={-halfW + leafSpan * frac}
              y1={-height * 0.72}
              x2={-halfW + leafSpan * frac}
              y2={-4}
              stroke="#120E0C"
              strokeWidth="2.4"
            />
          ))}
          <rect
            x={-halfW + 10}
            y={-height * 0.56}
            width={Math.max(8, leafSpan - 20)}
            height={height * 0.38}
            rx="4"
            fill="none"
            stroke="#8B725D"
            strokeWidth="1.6"
            opacity="0.45"
          />
        </g>
      )}

      {/* Forged iron cross-bolt dropping shut when slammed */}
      {c > 0.78 && (
        <g opacity={Math.min(1, (c - 0.78) * 5)}>
          <rect
            x={-halfW + 6}
            y={-height * 0.38}
            width={width - 12}
            height="12"
            rx="3"
            fill="#423D3C"
            stroke="#A08B77"
            strokeWidth="1.8"
          />
          <circle cx={0} cy={-height * 0.38 + 6} r="7" fill="#6E5B4C" stroke="#C6AE95" strokeWidth="1.5" />
        </g>
      )}

      {/* Carved stone surround matching corridor masonry */}
      <path
        d={`M ${-halfW - 6} 0 L ${-halfW - 6} ${-height * 0.68} Q 0 ${-height * 1.11} ${halfW + 6} ${-height * 0.68} L ${halfW + 6} 0`}
        fill="none"
        stroke="#524C48"
        strokeWidth="7"
      />

      {/* Feathered stone dust puff billowing on slam */}
      {dustProgress > 0.01 && dustProgress < 0.99 && (
        <g opacity={(1 - dustProgress) * 0.65}>
          {[-1, 0, 1].map((k) => (
            <ellipse
              key={k}
              cx={k * (22 + dustProgress * 42)}
              cy={-10 - dustProgress * 28}
              rx={22 + dustProgress * 32}
              ry={10 + dustProgress * 14}
              fill="#B9B0A6"
              opacity={0.36 * (1 - dustProgress)}
            />
          ))}
        </g>
      )}
    </g>
  );
};

/**
 * Scene 4 (13.45s - 16.70s | 215f) — Dynamic Corridor: Every Worldly Door Slams Shut One By One
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *  13.45s - 16.25s (0.00 - 2.80s local): "سُدَّت بوجهي كلُّ أبوابِ المنى"
 *    4 carved architectural doors slam shut in rapid sequence at 0.70s, 1.30s, 1.90s, and 2.50s local!
 *  16.25s - 16.70s (2.80 - 3.25s local): Hairline crack of blinding golden dawn ignites at center horizon -> aweLookUp!
 */
export const Scene04EveryWorldlyDoorSlams: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_TAIBAN_CONFIG.starts.s4 / 60}
      getRms={getTaibanRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_TAIBAN_CONFIG.plates.corridorDoors}
      bgImageOpacity={0.94}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 42%, #24262E 0%, #121318 62%, #07070A 100%)"
      horizonGlowColor="rgba(186, 152, 118, 0.20)"
      particleColor="#D2C8BA"
      particleSecondary="#FFE49C"
      particleCount={24}
      particleSpeed={0.9}
      filmGrainOpacity={0.055}
      vignetteStrength={0.82}
      showLightShafts={false}
      renderScene={({ frame, localSec, rms }) => {
        const groundY = 1570;
        const heroScale = 1.76;

        // Exact local slam timestamps locked 1:1 to `slamming-gates-echo.wav`
        const slamTimes = [0.70, 1.30, 1.90, 2.50];

        const slamProgress = (tSlam: number) =>
          Easing.in(Easing.exp)(
            interpolate(localSec, [tSlam - 0.18, tSlam + 0.04], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          );

        const dustProgress = (tSlam: number) =>
          interpolate(localSec, [tSlam, tSlam + 0.65], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

        const d1 = slamProgress(slamTimes[0]);
        const d2 = slamProgress(slamTimes[1]);
        const d3 = slamProgress(slamTimes[2]);
        const d4 = slamProgress(slamTimes[3]);

        let shakeMag = 0;
        slamTimes.forEach((st, idx) => {
          const dt = localSec - st;
          if (dt >= 0 && dt < 0.42) {
            shakeMag += Math.exp(-dt * 12) * (9 + idx * 4.5);
          }
        });
        const shakeX = Math.sin(frame * 3.1) * shakeMag;
        const shakeY = Math.cos(frame * 2.7) * shakeMag * 0.85;

        const trackT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0, 2.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 1.03 + trackT * 0.22;
        const panY = -10 - trackT * 46;

        // Traveler strides purposefully toward the center portal, braces in `trappedPush`, then gazes up at Dawn Crack!
        const walkT = Easing.out(Easing.quad)(
          interpolate(localSec, [0, 2.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const heroX = 335 + walkT * 190;
        const heroY = groundY + (1 - walkT) * 24;

        const pushBlend = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.15, 2.58], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const aweBlend = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.74, 3.22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const walkPose = buildV3WalkPose(localSec * 6.0, false);
        const stepPose = lerpV3Pose(walkPose, V3_POSES.trappedPush, pushBlend);
        const heroPose = lerpV3Pose(stepPose, V3_POSES.aweLookUp, aweBlend);

        // Door 4 fitted cleanly inside the corridor's actual centered pointed stone archway!
        const gateX = 540;
        const gateBottomY = 1230;
        const gateW = 248;
        const gateH = 385;
        const halfGateW = gateW / 2;
        const leafW = halfGateW * (0.24 + d4 * 0.76);
        const d4Dust = dustProgress(slamTimes[3]);

        // Blinding hairline dawn crack opening cleanly inside the central arch (focal 50%, 46%!)
        const dawnCrack = Easing.in(Easing.quad)(
          interpolate(localSec, [2.72, 3.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const closedCount = (d1 + d2 + d3 + d4) / 4;

        return {
          camera: { zoom, panX: 0, panY, shakeX, shakeY },
          moodTint:
            dawnCrack > 0.08
              ? `rgba(255, 224, 150, ${(dawnCrack * 0.16).toFixed(3)})`
              : `rgba(12, 15, 24, ${(0.06 + closedCount * 0.22).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <filter id="s4DustBlur" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="12" />
                </filter>
                <linearGradient id="s4CenterTimber" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#46362B" />
                  <stop offset="50%" stopColor="#2C221C" />
                  <stop offset="100%" stopColor="#1B1512" />
                </linearGradient>
                <radialGradient id="s4HeroContrastHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={dawnCrack > 0.1 ? '#FFE8A8' : '#A9B8CE'} stopOpacity={0.34 + dawnCrack * 0.35} />
                  <stop offset="62%" stopColor="#7C8BA4" stopOpacity="0.10" />
                  <stop offset="100%" stopColor="#7C8BA4" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s4DawnCrackGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.98 * dawnCrack} />
                  <stop offset="34%" stopColor="#FFE49C" stopOpacity={0.68 * dawnCrack} />
                  <stop offset="100%" stopColor="#E6C9A8" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* === 3 SIDE COLONNADE DOORS FITTED DIRECTLY INTO CORRIDOR PERSPECTIVE ARCHES === */}
              <CorridorEarthlyDoor
                id="d1"
                x={108}
                bottomY={1355}
                width={152}
                height={590}
                skewY={19}
                closeProgress={d1}
                dustProgress={dustProgress(slamTimes[0])}
                side="left"
              />
              <CorridorEarthlyDoor
                id="d2"
                x={972}
                bottomY={1355}
                width={152}
                height={590}
                skewY={-19}
                closeProgress={d2}
                dustProgress={dustProgress(slamTimes[1])}
                side="right"
              />
              <CorridorEarthlyDoor
                id="d3"
                x={268}
                bottomY={1265}
                width={106}
                height={440}
                skewY={15}
                closeProgress={d3}
                dustProgress={dustProgress(slamTimes[2])}
                side="left"
              />
              {/* Symmetrical far-right arch closing subtly alongside Door 3 */}
              <CorridorEarthlyDoor
                id="d3r"
                x={812}
                bottomY={1265}
                width={106}
                height={440}
                skewY={-15}
                closeProgress={d3}
                dustProgress={dustProgress(slamTimes[2])}
                side="right"
              />

              {/* === DOOR 4 (CENTRAL CORRIDOR PORTAL): FITTED SEAMLESSLY INTO CENTER STONE ARCH === */}
              <g transform={`translate(${gateX}, ${gateBottomY})`}>
                {d4 < 0.96 && (
                  <>
                    <path
                      d={`M ${-halfGateW} 0 L ${-halfGateW} ${-gateH * 0.68} Q 0 ${-gateH * 1.1} ${halfGateW} ${-gateH * 0.68} L ${halfGateW} 0 Z`}
                      fill="#FFCA7A"
                      opacity={(1 - d4) * 0.56}
                    />
                    <polygon
                      points={`${-halfGateW},0 ${halfGateW},0 ${halfGateW * 2.1},260 ${-halfGateW * 2.1},260`}
                      fill="#FFCA7A"
                      opacity={(1 - d4) * 0.22}
                    />
                  </>
                )}

                {/* Left carved timber & bronze leaf */}
                <path
                  d={`M ${-halfGateW} 0 L ${-halfGateW} ${-gateH * 0.68} Q ${-halfGateW + leafW * 0.55} ${-gateH * 0.98} ${-halfGateW + leafW} ${-gateH * 0.92} L ${-halfGateW + leafW} 0 Z`}
                  fill="url(#s4CenterTimber)"
                  stroke="#9C846E"
                  strokeWidth="3.5"
                />
                {/* Right carved timber & bronze leaf */}
                <path
                  d={`M ${halfGateW} 0 L ${halfGateW} ${-gateH * 0.68} Q ${halfGateW - leafW * 0.55} ${-gateH * 0.98} ${halfGateW - leafW} ${-gateH * 0.92} L ${halfGateW - leafW} 0 Z`}
                  fill="url(#s4CenterTimber)"
                  stroke="#9C846E"
                  strokeWidth="3.5"
                />

                {/* Stone threshold step grounding the central gate cleanly to the corridor floor */}
                <rect x={-halfGateW - 16} y="-6" width={gateW + 32} height="16" rx="3" fill="#2A282D" stroke="#5A5550" strokeWidth="2" />

                {/* Carved bronze decorative panels & iron cross-bars locking shut at 2.50s */}
                {d4 > 0.80 && (
                  <g opacity={Math.min(1, (d4 - 0.80) * 5.5) * (1 - dawnCrack * 0.5)}>
                    <rect x={-halfGateW + 18} y={-gateH * 0.55} width={gateW - 36} height="14" rx="3" fill="#4B4440" stroke="#A6907C" strokeWidth="2" />
                    <rect x={-halfGateW + 18} y={-gateH * 0.28} width={gateW - 36} height="14" rx="3" fill="#4B4440" stroke="#A6907C" strokeWidth="2" />
                    <circle cx="0" cy={-gateH * 0.41} r="22" fill="#2A2420" stroke="#BA9E82" strokeWidth="3.5" />
                  </g>
                )}

                {/* Stone archway border */}
                <path
                  d={`M ${-halfGateW - 8} 0 L ${-halfGateW - 8} ${-gateH * 0.68} Q 0 ${-gateH * 1.12} ${halfGateW + 8} ${-gateH * 0.68} L ${halfGateW + 8} 0`}
                  fill="none"
                  stroke="#5E5854"
                  strokeWidth="9"
                />

                {/* Soft blurred dust billow on final slam */}
                {d4Dust > 0.01 && d4Dust < 0.99 && (
                  <g opacity={(1 - d4Dust) * 0.72} filter="url(#s4DustBlur)">
                    {[-110, -45, 0, 45, 110].map((ox, i) => (
                      <ellipse
                        key={`d4-dust-${i}`}
                        cx={ox * (0.65 + d4Dust * 1.2)}
                        cy={-6 - d4Dust * 32}
                        rx={28 + d4Dust * 42}
                        ry={14 + d4Dust * 20}
                        fill="#C4BDB5"
                        opacity={0.42 * (1 - d4Dust)}
                      />
                    ))}
                  </g>
                )}
              </g>

              {/* === HAIRLINE CRACK OF DIVINE DAWN LIGHT IGNITING AT 2.72s (focal point 50%, 46%!) === */}
              {dawnCrack > 0.01 && (
                <g>
                  <circle cx="540" cy="960" r={60 + dawnCrack * 460} fill="url(#s4DawnCrackGlow)" />
                  <polygon
                    points={`${540 - 3 - dawnCrack * 26},740 ${540 + 3 + dawnCrack * 26},740 ${540 + 6 + dawnCrack * 54},1230 ${540 - 6 - dawnCrack * 54},1230`}
                    fill="#FFFDF5"
                    opacity={0.78 + dawnCrack * 0.22}
                  />
                  {Array.from({ length: 10 }).map((_, i) => {
                    const ang = ((i - 4.5) / 5) * 1.12;
                    const len = 240 + dawnCrack * 580;
                    return (
                      <line
                        key={`ray-${i}`}
                        x1="540"
                        y1="960"
                        x2={540 + Math.sin(ang) * len}
                        y2={960 + Math.cos(ang) * len}
                        stroke="#FFE8A8"
                        strokeWidth={2 + dawnCrack * 4.5}
                        opacity={dawnCrack * 0.58}
                      />
                    );
                  })}
                </g>
              )}

              {/* Subtle cool moonlight/dawn backlight separating hero cleanly from the vaulted corridor floor */}
              <circle cx={heroX} cy={heroY - 220} r={220} fill="url(#s4HeroContrastHalo)" />

              {/* HERO: Grounded clearly in foreground corridor floor with crisp bright rim light! */}
              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={heroY}
                groundY={heroY}
                scale={heroScale}
                facing={1}
                color="#261E19"
                backColor="#120F0E"
                cloakColor="#1D1714"
                scarfColor={dawnCrack > 0.15 ? '#FFE49C' : '#D49A6A'}
                rimHighlight={dawnCrack > 0.15 ? '#FFFBF0' : '#EAE0D2'}
                glowColor={dawnCrack > 0.15 ? '#FFE49C' : '#B8C8DE'}
                showTunic
                showCloak
                showScarf
                scarfLength={82}
                scarfWind={1.35 - pushBlend * 0.6 + dawnCrack * 0.9}
                showShadow
                showReflection
                reflectionOpacity={0.28}
                innerHeartGlow={0.30 + dawnCrack * 0.70 + rms * 0.12}
                frame={frame}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
