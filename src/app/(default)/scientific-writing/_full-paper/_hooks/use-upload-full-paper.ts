'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { formatUploadPayload } from '-/lib/repositories/format-upload-payload';

import { uploadFullPaperAction } from '../_actions/upload-full-paper-action';

export const useUploadFullPaper = ({ teamId }: { teamId: string }) =>
  useMutation({
    mutationKey: ['upload-fullpaper', { teamId }],
    mutationFn: (file: File) => {
      const formDataPayload = formatUploadPayload(file);
      return uploadFullPaperAction(formDataPayload, teamId);
    },
    onError: (e) => {
      toast.error(e.message);
    },
    onSuccess: () => {
      toast.success('Successfully uploaded your full paper submission!');
    },
  });
