export const FPS = 30;
export const HAS_MUSIC = true; // set to true after you put a track at public/music.mp3

export type SceneData = {
  id: string;        // must match the ids in narration.txt
  images: string[];  // files in public/img (max 6; more than 3 => small cards)
  caption: string;   // on-screen text
  from: string;      // background gradient start
  to: string;        // background gradient end
};

export const scenes: SceneData[] = [
  {id: 's01', images: ['bb-beetle.jpg'], caption: 'Remember that spark?', from: '#ffe8b8', to: '#ffb8a0'},
  {id: 's02', images: ['logo.png'], caption: 'Proudly Aussie owned & operated', from: '#ffd9a8', to: '#ff9f8a'},
  {id: 's03', images: ['bb-tugboat.jpg', 'bruder-dumper.jpg', 'bb-ferrari.jpg'], caption: 'Joy for little hands', from: '#c9f0ff', to: '#ffe9a8'},
  {id: 's04', images: ['maisto-corvette.jpg', 'maisto-mustang.jpg', 'drake-kenworth.jpg'], caption: 'Legends for collectors', from: '#ffd6d6', to: '#ffe9c2'},
  {id: 's05', images: ['ugears-dragon.jpg', 'ugears-clock.jpg', 'ugears-marble.jpg'], caption: 'Build it. Love it.', from: '#e8f5c8', to: '#ffe0a8'},
  {id: 's06', images: ['maisto-f1-rc.jpg', 'carrera-camaro.jpg', 'newray-kawasaki.jpg'], caption: 'Need for speed', from: '#ffe0b0', to: '#ff9f9f'},
  {id: 's07', images: ['brand-maisto.png', 'brand-bruder.png', 'brand-bburago.png', 'brand-carrera.png', 'brand-solido.png', 'brand-bbjunior.png'], caption: 'Brands you trust', from: '#d8e8ff', to: '#ffe8d0'},
  {id: 's08', images: ['drake-mack.jpg', 'maisto-porsche.jpg'], caption: 'Free delivery over $99* · Afterpay', from: '#ffeab8', to: '#ffb8c8'},
  {id: 's09', images: ['logo.png'], caption: 'abovetoys.com.au', from: '#ffd9a8', to: '#ff9f8a'},
];
