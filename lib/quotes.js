import mongoose from 'mongoose';
import { connectDB } from './mongodb';
import { Quote } from '@/models/Quote';

export const QUOTE_STATUSES = ['New', 'Contacted', 'Quoted', 'Closed'];

function serializeQuote(doc) {
  if (!doc) return null;
  return {
    id: doc._id.toString(),
    fullName: doc.fullName,
    email: doc.email,
    phone: doc.phone,
    teamName: doc.teamName || '',
    category: doc.category,
    productTitle: doc.productTitle || '',
    quantity: doc.quantity || '',
    preferences: doc.preferences || '',
    message: doc.message || '',
    status: doc.status || 'New',
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export async function createQuote(input) {
  await connectDB();

  const created = await Quote.create({
    fullName: String(input.fullName || '').trim(),
    email: String(input.email || '').trim().toLowerCase(),
    phone: String(input.phone || '').trim(),
    teamName: String(input.teamName || '').trim(),
    category: String(input.category || '').trim(),
    productTitle: String(input.productTitle || '').trim(),
    quantity: String(input.quantity || '').trim(),
    preferences: String(input.preferences || '').trim(),
    message: String(input.message || '').trim(),
    status: 'New',
  });

  return serializeQuote(created.toObject());
}

export async function getQuotes() {
  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is missing in environment; returning empty quote list.');
    return [];
  }

  await connectDB();
  const docs = await Quote.find({}).sort({ createdAt: -1 }).lean();
  return docs.map(serializeQuote);
}

export async function updateQuoteStatus(id, status) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  if (!QUOTE_STATUSES.includes(status)) {
    throw new Error('Invalid quote status.');
  }

  await connectDB();
  const updated = await Quote.findByIdAndUpdate(
    id,
    { $set: { status } },
    { new: true }
  ).lean();

  return serializeQuote(updated);
}

export async function deleteQuote(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;

  await connectDB();
  const removed = await Quote.findByIdAndDelete(id).lean();
  return serializeQuote(removed);
}
