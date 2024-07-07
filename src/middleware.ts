import { type NextRequest, NextResponse } from 'next/server';
import NextAuth from 'next-auth';

import { getBaseUrl } from './lib/repositories/get-base-url';
import authConfig from './lib/server/auth/auth.config';

export async function middleware(request: NextRequest) {
  const baseUrl = getBaseUrl();

  const { auth } = NextAuth(authConfig);
  const session = await auth();

  // removes base url
  const pathname = request.nextUrl.pathname.replace(baseUrl, '').split('?')[0];

  if (!session) {
    // prevent too many redirect error
    if (
      pathname?.startsWith('/api/auth/signin') ||
      pathname?.startsWith('/login')
    )
      return NextResponse.next();

    const loginRedirect = new URL('/api/auth/signin', request.url);

    return NextResponse.redirect(loginRedirect);
  }
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
};
