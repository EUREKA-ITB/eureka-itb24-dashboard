import React from 'react';

import { formatUserTier } from '-/lib/repositories/format-user-tier';
import { auth } from '-/lib/server/auth/auth';

import { LogOutButton } from './log-out-button';

export const ProfileButton = async () => {
  const session = await auth();
  if (!session) return null;

  return (
    <div className="flex items-center md:justify-center lg:justify-between gap-4 w-full">
      <div className="md:hidden lg:flex flex-col gap-0 w-full">
        <span className="line-clamp-1 font-bold text-xs">
          {session.user.fullName}
        </span>
        <span className="line-clamp-1 text-xs">
          Tingkat {formatUserTier(session.user.tier)}
        </span>
      </div>
      <LogOutButton />
    </div>
  );
};
