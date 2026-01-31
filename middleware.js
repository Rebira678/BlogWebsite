import { NextResponse } from 'next/server';

export function middleware(request) {
    const authToken = request.cookies.get('auth_token');
    const isAuth = !!authToken;
    const isLoginPage = request.nextUrl.pathname === '/login';

    // Protect /admin routes
    if (request.nextUrl.pathname.startsWith('/admin')) {
        if (!isAuth) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Redirect to admin if already logged in
    if (isLoginPage && isAuth) {
        return NextResponse.redirect(new URL('/admin', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/login'],
};
