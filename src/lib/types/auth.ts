import type { DefaultSession } from "next-auth";
import type { CredentialInput } from "next-auth/providers/credentials";

export interface IAuthLoginPayload extends CredentialInput {
  username: string;
  password: string;
}

export interface IUser {
  id: string;
  username: string;
  fullName: string;
}

export interface ISession {
  user: IUser & DefaultSession["user"];
}
