import { type DefaultSession, type NextAuthConfig } from 'next-auth';

import { envServer } from '-/lib/env/server';
import type { Session as SessionUser } from '-/lib/types/auth';
import type { User as UserSession } from '-/lib/types/user';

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

export default {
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
  providers: [],
  pages: {
    signIn: '/login',
  },
} satisfies NextAuthConfig;
