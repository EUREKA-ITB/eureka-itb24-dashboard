'use server';

import { randomBytes } from 'node:crypto';

import { eq } from 'drizzle-orm';
import { Resend } from 'resend';

import { envServer } from '-/lib/env/server';
import { getErrorMessage } from '-/lib/repositories/error-handler';
import { db } from '-/lib/server/db';
import { passwords } from '-/lib/server/db/schema';
import type { ActionReturn } from '-/lib/types/actions';

import { ForgotPasswordEmailTemplate } from '../_components/forgot-password-email-template';

export const forgotPassAction = async (
  previousState: ActionReturn<string | null>,
  formData: FormData,
): Promise<ActionReturn<string | null>> => {
  if (!formData.get('email')) {
    return {
      result: { success: false, data: 'Please fill out your email!' },
    };
  }

  const email = formData.get('email') as string;

  // find user id with a certain email
  const user = await db.query.users
    .findFirst({
      where: (users, { eq }) => eq(users.email, email),
      columns: {
        id: true,
      },
    })
    .catch((error: unknown) => {
      const errorMessage = getErrorMessage(error);
      throw new Error(errorMessage);
    });

  // if there's no user, return success false
  if (!user)
    return {
      result: { success: false, data: `No user found with email ${email}` },
    };

  // generate code to be used as a token for password reset
  const code = randomBytes(3).toString('hex');

  // update the field reset_token in database
  await db
    .update(passwords)
    .set({ resetToken: code })
    .where(eq(passwords.id, user.id))
    .catch((error: unknown) => {
      const errorMessage = getErrorMessage(error);
      return { success: false, data: errorMessage };
    });

  // initialize new Resend client
  const resend = new Resend(envServer.RESEND_API_KEY);

  // try sending an email containing the code
  try {
    const { error } = await resend.emails.send({
      from: 'EUREKA! ITB 2024 <noreply-eurekaitb24@mail.eurekaitb.com>',
      to: email,
      subject: '[Password Reset] EUREKA! ITB Account Password Reset Code',
      react: ForgotPasswordEmailTemplate({ code }),
    });

    // if Resend somehow fails, return the error message
    if (error) {
      return { result: { success: false, data: error.message } };
    }
  } catch (error: unknown) {
    // catch unknown error that might happen
    const errorMessage = getErrorMessage(error);
    return { result: { success: false, data: errorMessage } };
  }

  // return the user id
  return { result: { success: true, data: user.id } };
};
