import ReactQueryProvider from "-/components/providers/react-query-provider";
import { ThemeProvider } from "-/components/providers/theme-provider";
import { fontSans } from "-/lib/fonts";
import { metadata as metadataData } from "-/lib/metadata";
import { cn } from "-/lib/utils/shadcn-utils";
import "-/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = metadataData;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body className={cn("antialiased", fontSans.className)}>
        <ReactQueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
