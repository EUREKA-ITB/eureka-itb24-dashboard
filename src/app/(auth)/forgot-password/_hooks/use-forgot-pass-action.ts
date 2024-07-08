'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { toast } from 'sonner';

import type { ActionReturn } from '-/lib/types/actions';

import { forgotPassAction } from '../_repositories/forgot-pass-action';

const initialState = {
  result: {
    success: true,
    data: null,
  },
};

export const useForgotPassAction = () => {
  const router = useRouter();
  const [state, action] = useFormState<ActionReturn<string | null>, FormData>(
    forgotPassAction,
    initialState,
  );

  useEffect(() => {
    if (!state.result.success) {
      toast.error(state.result.data);
    }

    // prevent redirect on initial state
    if (!state.result.data) return;
    router.push('/');
  }, [state.result, router]);

  return { state, action };
};
