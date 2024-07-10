'use server';

import { revalidatePath } from 'next/cache';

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

  await db
    .update(
      type === 'scientific' ? scientificWritingTeams : olympiadParticipants,
    )
    .set({
      paymentProof: imageUploadData.url,
      paymentStatus: 'review',
    })
    .catch((error: unknown) => {
      const errorMessage = getErrorMessage(error);
      throw new Error(errorMessage);
    });

  revalidatePath('/scientific-writing');
  return imageUploadData.url;
};
