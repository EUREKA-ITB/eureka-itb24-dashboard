import Image from 'next/image';
import React from 'react';

import stock1 from '@public/stock-1.jpg';
import stock2 from '@public/stock-2.jpg';
import stock3 from '@public/stock-3.jpg';

export const SideImage = () => {
  return (
    <div className="lg:grid grid-rows-3 hidden sticky top-0 bottom-0 size-full max-h-screen overflow-hidden grayscale pointer-events-none">
      <div className="relative">
        <Image
          priority
          alt="EUREKA! ITB 2020"
          className="object-cover size-full"
          loading="eager"
          src={stock1}
        />
      </div>

      <div className="relative">
        <Image
          priority
          alt="EUREKA! ITB 2020"
          className="object-cover size-full"
          loading="eager"
          src={stock2}
        />
      </div>

      <div className="relative">
        <Image
          priority
          alt="EUREKA! ITB 2020"
          className="object-cover size-full"
          loading="eager"
          src={stock3}
        />
      </div>
    </div>
  );
};
