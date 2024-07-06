import type { IAuthLoginPayload, ISession, IUser } from "-/lib/types/auth";
import { eq, getTableColumns } from "drizzle-orm";
import NextAuth, { CredentialsSignin, type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";

import { envServer } from "../env/server";
import comparePassword from "../utils/compare-password";
import { db } from "./db";
import { passwords, users } from "./db/schema";

declare module "next-auth" {
  /**
   * Returned by `auth`, `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface User extends IUser {}

  interface Session extends ISession {}
}

class UserNotFoundError extends CredentialsSignin {
  code = "User not found";
}

class WrongPasswordError extends CredentialsSignin {
  code = "Wrong password";
}

class SomethingWentWrongError extends CredentialsSignin {
  code = "Something went wrong";
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  callbacks: {
    session({ session, token, user }) {
      return {
        ...session,
        user: {
          ...(token.user as IUser),
          id: token.sub,
        },
      };
    },
    jwt({ token, user }) {
      if (!!user) token.user = user;
      return token;
    },
  },
  secret: envServer.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  },
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        username: { label: "Username" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const { username, password } = credentials as IAuthLoginPayload;
        const user = await db.query.users.findFirst({
          where: eq(users.username, username),
        });

        if (!user) {
          throw new UserNotFoundError();
        }

        const userPassword = await db.query.passwords.findFirst({
          where: eq(passwords.userId, user.id),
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
