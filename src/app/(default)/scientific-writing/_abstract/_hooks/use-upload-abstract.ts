'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { formatUploadPayload } from '-/lib/repositories/format-upload-payload';

import { uploadAbstractAction } from '../_actions/upload-abstract-action';

export const useUploadAbstract = ({ teamId }: { teamId: string }) =>
  useMutation({
    mutationKey: ['upload-abstract', { teamId }],
    mutationFn: (file: File) => {
      const formDataPayload = formatUploadPayload(file);
      return uploadAbstractAction(formDataPayload, teamId);
    },
    onError: (e) => {
      toast.error(e.message);
    },
    onSuccess: () => {
      toast.success('Successfully uploaded your abstract!');
    },
  });
