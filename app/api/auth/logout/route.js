import { NextResponse } from 'next/server';
import { clearAdminAuthCookie } from '@/lib/auth';

export async function POST() {
  try {
    await clearAdminAuthCookie();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json({ error: 'Unable to log out.' }, { status: 500 });
  }
}
