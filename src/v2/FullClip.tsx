import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS, FULL_FRAMES, MUSIC_START, MUSIC_VOL, SEC, VO_BEATS, beat} from './timing';
import {Stage} from './Stage';
import {Product} from './Product';
import {SlamWord} from './SlamWord';
import {body, display} from './fonts';
import brandMeta from './brandMeta.json';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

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

const Sweep: React.FC<{x: number}> = ({x}) => (
  <div
    style={{
      position: 'absolute',
      top: -300,
      left: x,
      width: 420,
      height: 1800,
      transform: 'rotate(18deg)',
      background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.28), rgba(255,255,255,0))',
      mixBlendMode: 'screen',
    }}
  />
);

// ---------------------------------------------------------------- A. hero reveal
const Hero: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const light = interpolate(f, [0, beat(3)], [0, 1], clamp);
  const bright = interpolate(f, [beat(0.5), beat(3)], [0.05, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const scale = interpolate(f, [0, len], [0.9, 1.04], {...clamp, easing: Easing.out(Easing.quad)});
  const sweep1 = interpolate(f, [beat(1), beat(3.5)], [-700, 2600], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const sweep2 = interpolate(f, [beat(8), beat(11)], [2600, -700], {...clamp, easing: Easing.inOut(Easing.cubic)});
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
      <Sweep x={sweep1} />
      <Sweep x={sweep2} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- B. title
const Title: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const {x, y} = shake(f, [0, beat(0.5), beat(2), beat(2.5)]);
  const push = interpolate(f, [0, len], [1, 1.05], clamp);
  const t = f / len;
  const ghosts = [
    {src: 'maisto-porsche.png', top: 300, w: 1300, from: -1400, to: 1000, op: 0.26, blur: 8},
    {src: 'maisto-corvette.png', top: 540, w: 1000, from: 2000, to: -1100, op: 0.18, blur: 14},
  ];
  return (
    <AbsoluteFill style={{transform: `translate(${x}px, ${y}px)`}}>
      <Stage light={0.9} />
      {ghosts.map((g) => (
        <div
          key={g.src}
          style={{position: 'absolute', left: g.from + (g.to - g.from) * t, top: g.top, opacity: g.op, filter: `blur(${g.blur}px)`}}
        >
          <Product src={g.src} width={g.w} />
        </div>
      ))}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
        <div style={{lineHeight: 0.92, transform: `scale(${push})`}}>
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

// ---------------------------------------------------------------- C/D/E. product montages
type ShotDef = {src: string; beats: number; w: number; y?: number; zoom?: number; dir?: 1 | -1};

const COLLECT: ShotDef[] = [
  {src: 'maisto-corvette.png', beats: 4, w: 1250},
  {src: 'maisto-mustang.png', beats: 3, w: 1250},
  {src: 'maisto-porsche.png', beats: 3, w: 1150},
  {src: 'drake-kenworth.png', beats: 2, w: 1300},
  {src: 'drake-mack.png', beats: 2, w: 1300},
  {src: 'carrera-camaro.png', beats: 2, w: 1200},
  {src: 'maisto-corvette.png', beats: 2, w: 1250, zoom: 1.15, dir: -1},
  {src: 'maisto-porsche.png', beats: 2, w: 1150, zoom: 1.15},
  {src: 'maisto-mustang.png', beats: 2, w: 1250, zoom: 1.15, dir: -1},
];
const BUILD: ShotDef[] = [
  {src: 'ugears-dragon.png', beats: 6, w: 950},
  {src: 'ugears-clock.png', beats: 4, w: 260, y: 110},
  {src: 'ugears-marble.png', beats: 6, w: 760},
  {src: 'ugears-dragon.png', beats: 3, w: 950, zoom: 1.15, dir: -1},
  {src: 'ugears-marble.png', beats: 3, w: 760, zoom: 1.15},
];
const PLAY: ShotDef[] = [
  {src: 'maisto-f1-rc.png', beats: 2, w: 1300},
  {src: 'newray-kawasaki.png', beats: 2, w: 1000},
  {src: 'carrera-camaro.png', beats: 2, w: 1200},
  {src: 'bb-ferrari.png', beats: 2, w: 800, y: 170},
  {src: 'bruder-dumper.png', beats: 2, w: 950},
  {src: 'bb-tugboat.png', beats: 2, w: 1000},
  {src: 'bb-beetle.png', beats: 2, w: 1000},
  {src: 'maisto-f1-rc.png', beats: 2, w: 1300, zoom: 1.15, dir: -1},
];

const cutBeats = (start: number, defs: ShotDef[]) => {
  const out: number[] = [];
  let b = start;
  for (const d of defs) {
    out.push(b);
    b += d.beats;
  }
  return out;
};

const BackWord: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 400], [0, -240]);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 60,
        textAlign: 'center',
        fontFamily: display,
        fontSize: 700,
        lineHeight: 1,
        color: 'transparent',
        WebkitTextStroke: '3px rgba(255,255,255,0.10)',
        transform: `translateX(${x}px)`,
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  );
};

