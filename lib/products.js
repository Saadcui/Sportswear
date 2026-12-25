import mongoose from 'mongoose';
import { connectDB } from './mongodb';
import { Product } from '@/models/Product';
import { Setting } from '@/models/Setting';

const SEED_MARKER_KEY = 'products_seeded_v1';

const SEED_PRODUCTS = [
  {
    title: 'Apex Pro Sublimated Soccer Kit',
    category: 'Soccer',
    price: 38,
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Athletic Red', hex: '#E63946' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
    description:
      'Match-grade slim performance soccer jersey and shorts engineered with micro-perforated side panels and full edge-to-edge dye sublimation for zero-fade crests, numbers, and sponsor logos.',
    fabricSpecs:
      '160 GSM AeroDry Interlock Polyester · 4-Way Stretch · Laser-Cut Underarm Vents · Moisture-Wicking Anti-Odor Finish',
    images: [{ url: '/images/sport-soccer.jpg', public_id: 'seed/sport-soccer' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'CourtPulse Reversible Basketball Uniform',
    category: 'Basketball',
    price: 44,
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colors: [
      { name: 'Athletic Red', hex: '#E63946' },
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Navy Blue', hex: '#1E3A8A' },
    ],
    description:
      'Lightweight pinhole mesh jersey paired with split-hem athletic shorts. Built for full-court breathability with deep ribbed armholes and customizable tackle-twill or sublimated numbering.',
    fabricSpecs:
      '190 GSM Pro-Mesh Breathable Knit · Reinforced Double-Needle Hem · Fade-Proof Sublimation',
    images: [{ url: '/images/sport-basketball.jpg', public_id: 'seed/sport-basketball' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'Gridiron Titanium Padded Jersey',
    category: 'American Football',
    price: 58,
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Crimson', hex: '#991B1B' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
    description:
      'Competition-grade American football jersey tailored to stretch cleanly over shoulder pads. Features heavy-duty cowl panels, elastic cuff locks, and optional stitched tackle-twill numbers.',
    fabricSpecs:
      '280 GSM Heavyweight Spandex/Nylon Dazzle · Bar-Tack Reinforced Stress Points · Pro-Cut Pad Volume',
    images: [{ url: '/images/sport-football.jpg', public_id: 'seed/sport-football' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'Glacier Force Pro Ice Hockey Sweater',
    category: 'Ice Hockey',
    price: 62,
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Athletic Red', hex: '#E63946' },
      { name: 'Royal Blue', hex: '#2563EB' },
    ],
    description:
      'Oversized cut-and-sew ice hockey sweater featuring a reinforced lace-up collar, double-layer elbows, breathable mesh gussets, and custom embroidered cresting options.',
    fabricSpecs:
      '240 GSM Air-Knit Polyester · Double-Reinforced Elbows · Optional Fight Strap · Full Pad Fit',
    images: [{ url: '/images/sport-football.jpg', public_id: 'seed/sport-hockey' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'IronClad Scrum Rugby Match Shirt',
    category: 'Rugby',
    price: 49,
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Forest Green', hex: '#166534' },
      { name: 'Athletic Red', hex: '#E63946' },
    ],
    description:
      'Built to withstand intense tackles and scrums with reinforced flatlock seams, silicone chest grip accents, and a low-profile mandarin collar designed for elite club squads.',
    fabricSpecs:
      '270 GSM Tear-Resistant Ripstop Poly-Elastane · Silicone Tack Print · Flatlock Reinforced Seams',
    images: [{ url: '/images/hero-athlete.jpg', public_id: 'seed/sport-rugby' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'Diamond Elite Full-Button Jersey',
    category: 'Baseball',
    price: 42,
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colors: [
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Athletic Red', hex: '#E63946' },
    ],
    description:
      'Classic diamond silhouette enhanced with modern moisture control. Available with embroidered script lettering, contrast piping, and matching reinforced sliding pants.',
    fabricSpecs:
      '220 GSM Double-Knit Stretch Polyester · Stain-Release Finish · Braid Trim Options',
    images: [{ url: '/images/custom-orders-banner.jpg', public_id: 'seed/sport-baseball' }],
    featured: false,
    isSeed: true,
  },
  {
    title: 'NetStrike Aero Volleyball Kit',
    category: 'Volleyball',
    price: 36,
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { name: 'Athletic Red', hex: '#E63946' },
      { name: 'Navy Blue', hex: '#1E3A8A' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
    description:
      'Featherlight court uniform with ergonomic raglan sleeves for unrestricted overhead spikes and dives. Ultra-soft quick-dry knit keeps athletes cool through five-set matches.',
    fabricSpecs:
      '155 GSM Micro-Honeycomb Dry-Fit · Chafe-Free Raglan Seams · High-Stretch Spandex Blend',
    images: [{ url: '/images/sport-basketball.jpg', public_id: 'seed/sport-volleyball' }],
    featured: false,
    isSeed: true,
  },
  {
    title: 'Apex Heavyweight Tech Fleece Hoodie',
    category: 'Hoodies',
    price: 54,
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Slate Grey', hex: '#64748B' },
      { name: 'Athletic Red', hex: '#E63946' },
    ],
    description:
      'Structured pre-game pullover hoodie crafted from brushed cotton-poly tech fleece with a sculpted three-panel hood, zip stash pocket, and high-density embroidered team chest logo.',
    fabricSpecs:
      '340 GSM Brushed Cotton/Poly Fleece · Anti-Pill Finish · Heavy-Duty Ribbed Cuffs & Hem',
    images: [{ url: '/images/gear-jackets.jpg', public_id: 'seed/gear-hoodies' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'Velocity Woven Squad Tracksuit',
    category: 'Tracksuit',
    price: 78,
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Athletic Red', hex: '#E63946' },
      { name: 'Navy Blue', hex: '#1E3A8A' },
    ],
    description:
      'Full-zip stand-collar jacket and tapered jogger set with ankle zips for fast transitions over cleats. Custom cut-and-sew accent panels unite your entire traveling roster.',
    fabricSpecs:
      '230 GSM 4-Way Stretch Tricot/Woven · Concealed Zip Pockets · Ankle Zippers · Mesh Lining',
    images: [{ url: '/images/gear-tracksuit.jpg', public_id: 'seed/gear-tracksuit' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'StormShield Coach Sideline Jacket',
    category: 'Jackets',
    price: 85,
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Athletic Red', hex: '#E63946' },
      { name: 'Slate Grey', hex: '#64748B' },
    ],
    description:
      'Weather-sealed softshell and wind-resistant coach jacket built with taped seams, storm-flap zip closure, and customizable club branding across chest and upper back.',
    fabricSpecs:
      'DWR Water-Repellent Ripstop Shell · Micro-Fleece Lining · Adjustable Storm Hood · YKK Zippers',
    images: [{ url: '/images/gear-jackets.jpg', public_id: 'seed/gear-jackets' }],
    featured: false,
    isSeed: true,
  },
  {
    title: 'ProHaul Ventilated Team Duffel Bag',
    category: 'Bags',
    price: 46,
    sizes: ['One Size'],
    colors: [
      { name: 'Jet Black', hex: '#0D0D0F' },
      { name: 'Athletic Red', hex: '#E63946' },
    ],
    description:
      'Spacious 65L squad gear duffel featuring a separate ventilated cleat tunnel, abrasion-resistant coated base, padded detachable shoulder strap, and player-number embroidery panel.',
    fabricSpecs:
      '900D Coated Ballistic Polyester · Water-Resistant Base · Metal Hardware · 65L Capacity',
    images: [{ url: '/images/custom-orders-banner.jpg', public_id: 'seed/gear-bags' }],
    featured: true,
    isSeed: true,
  },
];

function serializeProduct(doc) {
  if (!doc) return null;
  return {
    id: doc._id.toString(),
    title: doc.title,
    category: doc.category,
    price: Number(doc.price) || 0,
    sizes: Array.isArray(doc.sizes) ? doc.sizes : [],
    colors: Array.isArray(doc.colors)
      ? doc.colors.map((c) => ({ name: c.name, hex: c.hex }))
      : [],
    description: doc.description || '',
    fabricSpecs: doc.fabricSpecs || '',
    images: Array.isArray(doc.images)
      ? doc.images.map((img) => ({ url: img.url, public_id: img.public_id || '' }))
      : [],
    featured: Boolean(doc.featured),
    isSeed: Boolean(doc.isSeed),
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

async function ensureSeeded() {
  const existingMarker = await Setting.findOne({ key: SEED_MARKER_KEY }).lean();
  if (existingMarker) return;

  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(SEED_PRODUCTS);
  }

  await Setting.findOneAndUpdate(
    { key: SEED_MARKER_KEY },
    { $set: { value: true } },
    { upsert: true }
  );
}

export async function getProducts() {
  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is missing in environment; returning empty product list.');
    return [];
  }

  await connectDB();
  await ensureSeeded();

  const docs = await Product.find({}).sort({ createdAt: -1 }).lean();
  return docs.map(serializeProduct);
}

export async function getProductById(id) {
  if (!process.env.MONGODB_URI || !mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  await connectDB();
  const doc = await Product.findById(id).lean();
  return serializeProduct(doc);
}

export async function addProduct(productInput) {
  await connectDB();

  const created = await Product.create({
    title: String(productInput.title || '').trim(),
    category: String(productInput.category || '').trim(),
    price: Number(productInput.price) || 0,
    sizes: Array.isArray(productInput.sizes) ? productInput.sizes : [],
    colors: Array.isArray(productInput.colors) ? productInput.colors : [],
    description: String(productInput.description || '').trim(),
    fabricSpecs: String(productInput.fabricSpecs || '').trim(),
    images: Array.isArray(productInput.images) ? productInput.images : [],
    featured: Boolean(productInput.featured),
    isSeed: false,
  });

  return serializeProduct(created.toObject());
}

export async function deleteProduct(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  await connectDB();
  const removed = await Product.findByIdAndDelete(id).lean();
  return serializeProduct(removed);
}
