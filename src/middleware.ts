import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const sessionToken = req.cookies.get('authjs.session-token') || req.cookies.get('__Secure-authjs.session-token');
  const isAuth = !!sessionToken;

  const isContractorsPage = req.nextUrl.pathname.startsWith('/contractors');
  const isJobSetupPage = req.nextUrl.pathname.startsWith('/job/setup');

  // Protect contractors page - requires auth
  if (isContractorsPage && !isAuth) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Protect job setup page - requires auth
  if (isJobSetupPage && !isAuth) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/contractors/:path*',
    '/job/setup/:path*',
  ],
};
