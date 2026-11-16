import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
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

  const rebelProgress = spring({
    frame: Math.max(0, frame - Math.round(1.2 * fps)),
    fps,
    config: { damping: 12, stiffness: 130, mass: 0.9 },
  });

  const clockMinuteDeg = frame * 3.8 + rebelProgress * 45;
  const clockHourDeg = frame * 0.45;
  const sandLevel = interpolate(frame, [0, 216], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const shockScale1 = interpolate(rebelProgress, [0, 1], [0.4, 1.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shockOpacity1 = interpolate(rebelProgress, [0, 0.2, 1], [0, 0.85, 0.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const chainSplit = interpolate(rebelProgress, [0, 1], [0, 115], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tickMarks = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={0.1}>
      <ParticleField color={BRAND_THEME.colors.accentGold} count={22} speed={1.0} seedOffset={1} />

      <VisualStageCard phrase={phrase}>
        <div
          style={{
            position: 'relative',
            width: 880,
            height: 860,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="880" height="860" viewBox="0 0 880 860">
            <defs>
              <radialGradient id="s1-clock-bg" cx="50%" cy="45%" r="54%">
                <stop offset="0%" stopColor="#3B2A1E" stopOpacity="0.92" />
                <stop offset="68%" stopColor="#1C1511" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#100C0A" stopOpacity="0.98" />
              </radialGradient>
              <linearGradient id="s1-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF0CF" />
                <stop offset="50%" stopColor="#E6C9A8" />
                <stop offset="100%" stopColor="#BA855E" />
              </linearGradient>
              <linearGradient id="s1-crimson" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF9A76" />
                <stop offset="100%" stopColor="#D94E4E" />
              </linearGradient>
              <clipPath id="s1-top-bulb">
                <path d="M 380 280 L 500 280 C 500 355 462 395 446 418 L 434 418 C 418 395 380 355 380 280 Z" />
              </clipPath>
              <clipPath id="s1-bot-bulb">
                <path d="M 434 438 L 446 438 C 462 462 500 502 500 578 L 380 578 C 380 502 418 462 434 438 Z" />
              </clipPath>
            </defs>

            {/* Crimson Shockwave Rings on "وكم تتمرد" */}
            <g transform={`translate(440 420) scale(${shockScale1})`} opacity={shockOpacity1}>
              <circle r="295" fill="none" stroke="#E06D53" strokeWidth="6" strokeDasharray="24 14" />
              <circle r="345" fill="none" stroke="#FFE7A3" strokeWidth="2.5" opacity="0.5" />
            </g>

            {/* Outer Ornate Astronomical Clock Circle (r=268) */}
            <circle
              cx="440"
              cy="420"
              r="268"
              fill="url(#s1-clock-bg)"
              stroke="url(#s1-gold)"
              strokeWidth="6"
            />
            <circle
              cx="440"
              cy="420"
              r="242"
              fill="none"
              stroke="rgba(230, 201, 168, 0.35)"
              strokeWidth="2"
              strokeDasharray="8 10"
              strokeDashoffset={-frame * 0.9}
            />

            {/* Clock Dial Ticks */}
            {tickMarks.map((deg) => (
              <g key={deg} transform={`translate(440 420) rotate(${deg})`}>
                <line
                  x1="0"
                  y1="-256"
                  x2="0"
                  y2={deg % 90 === 0 ? '-226' : '-238'}
                  stroke={deg % 90 === 0 ? '#FFE7A3' : '#BA855E'}
                  strokeWidth={deg % 90 === 0 ? '5' : '2.5'}
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Sweeping Clock Hands behind Hourglass */}
            <g transform={`translate(440 420) rotate(${clockHourDeg})`} opacity="0.65">
              <line x1="0" y1="16" x2="0" y2="-145" stroke="#BA855E" strokeWidth="9" strokeLinecap="round" />
            </g>
            <g transform={`translate(440 420) rotate(${clockMinuteDeg})`} opacity="0.82">
              <line x1="0" y1="24" x2="0" y2="-212" stroke="#E06D53" strokeWidth="5" strokeLinecap="round" />
            </g>

            {/* Monumental Central Hourglass */}
            <g>
              {/* Glass Bulbs */}
              <path
                d="M 374 274 L 506 274 C 506 355 466 398 447 424 L 447 434 C 466 460 506 502 506 584 L 374 584 C 374 502 414 460 433 434 L 433 424 C 414 398 374 355 374 274 Z"
                fill="rgba(255, 240, 207, 0.08)"
                stroke="url(#s1-gold)"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              {/* Draining Sand Top */}
              <g clipPath="url(#s1-top-bulb)">
                <rect
                  x="370"
                  y={285 + sandLevel * 115}
                  width="140"
                  height="150"
                  fill="url(#s1-gold)"
                  opacity="0.92"
                />
              </g>
              {/* Falling Sand Stream */}
              <line
                x1="440"
                y1="422"
                x2="440"
                y2="574"
                stroke="#FFE7A3"
                strokeWidth="4.5"
                strokeDasharray="6 6"
                strokeDashoffset={-frame * 3}
                opacity="0.92"
              />
              {/* Accumulating Sand Bottom */}
              <g clipPath="url(#s1-bot-bulb)">
                <path
                  d={`M 370 582 L 440 ${565 - sandLevel * 92} L 510 582 Z`}
                  fill="url(#s1-gold)"
                  opacity="0.95"
                />
              </g>
              {/* Brass End Caps */}
              <rect x="352" y="256" width="176" height="18" rx="9" fill="url(#s1-gold)" />
              <rect x="352" y="584" width="176" height="18" rx="9" fill="url(#s1-gold)" />
            </g>

            {/* Fracturing Iron Chains / Barriers across Lower Half */}
            <g opacity={0.95}>
              {/* Left Shattering Chain */}
              <g transform={`translate(${-chainSplit} ${chainSplit * 0.22}) rotate(${-rebelProgress * 14} 280 650)`}>
                <rect x="115" y="636" width="110" height="34" rx="17" fill="#2A221E" stroke="#E06D53" strokeWidth="4" />
                <rect x="208" y="636" width="110" height="34" rx="17" fill="#2A221E" stroke="#E6C9A8" strokeWidth="4" />
                <rect x="302" y="636" width="118" height="34" rx="17" fill="#3B231D" stroke="#FF9A76" strokeWidth="4" />
              </g>
              {/* Right Shattering Chain */}
              <g transform={`translate(${chainSplit} ${chainSplit * 0.22}) rotate(${rebelProgress * 14} 600 650)`}>
                <rect x="460" y="636" width="118" height="34" rx="17" fill="#3B231D" stroke="#FF9A76" strokeWidth="4" />
                <rect x="562" y="636" width="110" height="34" rx="17" fill="#2A221E" stroke="#E6C9A8" strokeWidth="4" />
                <rect x="655" y="636" width="110" height="34" rx="17" fill="#2A221E" stroke="#E06D53" strokeWidth="4" />
              </g>

              {/* Central Fracture Sparks when Rebel Phase Triggers */}
              {rebelProgress > 0.08 && (
                <g transform={`translate(440 653) scale(${0.7 + rebelProgress * 0.5 + rms * 0.15})`}>
                  <path
                    d="M -26 -38 L 6 -8 L 30 -34 L 12 4 L 40 34 L 0 14 L -32 38 L -10 2 Z"
                    fill="#FFE7A3"
                    stroke="#E06D53"
                    strokeWidth="3"
                  />
                </g>
              )}
            </g>

            {/* Giant Interrobang Question Halo on Top Left (concentric with ؟! badge) */}
            <g
              transform={`translate(170 232) scale(${0.75 + rebelProgress * 0.35 + rms * 0.08})`}
              opacity={0.35 + rebelProgress * 0.65}
            >
              <circle r="68" fill="rgba(224, 109, 83, 0.22)" stroke="url(#s1-crimson)" strokeWidth="4" />
            </g>
          </svg>

          {/* Crisp RTL Visual Callout Badges Over SVG */}
          <div
            style={{
              position: 'absolute',
              top: 24,
              right: 28,
              padding: '10px 26px',
              borderRadius: 999,
              backgroundColor: 'rgba(20, 17, 15, 0.88)',
              border: '2px solid rgba(230, 201, 168, 0.5)',
              color: '#FFE7A3',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 28,
              fontWeight: 800,
              lineHeight: 1.5,
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
            }}
          >
            ⏳ عُمْرٌ يَنْقَضِي
          </div>

          <div
            style={{
              position: 'absolute',
              left: 112,
              top: 174,
              width: 116,
              height: 116,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 64,
              fontWeight: 900,
              color: '#FFE7A3',
              textShadow: '0 0 28px rgba(224, 109, 83, 0.85)',
              opacity: 0.45 + rebelProgress * 0.55,
              scale: `${0.85 + rebelProgress * 0.25 + rms * 0.08}`,
            }}
          >
            ؟!
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 30,
              left: '50%',
              translate: '-50% 0px',
              padding: '12px 38px',
              borderRadius: 999,
              backgroundColor:
                rebelProgress > 0.3
                  ? 'rgba(130, 38, 28, 0.88)'
                  : 'rgba(30, 24, 20, 0.85)',
              border: `2px solid ${rebelProgress > 0.3 ? '#FF9A76' : 'rgba(230, 201, 168, 0.35)'}`,
              color: rebelProgress > 0.3 ? '#FFF2E2' : '#B8A99A',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 30,
              fontWeight: 800,
              lineHeight: 1.55,
              boxShadow:
                rebelProgress > 0.3
                  ? '0 12px 36px rgba(217, 78, 78, 0.45)'
                  : '0 8px 20px rgba(0,0,0,0.4)',
              whiteSpace: 'nowrap',
            }}
          >
            ⚡ تَمَرُّدٌ وَطُغْيَان
          </div>
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
