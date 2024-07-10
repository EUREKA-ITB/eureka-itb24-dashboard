import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';

import { formatUploadPayload } from '-/lib/repositories/format-upload-payload';
import type { TSelectScientificWritingMembers } from '-/lib/types/teams';

import { updateStatementLetter } from '../_repositories/update-statement-letter';

export const useUpdateStatementLetter = (
  identityNumber: TSelectScientificWritingMembers['identityNumber'],
  setCurrentProof: React.Dispatch<React.SetStateAction<string | null>>,
) => {
  const [file, setFile] = useState<File>();
  const mutation = useMutation({
    mutationKey: ['update-statement-letter', { file }],
    mutationFn: (file: File) => {
      const formDataPayload = formatUploadPayload(file);
      return updateStatementLetter(formDataPayload, identityNumber);
    },
    onError: (e) => {
      toast.error(e.message);
    },
    onSuccess: (data) => {
      toast.success('Successfully uploaded statement letter!');
      setCurrentProof(data);
    },
  });

  return { setFile, mutation };
};
