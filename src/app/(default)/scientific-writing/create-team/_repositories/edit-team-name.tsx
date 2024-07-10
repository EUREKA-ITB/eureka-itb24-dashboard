'use server';

import { revalidatePath } from 'next/cache';

import { db } from '-/lib/server/db';
import { scientificWritingTeams } from '-/lib/server/db/schema';

export const editTeamName = async (formData: FormData) => {
  const teamName = formData.get('teamName') as string;
  await db
    .update(scientificWritingTeams)
    .set({ teamName: teamName.length < 1 || !teamName ? null : teamName });
  revalidatePath('/scientific-writing/create-team');
};
