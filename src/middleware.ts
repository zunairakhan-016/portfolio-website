import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken, TOKEN_NAME } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // Define public paths that don't need authentication
    const isPublicPath = path === '/login' || path === '/api/auth/login' || path === '/api/auth/logout';

    // Define absolute admin paths
    const isAdminPath = path.startsWith('/admin') || path.startsWith('/api/admin');

    const token = request.cookies.get(TOKEN_NAME)?.value || '';

    const verifiedToken = token ? await verifyToken(token) : null;

    // If it's an admin path and user is not verified, redirect to login
    if (isAdminPath && !verifiedToken) {
        if (path.startsWith('/api/')) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // If it's login path and user is already verified, redirect to admin dashboard
    if (path === '/login' && verifiedToken) {
        return NextResponse.redirect(new URL('/admin', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/admin/:path*',
        '/api/admin/:path*',
        '/login',
    ],
};
