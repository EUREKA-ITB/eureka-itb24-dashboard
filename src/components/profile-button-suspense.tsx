import React from 'react';

import { Skeleton } from './shadcn-ui/skeleton';

export const ProfileButtonSuspense = () => {
  return (
    <div className="flex items-center md:justify-center lg:justify-between gap-4 w-full">
      <div className="md:hidden lg:flex flex-col gap-1 w-full">
        <Skeleton className="w-20 h-2" />
        <Skeleton className="w-24 h-2" />
      </div>
      <Skeleton className="w-8 h-8 flex shrink-0" />
    </div>
  );
};
