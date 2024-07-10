import React from 'react';

import { BottomNavigationBar } from '-/components/bottom-navigation-bar/bottom-navigation-bar';
import { NavigationBar } from '-/components/navigation-bar/navigation-bar';


export const dynamic = 'force-dynamic';

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex size-full max-h-screen overflow-hidden">
      <NavigationBar />
      <main className="flex h-max flex-col flex-grow min-h-screen w-full">
        {children} <BottomNavigationBar />
      </main>
    </div>
  );
};

export default RootLayout;
