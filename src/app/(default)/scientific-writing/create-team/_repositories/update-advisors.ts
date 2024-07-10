'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';
import { scientificWritingTeams } from '-/lib/server/db/schema';

export const updateAdvisors = async (formData: FormData) => {
  const session = await auth();
  if (!session) return;
  const userData = await db.query.users.findFirst({
    where: (users, { eq }) => eq(users.id, session.user.id),
  });

  if (!userData?.teamId) return;

  const advisorName = formData.get('advisorName') as string;
  const advisorEmail = formData.get('advisorEmail') as string;
  await db
    .update(scientificWritingTeams)
    .set({ advisorName, advisorEmail })
    .where(eq(scientificWritingTeams.id, userData.teamId));

  revalidatePath('/scientific-writing/create-team');
  return redirect('/scientific-writing/create-team');
};
