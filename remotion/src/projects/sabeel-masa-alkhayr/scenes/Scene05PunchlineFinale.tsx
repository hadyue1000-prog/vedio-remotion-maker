import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  PrayerMatSanctuary,
  SculptedSilhouette,
  V3_POSES,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { SABEEL_MASA_ALKHAYR_CONFIG, getMasaRmsAtTime } from '../config';
import { ModestWifeSilhouette, WIFE_POSES, lerpWifePose } from '../components/ModestWifeSilhouette';
import { FrostGreetingWave, SalamPeaceRibbon } from '../components/StoryMotifs';

/**
 * Scene 5 (44.33s - 53.00s | 272f @ 30fps) — «مساء الخير يا أم أحمد!» (The Legendary Punchline Finale!)
 * Sunlit home prayer corner — crisp visual comic perfection:
 *   - localSec 0.00s–3.00s: Wide two-shot — Husband finishes Salah on PrayerMatSanctuary; Wife kneels eagerly on his LEFT!
 *   - localSec 3.00s–4.15s: "قال: السلام عليكم ورحمة الله.." -> Husband turns RIGHT; radiant Golden Salam Wave blooms OUT TO THE RIGHT!
 *                           Wife leans forward with shining hopeful anticipation — "My turn next!"
 *   - localSec 4.25s–5.85s: "مساء الخير يا أم أحمد!!" -> Husband pivots smoothly LEFT facing her with stiff polite wave;
 *                           a crisp Frost-Blue Crescent & Snowflakes blast gently across the gap!
 *                           Wife freezes & recoils in priceless comic shock while the audience erupts in laughter!
 *   - localSec 5.85s–9.07s: Joyful warm pull-out holding the endearing comedic tableau as laughter rolls into SnappyStingOutro!
 */
