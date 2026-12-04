import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {HAS_MUSIC, scenes} from './data';
import {Scene} from './Scene';

type Props = {frames: number[]};

export const Video: React.FC<Props> = ({frames}) => {
  const total = frames.reduce((a, b) => a + b, 0);
  let from = 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#fff3e0'}}>
      {HAS_MUSIC && (
        <Audio
          src={staticFile('music.mp3')}
          loop
          volume={(f) =>
            interpolate(f, [0, 45, total - 75, total], [0, 0.12, 0.12, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      )}
      {scenes.map((s, i) => {
        const start = from;
        from += frames[i];
        return (
          <Sequence key={s.id} from={start} durationInFrames={frames[i]}>
            <Scene data={s} />
            <Audio src={staticFile(`voice/${s.id}.mp3`)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
