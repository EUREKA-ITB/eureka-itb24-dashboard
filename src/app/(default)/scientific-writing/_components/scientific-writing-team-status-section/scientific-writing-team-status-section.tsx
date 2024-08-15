import React from 'react';
import { IoInformationCircle } from 'react-icons/io5';

import { Alert, AlertTitle } from '-/components/shadcn-ui/alert';
import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';

import { ScientificWritingTeamPaymentStatus } from './scientific-writing-team-payment-status';
import { ScientificWritingTeamStatusCard } from './scientific-writing-team-status-card';

export const ScientificWritingTeamStatus = async ({
  isPaymentShown,
}: {
  isPaymentShown: boolean;
}) => {
  const session = await auth();
  if (!session) return;

  const userData = await db.query.users.findFirst({
    where: (user, { eq }) => eq(user.id, session.user.id),
  });

  if (!userData) return;
  const userTeamId = userData.teamId;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold drop-shadow-blue-glow">
        Participant Status
      </p>

      <Alert className="border-yellow-500/30">
        <IoInformationCircle className="h-4 w-4" />
        <AlertTitle>Pengumuman</AlertTitle>
        Pendaftaran tim cabang Scientific Writing telah ditutup. Silakan
        menunggu pemberitahuan selanjutnya.
      </Alert>

      {isPaymentShown ? (
        <ScientificWritingTeamPaymentStatus teamId={userTeamId} />
      ) : (
        <ScientificWritingTeamStatusCard teamId={userTeamId} />
      )}
    </div>
  );
};
