import React, { Suspense } from 'react';

import { BottomNavigationBar } from '-/components/bottom-navigation-bar/bottom-navigation-bar';
import { NavigationBar } from '-/components/navigation-bar/navigation-bar';

import Loading from './loading';

export const dynamic = 'force-dynamic';

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex size-full max-h-screen overflow-hidden">
      <NavigationBar />
      <Suspense fallback={<Loading/>}>
      <main className="flex h-max flex-col flex-grow min-h-screen w-full">
        {children} <BottomNavigationBar />
      </main>
      </Suspense>
    </div>
  );
};

export default RootLayout;
