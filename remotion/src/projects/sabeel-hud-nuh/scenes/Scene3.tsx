import React from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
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

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[3];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // Warning contrast intensifies at 23.31s ("ولا تكن مع الكافرين")
  const warnSpring = spring({
    frame: Math.max(0, frame - Math.round((23.31 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 13, stiffness: 110, mass: 0.9 },
  });

  const wavePhase = frame * 0.05;
  const wreckPitch = -22 + Math.sin(frame * 0.07) * 5;
  const lightningPulse =
    warnSpring > 0.2 ? 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(frame * 0.32), 2) : 0.15;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.06} driftPhaseOffset={1.1}>
      <ParticleField color="#E06D53" count={22} speed={1.05} seedOffset={3} />

      <VisualStageCard phrase={phrase}>
        <div style={{ position: 'relative', width: 900, height: 820, overflow: 'hidden', borderRadius: 24 }}>
          <svg width="900" height="820" viewBox="0 0 900 820">
            <defs>
              <linearGradient id="s3-right-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1B302A" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#111715" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="s3-left-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#321616" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#120B0B" stopOpacity="0.98" />
              </linearGradient>
            </defs>

            {/* SPLIT TWO-PATH BACKGROUND */}
            <rect x="0" y="0" width="446" height="820" fill="url(#s3-left-bg)" />
            <rect x="454" y="0" width="446" height="820" fill="url(#s3-right-bg)" />

            {/* Left Side Storm Rain & Lightning Bolts ("سبيل الهلاك") */}
            <g opacity={0.45 + warnSpring * 0.55}>
              <RainStreaks frame={frame} count={18} opacity={0.45} color="#FF9A76" />
              <path
                d="M 165 60 L 125 170 L 175 182 L 130 290"
                fill="none"
                stroke="#FFA888"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={lightningPulse}
              />
              <path
                d="M 310 40 L 285 130 L 322 142 L 295 225"
                fill="none"
                stroke="#E05A47"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={lightningPulse * 0.75}
              />

              {/* Swirling Dark Whirlpool Under Sinking Ship Hulls */}
              <g transform="translate(220 580)">
                {[140, 105, 68].map((rx, idx) => (
                  <ellipse
                    key={idx}
                    rx={rx}
                    ry={rx * 0.25}
                    fill="none"
                    stroke="#E06D53"
                    strokeWidth="3.5"
                    strokeDasharray="22 14"
                    strokeDashoffset={frame * (2.5 - idx * 0.6)}
                    opacity={0.45 + warnSpring * 0.45}
                  />
                ))}
              </g>

              {/* Sinking Dark Hull Tilting Into Abyss */}
              <ArkMotif
                x={220}
                y={475 + warnSpring * 35 + Math.sin(frame * 0.06) * 14}
                scale={0.62}
                pitchDeg={wreckPitch}
                sailBillow={-6}
                lanternGlow={0.18}
                hullTone="dark"
              />
            </g>

            {/* Right Side Calm Illuminated Ark Sanctuary ("طريق النجاة") */}
            <g>
              <StarSky frame={frame} opacity={0.75} count={14} />
              {/* Sanctuary Arch Halo */}
              <path
                d="M 520 640 L 520 265 C 520 140 600 88 675 88 C 750 88 830 140 830 265 L 830 640"
                fill="rgba(156, 224, 200, 0.08)"
                stroke="#9CE0C8"
                strokeWidth="3.5"
              />
              <ArkMotif
                x={675}
                y={445 + Math.sin(wavePhase) * 12}
                scale={0.68 + rms * 0.02}
                pitchDeg={Math.cos(wavePhase) * 2.5}
                sailBillow={12 + rms * 8}
                lanternGlow={0.95}
              />
            </g>

            {/* Glowing Central Decision Divider Column (renders cleanly into water horizon) */}
            <line
              x1="450"
              y1="30"
              x2="450"
              y2="585"
              stroke="#FFE7A3"
              strokeWidth="4"
              strokeDasharray="16 12"
              strokeDashoffset={-frame * 1.2}
            />

            {/* Foreground Split Ocean Crest */}
            <WaveBand
              baseY={618}
              amplitude={44}
              wavelength={220}
              phase={wavePhase}
              peakSharpness={1.55}
              fill="#121C24"
              stroke="rgba(230, 201, 168, 0.48)"
              strokeWidth={3.5}
            />
          </svg>

          {/* Right Callout Pill: طريق النجاة والإيمان */}
          <VectorCalloutPill
            icon={<ShieldCheck size={22} strokeWidth={2.3} color="#9CE0C8" />}
            text="سَبِيلُ النَّجَاةِ"
            accentColor="#9CE0C8"
            bgColor="rgba(18, 48, 38, 0.9)"
            style={{ top: 24, right: 28 }}
          />

          {/* Left Callout Pill: طريق الهلاك */}
          <VectorCalloutPill
            icon={<ShieldAlert size={22} strokeWidth={2.3} color="#FF9A76" />}
            text="مَصِيرُ الغَافِلِينَ"
            accentColor="#E05A47"
            bgColor="rgba(88, 22, 22, 0.9)"
            style={{
              top: 24,
              left: 28,
              opacity: 0.45 + warnSpring * 0.55,
              scale: `${0.92 + warnSpring * 0.08}`,
            }}
          />
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
