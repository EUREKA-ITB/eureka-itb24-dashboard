import Link from 'next/link';
import React from 'react';

import { buttonVariants } from '-/components/shadcn-ui/button';
import { Card, CardContent } from '-/components/shadcn-ui/card';
import { Separator } from '-/components/shadcn-ui/separator';

export const ScientificWritingTeamStatusCardEmpty = () => {
  return (
    <Card className="flex flex-col gap-4 py-4">
      <CardContent className="py-0 my-0 px-6 mx-0">
        <div className="flex items-center justify-between gap-4">
          You haven&apos;t created a team
          <Link
            aria-label="Create a scientific writing team"
            href="/scientific-writing/create-team"
            className={buttonVariants({
              variant: 'default',
              class: 'lg:hidden',
            })}
          >
            Create a team
          </Link>
        </div>
      </CardContent>

      <Separator className="lg:block hidden" />

      <div className="w-full px-6 lg:block hidden">
        <Link
          aria-label="Create a scientific writing team"
          className={buttonVariants({ variant: 'default', class: 'w-full' })}
          href="/scientific-writing/create-team"
        >
          Create a team
        </Link>
      </div>
    </Card>
  );
};
