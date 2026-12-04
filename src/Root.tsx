import React from 'react';
import {Composition, staticFile} from 'remotion';
import {Video} from './Video';
import {FPS, scenes} from './data';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AboveToys"
      component={Video}
      width={1920}
      height={1080}
      fps={FPS}
      durationInFrames={FPS * 100}
      defaultProps={{frames: scenes.map(() => FPS * 10)}}
      calculateMetadata={async () => {
        // scene length = narration length + 0.8s breathing room
        const res = await fetch(staticFile('durations.json'));
        const secs: Record<string, number> = await res.json();
        const frames = scenes.map((s) => Math.ceil(((secs[s.id] ?? 8) + 0.8) * FPS));
        return {durationInFrames: frames.reduce((a, b) => a + b, 0), props: {frames}};
      }}
    />
  );
};
