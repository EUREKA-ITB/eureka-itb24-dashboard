'use server';

import { redirect } from 'next/navigation';

import { auth } from '../server/auth/auth';
import { db } from '../server/db';
import { olympiadParticipants } from '../server/db/schema';

export const createOlympiadParticipant = async () => {
  const session = await auth();
  if (!session) return;

  await db.insert(olympiadParticipants).values({
    id: session.user.id,
    fullName: session.user.fullName,
    identityNumber: session.user.identityNumber,
    institution: session.user.institution,
    documentStatus: 'review',
  });

  return redirect('/physics-olympiad/create-team');
};
