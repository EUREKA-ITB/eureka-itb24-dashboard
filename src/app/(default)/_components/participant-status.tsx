import React from 'react';

import { Badge } from '-/components/shadcn-ui/badge';
import { Card, CardContent } from '-/components/shadcn-ui/card';
import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';

export const ParticipantStatus = async () => {
  const session = await auth();
  if (!session) return;

  const userData = await db.query.users.findFirst({
    where: (user, { eq }) => eq(user.id, session.user.id),
  });

  if (!userData) return;
  const teamId = userData.teamId;

  if (!teamId)
    return (
      <div className="flex flex-col gap-4">
        <p className="text-2xl font-bold drop-shadow-blue-glow">
          Participant Status
        </p>

        <Card className="flex flex-col gap-4 py-4">
          <CardContent className="py-0 my-0 px-6 mx-0 flex flex-col gap-4">
            <div className="flex items-center gap-4 justify-between">
              Physics Olympiad <Badge variant="outline">Not verified</Badge>
            </div>

            <div className="flex items-center gap-4 justify-between">
              Scientific Writing <Badge variant="outline">Not verified</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    );

  const olympiadTeamStatus = await db.query.olympiadParticipants.findFirst({
    where: (teams, { eq }) => eq(teams.id, teamId),
    columns: { documentStatus: true, paymentStatus: true },
  });

  const scientificWritingTeamStatus =
    await db.query.scientificWritingTeams.findFirst({
      columns: { documentStatus: true, paymentStatus: true },
    });

  const olympiadIsRegistered = olympiadTeamStatus
    ? olympiadTeamStatus.documentStatus === 'accepted' &&
      olympiadTeamStatus.paymentStatus === 'accepted'
    : false;

  const scientificWritingIsRegistered = scientificWritingTeamStatus
    ? scientificWritingTeamStatus.documentStatus === 'accepted' &&
      scientificWritingTeamStatus.paymentStatus === 'accepted'
    : false;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold drop-shadow-blue-glow">
        Participant Status
      </p>

      <Card className="flex flex-col gap-4 py-4">
        <CardContent className="py-0 my-0 px-6 mx-0 flex flex-col gap-4">
          <div className="flex items-center gap-4 justify-between">
            Physics Olympiad{' '}
            <span>
              {olympiadIsRegistered ? (
                <Badge variant="default">Verified</Badge>
              ) : (
                <Badge variant="outline">Not verified</Badge>
              )}
            </span>
          </div>

          <div className="flex items-center gap-4 justify-between">
            Scientific Writing{' '}
            <span>
              {scientificWritingIsRegistered ? (
                <Badge variant="default">Verified</Badge>
              ) : (
                <Badge variant="outline">Not verified</Badge>
              )}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
