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
        const userQuery = await db
          .select()
          .from(users)
          .where(eq(users.email, email))
          .innerJoin(passwords, eq(users.id, passwords.id));

        if (!userQuery.length || !userQuery[0]) {
          throw new UserNotFoundError();
        }

        const user = userQuery[0];

        const { passwordIsSame } = await comparePassword(
          password,
          user.passwords.password,
        );

        if (!passwordIsSame) {
          throw new WrongPasswordError();
        }

        return user.users;
      },
    }),
  ],
});
