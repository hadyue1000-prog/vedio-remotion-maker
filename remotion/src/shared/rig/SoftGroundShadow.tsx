import React, { useId } from 'react';
import { MOOD_LIGHTING_PRESETS } from '../brandTheme';
import { clamp } from './kinematics';
import type { SoftGroundShadowProps } from './types';

/**
 * Sabeel v10.0 — Fast 6-Stop Feathered Ground Shadow + Dual-Foot Contact AO
 * Eliminates both hard black circles AND floating-cutout feet with ZERO SVG blur CPU cost!
 */
export const SoftGroundShadow: React.FC<SoftGroundShadowProps> = ({
  cx,
  cy,
  rx,
  ry,
  moodPreset,
  shadowColor,
  intensity,
  lightOffsetX = 0,
  useGaussianBlur = false,
  footContacts,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const mood = moodPreset ? MOOD_LIGHTING_PRESETS[moodPreset] : undefined;
  const resolvedColor = shadowColor ?? mood?.shadowColor ?? '#120D0A';
  const resolvedIntensity = clamp(intensity ?? mood?.shadowIntensity ?? 0.54, 0.05, 0.92);

  const gradPenumbraId = `sgs-pen-${uid}`;
  const gradCoreId = `sgs-core-${uid}`;
  const gradContactId = `sgs-ao-${uid}`;
  const blurFilterId = `sgs-blur-${uid}`;

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={gradPenumbraId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.68} />
          <stop offset="28%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.48} />
          <stop offset="52%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.24} />
          <stop offset="74%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.09} />
          <stop offset="90%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.02} />
          <stop offset="100%" stopColor={resolvedColor} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gradCoreId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.84} />
          <stop offset="42%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.42} />
          <stop offset="76%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.11} />
          <stop offset="100%" stopColor={resolvedColor} stopOpacity="0" />
        </radialGradient>
        {footContacts && footContacts.length > 0 && (
          <radialGradient id={gradContactId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={resolvedColor} stopOpacity={Math.min(0.95, resolvedIntensity * 1.18)} />
            <stop offset="48%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.55} />
            <stop offset="100%" stopColor={resolvedColor} stopOpacity="0" />
          </radialGradient>
        )}
        {useGaussianBlur && (
          <filter
            id={blurFilterId}
            x="-60%"
            y="-140%"
            width="220%"
            height="380%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        )}
      </defs>

      {/* Outer feathered ambient penumbra */}
      <ellipse
        cx={cx + lightOffsetX * 1.15}
        cy={cy + 2}
        rx={rx * 1.54}
        ry={ry * 1.82}
        fill={`url(#${gradPenumbraId})`}
        filter={useGaussianBlur ? `url(#${blurFilterId})` : undefined}
      />

      {/* Subtle directional elongated cast shadow when scene light is angled */}
      {Math.abs(lightOffsetX) > 4 && (
        <ellipse
          cx={cx + lightOffsetX * 2.1}
          cy={cy + 4}
          rx={rx * 1.2 + Math.abs(lightOffsetX) * 0.8}
          ry={ry * 0.95}
          fill={`url(#${gradPenumbraId})`}
          opacity={0.42}
        />
      )}

      {/* Mid grounded occlusion under garment hem / knees */}
      <ellipse
        cx={cx + lightOffsetX * 0.35}
        cy={cy}
        rx={rx * 0.94}
        ry={ry * 0.88}
        fill={`url(#${gradCoreId})`}
      />

      {/* v10.0 Dual-foot tight contact AO ovals (shrink/soften as foot lifts during stride!) */}
      {footContacts?.map((fc, idx) => {
        const contactFade = clamp(1 - fc.liftPx / 38, 0.18, 1);
        const radiusScale = 0.72 + contactFade * 0.28;
        return (
          <ellipse
            key={idx}
            cx={fc.x + lightOffsetX * 0.14}
            cy={cy + 0.5}
            rx={fc.rx * radiusScale}
            ry={Math.max(2.5, ry * 0.34 * radiusScale)}
            fill={`url(#${gradContactId})`}
            opacity={contactFade}
          />
        );
      })}
    </g>
  );
};
