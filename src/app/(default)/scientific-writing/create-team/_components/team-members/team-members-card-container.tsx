import { asc } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import React from 'react';

import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';
import { scientificWritingMembers } from '-/lib/server/db/schema';

import { SelfMemberCard } from './self-member-card';
import { TeamMembersCardForm } from './team-members-card-form';

export const TeamMembersCardContainer = async () => {
  const session = await auth();
  if (!session) return;

  const dataUser = await db.query.scientificWritingMembers.findFirst({
    where: (members, { eq }) =>
      eq(members.identityNumber, session.user.identityNumber),
    columns: {
      teamId: true,
    },
  });

  if (!dataUser?.teamId) return notFound();

  const data = await db.query.scientificWritingMembers.findMany({
    orderBy: asc(scientificWritingMembers.identityNumber),
    where: (members, { not, eq, and }) =>
      and(
        not(eq(members.identityNumber, session.user.identityNumber)),
        eq(members.teamId, dataUser.teamId),
      ),
  });

  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold text-yellow-500">Team Members</p>
      <div className="grid xl:grid-flow-col overflow-hidden gap-4 h-full">
        <SelfMemberCard />
        {data.map((element) => (
          <TeamMembersCardForm
            key={element.identityNumber}
            data={element}
            teamId={dataUser.teamId}
          />
        ))}
        {data.length < 2 && (
          <TeamMembersCardForm
            key="empty"
            data={undefined}
            teamId={dataUser.teamId}
          />
        )}
      </div>
    </div>
  );
};
