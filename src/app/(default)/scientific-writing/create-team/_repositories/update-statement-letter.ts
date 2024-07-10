'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import { getErrorMessage } from '-/lib/repositories/error-handler';
import { uploadFile } from '-/lib/repositories/upload-cloudinary-unsigned';
import { db } from '-/lib/server/db';
import { scientificWritingMembers } from '-/lib/server/db/schema';
import type { TSelectScientificWritingMembers } from '-/lib/types/teams';

export const updateStatementLetter = async (
  formData: FormData,
  identityNumber: TSelectScientificWritingMembers['identityNumber'],
) => {
  const imageUploadData = await uploadFile(formData);

  await db
    .update(scientificWritingMembers)
    .set({
      registerLetter: imageUploadData.url,
    })
    .where(eq(scientificWritingMembers.identityNumber, identityNumber))
    .catch((error: unknown) => {
      const errorMessage = getErrorMessage(error);
      throw new Error(errorMessage);
    });

  revalidatePath('/scientific-writing/create-team');
  return imageUploadData.url;
};
