'use client';

import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { formatUploadPayload } from '-/lib/repositories/format-upload-payload';

import { uploadFinalSubmissionAction } from '../_actions/upload-abstract-action';

export const useUploadFinalSubmission = ({ teamId }: { teamId: string }) =>
  useMutation({
    mutationKey: ['upload-final-submission', { teamId }],
    mutationFn: (file: File) => {
      const formDataPayload = formatUploadPayload(file);
      return uploadFinalSubmissionAction(formDataPayload, teamId);
    },
    onError: (e) => {
      toast.error(e.message);
    },
    onSuccess: () => {
      toast.success('Successfully uploaded your submission!');
    },
  });
