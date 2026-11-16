import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[7];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // Golden curtains part wide at 30.95s ("أتقر بذنبك الآن أم تجحد؟!")
  const partTrigger = spring({
    frame: Math.max(0, frame - Math.round((30.95 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 14, stiffness: 88, mass: 1.0 },
  });

  // Right door (Repentance / confession) lights first at 31.00s
  const rightDoorGlow = spring({
    frame: Math.max(0, frame - Math.round((31.0 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 14, stiffness: 105, mass: 0.9 },
  });

  // Left door (Denial) locks & highlights at 32.95s
  const leftDoorLock = spring({
    frame: Math.max(0, frame - Math.round((32.95 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 12, stiffness: 120, mass: 0.9 },
  });

  const curtainShift = interpolate(partTrigger, [0, 1], [0, 355], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const curtainScaleX = interpolate(partTrigger, [0, 1], [1, 0.24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const veilSway = Math.sin(frame * 0.05) * 6 * (1 - partTrigger * 0.8);

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={3.1}>
      <ParticleField color="#9CE0C8" count={24} speed={0.95} seedOffset={7} />

      <VisualStageCard phrase={phrase}>
        <div
          style={{
            position: 'relative',
            width: 880,
            height: 860,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* BACKGROUND LAYER REVEALED BY CURTAINS: Two Monumental Side-by-Side Doors */}
          <svg
            width="880"
            height="860"
            viewBox="0 0 880 860"
            style={{ position: 'absolute', inset: 0 }}
          >
            <defs>
              <linearGradient id="s7-repent-glow" x1="50%" y1="100%" x2="50%" y2="0%">
                <stop offset="0%" stopColor="#9CE0C8" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#FFE7A3" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#45B890" stopOpacity="0.15" />
              </linearGradient>
              <linearGradient id="s7-denial-dark" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2E1615" />
                <stop offset="100%" stopColor="#120909" />
              </linearGradient>
              <linearGradient id="s7-curtain-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C5338" />
                <stop offset="35%" stopColor="#E6C9A8" />
                <stop offset="68%" stopColor="#BA855E" />
                <stop offset="100%" stopColor="#5C3B26" />
              </linearGradient>
            </defs>

            {/* LEFT DOOR (Negative Choice: أم تجحد — Dark Locked Iron Gate, x: 50..410) */}
            <g opacity={0.35 + leftDoorLock * 0.65}>
              {/* Crimson Arch Frame */}
              <path
                d="M 55 720 L 55 310 C 55 180 140 110 230 110 C 320 110 405 180 405 310 L 405 720 Z"
                fill="url(#s7-denial-dark)"
                stroke="#D94E4E"
                strokeWidth="6"
              />
              {/* Heavy Iron Door Panels */}
              <path
                d="M 80 710 L 80 320 C 80 205 150 140 230 140 C 310 140 380 205 380 320 L 380 710 Z"
                fill="#1D1111"
                stroke="#7C3434"
                strokeWidth="4"
              />
              <line x1="230" y1="145" x2="230" y2="710" stroke="#3D1C1C" strokeWidth="6" />
              {/* Crossed Heavy Chains Locking the Denial Gate */}
              <line x1="78" y1="360" x2="382" y2="560" stroke="#D94E4E" strokeWidth="14" strokeDasharray="24 10" />
              <line x1="382" y1="360" x2="78" y2="560" stroke="#BA855E" strokeWidth="14" strokeDasharray="24 10" />
              {/* Heavy Iron Padlock */}
              <g transform={`translate(230 460) scale(${0.85 + leftDoorLock * 0.2})`}>
                <path d="M -26 -10 L -26 -38 C -26 -58 26 -58 26 -38 L 26 -10" fill="none" stroke="#FFE7A3" strokeWidth="10" />
                <rect x="-42" y="-12" width="84" height="68" rx="14" fill="#691F1F" stroke="#FF9A76" strokeWidth="4" />
                <circle cx="0" cy="18" r="10" fill="#FFE7A3" />
              </g>
            </g>

            {/* RIGHT DOOR (RTL First Choice: أتقر بذنبك الآن — Emerald & Gold Open Gate of Repentance, x: 470..830) */}
            <g opacity={0.35 + rightDoorGlow * 0.65}>
              {/* Outer Radiant Glow */}
              <path
                d="M 475 720 L 475 310 C 475 180 560 110 650 110 C 740 110 825 180 825 310 L 825 720 Z"
                fill="url(#s7-repent-glow)"
                stroke="#FFE7A3"
                strokeWidth="7"
              />
              {/* Ascending Light Rays Inside Open Doorway */}
              <polygon points="560,710 740,710 790,190 510,190" fill="rgba(255, 244, 214, 0.32)" />
              {/* Partially Swung-Open Door Leaves */}
              <path
                d="M 500 710 L 500 320 C 500 225 545 170 592 156 L 560 710 Z"
                fill="rgba(26, 62, 50, 0.85)"
                stroke="#9CE0C8"
                strokeWidth="4"
              />
              <path
                d="M 800 710 L 800 320 C 800 225 755 170 708 156 L 740 710 Z"
                fill="rgba(26, 62, 50, 0.85)"
                stroke="#9CE0C8"
                strokeWidth="4"
              />
              {/* Glowing Heart/Check Emblem Floating in Light */}
              <g transform={`translate(650 420) scale(${0.85 + rightDoorGlow * 0.2 + rms * 0.08})`}>
                <circle r="56" fill="rgba(156, 224, 200, 0.25)" stroke="#FFE7A3" strokeWidth="4" />
                <path d="M -22 2 L -6 18 L 26 -16" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>

            {/* FOREGROUND GOLDEN CURTAINS OF DIVINE CONCEALMENT (Parting Open at 30.95s) */}
            <g opacity={1 - partTrigger * 0.45}>
              {/* Left Curtain Panel */}
              <g transform={`translate(${-curtainShift} 0)`}>
                <g transform={`scale(${curtainScaleX} 1)`}>
                  <path
                    d={`M 0 0 L 448 0 Q ${454 + veilSway} 430 448 860 L 0 860 Z`}
                    fill="url(#s7-curtain-gold)"
                    stroke="#FFE7A3"
                    strokeWidth="4"
                  />
                  {[90, 190, 290, 380].map((px) => (
                    <line key={px} x1={px} y1="15" x2={px - 10} y2="845" stroke="rgba(20,14,10,0.38)" strokeWidth="10" />
                  ))}
                </g>
              </g>

              {/* Right Curtain Panel */}
              <g transform={`translate(${880 + curtainShift} 0)`}>
                <g transform={`scale(${curtainScaleX} 1) translate(-448 0)`}>
                  <path
                    d={`M 0 0 L 448 0 L 448 860 L 0 860 Q ${-6 + veilSway} 430 0 0 Z`}
                    fill="url(#s7-curtain-gold)"
                    stroke="#FFE7A3"
                    strokeWidth="4"
                  />
                  {[70, 170, 270, 360].map((px) => (
                    <line key={px} x1={px} y1="15" x2={px + 10} y2="845" stroke="rgba(20,14,10,0.38)" strokeWidth="10" />
                  ))}
                </g>
              </g>
            </g>
          </svg>

          {/* Phase 1 Center Label Over Veil ("ستر الله الجميل") */}
          <div
            style={{
              position: 'absolute',
              top: '46%',
              left: '50%',
              translate: '-50% -50%',
              padding: '16px 42px',
              borderRadius: 999,
              backgroundColor: 'rgba(20, 15, 12, 0.92)',
              border: '2px solid #FFE7A3',
              color: '#FFE7A3',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 34,
              fontWeight: 900,
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.75)',
              opacity: interpolate(partTrigger, [0, 0.45], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              whiteSpace: 'nowrap',
            }}
          >
            🛡️ سِتْرُ اللهِ الجَمِيل
          </div>

          {/* Right Door Badge: باب الإقرار والتوبة */}
          <div
            style={{
              position: 'absolute',
              bottom: 34,
              right: 52,
              width: 356,
              textAlign: 'center',
              padding: '12px 16px',
              borderRadius: 20,
              backgroundColor: 'rgba(18, 52, 42, 0.94)',
              border: '2px solid #9CE0C8',
              color: '#FFFFFF',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 25,
              fontWeight: 800,
              lineHeight: 1.5,
              boxShadow: '0 10px 30px rgba(69, 184, 144, 0.42)',
              opacity: rightDoorGlow,
              scale: `${0.9 + rightDoorGlow * 0.1}`,
            }}
          >
            ✓ بَابُ الإِقْرَارِ وَالتَّوْبَة
          </div>

          {/* Left Door Badge: باب الجحود والإنكار */}
          <div
            style={{
              position: 'absolute',
              bottom: 34,
              left: 52,
              width: 356,
              textAlign: 'center',
              padding: '12px 16px',
              borderRadius: 20,
              backgroundColor: 'rgba(116, 26, 26, 0.94)',
              border: '2px solid #FF9A76',
              color: '#FFF4E6',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 25,
              fontWeight: 800,
              lineHeight: 1.5,
              boxShadow: '0 10px 30px rgba(217, 78, 78, 0.42)',
              opacity: partTrigger * (0.45 + leftDoorLock * 0.55),
              scale: `${0.9 + leftDoorLock * 0.1}`,
            }}
          >
            ✕ بَابُ الجُحُودِ وَالإِنْكَار
          </div>
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
