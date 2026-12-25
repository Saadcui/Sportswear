import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/auth';
import { uploadImageBuffer } from '@/lib/cloudinary';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const MAX_FILE_SIZE = 8 * 1024 * 1024; // 8 MB

export async function POST(request) {
  try {
    const session = await verifyAdminRequest(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const files = formData.getAll('files');
    const singleFile = formData.get('file');
    const allFiles = [...files, ...(singleFile ? [singleFile] : [])].filter(
      (item) => item && typeof item.arrayBuffer === 'function'
    );

    if (allFiles.length === 0) {
      return NextResponse.json({ error: 'No image files provided.' }, { status: 400 });
    }

    const uploaded = [];

    for (const file of allFiles) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json(
          { error: `Unsupported file type: ${file.type}. Use JPG, PNG, WebP, or AVIF.` },
          { status: 400 }
        );
      }
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: `File "${file.name}" exceeds the 8MB size limit.` },
          { status: 400 }
        );
      }

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const baseName = (file.name || 'product').replace(/\.[^/.]+$/, '');
      const result = await uploadImageBuffer(buffer, { filename: baseName });
      uploaded.push(result);
    }

    return NextResponse.json({ images: uploaded }, { status: 201 });
  } catch (error) {
    console.error('POST /api/upload error:', error);
    return NextResponse.json(
      { error: error.message || 'Image upload failed.' },
      { status: 500 }
    );
  }
}
