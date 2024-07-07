import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { buttonVariants } from '-/components/shadcn-ui/button';
import { cn } from '-/lib/utils/shadcn-utils';

export const PageHeader = () => {
  return (
    <div className="flex absolute top-0 justify-start w-full p-16">
      <Link
        href="https://eurekaitb.com/"
        className={cn(
          buttonVariants({ variant: 'outline' }),
          'flex items-center gap-2 group',
        )}
      >
        <ArrowLeft
          className="group-hover:-translate-x-1 transition-all"
          size={16}
        />
        Back to where it started
      </Link>
    </div>
  );
};
