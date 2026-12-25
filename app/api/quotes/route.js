import { NextResponse } from 'next/server';
import { getQuotes } from '@/lib/quotes';
import { verifyAdminRequest } from '@/lib/auth';

export async function GET(request) {
  try {
    const session = await verifyAdminRequest(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const quotes = await getQuotes();
    return NextResponse.json({ quotes });
  } catch (error) {
    console.error('GET /api/quotes error:', error);
    return NextResponse.json({ error: 'Failed to load quote requests.' }, { status: 500 });
  }
}
