import React from 'react';
import {Img, staticFile} from 'remotion';

// A cut-out product with a drop shadow and a faded floor reflection
export const Product: React.FC<{src: string; width: number}> = ({src, width}) => {
  const url = staticFile(`cut/${src}`);
  return (
    <div style={{position: 'relative', width}}>
      <Img
        src={url}
        style={{width: '100%', display: 'block', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.6))'}}
      />
      <Img
        src={url}
        style={{
          width: '100%',
          display: 'block',
          position: 'absolute',
          top: '100%',
          left: 0,
          transform: 'scaleY(-1)',
          opacity: 0.24,
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 45%)',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 45%)',
        }}
      />
    </div>
  );
};
