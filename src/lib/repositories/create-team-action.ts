'use server';

import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

import { auth } from '../server/auth/auth';
import { db } from '../server/db';
import {
  scientificWritingMembers,
  scientificWritingTeams,
  users,
} from '../server/db/schema';
import type { TInsertScientificWritingMembers } from '../types/teams';

export const createTeamAction = async () => {
  const session = await auth();
  if (!session) return;

  await db.transaction(async () => {
    const teamData = await db
      .insert(scientificWritingTeams)
      .values({
        institution: session.user.institution,
        documentStatus: 'review',
      })
      .returning({ teamId: scientificWritingTeams.id });

    await db
      .update(users)
      .set({
        teamId: teamData[0]?.teamId,
      })
      .where(eq(users.id, session.user.id));

    const insert = {
      fullName: session.user.fullName,
      identityNumber: session.user.identityNumber,
      institution: session.user.institution,
      teamId: teamData[0]?.teamId,
    } as TInsertScientificWritingMembers;

    await db.insert(scientificWritingMembers).values(insert);
  });

  return redirect('/scientific-writing/create-team');
};
