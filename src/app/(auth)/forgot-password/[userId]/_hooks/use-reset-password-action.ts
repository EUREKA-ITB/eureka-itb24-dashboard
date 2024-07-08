import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { toast } from 'sonner';

import type { ActionReturn } from '-/lib/types/actions';

import { resetPasswordAction } from '../_repositories/reset-password-action';

const initialState = {
  result: {
    success: true,
    data: null,
  },
};

export const useResetPasswordAction = () => {
  const router = useRouter();
  const [state, action] = useFormState<ActionReturn<string | null>, FormData>(
    resetPasswordAction,
    initialState,
  );

  useEffect(() => {
    if (!state.result.success) {
      toast.error(state.result.data);
      return;
    }

    // prevent redirect on initial state
    if (!state.result.data) return;
    // redirect to /forgot-password/[userId]
    toast.success(state.result.data);
  }, [state.result, router]);

  return { state, action };
};
