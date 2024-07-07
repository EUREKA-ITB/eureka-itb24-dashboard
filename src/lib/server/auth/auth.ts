import { eq } from 'drizzle-orm';
import NextAuth, { CredentialsSignin } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

import { db } from '-/lib/server/db';
import { passwords, users } from '-/lib/server/db/schema';
import type { AuthLoginPayload } from '-/lib/types/auth';
import { comparePassword } from '-/lib/utils/compare-password';

import authConfig from './auth.config';

class UserNotFoundError extends CredentialsSignin {
  code = 'User not found';
}

class WrongPasswordError extends CredentialsSignin {
  code = 'Wrong password';
}

class SomethingWentWrongError extends CredentialsSignin {
  code = 'Something went wrong';
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      authorize: async (credentials) => {
        const { email, password } = credentials as AuthLoginPayload;
        const user = await db.query.users.findFirst({
          where: eq(users.email, email),
        });

        if (!user) {
          throw new UserNotFoundError();
        }

        const userPassword = await db.query.passwords.findFirst({
          where: eq(passwords.id, user.id),
        });

        if (!userPassword) {
          throw new SomethingWentWrongError();
        }

        const { passwordIsSame } = await comparePassword(
          password,
          userPassword.password,
        );

        if (!passwordIsSame) {
          throw new WrongPasswordError();
        }

        return user;
      },
    }),
  ],
});
