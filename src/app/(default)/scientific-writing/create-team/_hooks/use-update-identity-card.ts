import { useMutation } from '@tanstack/react-query';
import type React from 'react';
import { useState } from 'react';
import { toast } from 'sonner';

import { formatUploadPayload } from '-/lib/repositories/format-upload-payload';
import type { TSelectScientificWritingMembers } from '-/lib/types/teams';

import { updateIdentityCard } from '../_repositories/update-identity-card';

export const useUpdateIdentityCard = (
  identityNumber: TSelectScientificWritingMembers['identityNumber'],
  setCurrentProof: React.Dispatch<React.SetStateAction<string | null>>,
) => {
  const [file, setFile] = useState<File>();
  const mutation = useMutation({
    mutationKey: ['update-identity-card', { file }],
    mutationFn: (file: File) => {
      const formDataPayload = formatUploadPayload(file);
      return updateIdentityCard(formDataPayload, identityNumber);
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
