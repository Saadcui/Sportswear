import { NextResponse } from 'next/server';
import { createQuote } from '@/lib/quotes';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();

    const fullName = String(body?.fullName || '').trim();
    const email = String(body?.email || '').trim();
    const phone = String(body?.phone || '').trim();
    const teamName = String(body?.teamName || '').trim();
    const category = String(body?.category || '').trim();
    const productTitle = String(body?.productTitle || '').trim();
    const quantity = String(body?.quantity || '').trim();
    const preferences = String(body?.preferences || '').trim();
    const message = String(body?.message || '').trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!phone || phone.length < 6) {
      return NextResponse.json(
        { error: 'Please enter a valid phone or WhatsApp number.' },
        { status: 400 }
      );
    }
    if (!category) {
      return NextResponse.json(
        { error: 'Please select a sport or category.' },
        { status: 400 }
      );
    }

    const saved = await createQuote({
      fullName,
      email,
      phone,
      teamName,
      category,
      productTitle,
      quantity,
      preferences,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        quote: saved,
        message: 'Quote request saved! Our team will contact you shortly.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/quote error:', error);
    return NextResponse.json(
      {
        error:
          error.message ||
          'Unable to save your quote request right now. Please contact us directly on WhatsApp.',
      },
      { status: 500 }
    );
  }
}
