import type { DefaultSession } from 'next-auth';
import type { CredentialInput } from 'next-auth/providers/credentials';

import type { User } from '-/lib/types/user';

export interface AuthLoginPayload extends CredentialInput {
  username: string;
  password: string;
}

export interface Session {
  user: User & DefaultSession['user'];
}

export interface SignInResponse {
  name: string;
  type: string;
  kind: string;
  message: string;
  code: string;
}
