import React from 'react';
import type { HandGesture, Vec2 } from './types';

/**
 * v10.0 Articulated Expressive Hand Silhouette (12 Gestures — Key Storyteller When Faceless!)
 * Palm + Thumb + Tapered Fingers with clean organic contours.
 */
export const ExpressiveHand: React.FC<{
  wrist: Vec2;
  forearmDeg: number;
  wristPitch?: number;
  gesture?: HandGesture;
  scale: number;
  facing: 1 | -1;
  fill: string;
}> = ({ wrist, forearmDeg, wristPitch = 0, gesture = 'relaxed', scale, facing, fill }) => {
  let localRot = 90 - (forearmDeg + wristPitch);
  if (gesture === 'floorFlat') {
    localRot = -2;
  } else if (gesture === 'duaCup') {
    localRot -= 18;
  } else if (gesture === 'palmStop') {
    localRot -= 74;
  } else if (gesture === 'chinReflect') {
    localRot -= 26;
  }

  const s = scale * 0.96;

  let pathD: string;
  switch (gesture) {
    case 'duaCup':
      pathD =
        'M -2 -3.8 C 3 -5.2, 6.5 -7.5, 9.5 -7.2 C 10.5 -6.8, 9.2 -4.2, 6.2 -3.2 ' +
        'C 11.5 -3.6, 16.5 -5.8, 19.2 -7.4 C 20.6 -6.8, 19.8 -3.6, 15.8 -1.2 ' +
        'C 18.2 -1.6, 19.8 -2.8, 20.5 -2.2 C 20.8 -0.4, 16.4 2.8, 10.2 3.8 ' +
        'C 5.2 4.4, 0.8 4.0, -2 3.2 Z';
      break;
    case 'openSpread':
      pathD =
        'M -2 -3.6 C 2.5 -5.8, 6.2 -9.5, 8.8 -9.8 C 10.0 -9.2, 8.6 -5.5, 5.8 -3.5 ' +
        'L 17.5 -6.2 C 18.8 -5.8, 18.5 -4.0, 13.5 -2.2 ' +
        'L 19.8 -2.4 C 21.0 -1.8, 20.6 0.0, 14.2 0.4 ' +
        'L 18.8 1.8 C 19.6 2.6, 18.8 4.0, 12.8 2.8 ' +
        'L 15.6 5.0 C 16.0 6.0, 14.5 6.8, 8.5 4.6 C 3.8 4.2, 0.2 3.8, -2 3.2 Z';
      break;
    case 'heartRest':
      pathD =
        'M -2 -3.5 C 3 -5.0, 7.2 -6.2, 9.2 -5.4 C 9.8 -4.4, 7.6 -2.8, 5.5 -2.4 ' +
        'C 11.5 -2.4, 16.8 -1.2, 18.4 0.8 C 18.8 2.6, 14.2 4.4, 8.6 4.4 ' +
        'C 4.0 4.4, 0.5 3.8, -2 3.0 Z';
      break;
    case 'fist':
      pathD =
        'M -2 -4.2 C 3.5 -5.2, 8.8 -4.8, 10.6 -2.2 C 11.4 0.8, 10.2 4.2, 6.4 4.8 ' +
        'C 2.6 5.0, -0.5 4.0, -2 3.2 Z';
      break;
    case 'floorFlat':
      pathD =
        'M -3 -3.4 C 2 -3.8, 11.5 -2.8, 18.8 -1.2 C 20.2 -0.6, 20.0 1.6, 17.4 2.0 ' +
        'L 4.5 2.4 C 0.5 2.4, -2 2.0, -3 1.2 Z';
      break;
    case 'indexPoint':
      // Crisp extended index finger pointing upward/forward (guidance, admonition, horizon!)
      pathD =
        'M -2 -3.8 C 2.4 -5.2, 6.0 -6.4, 8.0 -5.6 C 8.6 -4.6, 7.2 -3.4, 5.6 -3.0 ' +
        'L 20.2 -3.4 C 21.8 -3.2, 21.8 -0.8, 20.0 -0.6 L 9.8 -0.2 ' +
        'C 11.0 1.4, 10.2 3.8, 7.2 4.6 C 3.4 5.0, 0.2 4.0, -2 3.2 Z';
      break;
    case 'palmStop':
      // Raised upright flat palm halting temptation / rejecting whisper
      pathD =
        'M -2.2 -3.6 C 2.0 -5.6, 6.6 -9.0, 9.2 -8.6 C 10.0 -7.6, 8.0 -4.8, 6.0 -3.4 ' +
        'L 18.8 -3.6 C 20.4 -3.2, 20.6 -0.8, 19.2 -0.2 ' +
        'C 20.2 0.8, 19.6 2.8, 17.4 3.2 ' +
        'C 15.2 4.2, 9.6 4.4, 4.6 4.2 C 1.2 4.0, -1.0 3.6, -2.2 3.0 Z';
      break;
    case 'chinReflect':
      // Soft curved contemplative hand poised gently under chin
      pathD =
        'M -2 -3.5 C 2.8 -5.4, 8.0 -7.4, 12.2 -6.0 C 13.6 -5.0, 12.6 -3.2, 9.8 -2.8 ' +
        'C 13.8 -2.4, 16.4 -0.4, 15.8 2.0 C 14.8 4.2, 10.2 4.8, 5.6 4.2 ' +
        'C 2.2 4.0, 0.0 3.6, -2 3.0 Z';
      break;
    case 'handsBehindBack':
      // Compact gently clasped silhouette resting peacefully behind back
      pathD =
        'M -2 -3.4 C 2.8 -4.4, 9.2 -3.8, 11.6 -1.2 C 12.6 1.2, 10.6 3.8, 6.8 4.0 ' +
        'C 2.8 4.2, -0.4 3.6, -2 2.8 Z';
      break;
    case 'gripProp':
      // Curled C-grip holding lantern handle, smartphone, staff, or key
      pathD =
        'M -2 -3.8 C 2.5 -5.8, 8.2 -6.2, 11.2 -3.8 C 12.0 -2.8, 10.8 -1.4, 8.8 -2.0 ' +
        'C 6.8 -2.4, 5.8 -1.2, 6.2 0.2 C 6.6 1.6, 8.6 1.8, 10.8 1.0 ' +
        'C 12.0 1.4, 12.0 3.2, 9.8 4.4 C 6.2 5.4, 1.2 4.6, -2 3.2 Z';
      break;
    case 'beckon':
      // Subtle hooked fingers curving inward (temptation / calling gesture)
      pathD =
        'M -2 -3.6 C 2.6 -5.2, 6.4 -6.6, 8.4 -5.8 C 9.0 -4.8, 7.0 -3.2, 5.4 -2.8 ' +
        'C 10.2 -3.2, 15.2 -4.8, 16.4 -8.2 C 17.8 -8.0, 18.0 -5.2, 16.0 -2.4 ' +
        'C 13.8 0.8, 11.6 3.8, 6.8 4.4 C 2.8 4.6, 0.2 3.8, -2 3.2 Z';
      break;
    case 'relaxed':
    default:
      pathD =
        'M -2 -3.6 C 2.5 -5.0, 6.8 -6.4, 9.0 -5.6 C 9.8 -4.6, 7.8 -2.8, 5.4 -2.4 ' +
        'C 11.2 -2.2, 15.8 -0.4, 17.6 2.2 C 18.0 3.8, 15.2 4.8, 11.4 3.8 ' +
        'C 7.4 4.4, 2.5 4.0, -2 3.2 Z';
      break;
  }

  return (
    <g
      transform={`translate(${wrist.x.toFixed(1)}, ${wrist.y.toFixed(1)}) scale(${facing}, 1) rotate(${localRot.toFixed(1)}) scale(${s.toFixed(3)})`}
    >
      <path d={pathD} fill={fill} />
    </g>
  );
};

/**
 * v10.0 Softly Rounded Anatomical Foot / Minimalist Leather Sandal Silhouette
 * Eliminates harsh sharp polygonal toes while staying flat and grounded on the floor plane.
 */
export const SculptedFoot: React.FC<{
  ankle: Vec2;
  footDeg: number;
  scale: number;
  facing: 1 | -1;
  fill: string;
}> = ({ ankle, footDeg, scale, facing, fill }) => {
  return (
    <g
      transform={`translate(${ankle.x.toFixed(1)}, ${ankle.y.toFixed(1)}) scale(${facing}, 1) rotate(${footDeg.toFixed(1)}) scale(${scale.toFixed(3)})`}
    >
      <path
        d="M -5.4 -2.4 C -6.6 1.2, -6.2 5.4, -2.6 6.0 C 2.2 6.2, 8.2 6.0, 14.5 6.0 C 18.6 6.0, 21.2 5.3, 21.6 3.6 C 22.0 1.6, 19.6 0.2, 15.6 -0.6 C 10.6 -1.6, 5.8 -2.8, 2.0 -3.8 C -1.2 -4.2, -4.4 -3.6, -5.4 -2.4 Z"
        fill={fill}
      />
    </g>
  );
};
