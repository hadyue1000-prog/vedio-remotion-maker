import React from 'react';
import { BRAND_THEME } from '../../../shared';

export interface WaveBandProps {
  baseY: number;
  amplitude: number;
  wavelength?: number;
  phase: number;
  peakSharpness?: number;
  fill: string;
  stroke: string;
  strokeWidth?: number;
  opacity?: number;
  bottomY?: number;
}

/**
 * Generates silky continuous C∞ Gerstner ocean waves smoothed with midpoint
 * quadratic Bezier curves so crests swell naturally like deep water ("موج كالجبال")
 * with zero angular polygon kinks.
 */
export const WaveBand: React.FC<WaveBandProps> = ({
  baseY,
  amplitude,
  wavelength = 240,
  phase,
  peakSharpness = 1.6,
  fill,
  stroke,
  strokeWidth = 3.5,
  opacity = 1,
  bottomY = 820,
}) => {
  const step = 12;
  const pts: Array<[number, number]> = [];
  const p = Math.max(0.8, peakSharpness);
  for (let x = -24; x <= 936; x += step) {
    const theta = (x / wavelength) * Math.PI * 2 + phase;
    // C∞ Gerstner swell: broad valleys and sweeping mountain-like peaks
    const swell = Math.pow(0.5 + 0.5 * Math.sin(theta), p) - 0.38;
    const secondary = 0.16 * Math.sin(theta * 2.05 - phase * 0.65);
    const y = baseY - (swell + secondary) * amplitude * 1.35;
    pts.push([x, y]);
  }

  // Build smooth midpoint quadratic spline across every sample
  let crestPath = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const midX = ((pts[i][0] + pts[i + 1][0]) * 0.5).toFixed(1);
    const midY = ((pts[i][1] + pts[i + 1][1]) * 0.5).toFixed(1);
    crestPath += ` Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${midX} ${midY}`;
  }
  const last = pts[pts.length - 1];
  crestPath += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;

  const fillPath = `${crestPath} L 936 ${bottomY} L -24 ${bottomY} Z`;

  return (
    <g opacity={opacity}>
      <path d={fillPath} fill={fill} />
      <path
        d={crestPath}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

export interface RainStreaksProps {
  frame: number;
  count?: number;
  opacity?: number;
  color?: string;
}

export const RainStreaks: React.FC<RainStreaksProps> = ({
  frame,
  count = 26,
  opacity = 0.38,
  color = '#A6D0E8',
}) => {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, i) => {
        const seedX = ((i * 193) % 880) + 10;
        const speed = 13 + (i % 5) * 3;
        const y = ((frame * speed + i * 97) % 860) - 60;
        const len = 32 + (i % 4) * 14;
        return (
          <line
            key={i}
            x1={seedX}
            y1={y}
            x2={seedX - len * 0.25}
            y2={y + len}
            stroke={color}
            strokeWidth={i % 3 === 0 ? 2.2 : 1.4}
            strokeLinecap="round"
            opacity={0.4 + (i % 3) * 0.2}
          />
        );
      })}
    </g>
  );
};

export interface StarSkyProps {
  frame: number;
  opacity?: number;
  count?: number;
}

export const StarSky: React.FC<StarSkyProps> = ({
  frame,
  opacity = 0.7,
  count = 24,
}) => {
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, i) => {
        const x = ((i * 227 + 40) % 840) + 30;
        const y = ((i * 103 + 24) % 280) + 18;
        const twinkle = 0.45 + 0.55 * Math.sin(frame * 0.08 + i * 1.3);
        const r = 1.6 + (i % 3) * 1.1;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill="#FFE7A3"
            opacity={twinkle}
          />
        );
      })}
    </g>
  );
};

export interface VectorCalloutPillProps {
  icon: React.ReactNode;
  text: string;
  accentColor: string;
  bgColor?: string;
  style?: React.CSSProperties;
}

export const VectorCalloutPill: React.FC<VectorCalloutPillProps> = ({
  icon,
  text,
  accentColor,
  bgColor = 'rgba(20, 17, 15, 0.88)',
  style,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        padding: '9px 24px',
        borderRadius: 999,
        backgroundColor: bgColor,
        border: `1.8px solid ${accentColor}`,
        color: '#FFF6EB',
        fontFamily: BRAND_THEME.fonts.displayFont,
        fontSize: 25,
        fontWeight: 800,
        lineHeight: 1.5,
        boxShadow: '0 10px 28px rgba(0, 0, 0, 0.55)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {icon}
      <span>{text}</span>
    </div>
  );
};
