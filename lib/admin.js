import bcrypt from 'bcryptjs';
import { connectDB } from './mongodb';
import { Admin } from '@/models/Admin';

/**
 * Ensures the single admin document exists in MongoDB.
 * If the admins collection is empty, seeds it automatically using:
 *   ADMIN_USERNAME (defaults to 'admin')
 *   ADMIN_PASSWORD_HASH (bcrypt hash) OR ADMIN_PASSWORD (plain text, hashed before storing)
 */
export async function ensureAdminSeeded() {
  await connectDB();

  const existingCount = await Admin.countDocuments();
  if (existingCount > 0) return;

  const username = String(process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();
  const envHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const envPassword = process.env.ADMIN_PASSWORD;

  let passwordHash = '';

  if (envHash && envHash.startsWith('$2')) {
    passwordHash = envHash;
  } else if (envPassword && envPassword.length > 0) {
    passwordHash = await bcrypt.hash(envPassword, 12);
  } else {
    throw new Error(
      'No admin exists in MongoDB yet. Set ADMIN_USERNAME and ADMIN_PASSWORD (or ADMIN_PASSWORD_HASH) in your .env file to auto-create the single admin account.'
    );
  }

  await Admin.create({
    username,
    passwordHash,
    role: 'admin',
  });
}

export async function verifyAdminCredentials(usernameInput, passwordInput) {
  await ensureAdminSeeded();

  const normalizedUsername = String(usernameInput || '').trim().toLowerCase();
  const admin = await Admin.findOne({ username: normalizedUsername }).lean();

  if (!admin) return null;

  const matches = await bcrypt.compare(String(passwordInput || ''), admin.passwordHash);
  if (!matches) return null;

  return {
    id: admin._id.toString(),
    username: admin.username,
    role: admin.role,
  };
}
