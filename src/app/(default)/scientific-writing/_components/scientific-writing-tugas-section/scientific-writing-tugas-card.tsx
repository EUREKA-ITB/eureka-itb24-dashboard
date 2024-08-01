import Link from 'next/link';
import React from 'react';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '-/components/shadcn-ui/card';

export const ScientificWritingTugasCard = () => {
  return (
    <Link href="/scientific-writing/abstract">
      <Card className="w-full hover:border-yellow-500/30">
        <CardHeader>
          <CardTitle className="text-xl">Abstract Submission</CardTitle>
          <CardDescription>Deadline: 25/08/2024</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
};
