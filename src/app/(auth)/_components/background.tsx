import React from 'react';

import { GridPattern } from '-/components/magicui/grid-pattern';
import { Particles } from '-/components/magicui/particles';

export const Background = () => {
  return (
    <>
      <GridPattern
        className="[mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)] opacity-70 h-screen"
        height={30}
        strokeDasharray="4 2"
        width={30}
        x={-1}
        y={-1}
      />

      <div className="absolute h-screen w-screen lg:max-w-[50vw] place-self-start flex shrink-0">
        <Particles
          className="shrink-0 size-full"
          color="#01aab9"
          quantity={150}
          size={0.3}
        />
      </div>
    </>
  );
};
