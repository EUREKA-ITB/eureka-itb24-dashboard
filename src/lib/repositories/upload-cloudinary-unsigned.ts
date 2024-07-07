'use server';

import { envClient } from '-/lib/env/client';
import type { CloudinaryImage } from '-/lib/types/cloudinary';

import { toErrorWithMessage } from './error-handler';

export const uploadFile = async (formData: FormData) => {
  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${envClient.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
      {
        method: 'POST',
        body: formData,
        headers: {
          'X-Unique-Upload-Id': `uqid-${Date.now()}`,
        },
      },
    );

    if (!response.ok) {
      throw new Error('Upload failed.');
    }

    const data = (await response.json()) as CloudinaryImage;

    return data;
  } catch (error) {
    const { message } = toErrorWithMessage(error);
    throw new Error(`Upload failed! ${message}`);
  }
};
