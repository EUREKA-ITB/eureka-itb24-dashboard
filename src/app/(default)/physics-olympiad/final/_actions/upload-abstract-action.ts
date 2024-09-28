'use server';

import dayjs, { extend } from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { revalidatePath } from 'next/cache';

import { finalTime } from '-/lib/constants';
import { uploadFile } from '-/lib/repositories/upload-cloudinary-unsigned';
import { db } from '-/lib/server/db';
import { olympiadSubmission } from '-/lib/server/db/schema';

extend(utc);

export const uploadFinalSubmissionAction = async (
  data: FormData,
  teamId: string | null,
) => {
  if (!teamId) return;
  const now = new Date();
  const isTimeOver = dayjs(finalTime.endTime).utc().isBefore(now);
  if (isTimeOver) {
    revalidatePath('/physics-olympiad/final');
    throw new Error('Waktu submisi telah berakhir');
  }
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
