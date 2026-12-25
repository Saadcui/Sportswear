import mongoose from 'mongoose';

const ColorSwatchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    hex: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ProductImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    public_id: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0, default: 0 },
    sizes: { type: [String], default: [] },
    colors: { type: [ColorSwatchSchema], default: [] },
    description: { type: String, default: '', trim: true },
    fabricSpecs: { type: String, default: '', trim: true },
    images: { type: [ProductImageSchema], default: [] },
    featured: { type: Boolean, default: false, index: true },
    isSeed: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

export const Product =
  mongoose.models.Product || mongoose.model('Product', ProductSchema);
