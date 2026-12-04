import React from 'react';
import {Composition} from 'remotion';
import {FPS, FULL_FRAMES, TEST_FRAMES} from './timing';
import {TestClip} from './TestClip';
import {FullClip} from './FullClip';

export const V2Root: React.FC = () => (
  <>
    <Composition id="AboveToysV2" component={FullClip} width={1920} height={1080} fps={FPS} durationInFrames={FULL_FRAMES} />
    <Composition id="AboveToysV2Test" component={TestClip} width={1920} height={1080} fps={FPS} durationInFrames={TEST_FRAMES} />
  </>
);
