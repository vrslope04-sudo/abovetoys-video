import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {SceneData} from './data';

export const Scene: React.FC<{data: SceneData}> = ({data}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const n = data.images.length;
  const small = n > 3;
  const w = small ? 270 : n === 1 ? 560 : 480;
  const h = small ? 270 : w + 60;
  const gap = small ? 30 : 40;
  const top = small ? 300 : 110;
  const total = n * w + (n - 1) * gap;

  const fade = interpolate(frame, [0, 10, durationInFrames - 12, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const angle = 120 + interpolate(frame, [0, durationInFrames], [0, 40]);
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.05]);
  const cap = spring({frame: frame - 20, fps, config: {damping: 14}});

  return (
    <AbsoluteFill
      style={{
        opacity: fade,
        background: `linear-gradient(${angle}deg, ${data.from}, ${data.to})`,
        fontFamily: 'Arial Rounded MT Bold, Poppins, Arial, sans-serif',
      }}
    >
      {/* soft floating bubbles */}
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 120 + i * 400,
            top: 720 + Math.sin((frame + i * 30) / 30) * 30,
            width: 90 + i * 18,
            height: 90 + i * 18,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.28)',
          }}
        />
      ))}

      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        {data.images.map((img, i) => {
          const s = spring({frame: frame - (8 + i * 8), fps, config: {damping: 12, stiffness: 110}});
          const float = Math.sin((frame + i * 25) / 24) * 8;
          const rot = (i % 2 === 0 ? -1 : 1) * (2 + i) * s;
          const left = (1920 - total) / 2 + i * (w + gap);
          return (
            <div
              key={img}
              style={{
                position: 'absolute',
                left,
                top: top + float,
                width: w,
                height: h,
                boxSizing: 'border-box',
                background: '#fff',
                padding: small ? 14 : 20,
                borderRadius: 14,
                boxShadow: '0 24px 60px rgba(0,0,0,0.25)',
                opacity: s,
                transform: `scale(${0.6 + 0.4 * s}) rotate(${rot}deg)`,
              }}
            >
              <Img src={staticFile(`img/${img}`)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
            </div>
          );
        })}
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 90,
          textAlign: 'center',
          opacity: cap,
          transform: `translateY(${(1 - cap) * 60}px)`,
        }}
      >
        <span
          style={{
            display: 'inline-block',
            padding: '18px 48px',
            borderRadius: 60,
            background: 'rgba(255,255,255,0.93)',
            color: '#3a2a1a',
            fontSize: 64,
            fontWeight: 800,
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          }}
        >
          {data.caption}
        </span>
      </div>
    </AbsoluteFill>
  );
};
