import React from 'react';

import { auth } from '-/lib/server/auth/auth';

import { ScientificWritingTeamPaymentStatus } from './scientific-writing-team-payment-status';
import { ScientificWritingTeamStatusCard } from './scientific-writing-team-status-card';

export const ScientificWritingTeamStatus = async ({
  isPaymentShown,
}: {
  isPaymentShown: boolean;
}) => {
  const session = await auth();
  if (!session) return;

  const userTeamId = session.user.teamId;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold drop-shadow-blue-glow">
        Participant Status
      </p>

      {isPaymentShown ? (
        <ScientificWritingTeamPaymentStatus teamId={userTeamId} />
      ) : (
        <ScientificWritingTeamStatusCard teamId={userTeamId} />
      )}
    </div>
  );
};
