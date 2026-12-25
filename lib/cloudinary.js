import { v2 as cloudinary } from 'cloudinary';

function configureCloudinary() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return false;
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return true;
}

export async function uploadImageBuffer(buffer, { filename = 'product-image', folder } = {}) {
  const isConfigured = configureCloudinary();
  if (!isConfigured) {
    throw new Error(
      'Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env.local.'
    );
  }

  const targetFolder = folder || process.env.CLOUDINARY_FOLDER || 'fitera-products';

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: targetFolder,
        resource_type: 'image',
        use_filename: true,
        unique_filename: true,
        filename_override: filename,
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve({
            url: result.secure_url,
            public_id: result.public_id,
            width: result.width,
            height: result.height,
          });
        }
      }
    );

    uploadStream.end(buffer);
  });
}

export async function deleteCloudinaryImage(publicId) {
  if (!publicId || publicId.startsWith('seed/')) {
    return { result: 'skipped' };
  }

  const isConfigured = configureCloudinary();
  if (!isConfigured) {
    console.warn('Cloudinary not configured; skipped deleting public_id:', publicId);
    return { result: 'unconfigured' };
  }

  try {
    return await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
  } catch (error) {
    console.error(`Failed to delete Cloudinary image ${publicId}:`, error);
    return { result: 'error', error: error.message };
  }
}

export async function deleteMultipleCloudinaryImages(images = []) {
  const results = await Promise.allSettled(
    images
      .filter((img) => img && img.public_id && !img.public_id.startsWith('seed/'))
      .map((img) => deleteCloudinaryImage(img.public_id))
  );
  return results;
}
