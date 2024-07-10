'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import { getErrorMessage } from '-/lib/repositories/error-handler';
import { uploadFile } from '-/lib/repositories/upload-cloudinary-unsigned';
import { db } from '-/lib/server/db';
import { olympiadParticipants } from '-/lib/server/db/schema';
import type { TSelectOlympiadParticipants } from '-/lib/types/teams';

export const updateStatementLetter = async (
  formData: FormData,
  identityNumber: TSelectOlympiadParticipants['identityNumber'],
) => {
  const imageUploadData = await uploadFile(formData);

  await db
    .update(olympiadParticipants)
    .set({
      registerLetter: imageUploadData.url,
    })
    .where(eq(olympiadParticipants.identityNumber, identityNumber))
    .catch((error: unknown) => {
      const errorMessage = getErrorMessage(error);
      throw new Error(errorMessage);
    });

  revalidatePath('/physics-olympiad/create-team');
  return imageUploadData.url;
};
