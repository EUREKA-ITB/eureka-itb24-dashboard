import React from 'react';

import { OlympiadTugasCardEmpty } from './olympiad-tugas-card-empty';

export const OlympiadTugasSection = () => {
  return (
    <div className="flex flex-col order-last gap-4 lg:order-first">
      <div className="flex flex-col gap-4">
        <p className="text-2xl font-bold drop-shadow-blue-glow">Assignments</p>

        <OlympiadTugasCardEmpty />
      </div>
    </div>
  );
};
