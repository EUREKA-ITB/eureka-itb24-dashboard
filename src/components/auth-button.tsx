import React from 'react';

import { auth, signIn, signOut } from '-/lib/server/auth/auth';
import type { AuthLoginPayload } from '-/lib/types/auth';

import { Button, type ButtonProps } from './shadcn-ui/button';

interface AuthButtonProps extends ButtonProps {
  credentials?: AuthLoginPayload;
  loginRedirect?: {
    shouldRedirect: boolean;
    redirectTo: string;
  };
  logOutRedirect?: {
    shouldRedirect: boolean;
    redirectTo: string;
  };
}

export const AuthButton = async ({
  loginRedirect = { redirectTo: '/', shouldRedirect: true },
  logOutRedirect = { redirectTo: '/login', shouldRedirect: true },
  ...props
}: AuthButtonProps) => {
  const session = await auth();

  const authAction = async () => {
    'use server';

    if (!session) {
      if (!props.credentials?.email || !props.credentials.password) return;

      return signIn('credentials', {
        ...props.credentials,
        redirect: loginRedirect.shouldRedirect,
        redirectTo: loginRedirect.redirectTo,
      });
    }

    return signOut({
      redirect: logOutRedirect.shouldRedirect,
      redirectTo: logOutRedirect.redirectTo,
    });
  };

  return (
    <form action={authAction}>
      <Button {...props} type="submit">
        {session ? 'Sign out' : 'Sign in'}
      </Button>
    </form>
  );
};
