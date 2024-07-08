'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { toast } from 'sonner';

import type { ActionReturn } from '-/lib/types/actions';

import { registerAction } from '../_repositories/register-action';

const initialState = {
  result: {
    success: true,
    data: null,
  },
};

export const useRegisterAction = () => {
  const router = useRouter();
  const [state, action] = useFormState<ActionReturn<string | null>, FormData>(
    registerAction,
    initialState,
  );

  useEffect(() => {
    if (!state.result.success) {
      toast.error(state.result.data);
      return;
    }

    // prevent redirect on initial state
    if (!state.result.data) return;
    toast.success(state.result.data);
    router.push('/login');
  }, [state.result, router]);

  return { state, action };
};
