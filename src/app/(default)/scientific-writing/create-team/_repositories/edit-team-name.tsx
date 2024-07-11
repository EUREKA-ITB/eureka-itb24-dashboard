'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';
import { scientificWritingTeams } from '-/lib/server/db/schema';

export const editTeamName = async (formData: FormData) => {
  const session = await auth();
  if (!session) return;
  const userData = await db.query.users.findFirst({
    where: (users, { eq }) =>
      eq(users.identityNumber, session.user.identityNumber),
  });
  if (!userData?.teamId) return;

  const teamName = formData.get('teamName') as string;
  await db
    .update(scientificWritingTeams)
    .set({ teamName: teamName.length < 1 || !teamName ? null : teamName })
    .where(eq(scientificWritingTeams.id, userData.teamId));

  revalidatePath('/scientific-writing/create-team');
};
