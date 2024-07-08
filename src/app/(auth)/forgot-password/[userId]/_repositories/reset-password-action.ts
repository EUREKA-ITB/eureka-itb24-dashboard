'use server';

import { eq } from 'drizzle-orm';

import { getErrorMessage } from '-/lib/repositories/error-handler';
import { db } from '-/lib/server/db';
import { passwords } from '-/lib/server/db/schema';
import type { ActionReturn } from '-/lib/types/actions';
import { hashPassword } from '-/lib/utils/hash-password';

export const resetPasswordAction = async (
  previousState: ActionReturn<string | null>,
  formData: FormData,
): Promise<ActionReturn<string | null>> => {
  const userId = formData.get('userId') as string | null;
  if (!userId) throw new Error('No user id provided!');

  if (!formData.get('code')) {
    return {
      result: {
        success: false,
        data: 'Please fill out the reset password code!',
      },
    };
  }

  if (!formData.get('confirmPassword')) {
    return {
      result: {
        success: false,
        data: 'Please fill out your password confirmation!',
      },
    };
  }

  if (!formData.get('newPassword')) {
    return {
      result: { success: false, data: 'Please fill out your new password!' },
    };
  }

  const newPassword = formData.get('newPassword') as string;
  const confirmPassword = formData.get('confirmPassword') as string;
  if (newPassword !== confirmPassword)
    return {
      result: {
        success: false,
        data: '"Confirm password" field needs to be the same as your new password!',
      },
    };

  const code = formData.get('code') as string;

  const passwordData = await db.query.passwords.findFirst({
    columns: { resetToken: true },
    where: (passwords, { eq }) => eq(passwords.id, userId),
  });

  if (!passwordData)
    return {
      result: {
        success: false,
        data: `Sorry! We can't process your request.`,
      },
    };

  if (passwordData.resetToken !== code)
    return {
      result: {
        success: false,
        data: 'Code you provided already expired. Please request a new code!',
      },
    };

  const hashedNewPassword = await hashPassword(newPassword);
  await db
    .update(passwords)
    .set({ password: hashedNewPassword, resetToken: null })
    .where(eq(passwords.id, userId))
    .catch((error: unknown) => {
      const errorMessage = getErrorMessage(error);
      throw new Error(errorMessage);
    });

  return {
    result: {
      success: true,
      data: 'We successfully reset your password! Please login with the new one.',
    },
  };
};
