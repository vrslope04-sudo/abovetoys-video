import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {display} from './fonts';
import {COLORS} from './timing';

// A word that slams onto the screen (scale-down + de-blur) at local frame `at`
export const SlamWord: React.FC<{text: string; at: number; size: number; color?: string}> = ({
  text,
  at,
  size,
  color,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - at, fps, config: {damping: 14, stiffness: 220, mass: 0.6}});
  const o = interpolate(frame - at, [0, 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: display,
        fontSize: size,
        color: color ?? COLORS.white,
        letterSpacing: '0.02em',
        margin: `0 ${size * 0.12}px`,
        opacity: o,
        transform: `scale(${1.7 - 0.7 * s}) translateY(${(1 - s) * -30}px)`,
        filter: `blur(${Math.max(0, (1 - s) * 10)}px)`,
      }}
    >
      {text}
    </span>
  );
};
