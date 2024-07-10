import React from 'react';

import { upsertTeamMembers } from '-/lib/repositories/upsert-team-members';
import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';

import { SelfMemberForm } from './self-member-form';

export const SelfMemberCard = async () => {
  const session = await auth();
  if (!session) return;

  const data = await db.query.scientificWritingMembers.findFirst({
    where: (members, { eq }) =>
      eq(members.identityNumber, session.user.identityNumber),
  });

  if (!data) return;

  return (
    <form
      action={upsertTeamMembers}
      className="w-full flex flex-col gap-4 h-max min-h-[32rem] border rounded-lg p-6"
    >
      <SelfMemberForm data={data} />
    </form>
  );
};
