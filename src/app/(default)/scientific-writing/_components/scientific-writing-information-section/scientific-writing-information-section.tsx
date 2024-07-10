import React from 'react';

import { ScientificWritingInformationCardEmpty } from './scientific-writing-information-card-empty';

export const ScientificWritingInformationSection = () => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold drop-shadow-blue-glow">Informations</p>

      <ScientificWritingInformationCardEmpty />
    </div>
  );
};
