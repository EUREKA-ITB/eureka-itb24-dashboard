import { envClient } from '../env/client';

export const formatUploadPayload = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('cloud_name', envClient.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);
  formData.append('upload_preset', envClient.NEXT_PUBLIC_CLOUDINARY_PRESET);

  return formData;
};
