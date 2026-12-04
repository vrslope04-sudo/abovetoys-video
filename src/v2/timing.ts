export const FPS = 30;
export const BPM = 116;
export const FPB = (60 / BPM) * FPS;               // frames per beat (~15.52)
export const beat = (n: number) => Math.round(n * FPB);

export const MUSIC_START = 0;     // frames of the track to skip (use if its first beat is not at 0)
export const MUSIC_VOL = 0.45;    // background music level
export const VO_AT = 8;           // frame where the narration starts

export const TEST_FRAMES = beat(16) + 12;

export const COLORS = {
  bg: '#07070A',
  white: '#F4EFE6',
  accent: '#FF6A1F',
};

// ---- full commercial: section starts, in beats (116 BPM, 1 beat = 0.517 s) ----
export const SEC = {
  hero: 0,      //   0.0 s  light sweep, Corvette emerges
  title: 12,    //   6.2 s  SMALL SCALE. BIG FEELING.
  collect: 20,  //  10.3 s  diecast montage
  build: 42,    //  21.7 s  Ugears
  play: 64,     //  33.1 s  speed + toys
  brands: 80,   //  41.4 s  brand wall
  perks: 96,    //  49.7 s  Aussie owned / free delivery / Afterpay
  end: 112,     //  57.9 s  logo + URL
  total: 128,   //  66.2 s
};
export const FULL_FRAMES = beat(SEC.total) + 12;

// narration start (beats), one entry per line vo1..vo7
export const VO_BEATS = [1, SEC.collect + 1, SEC.build + 1, SEC.play + 1, SEC.brands + 1, SEC.perks + 1, SEC.end + 1];
