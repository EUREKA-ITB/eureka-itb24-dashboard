'use server';

import type { ActionReturn } from '-/lib/types/actions';

export const forgotPassAction = async (
  previousState: ActionReturn<string | null>,
  formData: FormData,
): Promise<ActionReturn<string | null>> => {
  if (!formData.get('email')) {
    return {
      result: { success: false, data: 'Please fill out your email!' },
    };
  }

  await Promise.resolve();
  return { result: { success: true, data: null } };
};
