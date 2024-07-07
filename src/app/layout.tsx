import type { Metadata } from 'next';

import { ReactQueryProvider } from '-/components/providers/react-query-provider';
import { SessionProvider } from '-/components/providers/session-provider';
import { ThemeProvider } from '-/components/providers/theme-provider';
import { fontSans } from '-/lib/fonts';
import { metadata as metadataData } from '-/lib/metadata';
import { cn } from '-/lib/utils/shadcn-utils';

import '-/styles/globals.css';

export const metadata: Metadata = metadataData;

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html suppressHydrationWarning lang="en">
      <body className={cn('antialiased', fontSans.className)}>
        <SessionProvider>
          <ReactQueryProvider>
            <ThemeProvider
              disableTransitionOnChange
              attribute="class"
              defaultTheme="dark"
            >
              {children}
            </ThemeProvider>
          </ReactQueryProvider>
        </SessionProvider>
      </body>
    </html>
  );
};

export default RootLayout;