export const Scene05PunchlineFinale: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_MASA_ALKHAYR_CONFIG.starts.s5 / SABEEL_MASA_ALKHAYR_CONFIG.fps}
      getRms={getMasaRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_MASA_ALKHAYR_CONFIG.plates.prayerCorner}
      bgImageOpacity={0.93}
      bgImageScale={1.15}
      skyGradient="radial-gradient(ellipse at 65% 26%, #4A3524 0%, #211711 58%, #0D0907 100%)"
      horizonGlowColor="rgba(255, 224, 150, 0.28)"
      particleColor="#FFE6A2"
      particleSecondary="#9CC8F5"
      particleCount={20}
      particleSpeed={0.72}
      filmGrainOpacity={0.042}
      vignetteStrength={0.74}
      showLightShafts={true}
      lightShaftColor="rgba(255, 230, 166, 0.16)"
      renderScene={({ localSec }) => {
        const groundY = 1502;

        // Beat 1: Right Tasleem ("السلام عليكم ورحمة الله") @ localSec 3.00s–4.15s
        const rightSalamP =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [3.0, 3.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.in(Easing.quad)(
              interpolate(localSec, [4.05, 4.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        // Beat 2: THE PUNCHLINE ("مساء الخير يا أم أحمد!") @ localSec 4.25s!
        const punchT = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.25, 4.78], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const wifeShockT = Easing.out(Easing.back(1.35))(
          interpolate(localSec, [4.42, 4.92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const wifeAnticipation =
          Easing.inOut(Easing.cubic)(
            interpolate(localSec, [2.85, 3.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 - wifeShockT);

        // Crisp comedic frost shockwave pulse at 4.35s
        const shockRingT = interpolate(localSec, [4.32, 5.25], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const microShake =
          localSec >= 4.32 && localSec <= 4.78
            ? Math.sin(localSec * 56) * 5.5 * (1 - (localSec - 4.32) / 0.46)
            : 0;

        // Camera choreography: suspenseful slow push -> punchline tight snap -> warm joyful pull-out through laughter!
        const suspensePush = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.0, 4.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const punchSnap = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.15, 4.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const outroPull = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.2, 8.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom = 1.01 + suspensePush * 0.09 + punchSnap * 0.14 - outroPull * 0.16;
        const panX = punchSnap * 18 - outroPull * 18;
        const panY = -suspensePush * 26 - punchSnap * 32 + outroPull * 28;

        // Husband acting:
        //  0.00s–4.24s: Facing RIGHT (1) in Tashahhud -> dignified right-turn Tasleem
        //  4.25s–9.07s: Pivots smoothly LEFT (-1) facing his wife with the signature formal polite seated wave!
        const husbandFacing: 1 | -1 = localSec >= 4.25 ? -1 : 1;
        const rightTasleemPose: V3Pose = {
          ...V3_POSES.tashahhudKneel,
          torsoLean: 1,
          headTilt: -6,
        };
        const formalPunchWavePose: V3Pose = {
          ...V3_POSES.tashahhudKneel,
          torsoLean: -4,
          headTilt: -6,
          lShoulder: 18,
          lElbow: 52,
          rShoulder: 64 + Math.sin(localSec * 6.5) * 4,
          rElbow: 64,
          lHandGesture: 'heartRest',
          rHandGesture: 'openSpread',
        };
        const husbandPose =
          localSec < 4.25
            ? lerpV3Pose(V3_POSES.tashahhudKneel, rightTasleemPose, rightSalamP)
            : lerpV3Pose(V3_POSES.tashahhudKneel, formalPunchWavePose, punchT);

        // Wife acting: seatedExpectant -> eager leaning forward -> sudden priceless FROZEN SHOCK recoil!
        let wifePose = lerpWifePose(WIFE_POSES.seatedExpectant, WIFE_POSES.seatedDelight, wifeAnticipation * 0.65);
        wifePose = lerpWifePose(wifePose, WIFE_POSES.frozenShock, wifeShockT);

        const wifeX = 342 + wifeAnticipation * 16 - wifeShockT * 18;
        const wifeTremor =
          localSec >= 4.42 && localSec <= 5.25
            ? Math.max(0, 1 - (localSec - 4.42) / 0.83) * 0.85
            : 0;

        // Playful chilly flash fades softly back into warm golden amusement as laughter rolls on
        const frostTintAlpha =
          punchT *
          (1 -
            Easing.inOut(Easing.cubic)(
              interpolate(localSec, [6.4, 8.6], [0, 0.52], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            )) *
          0.22;

        return {
          camera: { zoom, panX, panY, shakeX: microShake },
          moodTint:
            frostTintAlpha > 0.01
              ? `rgba(28, 62, 108, ${frostTintAlpha.toFixed(3)})`
              : `rgba(255, 212, 134, ${(0.05 + rightSalamP * 0.08).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s5FrostCenter" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#B8E0FF" stopOpacity={0.34 * punchT} />
                  <stop offset="100%" stopColor="#2A588E" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Grounded Woven Prayer Rug in the sunlit pool */}
              <PrayerMatSanctuary
                x={682}
                groundY={groundY + 6}
                scale={1.15}
                glow={0.78 - punchT * 0.25}
                color="#254C40"
              />

              {/* Subtle cool comedic backlight between them on the punchline */}
              {punchT > 0.02 && <ellipse cx="510" cy="1165" rx="240" ry="185" fill="url(#s5FrostCenter)" />}

              {/* BEAT 1: Radiant Golden Salam Wave radiating OUT TO THE RIGHT (away from her!) */}
              <SalamPeaceRibbon
                x={865}
                y={1095}
                direction={1}
                progress={rightSalamP}
                scale={0.86}
                timeSec={localSec}
              />

              {/* HUSBAND finishing Salah on the rug -> pivots LEFT for the legendary punchline! */}
              <SculptedSilhouette
                pose={husbandPose}
                x={682}
                y={groundY}
                groundY={groundY}
                scale={2.05}
                facing={husbandFacing}
                thobePreset="ivory"
                headwear="taqiyah"
                rimHighlight={punchT > 0.35 ? '#D6ECFF' : '#FFF7DF'}
                glowColor={punchT > 0.35 ? '#8AC4F8' : '#FFE49C'}
                innerHeartGlow={0.14}
                timeSec={localSec}
              />

              {/* WIFE kneeling eagerly on his LEFT -> sudden priceless frozen comic shock! */}
              <ModestWifeSilhouette
                pose={wifePose}
                x={wifeX}
                groundY={groundY}
                scale={1.96}
                facing={1}
                rimHighlight={wifeShockT > 0.25 ? '#D4ECFF' : '#FFF2DE'}
                glowColor={wifeShockT > 0.25 ? '#86C0F5' : '#FFE49C'}
                glowStrength={0.22 + wifeAnticipation * 0.18 + wifeShockT * 0.12}
                tremor={wifeTremor}
                timeSec={localSec}
              />

              {/* BEAT 2: THE LEGENDARY FROST WAVE ("مساء الخير يا أم أحمد!") flying straight toward her! */}
              <FrostGreetingWave
                x={548}
                y={1085}
                direction={-1}
                variant="evening"
                progress={punchT}
                scale={1.06}
                timeSec={localSec}
              />

              {/* Crisp expanding icy shock ring right on the punchline beat */}
              {shockRingT > 0.01 && shockRingT < 0.99 && (
                <circle
                  cx="515"
                  cy="1105"
                  r={(32 + shockRingT * 210).toFixed(1)}
                  fill="none"
                  stroke="#D8F0FF"
                  strokeWidth={3.5 * (1 - shockRingT)}
                  opacity={(1 - shockRingT) * 0.82}
                />
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
