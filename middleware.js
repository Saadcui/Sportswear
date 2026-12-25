import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const AUTH_COOKIE_NAME = 'fitera_admin_token';

async function isTokenValid(token) {
  if (!token) return false;
  try {
    const secretValue = process.env.JWT_SECRET;
    if (!secretValue || secretValue.length < 16) {
      if (process.env.NODE_ENV === 'production') return false;
    }
    const secret = new TextEncoder().encode(
      secretValue && secretValue.length >= 16
        ? secretValue
        : 'fitera-dev-only-insecure-secret-change-in-env-local'
    );
    const { payload } = await jwtVerify(token, secret);
    return payload?.role === 'admin';
  } catch {
    return false;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname === '/admin/login') {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
    const valid = await isTokenValid(token);
    if (valid) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
    const valid = await isTokenValid(token);
    if (!valid) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
