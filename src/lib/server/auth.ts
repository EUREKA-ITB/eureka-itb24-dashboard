import { eq } from 'drizzle-orm';
import NextAuth, { CredentialsSignin, type DefaultSession } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

import { envServer } from '-/lib/env/server';
import { db } from '-/lib/server/db';
import { passwords, users } from '-/lib/server/db/schema';
import type {
  AuthLoginPayload,
  Session as SessionUser,
} from '-/lib/types/auth';
import type { User as UserSession } from '-/lib/types/user';
import { comparePassword } from '-/lib/utils/compare-password';

declare module 'next-auth' {
  /**
   * Returned by `auth`, `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface User extends UserSession {
    username: string;
    fullName: string;
  }

  interface Session extends SessionUser {
    user: User & DefaultSession['user'];
  }
}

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
  callbacks: {
    session({ session, token }) {
      return {
        ...session,
        user: {
          ...(token.user as UserSession),
          id: token.sub,
        },
      };
    },
    jwt({ token, user }) {
      if (Boolean(user)) token.user = user;
      return token;
    },
  },
  trustHost: true,
  secret: envServer.AUTH_SECRET,
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  },
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        username: { label: 'Username' },
        password: { label: 'Password', type: 'password' },
      },
      authorize: async (credentials) => {
        const { username, password } = credentials as AuthLoginPayload;
        const user = await db.query.users.findFirst({
          where: eq(users.username, username),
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
