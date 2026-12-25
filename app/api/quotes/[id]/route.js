import { NextResponse } from 'next/server';
import { updateQuoteStatus, deleteQuote } from '@/lib/quotes';
import { verifyAdminRequest } from '@/lib/auth';

export async function PATCH(request, { params }) {
  try {
    const session = await verifyAdminRequest(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const status = String(body?.status || '').trim();

    const updated = await updateQuoteStatus(id, status);
    if (!updated) {
      return NextResponse.json({ error: 'Quote not found.' }, { status: 404 });
    }

    return NextResponse.json({ quote: updated });
  } catch (error) {
    console.error('PATCH /api/quotes/[id] error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update quote status.' },
      { status: 400 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await verifyAdminRequest(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const removed = await deleteQuote(id);
    if (!removed) {
      return NextResponse.json({ error: 'Quote not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, deletedId: removed.id });
  } catch (error) {
    console.error('DELETE /api/quotes/[id] error:', error);
    return NextResponse.json({ error: 'Failed to delete quote.' }, { status: 500 });
  }
}
