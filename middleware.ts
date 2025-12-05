import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Role-based access control
    const isAdmin = token?.role === 'ADMIN';
    const isManager = token?.role === 'MANAGER';
    const isUser = token?.role === 'USER';

    // Admin-only routes
    if (pathname.startsWith('/admin') && !isAdmin) {
      return NextResponse.redirect(new URL('/unauthorized', req.url));
    }

    // Manager and Admin routes
    if (pathname.startsWith('/manage') && !isManager && !isAdmin) {
      return NextResponse.redirect(new URL('/unauthorized', req.url));
    }

    // Authenticated user routes
    if (pathname.startsWith('/dashboard') && !token) {
      return NextResponse.redirect(new URL('/auth/signin', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: '/auth/signin',
      error: '/auth/error',
    },
  }
);

// Define which routes should be protected
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (auth API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - auth pages (signin, signup, etc.)
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|public|auth/signin|auth/signup|auth/error|$).*)',
  ],
};
