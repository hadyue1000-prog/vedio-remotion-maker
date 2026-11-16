import React from 'react';
import { Anchor, Compass, ShieldCheck } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig } from '../../../shared';
import { ArkMotif } from '../components/ArkMotif';
import {
  RainStreaks,
  StarSky,
  VectorCalloutPill,
  WaveBand,
} from '../components/AtmosphereLayers';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[2];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // Invitation light bridge extends at 14.19s ("يا بني اركب معنا")
  const inviteTrigger = spring({
    frame: Math.max(0, frame - Math.round((14.19 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 14, stiffness: 90, mass: 0.95 },
  });

  const wavePhase = frame * 0.04;
  const shipY = 445 + Math.sin(wavePhase) * 16;
  const shipPitch = Math.cos(wavePhase) * 3.5;

  const bridgeProgress = interpolate(inviteTrigger, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={0.6}>
      <ParticleField color="#9CE0C8" count={22} speed={0.95} seedOffset={2} />

      <VisualStageCard phrase={phrase}>
        <div style={{ position: 'relative', width: 900, height: 820, overflow: 'hidden', borderRadius: 24 }}>
          <svg width="900" height="820" viewBox="0 0 900 820">
            <defs>
              <linearGradient id="s2-sky" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#101922" />
                <stop offset="55%" stopColor="#1B2124" />
                <stop offset="100%" stopColor="#262018" />
              </linearGradient>
              <linearGradient id="s2-bridge" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FFE7A3" stopOpacity="0.88" />
                <stop offset="60%" stopColor="#9CE0C8" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#7AB8D9" stopOpacity="0.18" />
              </linearGradient>
            </defs>

            <rect width="900" height="820" rx="24" fill="url(#s2-sky)" />
            <StarSky frame={frame} opacity={0.48} count={18} />
            <RainStreaks frame={frame} count={20} opacity={0.22} />

            {/* Soft Warm Aura Behind Right Safe Haven */}
            <circle cx="670" cy="400" r="245" fill="rgba(156, 224, 200, 0.1)" />

            {/* Far Ocean Horizon Wave */}
            <WaveBand
              baseY={510}
              amplitude={42}
              wavelength={280}
              phase={wavePhase * 0.7}
              peakSharpness={1.45}
              fill="rgba(34, 54, 68, 0.86)"
              stroke="rgba(166, 208, 232, 0.32)"
            />

            {/* LEFT ISOLATED SEA-STACK CRAG ("في معزل") */}
            <g transform="translate(185 520)">
              {/* Swirling Turbulent Isolation Rings */}
              {[95, 130].map((rx, idx) => (
                <ellipse
                  key={idx}
                  cx="0"
                  cy="95"
                  rx={rx + Math.sin(frame * 0.08 + idx) * 8}
                  ry={24}
                  fill="none"
                  stroke="#7AB8D9"
                  strokeWidth="2.5"
                  strokeDasharray="18 12"
                  strokeDashoffset={frame * (idx % 2 === 0 ? 1.5 : -1.5)}
                  opacity="0.48"
                />
              ))}

              {/* Steep Jagged Isolation Rock */}
              <path
                d="M -115 160 L -65 -10 L -15 -78 L 28 -42 L 75 18 L 118 160 Z"
                fill="#241E1B"
                stroke="#8A7666"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {/* Rock Strata Texture */}
              <path d="M -52 28 L 22 4 L 62 46" fill="none" stroke="rgba(230,201,168,0.22)" strokeWidth="2.5" />
              <path d="M -78 88 L -10 62 L 56 96" fill="none" stroke="rgba(230,201,168,0.18)" strokeWidth="2.5" />

              {/* Isolated Silhouette Figure Standing Far Apart */}
              <g transform="translate(-14 -128)">
                <circle cx="0" cy="0" r="14" fill="#B8C4CF" />
                <path d="M -14 18 L 14 18 L 10 54 L -10 54 Z" fill="#8A9AA8" />
                {/* Dark Isolation Halo */}
                <circle
                  cx="0"
                  cy="24"
                  r="48"
                  fill="none"
                  stroke="rgba(166, 208, 232, 0.35)"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                />
              </g>
            </g>

            {/* GLOWING LIFELINE & GOLDEN GANGWAY INVITATION ARCH (14.19s) */}
            {bridgeProgress > 0.03 && (
              <g>
                {/* Flowing Invitation Light Stream from Ark toward Crag */}
                <path
                  d={`M 555 445 Q 390 ${340 - rms * 20} ${555 - 325 * bridgeProgress} ${445 + 5 * bridgeProgress}`}
                  fill="none"
                  stroke="url(#s2-bridge)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray="16 12"
                  strokeDashoffset={frame * 2.2}
                />
                {/* Glowing Beacon Rings Travelling from Crag toward Ark */}
                {[0, 1, 2].map((dotIdx) => {
                  const t = ((frame * 0.015 + dotIdx * 0.33) % 1);
                  const px = 240 + t * 310;
                  const py = 450 - Math.sin(t * Math.PI) * 95;
                  return (
                    <circle
                      key={dotIdx}
                      cx={px}
                      cy={py}
                      r={7}
                      fill="#FFE7A3"
                      opacity={bridgeProgress * Math.sin(t * Math.PI)}
                    />
                  );
                })}
              </g>
            )}

            {/* RIGHT ARK OF SALVATION */}
            <ArkMotif
              x={675}
              y={shipY}
              scale={0.76}
              pitchDeg={shipPitch}
              sailBillow={14 + rms * 10}
              flagWave={Math.sin(frame * 0.12)}
              lanternGlow={0.9 + rms * 0.1}
            />

            {/* Foreground Ocean Waters */}
            <WaveBand
              baseY={610}
              amplitude={48}
              wavelength={240}
              phase={wavePhase * 1.2 + 1.8}
              peakSharpness={1.55}
              fill="#172836"
              stroke="#9CE0C8"
              strokeWidth={3.5}
              opacity={0.95}
            />
          </svg>

          {/* Top Left Isolation Pill */}
          <VectorCalloutPill
            icon={<Compass size={22} strokeWidth={2.3} color="#A6D0E8" />}
            text="فِي مَعْزِلٍ بَعِيدٍ"
            accentColor="#7AB8D9"
            style={{ top: 22, left: 24 }}
          />

          {/* Top Right Safe Refuge Pill */}
          <VectorCalloutPill
            icon={<Anchor size={22} strokeWidth={2.3} color="#9CE0C8" />}
            text="سَفِينَةُ النَّجَاة"
            accentColor="#9CE0C8"
            style={{ top: 22, right: 24 }}
          />

          {/* Bottom Invitation Pill */}
          <VectorCalloutPill
            icon={<ShieldCheck size={23} strokeWidth={2.3} color="#FFE7A3" />}
            text="دَعْوَةُ الأَبِ: يَا بُنَيَّ ارْكَب مَّعَنَا"
            accentColor="#FFE7A3"
            bgColor="rgba(22, 52, 44, 0.9)"
            style={{
              bottom: 24,
              left: '50%',
              translate: '-50% 0px',
              opacity: 0.35 + bridgeProgress * 0.65,
              scale: `${0.92 + bridgeProgress * 0.08}`,
            }}
          />
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
