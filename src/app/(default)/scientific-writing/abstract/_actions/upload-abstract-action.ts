'use server';

import dayjs from 'dayjs';
import { revalidatePath } from 'next/cache';

import { uploadFile } from '-/lib/repositories/upload-cloudinary-unsigned';
import { db } from '-/lib/server/db';
import { scientificWritingSubmission } from '-/lib/server/db/schema';

export const uploadAbstractAction = async (
  data: FormData,
  teamId: string | null,
) => {
  if (!teamId) return;

  const { url: uploadedUrl } = await uploadFile(data);
  const submission = await db
    .insert(scientificWritingSubmission)
    .values({
      teamId,
      abstractSubmission: uploadedUrl,
      abstractTimestamp: dayjs().toDate(),
    })
    .onConflictDoUpdate({
      target: scientificWritingSubmission.teamId,
      set: {
        abstractSubmission: uploadedUrl,
        abstractTimestamp: dayjs().toDate(),
      },
    })
    .returning({
      id: scientificWritingSubmission.id,
      timestamp: scientificWritingSubmission.abstractTimestamp,
      document: scientificWritingSubmission.abstractSubmission,
    });

  revalidatePath('/scientific-writing/abstract', 'page');
  return submission;
};
