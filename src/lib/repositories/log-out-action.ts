'use server';

import { signOut } from '../server/auth/auth';

export const logOut = async (_: FormData) => {
  await signOut();
  return undefined;
};
