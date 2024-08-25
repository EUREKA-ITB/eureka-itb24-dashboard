'use client';

import React from 'react';
import { toast } from 'sonner';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '-/components/shadcn-ui/card';

export const ScientificWritingTugasCard = () => {
  return (
    <Card
      className="w-full hover:border-yellow-500/30 hover:cursor-pointer"
      onClick={() => toast.error('Submisi abstrak telah ditutup!')}
    >
      <CardHeader>
        <CardTitle className="text-xl">Abstract Submission</CardTitle>
        <CardDescription>Deadline: 25/08/2024</CardDescription>
      </CardHeader>
    </Card>
  );
};
