import React from 'react';

import { Skeleton } from '-/components/shadcn-ui/skeleton';


export const LoadingPageHeader = () => {

  return (
    <div className="flex items-center gap-8 justify-between border-b w-full px-8 py-4">
      <div className="flex items-center gap-5 w-full">

        <Skeleton className="w-16 h-16 rounded-full flex shrink-0" />

        <div className=" flex flex-col gap-2 w-full">

          <Skeleton className="w-full max-w-64 h-4 rounded-xl" />
          <Skeleton className="w-full max-w-40 h-4 rounded-xl" />
        </div>
      </div>
    </div>
  );
};
