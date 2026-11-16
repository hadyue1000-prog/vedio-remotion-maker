import React from 'react';
import { ArrowDown, Waves } from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig } from '../../../shared';
import { ArkMotif } from '../components/ArkMotif';
import {
  VectorCalloutPill,
  WaveBand,
} from '../components/AtmosphereLayers';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[6];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const wallSurge = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 82, mass: 1.0 },
  });

  const sinkProg = spring({
    frame: Math.max(0, frame - Math.round((54.08 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 16, stiffness: 65, mass: 1.1 },
  });

  const wavePhase = frame * 0.055;
  const wallY = interpolate(wallSurge, [0, 1], [310, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sinkY = interpolate(sinkProg, [0, 1], [415, 585], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sinkOpacity = interpolate(sinkProg, [0, 0.85, 1], [0.95, 0.72, 0.48], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.06} driftPhaseOffset={2.6}>
      <ParticleField color="#7AB8D9" count={26} speed={1.15} seedOffset={6} />

      <VisualStageCard phrase={phrase}>
        <div style={{ position: 'relative', width: 900, height: 820, overflow: 'hidden', borderRadius: 24 }}>
          <svg width="900" height="820" viewBox="0 0 900 820">
            <defs>
              <linearGradient id="s6-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0D141C" />
                <stop offset="100%" stopColor="#1B1618" />
              </linearGradient>
              <linearGradient id="s6-curl-wave" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7AB8D9" />
                <stop offset="42%" stopColor="#2B4D63" />
                <stop offset="100%" stopColor="#0C1720" />
              </linearGradient>
              <radialGradient id="s6-abyss-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(122, 184, 217, 0.35)" />
                <stop offset="100%" stopColor="rgba(10, 19, 27, 0)" />
              </radialGradient>
            </defs>

            <rect width="900" height="820" rx="24" fill="url(#s6-sky)" />

            {/* Distant Illuminated Ark Receding Gently on Upper Right */}
            <ArkMotif
              x={725 + frame * 0.14}
              y={255 + Math.sin(wavePhase) * 10}
              scale={0.48}
              pitchDeg={2}
              sailBillow={10}
              lanternGlow={0.9}
              opacity={0.82}
            />

            {/* COLOSSAL CURLING WALL WAVE RISING BETWEEN THEM ("وحال بينهما الموج") */}
            <g transform={`translate(0 ${wallY + Math.sin(wavePhase) * 12})`}>
              {/* Secondary Back Swell */}
              <path
                d="M 80 850 Q 250 480 390 250 C 460 130 605 140 620 245 Q 640 430 760 850 Z"
                fill="rgba(43, 77, 99, 0.45)"
                stroke="rgba(166, 208, 232, 0.3)"
                strokeWidth="3"
              />
              {/* Main Curling Wave Wall */}
              <path
                d="M 150 850 Q 305 510 400 280 C 455 155 585 145 628 225 C 655 275 595 335 535 295 C 578 365 568 475 675 615 L 810 850 Z"
                fill="url(#s6-curl-wave)"
                stroke="#FFE7A3"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              {/* Swirl Foam Highlights inside Wave Wall */}
              <path
                d="M 330 660 Q 418 425 495 260 C 530 192 590 192 602 232"
                fill="none"
                stroke="rgba(255, 255, 255, 0.65)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 260 730 Q 368 520 455 340"
                fill="none"
                stroke="rgba(166, 208, 232, 0.48)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Sea Spray Droplets */}
              {Array.from({ length: 14 }, (_, i) => {
                const angle = i * 0.45 + frame * 0.04;
                const sx = 550 + Math.cos(angle) * (45 + (i % 4) * 24 + rms * 20);
                const sy = 195 + Math.sin(angle) * (35 + (i % 3) * 18);
                return <circle key={i} cx={sx} cy={sy} r={3.5 + (i % 2) * 2} fill="#FFF2DC" opacity="0.75" />;
              })}
            </g>

            {/* Translucent Deep Abyss Fore-Waves so Drowning Vortex Stays Clearly Visible */}
            <WaveBand
              baseY={610}
              amplitude={42}
              wavelength={225}
              phase={wavePhase * 1.25}
              peakSharpness={1.55}
              fill="rgba(12, 24, 34, 0.72)"
              stroke="#7AB8D9"
              strokeWidth={3.5}
              opacity={0.94}
            />

            {/* Visible Deep-Water Whirlpool & Sinking Figure on Lower Left ("من المغرقين") */}
            <g transform={`translate(175 ${sinkY})`} opacity={sinkOpacity}>
              <circle cx="0" cy="18" r="78" fill="url(#s6-abyss-glow)" />
              {/* Concentric Swirling Abyss Rings */}
              {[68, 46].map((rx, idx) => (
                <ellipse
                  key={idx}
                  cx="0"
                  cy="44"
                  rx={rx}
                  ry={rx * 0.28}
                  fill="none"
                  stroke="#E07A68"
                  strokeWidth="3"
                  strokeDasharray="16 10"
                  strokeDashoffset={frame * (2 - idx * 0.5)}
                  opacity="0.82"
                />
              ))}
              <circle cx="0" cy="-6" r="14" fill="#D4E6F2" />
              <path d="M -14 10 L 14 10 L 10 46 L -10 46 Z" fill="#89A8BD" />
              {/* Rising Air Bubbles */}
              {[0, 1, 2, 3, 4].map((bIdx) => {
                const cycle = ((frame * 0.04 + bIdx * 0.22) % 1);
                return (
                  <circle
                    key={bIdx}
                    cx={Math.sin(bIdx * 2.1 + frame * 0.1) * 20}
                    cy={-24 - cycle * 135}
                    r={4 + (bIdx % 2) * 3}
                    fill="none"
                    stroke="#FFE7A3"
                    strokeWidth="2.5"
                    opacity={1 - cycle}
                  />
                );
              })}
            </g>
          </svg>

          <VectorCalloutPill
            icon={<Waves size={22} strokeWidth={2.3} color="#FFE7A3" />}
            text="حَالَ بَيْنَهُمَا المَوْجُ"
            accentColor="#FFE7A3"
            style={{ top: 24, left: 24 }}
          />

          <VectorCalloutPill
            icon={<ArrowDown size={22} strokeWidth={2.3} color="#FF9A76" />}
            text="فَكَانَ مِنَ المُغْرَقِينَ"
            accentColor="#E07A68"
            bgColor="rgba(68, 20, 22, 0.9)"
            style={{
              bottom: 24,
              left: 24,
              opacity: 0.4 + sinkProg * 0.6,
              scale: `${0.92 + sinkProg * 0.08}`,
            }}
          />
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
