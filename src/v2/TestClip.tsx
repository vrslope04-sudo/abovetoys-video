import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {COLORS, MUSIC_START, MUSIC_VOL, TEST_FRAMES, VO_AT, beat} from './timing';
import {Stage} from './Stage';
import {Product} from './Product';
import {SlamWord} from './SlamWord';
import {body, display} from './fonts';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// 1) Hero reveal: light sweeps, the car rises out of the dark -----------------
const Hero: React.FC = () => {
  const f = useCurrentFrame();
  const len = beat(4);
  const light = interpolate(f, [0, beat(3)], [0, 1], clamp);
  const bright = interpolate(f, [beat(0.5), beat(3)], [0.05, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const scale = interpolate(f, [0, len], [0.9, 1.0], {...clamp, easing: Easing.out(Easing.quad)});
  const sweepX = interpolate(f, [beat(1), beat(3)], [-700, 2600], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill>
      <Stage light={light} />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 190,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: '50% 70%',
          filter: `brightness(${bright})`,
        }}
      >
        <Product src="maisto-corvette.png" width={1100} />
      </div>
      <div
        style={{
          position: 'absolute',
          top: -300,
          left: sweepX,
          width: 420,
          height: 1800,
          transform: 'rotate(18deg)',
          background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.28), rgba(255,255,255,0))',
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};

// 2) Kinetic title with camera shake on every slam ----------------------------
const shake = (f: number, hits: number[]) => {
  let x = 0;
  let y = 0;
  for (const h of hits) {
    const t = f - h;
    if (t >= 0 && t < 14) {
      const a = 14 * Math.exp(-t / 3.5);
      x += a * Math.sin(t * 2.3);
      y += a * Math.cos(t * 1.9);
    }
  }
  return {x, y};
};

const Title: React.FC = () => {
  const f = useCurrentFrame();
  const len = beat(4);
  const {x, y} = shake(f, [0, beat(0.5), beat(2), beat(2.5)]);
  const ghost = interpolate(f, [0, len], [-500, 700]);
  return (
    <AbsoluteFill style={{transform: `translate(${x}px, ${y}px)`}}>
      <Stage light={0.9} />
      <div style={{position: 'absolute', left: ghost, top: 330, opacity: 0.28, filter: 'blur(7px)'}}>
        <Product src="maisto-porsche.png" width={1300} />
      </div>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
        <div style={{lineHeight: 0.92}}>
          <div>
            <SlamWord text="SMALL" at={0} size={270} />
            <SlamWord text="SCALE." at={beat(0.5)} size={270} />
          </div>
          <div>
            <SlamWord text="BIG" at={beat(2)} size={270} color={COLORS.accent} />
            <SlamWord text="FEELING." at={beat(2.5)} size={270} color={COLORS.accent} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 3) Beat-cut montage: one product per beat -------------------------------------
const SHOTS = ['maisto-porsche.png', 'maisto-mustang.png', 'carrera-camaro.png', 'maisto-f1-rc.png'];

const Shot: React.FC<{src: string; index: number}> = ({src, index}) => {
  const f = useCurrentFrame();
  const len = beat(1);
  const dir = index % 2 === 0 ? 1 : -1;
  const slide = interpolate(f, [0, 6], [dir * 900, 0], {...clamp, easing: Easing.out(Easing.exp)});
  const drift = interpolate(f, [0, len], [0, -dir * 60], clamp);
  const blur = interpolate(f, [0, 6], [14, 0], clamp);
  const show = interpolate(f, [2, 8], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Stage light={1} />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 230,
          transform: `translateX(-50%) translateX(${slide + drift}px)`,
          filter: `blur(${blur}px)`,
        }}
      >
        <Product src={src} width={1250} />
      </div>
      <div style={{position: 'absolute', left: 110, top: 80, fontFamily: display, fontSize: 130, color: COLORS.white, opacity: show}}>
        0{index + 1}
      </div>
      <div style={{position: 'absolute', left: 110, top: 220, height: 6, width: 170 * show, background: COLORS.accent}} />
    </AbsoluteFill>
  );
};

// 4) End card ---------------------------------------------------------------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  const light = interpolate(f, [0, beat(3)], [1, 0.4], clamp);
  const line = interpolate(f, [beat(0.5), beat(1.5)], [0, 900], {...clamp, easing: Easing.out(Easing.cubic)});
  const url = interpolate(f, [beat(1.5), beat(2.5)], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Stage light={light} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{textAlign: 'center'}}>
          <div>
            <SlamWord text="ABOVE" at={0} size={300} />
            <SlamWord text="TOYS" at={4} size={300} color={COLORS.accent} />
          </div>
          <div style={{height: 8, width: line, background: COLORS.accent, margin: '10px auto 34px'}} />
          <div style={{fontFamily: body, fontSize: 54, letterSpacing: '0.18em', color: COLORS.white, opacity: url}}>
            ABOVETOYS.COM.AU
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// White flash on every cut -----------------------------------------------------------
const Flash: React.FC<{at: number[]}> = ({at}) => {
  const f = useCurrentFrame();
  let o = 0;
  for (const a of at) {
    const t = f - a;
    if (t >= 0 && t < 8) o = Math.max(o, 0.22 * (1 - t / 8));
  }
  return <AbsoluteFill style={{background: '#fff', opacity: o, pointerEvents: 'none'}} />;
};

// Sound effects on the beat grid ------------------------------------------------------------
const SFX: {n: string; at: number; v: number}[] = [
  {n: 'hit', at: beat(4), v: 0.9},
  {n: 'hit', at: beat(6), v: 0.7},
  {n: 'whoosh', at: beat(8) - 4, v: 0.5},
  {n: 'whoosh', at: beat(9) - 4, v: 0.5},
  {n: 'whoosh', at: beat(10) - 4, v: 0.5},
  {n: 'whoosh', at: beat(11) - 4, v: 0.5},
  {n: 'riser', at: beat(12) - 60, v: 0.6},
  {n: 'hit', at: beat(12), v: 1.0},
];

export const TestClip: React.FC = () => {
  return (
    <AbsoluteFill style={{background: COLORS.bg}}>
      <Audio
        src={staticFile('BPM116.mp3')}
        startFrom={MUSIC_START}
        volume={(fr) =>
          interpolate(fr, [0, 20, TEST_FRAMES - 30, TEST_FRAMES], [0, MUSIC_VOL, MUSIC_VOL, 0], clamp)
        }
      />
      <Sequence from={VO_AT}>
        <Audio src={staticFile('v2/vo-test.mp3')} />
      </Sequence>

      <Sequence from={0} durationInFrames={beat(4)}>
        <Hero />
      </Sequence>
      <Sequence from={beat(4)} durationInFrames={beat(4)}>
        <Title />
      </Sequence>
      {SHOTS.map((s, i) => (
        <Sequence key={s} from={beat(8 + i)} durationInFrames={beat(9 + i) - beat(8 + i)}>
          <Shot src={s} index={i} />
        </Sequence>
      ))}
      <Sequence from={beat(12)} durationInFrames={TEST_FRAMES - beat(12)}>
        <End />
      </Sequence>

      <Flash at={[beat(4), beat(8), beat(9), beat(10), beat(11), beat(12)]} />

      {SFX.map((s, i) => (
        <Sequence key={i} from={s.at}>
          <Audio src={staticFile(`sfx/${s.n}.wav`)} volume={s.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
