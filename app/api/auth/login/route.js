import { NextResponse } from 'next/server';
import { verifyAdminCredentials } from '@/lib/admin';
import { signAdminToken, setAdminAuthCookie } from '@/lib/auth';

export async function POST(request) {
  try {
    const body = await request.json();
    const username = String(body?.username || '').trim();
    const password = String(body?.password || '');

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required.' },
        { status: 400 }
      );
    }

    const admin = await verifyAdminCredentials(username, password);

    if (!admin) {
      return NextResponse.json(
        { error: 'Invalid username or password.' },
        { status: 401 }
      );
    }

    const token = await signAdminToken({
      sub: admin.id,
      username: admin.username,
    });
    await setAdminAuthCookie(token);

    return NextResponse.json({
      success: true,
      user: { username: admin.username, role: admin.role },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: error.message || 'Unable to process login request.' },
      { status: 500 }
    );
  }
}
