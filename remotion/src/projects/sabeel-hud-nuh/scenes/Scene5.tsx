import React from 'react';
import { ShieldOff, Sparkles } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig } from '../../../shared';
import { ArkMotif } from '../components/ArkMotif';
import {
  RainStreaks,
  VectorCalloutPill,
  WaveBand,
} from '../components/AtmosphereLayers';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[5];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const shatterProg = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 14, stiffness: 88, mass: 0.95 },
  });

  // Mercy Light Beams break through at 48.6s ("إلا من رحم")
  const mercySpring = spring({
    frame: Math.max(0, frame - Math.round((48.6 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 14, stiffness: 90, mass: 0.95 },
  });

  const wavePhase = frame * 0.048;
  const submergeY = interpolate(frame, [0, 480], [0, 95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shardDrift = shatterProg * 95;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={2.1}>
      <ParticleField
        color={mercySpring > 0.3 ? '#9CE0C8' : '#E6C9A8'}
        count={24}
        speed={1.0}
        seedOffset={5}
      />

      <VisualStageCard phrase={phrase}>
        <div style={{ position: 'relative', width: 900, height: 820, overflow: 'hidden', borderRadius: 24 }}>
          <svg width="900" height="820" viewBox="0 0 900 820">
            <defs>
              <linearGradient id="s5-sky" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#16141A" />
                <stop offset="100%" stopColor="#261B15" />
              </linearGradient>
              <linearGradient id="s5-mercy-beam" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FFE7A3" stopOpacity="0.45" />
                <stop offset="65%" stopColor="#9CE0C8" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect width="900" height="820" rx="24" fill="url(#s5-sky)" />
            <RainStreaks frame={frame} count={22} opacity={0.34 - mercySpring * 0.2} />

            {/* LEFT: Submerging Mountain & Shattering False Shield ("لا عاصم اليوم") */}
            <g>
              {/* Submerging Summit */}
              <g transform={`translate(0 ${submergeY})`}>
                <polygon
                  points="-10,780 265,305 520,780"
                  fill="#2C231E"
                  stroke="#7D6250"
                  strokeWidth="3"
                />
              </g>

              {/* Shattering Geometric Protection Ring Breaking Apart */}
              <g transform="translate(265 275)">
                {[
                  { dx: -1, dy: -1, rot: -28, d: 'M -80 0 A 80 80 0 0 1 0 -80' },
                  { dx: 1, dy: -1, rot: 26, d: 'M 0 -80 A 80 80 0 0 1 80 0' },
                  { dx: 1, dy: 1, rot: 35, d: 'M 80 0 A 80 80 0 0 1 0 80' },
                  { dx: -1, dy: 1, rot: -32, d: 'M 0 80 A 80 80 0 0 1 -80 0' },
                ].map((seg, i) => (
                  <g
                    key={i}
                    transform={`translate(${seg.dx * shardDrift * 0.65} ${seg.dy * shardDrift * 0.65}) rotate(${seg.rot * shatterProg})`}
                    opacity={Math.max(0.15, 1 - shatterProg * 0.78)}
                  >
                    <path d={seg.d} fill="none" stroke="#E06D53" strokeWidth="8" strokeLinecap="round" />
                  </g>
                ))}
              </g>
            </g>

            {/* RIGHT: Warm Mercy Light Beams & Protected Ark ("إلا من رحم") */}
            <g opacity={0.35 + mercySpring * 0.65}>
              <polygon points="560,0 755,0 875,780 430,780" fill="url(#s5-mercy-beam)" />
              {/* Serene Dome Halo cradling the Ark */}
              <path
                d="M 480 560 C 480 230 840 230 840 560"
                fill="rgba(156, 224, 200, 0.08)"
                stroke="#9CE0C8"
                strokeWidth={3 + rms * 2}
                strokeDasharray="16 10"
                strokeDashoffset={-frame * 0.8}
              />
              <ArkMotif
                x={660}
                y={455 + Math.sin(wavePhase) * 14}
                scale={0.68}
                pitchDeg={Math.cos(wavePhase) * 3}
                sailBillow={12 + rms * 10}
                lanternGlow={0.95}
              />
            </g>

            {/* Heavy Surging Deluge Across Full Bottom */}
            <WaveBand
              baseY={545}
              amplitude={66}
              wavelength={265}
              phase={wavePhase}
              peakSharpness={1.85}
              fill="rgba(34, 58, 74, 0.88)"
              stroke="#7AB8D9"
              strokeWidth={3.5}
            />
            <WaveBand
              baseY={628}
              amplitude={56}
              wavelength={220}
              phase={wavePhase * 1.25 + 1.9}
              peakSharpness={1.6}
              fill="#11202B"
              stroke="#FFE7A3"
              strokeWidth={3}
              opacity={0.94}
            />
          </svg>

          <VectorCalloutPill
            icon={<ShieldOff size={22} strokeWidth={2.3} color="#FF9A76" />}
            text="لَا عَاصِمَ مِنَ الطُّوفَان"
            accentColor="#E06D53"
            bgColor="rgba(76, 24, 22, 0.9)"
            style={{ top: 22, left: 24 }}
          />

          <VectorCalloutPill
            icon={<Sparkles size={22} strokeWidth={2.3} color="#9CE0C8" />}
            text="النَّجَاةُ بِرَحْمَةِ اللهِ"
            accentColor="#9CE0C8"
            bgColor="rgba(18, 50, 42, 0.9)"
            style={{
              top: 22,
              right: 24,
              opacity: 0.35 + mercySpring * 0.65,
              scale: `${0.92 + mercySpring * 0.08}`,
            }}
          />
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
