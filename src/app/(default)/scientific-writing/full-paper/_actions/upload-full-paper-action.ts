'use server';

import dayjs from 'dayjs';
import { revalidatePath } from 'next/cache';

import { uploadFile } from '-/lib/repositories/upload-cloudinary-unsigned';
import { db } from '-/lib/server/db';
import { scientificWritingSubmission } from '-/lib/server/db/schema';

export const uploadFullPaperAction = async (
  data: FormData,
  teamId: string | null,
) => {
  if (!teamId) {
    throw new Error('Team ID not found');
  }

  const { url: uploadedUrl } = await uploadFile(data);

  if (!uploadedUrl) {
    throw new Error('Failed to upload your file');
  }

  const submission = await db
    .insert(scientificWritingSubmission)
    .values({
      teamId,
      fullPaperSubmission: uploadedUrl,
      fullpaperTimestamp: dayjs().toDate(),
    })
    .onConflictDoUpdate({
      target: scientificWritingSubmission.teamId,
      set: {
        fullPaperSubmission: uploadedUrl,
        fullpaperTimestamp: dayjs().toDate(),
      },
    })
    .returning({
      id: scientificWritingSubmission.id,
      timestamp: scientificWritingSubmission.fullpaperTimestamp,
      document: scientificWritingSubmission.fullPaperSubmission,
    });

  revalidatePath('/scientific-writing/full-paper');
  return submission;
};
