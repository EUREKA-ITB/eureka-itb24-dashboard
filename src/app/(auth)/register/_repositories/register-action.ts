'use server';

import { getErrorMessage } from '-/lib/repositories/error-handler';
import { db } from '-/lib/server/db';
import { passwords, users } from '-/lib/server/db/schema';
import type { ActionReturn } from '-/lib/types/actions';
import { hashPassword } from '-/lib/utils/hash-password';

import { formatRegisterPayload } from './format-register-payload';

export const registerAction = async (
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

  if (!formData.get('confirmPassword')) {
    return {
      result: { success: false, data: 'Please confirm your password!' },
    };
  }

  if (!formData.get('fullName')) {
    return {
      result: { success: false, data: 'Please provide your full name!' },
    };
  }

  if (!formData.get('institution')) {
    return {
      result: { success: false, data: 'Please prodivde your institution!' },
    };
  }

  if (!formData.get('tier')) {
    return {
      result: { success: false, data: 'Please enter your level!' },
    };
  }

  const password = formData.get('password') as string;
  const confirmPassword = formData.get('confirmPassword') as string;
  if (password !== confirmPassword)
    return {
      result: {
        success: false,
        data: 'Confirm password and the password you provided is not the same!',
      },
    };

  const payload = formatRegisterPayload(formData);
  try {
    await db.transaction(async (transaction) => {
      const existingMember = await db.query.scientificWritingMembers.findFirst({
        columns: { teamId: true },
        where: (scientificWritingMembers, { eq }) =>
          eq(scientificWritingMembers.identityNumber, payload.identityNumber),
      });

      // create the user first
      const user = await db
        .insert(users)
        .values({
          ...payload,
          teamId: existingMember ? existingMember.teamId : null,
        })
        .returning({ userId: users.id });

      // rollback if no user is inserted, or something happened
      // which causes no user to be returned from the insert clause
      if (user.length === 0 || !user[0]) {
        return transaction.rollback();
      }

      const userId = user[0].userId;
      const hashedPassword = await hashPassword(password);

      // then insert the created user id to passwords table to store the password
      await db
        .insert(passwords)
        .values({ id: userId, password: hashedPassword });
    });

    return {
      result: { success: true, data: 'Successfully created your account!' },
    };
  } catch (error: unknown) {
    const errorMessage = getErrorMessage(error);
    if (
      errorMessage ===
      'duplicate key value violates unique constraint "email_idx"'
    ) {
      return {
        result: {
          success: false,
          data: `User with email ${payload.email} already exists! Please login with the existing account.`,
        },
      };
    }
    return {
      result: { success: false, data: errorMessage },
    };
  }
};