const Shot: React.FC<{def: ShotDef; n: number; of: number; len: number; word: string}> = ({def, n, of, len, word}) => {
  const f = useCurrentFrame();
  const dir = def.dir ?? (n % 2 === 1 ? 1 : -1);
  const z0 = def.zoom ?? 1;
  const slide = interpolate(f, [0, 6], [dir * 900, 0], {...clamp, easing: Easing.out(Easing.exp)});
  const drift = interpolate(f, [0, len], [0, -dir * 70], clamp);
  const zoom = interpolate(f, [0, len], [z0, z0 * 1.08], clamp);
  const blur = interpolate(f, [0, 6], [14, 0], clamp);
  const show = interpolate(f, [2, 8], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Stage light={1} />
      <BackWord text={word} />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: def.y ?? 230,
          transform: `translateX(-50%) translateX(${slide + drift}px) scale(${zoom})`,
          transformOrigin: '50% 60%',
          filter: `blur(${blur}px)`,
        }}
      >
        <Product src={def.src} width={def.w} />
      </div>
      <div style={{position: 'absolute', left: 110, top: 70, fontFamily: display, fontSize: 130, color: COLORS.white, opacity: show}}>
        {String(n).padStart(2, '0')}
        <span style={{fontFamily: body, fontSize: 34, marginLeft: 16, opacity: 0.5}}>/ {String(of).padStart(2, '0')}</span>
      </div>
      <div style={{position: 'absolute', left: 110, top: 210, height: 6, width: 170 * show, background: COLORS.accent}} />
    </AbsoluteFill>
  );
};

