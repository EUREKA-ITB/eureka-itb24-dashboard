'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { auth } from '../server/auth/auth';
import { db } from '../server/db';
import { scientificWritingMembers } from '../server/db/schema';

import { formatMembersData } from './format-members-data';

export const upsertTeamMembers = async (formData: FormData) => {
  const session = await auth();
  if (!session) return;

  const payload = formatMembersData(formData);
  await db.transaction(async () => {
    if (!payload.identityNumber) return;
    const existing = await db.query.scientificWritingMembers.findFirst({
      where: (member, { eq }) =>
        eq(member.identityNumber, payload.identityNumber),
    });

    if (existing === undefined) {
      await db.insert(scientificWritingMembers).values(payload);
    } else {
      await db
        .update(scientificWritingMembers)
        .set({
          fullName: payload.fullName,
          identityCard: payload.identityCard,
          institution: payload.institution,
          phoneNumber: payload.phoneNumber,
          registerLetter: payload.registerLetter,
          selfPhoto: payload.selfPhoto,
          twibbonLink: payload.twibbonLink,
        })
        .where(
          eq(scientificWritingMembers.identityNumber, payload.identityNumber),
        );
    }
  });

  revalidatePath('/scientific-writing/create-team');
  return redirect('/scientific-writing/create-team');
};
