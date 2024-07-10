import React from 'react';

import { ScientificWritingTugasCardEmpty } from './scientific-writing-tugas-card-empty';

export const ScientificWritingTugasSection = () => {
  return (
    <div className="flex flex-col order-last gap-4 lg:order-first">
      <div className="flex flex-col gap-4">
        <p className="text-2xl font-bold drop-shadow-blue-glow">Assignments</p>

        <ScientificWritingTugasCardEmpty />
      </div>
    </div>
  );
};
