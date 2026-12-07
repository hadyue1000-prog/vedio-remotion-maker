import React from 'react';
import { Easing, interpolate } from 'remotion';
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
 * Scene 3 (19.85s - 27.75s) — Animated Short Film Act 3 (ZERO Text):
 * Audio: "وتمثّل إن هو في القبر: خلاص أنا متّ! فلما تهيّأ له الأمر انكشف كدة إن أنا إيه،
 *         قعد يتهيأ إنه في القبر لحد ما قلبه فعلاً أحسّ بالموضوع ده جداً..."
 *
 * Visual Film Direction:
 * - Subterranean Psychological Suspense (`bg-03-underground-trench-sliver.jpg`):
 *   Camera is inside the dark pit looking toward the rough wooden planks sealing the ceiling (`y=320`).
 * - At first (0.00s - 2.2s): Stillness ("خلاص أنا متّ").
 * - From 2.2s to 7.9s ("لحد ما قلبه فعلاً أحس بالموضوع ده جداً"):
 *   Slow claustrophobic zoom (`1.04 -> 1.54`) as dark stone walls creep inward and his `HeartLightCore`
 *   accelerates in lockstep with `heartbeat-sub.wav`, sending visceral crimson-gold shockwave rings
 *   across the dark trench!
 */
export const Scene03BuriedHeartbeat: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_OMNIYAH_CONFIG.starts.s3 / 60}
      getRms={getOmniyahRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_OMNIYAH_CONFIG.plates.s3UndergroundTrench}
      bgImageOpacity={0.94}
      bgImageScale={1.2}
      skyGradient="radial-gradient(ellipse at 54% 22%, #241A12 0%, #0B0908 55%, #030202 100%)"
      horizonGlowColor="rgba(255, 196, 110, 0.18)"
      particleColor="#D8BA8C"
      particleSecondary="#8C6E54"
      particleCount={28}
      particleSpeed={0.55}
      showLightShafts={false}
      filmGrainOpacity={0.08}
      vignetteStrength={1.0}
      renderScene={({ frame, localSec, rms }) => {
        const dreadProg = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.6, 7.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Synchronized exactly to `heartbeat-sub.wav` (triggered at global 21.55s = localSec 1.70s!)
        const beatOffsets = [1.9, 3.05, 4.05, 4.9, 5.62, 6.25, 6.8, 7.3];
        let pulseShock = 0;
        for (const bt of beatOffsets) {
          const dt = localSec - bt;
          if (dt >= 0 && dt < 0.45) {
            pulseShock = Math.max(pulseShock, Math.exp(-dt * 7.5));
          }
        }

        const zoom = v3Lerp(1.04, 1.52, dreadProg) + pulseShock * 0.045;
        const panY = v3Lerp(15, -85, dreadProg);
        const shakeX = pulseShock * Math.sin(frame * 2.9) * (4 + dreadProg * 8);
        const shakeY = pulseShock * Math.cos(frame * 2.4) * (3 + dreadProg * 6);

        const floorY = 1715;
        const heroPose = lerpV3Pose(V3_POSES.seatedContemplation, V3_POSES.heartTouch, dreadProg);
        const heroY = floorY - v3Lerp(155, 198, dreadProg);
        const heroJoints = computeV3Joints(heroPose, 520, heroY, 1.56, 1);

        return {
          camera: { zoom, panY, shakeX, shakeY },
          moodTint: `rgba(28, 6, 8, ${(dreadProg * 0.28 + pulseShock * 0.14).toFixed(3)})`,
          foregroundBlurPx: 5.5,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s3HeartShock" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF7A63" stopOpacity="0.68" />
                  <stop offset="48%" stopColor="#FFE08A" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#140808" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Trembling smoky Soul-double hovering right behind his shoulders in realization */}
              <SculptedSilhouette
                pose={V3_POSES.chainedSlump}
                x={445 - dreadProg * 22 + Math.sin(frame * 0.6) * dreadProg * 4}
                y={heroY - 12}
                scale={1.48}
                facing={1}
                color="rgba(165, 188, 225, 0.36)"
                backColor="rgba(95, 112, 148, 0.28)"
                glowColor="#8CB6F0"
                showScarf={false}
                showShadow={false}
                showReflection={false}
                opacity={0.35 + dreadProg * 0.52}
                frame={frame + 15}
              />

              {/* Protagonist inside the dark pit as reality of the grave sinks into his heart */}
              <SculptedSilhouette
                pose={heroPose}
                x={520}
                y={heroY}
                scale={1.56}
                facing={1}
                color="#EFE4D6"
                backColor="#8F7D6E"
                glowColor="#FFE08A"
                rimHighlight="#FFF5DE"
                showScarf
                scarfColor="#B87A44"
                scarfLength={110}
                scarfWind={0.4}
                showCloak
                cloakColor="#211712"
                showReflection={false}
                shadowY={floorY + 4}
                frame={frame}
              />

              {/* Accelerating Visceral Heartbeat Core + Expanding Subterranean Shockwave Rings */}
              <circle
                cx={heroJoints.chest.x}
                cy={heroJoints.chest.y}
                r={125 + pulseShock * 185 + rms * 35}
                fill="url(#s3HeartShock)"
                opacity={0.35 + dreadProg * 0.55}
              />

              {beatOffsets.map((bt, idx) => {
                const dt = localSec - bt;
                if (dt < 0 || dt > 0.85) return null;
                const p = dt / 0.85;
                return (
                  <circle
                    key={idx}
                    cx={heroJoints.chest.x}
                    cy={heroJoints.chest.y}
                    r={35 + p * 460}
                    fill="none"
                    stroke={idx >= 4 ? '#FF7566' : '#FFE49C'}
                    strokeWidth={7 * (1 - p)}
                    opacity={(1 - p) * 0.85}
                  />
                );
              })}

              <HeartLightCore
                x={heroJoints.chest.x}
                y={heroJoints.chest.y}
                scale={0.78 + pulseShock * 0.36}
                awakening={0.45 + pulseShock * 0.55}
                frame={frame}
              />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Claustrophobic stone trench walls creeping inward from left & right */}
              <rect x="-60" y="0" width={95 + dreadProg * 115} height="1920" fill="#040303" opacity="0.82" />
              <rect x={1045 - dreadProg * 115} y="0" width={120 + dreadProg * 115} height="1920" fill="#040303" opacity="0.82" />
            </svg>
          ),
        };
      }}
    />
  );
};
