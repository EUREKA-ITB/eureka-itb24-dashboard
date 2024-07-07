import { type NextRequest, NextResponse } from 'next/server';
import NextAuth from 'next-auth';

import { getBaseUrl } from './lib/repositories/get-base-url';
import { startsWithAuthPaths } from './lib/repositories/starts-with-auth-paths';
import authConfig from './lib/server/auth/auth.config';

export async function middleware(request: NextRequest) {
  const baseUrl = getBaseUrl();

  const { auth } = NextAuth(authConfig);
  const session = await auth();

  // removes base url
  const pathname =
    request.nextUrl.pathname.replace(baseUrl, '').split('?')[0] ?? '';

  if (!session) {
    // prevent too many redirect error
    if (startsWithAuthPaths(pathname)) return;

    const loginRedirect = new URL('/login', request.url);

    return NextResponse.redirect(loginRedirect);
  }

  if (startsWithAuthPaths(pathname)) {
    return NextResponse.redirect(new URL('/', request.url));
  }
}

export const config = {
  matcher:
    '/((?!api|_next/static|_next/image|favicon.ico|manifest.webmanifest|icon512_rounded|icon512_maskable).*)',
};
