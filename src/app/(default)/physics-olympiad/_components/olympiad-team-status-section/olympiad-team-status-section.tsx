import React from 'react';

import { auth } from '-/lib/server/auth/auth';

import { OlympiadTeamPaymentStatus } from './olympiad-team-payment-status';
import { OlympiadTeamStatusCard } from './olympiad-team-status-card';

export const OlympiadTeamStatus = async ({
  isPaymentShown,
}: {
  isPaymentShown: boolean;
}) => {
  const session = await auth();
  if (!session) return;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold drop-shadow-blue-glow">
        Participant Status
      </p>

      {isPaymentShown ? (
        <OlympiadTeamPaymentStatus
          identityNumber={session.user.identityNumber}
        />
      ) : (
        <OlympiadTeamStatusCard identityNumber={session.user.identityNumber} />
      )}
    </div>
  );
};
