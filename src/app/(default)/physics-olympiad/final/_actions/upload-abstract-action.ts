'use server';

import dayjs from 'dayjs';
import { revalidatePath } from 'next/cache';

import { uploadFile } from '-/lib/repositories/upload-cloudinary-unsigned';
import { db } from '-/lib/server/db';
import { olympiadSubmission } from '-/lib/server/db/schema';

export const uploadFinalSubmissionAction = async (
  data: FormData,
  teamId: string | null,
) => {
  if (!teamId) return;

  const { url: uploadedUrl } = await uploadFile(data);
  const submission = await db
    .insert(olympiadSubmission)
    .values({
      id: teamId,
      finalSubmission: uploadedUrl,
      finalSubmissionTimestamp: dayjs().toDate(),
    })
    .onConflictDoUpdate({
      target: olympiadSubmission.id,
      set: {
        finalSubmission: uploadedUrl,
        finalSubmissionTimestamp: dayjs().toDate(),
      },
    })
    .returning({
      id: olympiadSubmission.id,
      timestamp: olympiadSubmission.finalSubmissionTimestamp,
      document: olympiadSubmission.finalSubmission,
    });

  revalidatePath('/physics-olympiad/final');
  return submission;
};
