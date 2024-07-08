import { type NextRequest, NextResponse } from 'next/server';
import NextAuth from 'next-auth';

import { getBaseUrl } from './lib/repositories/get-base-url';
import { startsWithAuthPaths } from './lib/repositories/starts-with-auth-paths';
import authConfig from './lib/server/auth/auth.config';

export async function middleware(request: NextRequest) {
  const baseUrl = getBaseUrl();
  const { auth } = NextAuth(authConfig);

  const pathname =
    request.nextUrl.pathname.replace(baseUrl, '').split('?')[0] ?? '';
  const isPublicFiles = /\.(?<temp1>.*)$/.test(request.nextUrl.pathname);

  if (startsWithAuthPaths(pathname)) {
    // handle auth paths
    const session = await auth();
    if (session) {
      // redirect logged-in users away from auth paths
      return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next(); // allow access for unauthenticated users
  }

  if (!isPublicFiles) {
    // protect other non-public routes
    const session = await auth();
    if (!session) {
      const loginRedirect = new URL('/login', request.url);
      return NextResponse.redirect(loginRedirect);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|public/|favicon.ico|robots.txt|sitemap.xml|manifest.json).*)',
  ],
};
