import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';

import { formatUploadPayload } from '-/lib/repositories/format-upload-payload';
import type { TSelectScientificWritingMembers } from '-/lib/types/teams';

import { updateSelfPhoto } from '../_repositories/update-self-photo';

export const useUpdateSelfPhoto = (
  identityNumber: TSelectScientificWritingMembers['identityNumber'],
  setCurrentProof: React.Dispatch<React.SetStateAction<string | null>>,
) => {
  const [file, setFile] = useState<File>();
  const mutation = useMutation({
    mutationKey: ['update-profile', { file }],
    mutationFn: (file: File) => {
      const formDataPayload = formatUploadPayload(file);
      return updateSelfPhoto(formDataPayload, identityNumber);
    },
    onError: (e) => {
      toast.error(e.message);
    },
    onSuccess: (data) => {
      setCurrentProof(data);
      toast.success('Successfully uploaded identity card!');
    },
  });

  return { setFile, mutation };
};
