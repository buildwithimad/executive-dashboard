import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Define public routes that do NOT require authentication
  const isPublicRoute = path === '/login' || path.startsWith('/api/auth');

  // Retrieve the secure token we set in the cookies
  const token = request.cookies.get('executive_token')?.value;

  // 1. If the user tries to access the dashboard without a token -> send to /login
  if (!isPublicRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 2. If the user is already logged in and tries to go to /login -> send to dashboard
  if (path === '/login' && token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // 3. Otherwise, let them proceed normally
  return NextResponse.next();
}

// Configure the middleware to run on specific paths
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - Any file with an extension (e.g., .svg, .png, .jpg)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};