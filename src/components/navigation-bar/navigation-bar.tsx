import React, { Suspense } from 'react';

import { GridPattern } from '../magicui/grid-pattern';
import { ProfileButton } from '../profile-button';
import { ProfileButtonSuspense } from '../profile-button-suspense';

import { NavigationBarItems } from './navigation-bar-items';
import { NavigationBarLogo } from './navigation-bar-logo';

export const NavigationBar = () => {
  return (
    <nav className="h-screen sticky top-0 bottom-0 hidden md:flex px-3 lg:px-5 py-4 border-r justify-center max-w-52">
      <GridPattern className="-z-10 opacity-30" />
      <div className="flex flex-col size-full justify-center items-center w-full">
        <div className="flex flex-col gap-5 flex-grow w-full items-center">
          <NavigationBarLogo />
          <NavigationBarItems />
        </div>
        <Suspense fallback={<ProfileButtonSuspense />}>
          <ProfileButton />
        </Suspense>
      </div>
    </nav>
  );
};
