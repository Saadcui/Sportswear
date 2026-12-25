import mongoose from 'mongoose';

const QuoteSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    teamName: { type: String, default: '', trim: true },
    category: { type: String, required: true, trim: true, index: true },
    productTitle: { type: String, default: '', trim: true },
    quantity: { type: String, default: '', trim: true },
    preferences: { type: String, default: '', trim: true },
    message: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Quoted', 'Closed'],
      default: 'New',
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Quote =
  mongoose.models.Quote || mongoose.model('Quote', QuoteSchema);