const Montage: React.FC<{start: number; defs: ShotDef[]; word: string}> = ({start, defs, word}) => {
  const items: {def: ShotDef; from: number; dur: number}[] = [];
  let b = start;
  for (const d of defs) {
    const from = beat(b);
    items.push({def: d, from, dur: beat(b + d.beats) - from});
    b += d.beats;
  }
  return (
    <>
      {items.map((it, i) => (
        <Sequence key={i} from={it.from} durationInFrames={it.dur}>
          <Shot def={it.def} n={i + 1} of={items.length} len={it.dur} word={word} />
        </Sequence>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- F. brand wall
const BRANDS = ['maisto', 'bruder', 'bburago', 'carrera', 'solido', 'bbjunior'];

const BrandWall: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Stage light={0.9} />
      {BRANDS.map((n, i) => {
        const at = beat(1.3 + 1.6 * i);
        const s = spring({frame: f - at, fps, config: {damping: 12, stiffness: 160, mass: 0.7}});
        const lit = f >= at;
        const fresh = lit && f < at + beat(1.6);
        const plate = (brandMeta as Record<string, string>)[n] ?? COLORS.white;
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <div
            key={n}
            style={{
              position: 'absolute',
              left: 170 + col * 540,
              top: 250 + row * 320,
              width: 500,
              height: 280,
              boxSizing: 'border-box',
              padding: 36,
              borderRadius: 20,
              background: plate,
              opacity: lit ? 1 : 0.14,
              transform: `scale(${lit ? 0.9 + 0.1 * Math.min(s, 1.15) : 0.92})`,
              border: `4px solid ${fresh ? COLORS.accent : 'transparent'}`,
              boxShadow: lit ? '0 0 60px rgba(255,106,31,0.25), 0 24px 50px rgba(0,0,0,0.5)' : 'none',
            }}
          >
            <Img src={staticFile(`img/brand-${n}.png`)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- G. perks
const SlamLine: React.FC<{words: string[]; at: number; size: number; color?: string}> = ({words, at, size, color}) => (
  <div>
    {words.map((w, i) => (
      <SlamWord key={i} text={w} at={at + i * 3} size={size} color={color} />
    ))}
  </div>
);

const Perks: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const {x, y} = shake(f, [beat(1), beat(3.5), beat(8)]);
  const foot = interpolate(f, [beat(4), beat(5)], [0, 0.65], clamp);
  const ghostX = interpolate(f, [0, len], [1500, 1000]);
  return (
    <AbsoluteFill style={{transform: `translate(${x * 0.5}px, ${y * 0.5}px)`}}>
      <Stage light={0.8} />
      <div style={{position: 'absolute', left: ghostX, top: 380, opacity: 0.16, filter: 'blur(6px)'}}>
        <Product src="maisto-porsche.png" width={1100} />
      </div>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
        <div style={{lineHeight: 1}}>
          <SlamLine words={['AUSSIE', 'OWNED']} at={beat(1)} size={200} />
          <SlamLine words={['FREE', 'DELIVERY', 'OVER', '$99*']} at={beat(3.5)} size={150} />
          <SlamLine words={['PAY', 'LATER', 'WITH', 'AFTERPAY']} at={beat(8)} size={150} color={COLORS.accent} />
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: body,
          fontSize: 30,
          letterSpacing: '0.12em',
          color: COLORS.white,
          opacity: foot,
        }}
      >
        *CONDITIONS APPLY
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- H. end card
const End: React.FC = () => {
  const f = useCurrentFrame();
  const light = interpolate(f, [0, beat(6)], [1, 0.45], clamp);
  const line = interpolate(f, [beat(0.5), beat(1.5)], [0, 900], {...clamp, easing: Easing.out(Easing.cubic)});
  const tag = interpolate(f, [beat(3.5), beat(4.5)], [0, 1], clamp);
  const url = interpolate(f, [beat(5.5), beat(6.5)], [0, 1], clamp);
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
          <div style={{fontFamily: body, fontSize: 46, letterSpacing: '0.24em', color: COLORS.white, opacity: tag}}>
            WHERE THE FUN BEGINS
          </div>
          <div style={{fontFamily: display, fontSize: 100, letterSpacing: '0.08em', color: COLORS.accent, marginTop: 36, opacity: url}}>
            ABOVETOYS.COM.AU
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- overlays + sound
const Flash: React.FC<{at: number[]}> = ({at}) => {
  const f = useCurrentFrame();
  let o = 0;
  for (const a of at) {
    const t = f - a;
    if (t >= 0 && t < 8) o = Math.max(o, 0.2 * (1 - t / 8));
  }
  return <AbsoluteFill style={{background: '#fff', opacity: o, pointerEvents: 'none'}} />;
};

const FadeOut: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [beat(SEC.total - 2.5), beat(SEC.total)], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000', opacity: o, pointerEvents: 'none'}} />;
};

const SFX = (() => {
  const out: {n: string; at: number; v: number}[] = [];
  [SEC.title, SEC.collect, SEC.build, SEC.play, SEC.brands, SEC.perks, SEC.end].forEach((s) =>
    out.push({n: 'hit', at: beat(s), v: s === SEC.end ? 1.0 : 0.8}),
  );
  out.push({n: 'hit', at: beat(SEC.title + 2), v: 0.7});
  out.push({n: 'riser', at: beat(SEC.title) - 60, v: 0.6});
  out.push({n: 'riser', at: beat(SEC.end) - 60, v: 0.6});
  [...cutBeats(SEC.collect, COLLECT), ...cutBeats(SEC.build, BUILD), ...cutBeats(SEC.play, PLAY)].forEach((b) =>
    out.push({n: 'whoosh', at: beat(b) - 4, v: 0.4}),
  );
  [1, 3.5, 8].forEach((b) => out.push({n: 'hit', at: beat(SEC.perks + b), v: 0.45}));
  return out;
})();

const FLASH_AT = [
  SEC.title,
  ...cutBeats(SEC.collect, COLLECT),
  ...cutBeats(SEC.build, BUILD),
  ...cutBeats(SEC.play, PLAY),
  SEC.brands,
  SEC.perks,
  SEC.end,
].map((b) => beat(b));

export const FullClip: React.FC = () => {
  const seg = (a: number, b: number) => ({from: beat(a), durationInFrames: beat(b) - beat(a)});
  return (
    <AbsoluteFill style={{background: COLORS.bg}}>
      <Audio
        src={staticFile('BPM116.mp3')}
        startFrom={MUSIC_START}
        volume={(fr) =>
          interpolate(fr, [0, 20, FULL_FRAMES - 90, FULL_FRAMES], [0, MUSIC_VOL, MUSIC_VOL, 0], clamp)
        }
      />
      {VO_BEATS.map((b, i) => (
        <Sequence key={i} from={beat(b)}>
          <Audio src={staticFile(`v2/vo${i + 1}.mp3`)} />
        </Sequence>
      ))}

      <Sequence {...seg(SEC.hero, SEC.title)}>
        <Hero len={beat(SEC.title) - beat(SEC.hero)} />
      </Sequence>
      <Sequence {...seg(SEC.title, SEC.collect)}>
        <Title len={beat(SEC.collect) - beat(SEC.title)} />
      </Sequence>
      <Montage start={SEC.collect} defs={COLLECT} word="COLLECT" />
      <Montage start={SEC.build} defs={BUILD} word="BUILD" />
      <Montage start={SEC.play} defs={PLAY} word="PLAY" />
      <Sequence {...seg(SEC.brands, SEC.perks)}>
        <BrandWall />
      </Sequence>
      <Sequence {...seg(SEC.perks, SEC.end)}>
        <Perks len={beat(SEC.end) - beat(SEC.perks)} />
      </Sequence>
      <Sequence from={beat(SEC.end)} durationInFrames={FULL_FRAMES - beat(SEC.end)}>
        <End />
      </Sequence>

      <Flash at={FLASH_AT} />
      <FadeOut />

      {SFX.map((s, i) => (
        <Sequence key={i} from={s.at}>
          <Audio src={staticFile(`sfx/${s.n}.wav`)} volume={s.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
