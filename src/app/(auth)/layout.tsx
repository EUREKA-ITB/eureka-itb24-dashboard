import React from 'react';

import { Background } from './_components/background';
import { SideImage } from './_components/side-image';

const AuthRootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-screen place-items-center">
      <Background />
      {children}
      <SideImage />
    </div>
  );
};

export default AuthRootLayout;
