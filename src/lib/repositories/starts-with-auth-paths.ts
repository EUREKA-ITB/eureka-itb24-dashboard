const authPaths = [
  '/api/auth/signin',
  '/login',
  '/register',
  '/forgot-password',
];

export const startsWithAuthPaths = (pathname: string) => {
  return authPaths.some((path) => pathname.startsWith(path));
};
