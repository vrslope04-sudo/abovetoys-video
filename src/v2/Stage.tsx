import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './timing';

// Dark stage: top spotlight, soft floor glow in the accent colour, heavy vignette
export const Stage: React.FC<{light?: number}> = ({light = 1}) => (
  <AbsoluteFill style={{background: COLORS.bg}}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 60% 55% at 50% 36%, rgba(255,240,220,${0.24 * light}) 0%, rgba(255,240,220,0) 70%)`,
      }}
    />
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 50% 14% at 50% 80%, rgba(255,106,31,${0.2 * light}) 0%, rgba(255,106,31,0) 100%)`,
      }}
    />
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.78) 100%)',
      }}
    />
  </AbsoluteFill>
);
