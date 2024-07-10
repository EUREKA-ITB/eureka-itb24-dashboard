'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { formatUploadPayload } from '../repositories/format-upload-payload';
import { updatePayment } from '../repositories/update-payment';

export const useUploadPayment = (type: 'olympiad' | 'scientific') => {
  const [file, setFile] = useState<File>();
  const router = useRouter();
  const mutation = useMutation({
    mutationKey: ['upload-payment', { file }],
    mutationFn: (file: File) => {
      const formDataPayload = formatUploadPayload(file);
      return updatePayment(formDataPayload, type);
    },
    onError: (e) => {
      toast.error(e.message);
    },
    onSuccess: () => {
      toast.success('Successfully updated your payment!');
      router.push(
        type === 'scientific' ? '/scientific-olympiad' : '/physics-olympiad',
      );
    },
  });

  return { setFile, mutation };
};
