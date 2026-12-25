import { NextResponse } from 'next/server';
import { getProducts, addProduct } from '@/lib/products';
import { verifyAdminRequest } from '@/lib/auth';
import { CATEGORY_NAMES } from '@/lib/constants';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category')?.trim() || '';
    const search = searchParams.get('search')?.trim().toLowerCase() || '';
    const sort = searchParams.get('sort')?.trim() || 'newest';
    const featured = searchParams.get('featured');

    let products = await getProducts();

    if (category && category !== 'All') {
      products = products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (featured === 'true') {
      products = products.filter((p) => p.featured);
    }

    if (search) {
      products = products.filter((p) => {
        const haystack = [p.title, p.category, p.description, p.fabricSpecs]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(search);
      });
    }

    switch (sort) {
      case 'price-asc':
        products.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'price-desc':
        products.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'title-asc':
        products.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'newest':
      default:
        products.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
    }

    return NextResponse.json({ products });
  } catch (error) {
    console.error('GET /api/products error:', error);
    return NextResponse.json({ error: 'Failed to load products.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await verifyAdminRequest(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const title = String(body?.title || '').trim();
    const category = String(body?.category || '').trim();
    const price = Number(body?.price);

    if (!title) {
      return NextResponse.json({ error: 'Product title is required.' }, { status: 400 });
    }
    if (!CATEGORY_NAMES.includes(category)) {
      return NextResponse.json({ error: 'Please select a valid category.' }, { status: 400 });
    }
    if (!Number.isFinite(price) || price < 0) {
      return NextResponse.json({ error: 'Price must be a valid non-negative number.' }, { status: 400 });
    }

    const sizes = Array.isArray(body?.sizes) && body.sizes.length > 0
      ? body.sizes.map((s) => String(s).trim()).filter(Boolean)
      : ['M', 'L', 'XL'];

    const colors = Array.isArray(body?.colors)
      ? body.colors
          .filter((c) => c && c.name && c.hex)
          .map((c) => ({ name: String(c.name).trim(), hex: String(c.hex).trim() }))
      : [];

    const images = Array.isArray(body?.images)
      ? body.images
          .filter((img) => img && img.url)
          .map((img) => ({
            url: String(img.url).trim(),
            public_id: String(img.public_id || '').trim(),
          }))
      : [];

    if (images.length === 0) {
      return NextResponse.json(
        { error: 'Please upload at least one product image.' },
        { status: 400 }
      );
    }

    const created = await addProduct({
      title,
      category,
      price,
      sizes,
      colors,
      description: body?.description || '',
      fabricSpecs: body?.fabricSpecs || '',
      images,
      featured: Boolean(body?.featured),
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (error) {
    console.error('POST /api/products error:', error);
    return NextResponse.json({ error: 'Failed to create product.' }, { status: 500 });
  }
}
