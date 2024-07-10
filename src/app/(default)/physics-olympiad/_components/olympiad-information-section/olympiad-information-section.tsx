import React from 'react';

import { OlympiadInformationCardEmpty } from './olympiad-information-card-empty';

export const OlympiadInformationSection = () => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold drop-shadow-blue-glow">Informations</p>
      <OlympiadInformationCardEmpty />
    </div>
  );
};
