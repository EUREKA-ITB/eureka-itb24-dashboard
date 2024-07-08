import React from 'react';

import { Separator } from '-/components/shadcn-ui/separator';

export const Copyright = () => {
  return (
    <div className="flex xs:flex-row flex-col-reverse items-center gap-1 text-xs">
      &copy; 2024 EUREKA! ITB 2024{' '}
      <Separator
        className="hidden xs:inline-block text-foreground fill-foreground bg-foreground h-3 mx-1"
        orientation="vertical"
      />
      <span className="font-bold">The Physics Multiverse</span>
    </div>
  );
};
