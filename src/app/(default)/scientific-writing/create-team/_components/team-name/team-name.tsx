import React from 'react';

import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';

import { TeamNameEditContainer } from './team-name-edit-container';

export const TeamName = async () => {
  const session = await auth();
  if (!session) return;

  const userData = await db.query.users.findFirst({
    where: (user, { eq }) => eq(user.id, session.user.id),
  });

  if (!userData) return;
  const userTeamId = userData.teamId;
  if (!userTeamId) return;

  const team = await db.query.scientificWritingTeams.findFirst({
    columns: { teamName: true },
    where: (teams, { eq }) => eq(teams.id, userTeamId),
  });

  if (!team) return;

  return (
    <div className="flex flex-col gap-3">
      <p className="text-2xl font-bold text-yellow-500">Team Name</p>
      <TeamNameEditContainer currentName={team.teamName} />
    </div>
  );
};
