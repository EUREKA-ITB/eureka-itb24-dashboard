import React from 'react';

import { ScientificWritingTeamStatus } from './scientific-writing-team-status-section/scientific-writing-team-status-section';

export const ScientificWritingStatusSection = ({
  isPaymentShown,
}: {
  isPaymentShown: boolean;
}) => {
  return (
    <div className="flex flex-col gap-4">
      <ScientificWritingTeamStatus isPaymentShown={isPaymentShown} />
    </div>
  );
};
