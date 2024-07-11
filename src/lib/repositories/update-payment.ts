'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import { auth } from '../server/auth/auth';
import { db } from '../server/db';
import {
  olympiadParticipants,
  scientificWritingTeams,
} from '../server/db/schema';

import { getErrorMessage } from './error-handler';
import { uploadFile } from './upload-cloudinary-unsigned';

export const updatePayment = async (
  formData: FormData,
  type: 'scientific' | 'olympiad',
) => {
  const imageUploadData = await uploadFile(formData);
  const session = await auth();
  if (!session) return;

  const userData = await db.query.users.findFirst({
    where: (users, { eq }) => eq(users.id, session.user.id),
  });

  if (!userData) return;

  if (type === 'scientific') {
    if (!userData.teamId) return;
    await db
      .update(scientificWritingTeams)
      .set({
        paymentProof: imageUploadData.url,
        paymentStatus: 'review',
      })
      .where(eq(scientificWritingTeams.id, userData.teamId))
      .catch((error: unknown) => {
        const errorMessage = getErrorMessage(error);
        throw new Error(errorMessage);
      });

    revalidatePath('/scientific-writing');
  }

  if (type === 'olympiad') {
    await db
      .update(olympiadParticipants)
      .set({
        paymentProof: imageUploadData.url,
        paymentStatus: 'review',
      })
      .where(eq(olympiadParticipants.identityNumber, userData.identityNumber))
      .catch((error: unknown) => {
        const errorMessage = getErrorMessage(error);
        throw new Error(errorMessage);
      });

    revalidatePath('/physics-olympiad');
  }

  return imageUploadData.url;
};
