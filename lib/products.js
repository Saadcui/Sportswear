import mongoose from 'mongoose';
import { connectDB } from './mongodb';
import { Product } from '@/models/Product';
import { Setting } from '@/models/Setting';
import { SITE_IMAGES } from './constants';

const SEED_MARKER_KEY = 'products_seeded_v1';

const LEGACY_SEED_IMAGE_URLS = {
  'seed/sport-soccer': SITE_IMAGES.products.soccer,
  'seed/sport-basketball': SITE_IMAGES.products.basketball,
  'seed/sport-football': SITE_IMAGES.products.football,
  'seed/sport-hockey': SITE_IMAGES.sports.iceHockey,
  'seed/sport-rugby': SITE_IMAGES.sports.rugby,
  'seed/sport-baseball': SITE_IMAGES.sports.baseball,
  'seed/sport-volleyball': SITE_IMAGES.sports.volleyball,
  'seed/gear-hoodies': SITE_IMAGES.gear.hoodie,
  'seed/gear-tracksuit': SITE_IMAGES.gear.tracksuit,
  'seed/gear-jackets': SITE_IMAGES.gear.jacket,
  'seed/gear-bags': SITE_IMAGES.gear.bag,
};

const SEED_PRODUCTS = [
  {
    title: 'Apex Pro Sublimated Soccer Kit',
    category: 'Soccer',
    description:
      'Match-grade slim performance soccer jersey and shorts engineered with micro-perforated side panels and full edge-to-edge dye sublimation for zero-fade crests, numbers, and sponsor logos.',
    fabricSpecs:
      '160 GSM AeroDry Interlock Polyester · 4-Way Stretch · Laser-Cut Underarm Vents · Moisture-Wicking Anti-Odor Finish',
    images: [{ url: SITE_IMAGES.products.soccer, public_id: 'seed/sport-soccer' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'CourtPulse Reversible Basketball Uniform',
    category: 'Basketball',
    description:
      'Lightweight pinhole mesh jersey paired with split-hem athletic shorts. Built for full-court breathability with deep ribbed armholes and customizable tackle-twill or sublimated numbering.',
    fabricSpecs:
      '190 GSM Pro-Mesh Breathable Knit · Reinforced Double-Needle Hem · Fade-Proof Sublimation',
    images: [{ url: SITE_IMAGES.products.basketball, public_id: 'seed/sport-basketball' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'Gridiron Titanium Padded Jersey',
    category: 'American Football',
    description:
      'Competition-grade American football jersey tailored to stretch cleanly over shoulder pads. Features heavy-duty cowl panels, elastic cuff locks, and optional stitched tackle-twill numbers.',
    fabricSpecs:
      '280 GSM Heavyweight Spandex/Nylon Dazzle · Bar-Tack Reinforced Stress Points · Pro-Cut Pad Volume',
    images: [{ url: SITE_IMAGES.products.football, public_id: 'seed/sport-football' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'Glacier Force Pro Ice Hockey Sweater',
    category: 'Ice Hockey',
    description:
      'Oversized cut-and-sew ice hockey sweater featuring a reinforced lace-up collar, double-layer elbows, breathable mesh gussets, and custom embroidered cresting options.',
    fabricSpecs:
      '240 GSM Air-Knit Polyester · Double-Reinforced Elbows · Optional Fight Strap · Full Pad Fit',
    images: [{ url: SITE_IMAGES.sports.iceHockey, public_id: 'seed/sport-hockey' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'IronClad Scrum Rugby Match Shirt',
    category: 'Rugby',
    description:
      'Built to withstand intense tackles and scrums with reinforced flatlock seams, silicone chest grip accents, and a low-profile mandarin collar designed for elite club squads.',
    fabricSpecs:
      '270 GSM Tear-Resistant Ripstop Poly-Elastane · Silicone Tack Print · Flatlock Reinforced Seams',
    images: [{ url: SITE_IMAGES.sports.rugby, public_id: 'seed/sport-rugby' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'Diamond Elite Full-Button Jersey',
    category: 'Baseball',
    description:
      'Classic diamond silhouette enhanced with modern moisture control. Available with embroidered script lettering, contrast piping, and matching reinforced sliding pants.',
    fabricSpecs:
      '220 GSM Double-Knit Stretch Polyester · Stain-Release Finish · Braid Trim Options',
    images: [{ url: SITE_IMAGES.sports.baseball, public_id: 'seed/sport-baseball' }],
    featured: false,
    isSeed: true,
  },
  {
    title: 'NetStrike Aero Volleyball Kit',
    category: 'Volleyball',
    description:
      'Featherlight court uniform with ergonomic raglan sleeves for unrestricted overhead spikes and dives. Ultra-soft quick-dry knit keeps athletes cool through five-set matches.',
    fabricSpecs:
      '155 GSM Micro-Honeycomb Dry-Fit · Chafe-Free Raglan Seams · High-Stretch Spandex Blend',
    images: [{ url: SITE_IMAGES.sports.volleyball, public_id: 'seed/sport-volleyball' }],
    featured: false,
    isSeed: true,
  },
  {
    title: 'Apex Heavyweight Tech Fleece Hoodie',
    category: 'Hoodies',
    description:
      'Structured pre-game pullover hoodie crafted from brushed cotton-poly tech fleece with a sculpted three-panel hood, zip stash pocket, and high-density embroidered team chest logo.',
    fabricSpecs:
      '340 GSM Brushed Cotton/Poly Fleece · Anti-Pill Finish · Heavy-Duty Ribbed Cuffs & Hem',
    images: [{ url: SITE_IMAGES.gear.hoodie, public_id: 'seed/gear-hoodies' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'Velocity Woven Squad Tracksuit',
    category: 'Tracksuit',
    description:
      'Full-zip stand-collar jacket and tapered jogger set with ankle zips for fast transitions over cleats. Custom cut-and-sew accent panels unite your entire traveling roster.',
    fabricSpecs:
      '230 GSM 4-Way Stretch Tricot/Woven · Concealed Zip Pockets · Ankle Zippers · Mesh Lining',
    images: [{ url: SITE_IMAGES.gear.tracksuit, public_id: 'seed/gear-tracksuit' }],
    featured: true,
    isSeed: true,
  },
  {
    title: 'StormShield Coach Sideline Jacket',
    category: 'Jackets',
    description:
      'Weather-sealed softshell and wind-resistant coach jacket built with taped seams, storm-flap zip closure, and customizable club branding across chest and upper back.',
    fabricSpecs:
      'DWR Water-Repellent Ripstop Shell · Micro-Fleece Lining · Adjustable Storm Hood · YKK Zippers',
    images: [{ url: SITE_IMAGES.gear.jacket, public_id: 'seed/gear-jackets' }],
    featured: false,
    isSeed: true,
  },
  {
    title: 'ProHaul Ventilated Team Duffel Bag',
    category: 'Bags',
    description:
      'Spacious 65L squad gear duffel featuring a separate ventilated cleat tunnel, abrasion-resistant coated base, padded detachable shoulder strap, and player-number embroidery panel.',
    fabricSpecs:
      '900D Coated Ballistic Polyester · Water-Resistant Base · Metal Hardware · 65L Capacity',
    images: [{ url: SITE_IMAGES.gear.bag, public_id: 'seed/gear-bags' }],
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
    description: doc.description || '',
    fabricSpecs: doc.fabricSpecs || '',
    images: Array.isArray(doc.images)
      ? doc.images.map((img) => ({
          url: LEGACY_SEED_IMAGE_URLS[img.public_id] || img.url,
          public_id: img.public_id || '',
        }))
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
