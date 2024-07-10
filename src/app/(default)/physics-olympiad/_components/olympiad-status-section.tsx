import React from 'react';

import { OlympiadTeamStatus } from './olympiad-team-status-section/olympiad-team-status-section';

export const OlympiadStatusSection = () => {
  return (
    <div className="flex flex-col gap-4">
      <OlympiadTeamStatus />
    </div>
  );
};
