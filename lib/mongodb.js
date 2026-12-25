import mongoose from 'mongoose';

const cached = globalThis._mongooseCache || { conn: null, promise: null };
globalThis._mongooseCache = cached;

function resolveMongoConfig() {
  let uri = process.env.MONGODB_URI?.trim() || '';
  const user = process.env.MONGODB_USERNAME?.trim();
  const pass = process.env.MONGODB_PASSWORD?.trim();

  if (!uri) {
    throw new Error(
      'MONGODB_URI is not set. Please paste your MongoDB connection string into .env (or .env.local).'
    );
  }

  // Safely substitute placeholders if present (encodes special chars like @, #, !)
  if (user) {
    uri = uri
      .replaceAll('<db_username>', encodeURIComponent(user))
      .replaceAll('<username>', encodeURIComponent(user));
  }
  if (pass) {
    uri = uri
      .replaceAll('<db_password>', encodeURIComponent(pass))
      .replaceAll('<password>', encodeURIComponent(pass));
  }

  const options = {
    bufferCommands: false,
  };

  // If the URI has no embedded credentials (no '@' before the host), pass user/pass via options
  const schemeEnd = uri.indexOf('://');
  const authorityAndPath = schemeEnd !== -1 ? uri.slice(schemeEnd + 3) : uri;
  const authority = authorityAndPath.split('/')[0];
  const hasEmbeddedAuth = authority.includes('@');

  if (!hasEmbeddedAuth && user && pass) {
    options.user = user;
    options.pass = pass;
  }

  return { uri, options };
}

export async function connectDB() {
  const { uri, options } = resolveMongoConfig();

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, options)
      .then((mongooseInstance) => mongooseInstance);
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
