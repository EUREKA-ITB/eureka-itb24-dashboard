'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { auth } from '../server/auth/auth';
import { db } from '../server/db';
import { olympiadParticipants } from '../server/db/schema';

import { formatParticipants } from './format-participants';

export const upsertParticipants = async (formData: FormData) => {
  const session = await auth();
  if (!session) return;

  const payload = formatParticipants(formData);
  await db.transaction(async () => {
    if (!payload.identityNumber) return;
    const existing = await db.query.olympiadParticipants.findFirst({
      where: (member, { eq }) =>
        eq(member.identityNumber, payload.identityNumber),
    });

    if (existing === undefined) {
      await db.insert(olympiadParticipants).values(payload);
    } else {
      await db
        .update(olympiadParticipants)
        .set({
          fullName: payload.fullName,
          identityCard: payload.identityCard,
          institution: payload.institution,
          phoneNumber: payload.phoneNumber,
          registerLetter: payload.registerLetter,
          selfPhoto: payload.selfPhoto,
          twibbonLink: payload.twibbonLink,
        })
        .where(eq(olympiadParticipants.identityNumber, payload.identityNumber));
    }
  });

  revalidatePath('/physics-olympiad/create-team');
  return redirect('/physics-olympiad/create-team');
};
