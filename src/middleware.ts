
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const protectedRoutes = ['/dashboard', '/crop-prediction', '/crop-search'];
  const { pathname } = request.nextUrl;

  // Check if the current path is one of the protected routes
  if (protectedRoutes.some(route => pathname.startsWith(route))) {
    // Check for the 'auth' cookie
    const isAuthenticated = request.cookies.get('auth');

    // If the cookie doesn't exist, redirect to the login page
    if (!isAuthenticated) {
      const loginUrl = new URL('/auth/login', request.url);
      // Pass the original URL as a search parameter to redirect back after login
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  // Matcher to apply middleware to specific paths
  matcher: ['/dashboard/:path*', '/crop-prediction/:path*', '/crop-search/:path*'],
};
