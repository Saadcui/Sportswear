import { NextResponse } from 'next/server';
import { getProductById, deleteProduct } from '@/lib/products';
import { deleteMultipleCloudinaryImages } from '@/lib/cloudinary';
import { verifyAdminRequest } from '@/lib/auth';

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const product = await getProductById(id);

    if (!product) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error('GET /api/products/[id] error:', error);
    return NextResponse.json({ error: 'Failed to load product.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await verifyAdminRequest(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const removed = await deleteProduct(id);

    if (!removed) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }

    if (Array.isArray(removed.images) && removed.images.length > 0) {
      await deleteMultipleCloudinaryImages(removed.images);
    }

    return NextResponse.json({
      success: true,
      deletedId: removed.id,
      deletedImages: (removed.images || []).length,
    });
  } catch (error) {
    console.error('DELETE /api/products/[id] error:', error);
    return NextResponse.json({ error: 'Failed to delete product.' }, { status: 500 });
  }
}
