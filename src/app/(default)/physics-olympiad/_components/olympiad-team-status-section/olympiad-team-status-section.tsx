import React from 'react';

import { OlympiadTeamStatusCardEmpty } from './olympiad-team-status-card-empty';

export const OlympiadTeamStatus = () => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold drop-shadow-blue-glow">
        Participant Status
      </p>

      <OlympiadTeamStatusCardEmpty />
    </div>
  );
};
