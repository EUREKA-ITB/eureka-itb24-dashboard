'use server';

import { signIn } from '-/lib/server/auth/auth';
import type { ActionResult, ActionReturn } from '-/lib/types/actions';
import type { SignInResponse } from '-/lib/types/auth';

export const login = async (
  previousState: ActionReturn<string | null>,
  formData: FormData,
): Promise<ActionReturn<string | null>> => {
  if (!formData.get('email')) {
    return {
      result: { success: false, data: 'Please fill out your email!' },
    };
  }

  if (!formData.get('password')) {
    return {
      result: { success: false, data: 'Please fill out your password!' },
    };
  }

  const credentials = Object.fromEntries(formData.entries());
  const result = (await signIn('credentials', {
    ...credentials,
    redirect: false,
  })
    .then(() => {
      return {
        success: true,
        data: 'Successfully logged in!',
      } as ActionResult<string>;
    })
    .catch((error: unknown) => {
      const { code } = error as SignInResponse;
      return { success: false, data: code };
    })) as ActionResult<string>;

  return { result };
};
