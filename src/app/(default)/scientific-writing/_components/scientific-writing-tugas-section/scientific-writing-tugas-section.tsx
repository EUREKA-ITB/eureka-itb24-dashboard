import React from 'react';

import { ScientificWritingTugasCard } from './scientific-writing-tugas-card';

export const ScientificWritingTugasSection = () => {
  return (
    <div className="flex flex-col order-last gap-4 lg:order-first">
      <div className="flex flex-col gap-4">
        <p className="text-2xl font-bold drop-shadow-blue-glow">Assignments</p>

        <ScientificWritingTugasCard />
      </div>
    </div>
  );
};
