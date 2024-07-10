'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { auth } from '-/lib/server/auth/auth';
import { db } from '-/lib/server/db';
import { olympiadParticipants } from '-/lib/server/db/schema';

export const updateAdvisors = async (formData: FormData) => {
  const session = await auth();
  if (!session) return;

  const advisorName = formData.get('advisorName') as string;
  const advisorEmail = formData.get('advisorEmail') as string;
  await db
    .update(olympiadParticipants)
    .set({ advisorName, advisorEmail })
    .where(
      eq(olympiadParticipants.identityNumber, session.user.identityNumber),
    );

  revalidatePath('/physics-olympiad/create-team');
  return redirect('/physics-olympiad/create-team');
};
