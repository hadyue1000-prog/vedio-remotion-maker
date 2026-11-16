import React from 'react';
import { Compass, Waves } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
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

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[1];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // Nuh calling trigger at 5.98s ("ونادى نوح ابنه")
  const callSpring = spring({
    frame: Math.max(0, frame - Math.round(5.98 * fps)),
    fps,
    config: { damping: 14, stiffness: 95, mass: 0.9 },
  });

  const shipX = 505 + Math.sin(frame * 0.014) * 36;
  const wavePhase = frame * 0.045;
  const shipY = 435 + Math.sin(wavePhase + 0.4) * 26;
  const shipPitch = Math.cos(wavePhase + 0.4) * 6.5;
  const cloudDrift = Math.sin(frame * 0.012) * 26;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={0.1}>
      <ParticleField color="#7AB8D9" count={24} speed={1.05} seedOffset={1} />

      <VisualStageCard phrase={phrase}>
        <div style={{ position: 'relative', width: 900, height: 820, overflow: 'hidden', borderRadius: 24 }}>
          <svg width="900" height="820" viewBox="0 0 900 820">
            <defs>
              <linearGradient id="s1-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0D1620" />
                <stop offset="65%" stopColor="#1B2128" />
                <stop offset="100%" stopColor="#261D18" />
              </linearGradient>
              <linearGradient id="s1-wave-back" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2D4A5E" />
                <stop offset="100%" stopColor="#121E29" />
              </linearGradient>
              <linearGradient id="s1-wave-mid" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B5D75" />
                <stop offset="100%" stopColor="#15232E" />
              </linearGradient>
              <linearGradient id="s1-wave-front" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4A728F" />
                <stop offset="100%" stopColor="#0E171F" />
              </linearGradient>
            </defs>

            {/* Stormy Night Ocean Sky */}
            <rect width="900" height="820" rx="24" fill="url(#s1-sky)" />
            <StarSky frame={frame} opacity={0.42} count={20} />

            {/* Drifting Layered Storm Clouds */}
            <g transform={`translate(${cloudDrift} 0)`} opacity="0.88">
              <path
                d="M -40 120 Q 110 55 240 112 Q 370 50 510 108 Q 660 45 800 108 L 960 125 L 960 -20 L -40 -20 Z"
                fill="#1D2630"
                stroke="rgba(166, 208, 232, 0.25)"
                strokeWidth="2.5"
              />
              <path
                d="M 60 155 Q 200 102 330 148 Q 470 96 620 148 Q 760 100 920 145 L 920 -10 L 60 -10 Z"
                fill="#151D26"
                opacity="0.72"
              />
            </g>

            {/* Diagonal Wind-Driven Rain */}
            <RainStreaks frame={frame} count={32} opacity={0.34} />

            {/* BACK MOUNTAIN WAVE ("موج كالجبال") */}
            <WaveBand
              baseY={465}
              amplitude={98}
              wavelength={310}
              phase={wavePhase * 0.72}
              peakSharpness={2.1}
              fill="url(#s1-wave-back)"
              stroke="rgba(166, 208, 232, 0.45)"
              strokeWidth={3}
            />

            {/* Distant Rock Outcrop Silhouette on Lower Left for Son */}
            <g transform="translate(80 510)" opacity={0.45 + callSpring * 0.55}>
              <path
                d="M -60 220 L -20 45 L 18 18 L 54 68 L 95 220 Z"
                fill="#201916"
                stroke="#BA855E"
                strokeWidth="2.5"
              />
              {/* Lonely Silhouette Figure */}
              <circle cx="16" cy="-4" r="9" fill="#E6C9A8" />
              <path d="M 6 6 L 26 6 L 22 36 L 10 36 Z" fill="#E6C9A8" />
            </g>

            {/* Concentric Golden Calling Acoustic Ripples (5.98s -> "ونادى نوح ابنه") */}
            {callSpring > 0.03 && (
              <g transform={`translate(${shipX - 75} ${shipY - 55})`}>
                {[0, 1, 2].map((ringIdx) => {
                  const cycle = ((frame * 0.035 + ringIdx * 0.33) % 1);
                  const rad = 30 + cycle * 260;
                  const ringOpacity = (1 - cycle) * 0.65 * callSpring;
                  return (
                    <circle
                      key={ringIdx}
                      r={rad}
                      fill="none"
                      stroke="#FFE7A3"
                      strokeWidth="3"
                      strokeDasharray="14 10"
                      opacity={ringOpacity}
                    />
                  );
                })}
              </g>
            )}

            {/* MID WAVE CREST */}
            <WaveBand
              baseY={530}
              amplitude={82}
              wavelength={265}
              phase={wavePhase + 1.1}
              peakSharpness={1.85}
              fill="url(#s1-wave-mid)"
              stroke="rgba(230, 201, 168, 0.52)"
              strokeWidth={3.5}
            />

            {/* MONUMENTAL WOODEN ARK RIDING THE MOUNTAIN WAVES */}
            <ArkMotif
              x={shipX}
              y={shipY}
              scale={0.96 + rms * 0.025}
              pitchDeg={shipPitch}
              sailBillow={16 + Math.sin(frame * 0.08) * 5 + rms * 10}
              flagWave={Math.sin(frame * 0.14)}
              lanternGlow={0.8 + rms * 0.2}
            />

            {/* FOREGROUND SURGING OCEAN WAVE CREST */}
            <WaveBand
              baseY={615}
              amplitude={74}
              wavelength={225}
              phase={wavePhase * 1.32 + 2.4}
              peakSharpness={1.7}
              fill="url(#s1-wave-front)"
              stroke="#A6D0E8"
              strokeWidth={4.5}
              opacity={0.96}
            />
          </svg>

          {/* Clean Real Vector Callout Pills */}
          <VectorCalloutPill
            icon={<Waves size={22} strokeWidth={2.3} color="#7AB8D9" />}
            text="أَمْوَاجٌ عَاتِيَةٌ كَالجِبَال"
            accentColor="#7AB8D9"
            style={{ top: 20, right: 24 }}
          />

          <VectorCalloutPill
            icon={<Compass size={22} strokeWidth={2.3} color="#FFE7A3" />}
            text="نِدَاءُ نُوحٍ لِابْنِهِ"
            accentColor="#FFE7A3"
            bgColor="rgba(66, 46, 26, 0.9)"
            style={{
              bottom: 24,
              left: 24,
              opacity: callSpring,
              scale: `${0.9 + callSpring * 0.1}`,
            }}
          />
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
