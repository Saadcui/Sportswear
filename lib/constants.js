export const COMPANY_INFO = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME || 'Fitera Sports',
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'Fiterasports@gmail.com',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923478404835').replace(/\D/g, ''),
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || '+92 347 8404835',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
};

export const TEAM_SPORTS = [
  {
    name: 'Volleyball',
    slug: 'Volleyball',
    group: 'Team Sports',
    tagline: 'Lightweight sleeveless & short-sleeve kits built for explosive court movement.',
    image: '/images/sport-basketball.jpg',
    fitProfile: 'Athletic Regular',
    moq: '10 Sets',
  },
  {
    name: 'Basketball',
    slug: 'Basketball',
    group: 'Team Sports',
    tagline: 'Breathable mesh jerseys and split-hem shorts with sublimated team graphics.',
    image: '/images/sport-basketball.jpg',
    fitProfile: 'Athletic Relaxed',
    moq: '10 Sets',
  },
  {
    name: 'Baseball',
    slug: 'Baseball',
    group: 'Team Sports',
    tagline: 'Button-up & two-button diamond jerseys with reinforced double-knit pants.',
    image: '/images/custom-orders-banner.jpg',
    fitProfile: 'Athletic Regular',
    moq: '12 Sets',
  },
  {
    name: 'American Football',
    slug: 'American Football',
    group: 'Team Sports',
    tagline: 'Heavy-duty tackle-twill & sublimated jerseys engineered to fit over shoulder pads.',
    image: '/images/sport-football.jpg',
    fitProfile: 'Padded / Pro-Cut',
    moq: '12 Sets',
  },
  {
    name: 'Rugby',
    slug: 'Rugby',
    group: 'Team Sports',
    tagline: 'Tear-resistant reinforced collar jerseys built to endure scrums and impact.',
    image: '/images/hero-athlete.jpg',
    fitProfile: 'Pro-Cut / Padded Compatible',
    moq: '12 Sets',
  },
  {
    name: 'Ice Hockey',
    slug: 'Ice Hockey',
    group: 'Team Sports',
    tagline: 'Full-volume cut-and-sew sweaters with lace-up collars and durable fight straps.',
    image: '/images/sport-football.jpg',
    fitProfile: 'Padded / Oversized',
    moq: '10 Sets',
  },
  {
    name: 'Soccer',
    slug: 'Soccer',
    group: 'Team Sports',
    tagline: 'Featherlight moisture-wicking slim-fit match kits with crisp laser-cut vents.',
    image: '/images/sport-soccer.jpg',
    fitProfile: 'Slim Performance',
    moq: '10 Sets',
  },
];

export const APPAREL_AND_GEAR = [
  {
    name: 'Hoodies',
    slug: 'Hoodies',
    group: 'Apparel & Gear',
    tagline: 'Heavyweight fleece & tech-scuba warm-up hoodies for pre-game focus.',
    image: '/images/gear-jackets.jpg',
    fitProfile: 'Athletic Regular',
    moq: '10 Units',
  },
  {
    name: 'Bags',
    slug: 'Bags',
    group: 'Apparel & Gear',
    tagline: 'Water-resistant team duffels, cleat backpacks, and travel gear bags.',
    image: '/images/custom-orders-banner.jpg',
    fitProfile: 'One Size',
    moq: '10 Units',
  },
  {
    name: 'Jackets',
    slug: 'Jackets',
    group: 'Apparel & Gear',
    tagline: 'All-weather windbreakers, coach shells, and insulated sideline parkas.',
    image: '/images/gear-jackets.jpg',
    fitProfile: 'Athletic Regular',
    moq: '10 Units',
  },
  {
    name: 'Tracksuit',
    slug: 'Tracksuit',
    group: 'Apparel & Gear',
    tagline: 'Tapered stretch-woven travel tracksuits built for unified squad arrivals.',
    image: '/images/gear-tracksuit.jpg',
    fitProfile: 'Slim Athletic',
    moq: '10 Sets',
  },
];

// Mega-menu display order matches prompt specification
export const APPAREL_MEGA_MENU = ['Hoodies', 'Tracksuit', 'Jackets', 'Bags'].map((name) =>
  APPAREL_AND_GEAR.find((item) => item.name === name)
);

export const ALL_CATEGORIES = [...TEAM_SPORTS, ...APPAREL_AND_GEAR];

export const CATEGORY_NAMES = ALL_CATEGORIES.map((c) => c.name);

export const AVAILABLE_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', 'One Size'];

export const DEFAULT_COLOR_SWATCHES = [
  { name: 'Jet Black', hex: '#0D0D0F' },
  { name: 'Athletic Red', hex: '#E63946' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Slate Grey', hex: '#64748B' },
  { name: 'Navy Blue', hex: '#1E3A8A' },
  { name: 'Royal Blue', hex: '#2563EB' },
  { name: 'Forest Green', hex: '#166534' },
  { name: 'Gold', hex: '#EAB308' },
  { name: 'Crimson', hex: '#991B1B' },
  { name: 'Orange', hex: '#EA580C' },
];

export const SIZE_CHART_PROFILES = {
  slim: {
    id: 'slim',
    label: 'Slim Performance Fit',
    sports: 'Soccer, Compression & Tapered Tracksuit',
    note: 'Contoured athletic silhouette with minimal excess fabric to reduce drag. If you prefer a looser feel, size up by one.',
    rows: [
      { size: 'XS', chest: '33–35"', waist: '26–28"', length: '26.5"', shoulder: '16.5"' },
      { size: 'S', chest: '35–37"', waist: '28–30"', length: '27.5"', shoulder: '17.2"' },
      { size: 'M', chest: '38–40"', waist: '31–33"', length: '28.5"', shoulder: '18.0"' },
      { size: 'L', chest: '41–43"', waist: '34–36"', length: '29.5"', shoulder: '18.8"' },
      { size: 'XL', chest: '44–46"', waist: '37–39"', length: '30.5"', shoulder: '19.6"' },
      { size: '2XL', chest: '47–49"', waist: '40–42"', length: '31.5"', shoulder: '20.4"' },
      { size: '3XL', chest: '50–52"', waist: '43–45"', length: '32.2"', shoulder: '21.2"' },
    ],
  },
  regular: {
    id: 'regular',
    label: 'Athletic Regular Fit',
    sports: 'Basketball, Volleyball, Baseball, Hoodies & Jackets',
    note: 'Balanced range of motion through the chest and shoulders for high-tempo play and everyday team layering.',
    rows: [
      { size: 'XS', chest: '34–36"', waist: '27–29"', length: '27.5"', shoulder: '17.5"' },
      { size: 'S', chest: '37–39"', waist: '30–32"', length: '28.5"', shoulder: '18.2"' },
      { size: 'M', chest: '40–42"', waist: '33–35"', length: '29.5"', shoulder: '19.0"' },
      { size: 'L', chest: '43–45"', waist: '36–38"', length: '30.5"', shoulder: '19.8"' },
      { size: 'XL', chest: '46–48"', waist: '39–41"', length: '31.5"', shoulder: '20.6"' },
      { size: '2XL', chest: '49–52"', waist: '42–45"', length: '32.5"', shoulder: '21.5"' },
      { size: '3XL', chest: '53–56"', waist: '46–49"', length: '33.5"', shoulder: '22.4"' },
    ],
  },
  padded: {
    id: 'padded',
    label: 'Padded / Pro-Cut Fit',
    sports: 'American Football, Ice Hockey & Rugby',
    note: 'Engineered with expanded shoulder yokes, reinforced gussets, and extra chest/sleeve volume to layer cleanly over shoulder pads.',
    rows: [
      { size: 'S', chest: '42–44"', waist: '32–34"', length: '30.0"', shoulder: '20.5"' },
      { size: 'M', chest: '45–47"', waist: '35–37"', length: '31.0"', shoulder: '21.5"' },
      { size: 'L', chest: '48–50"', waist: '38–40"', length: '32.0"', shoulder: '22.5"' },
      { size: 'XL', chest: '51–54"', waist: '41–44"', length: '33.0"', shoulder: '23.8"' },
      { size: '2XL', chest: '55–58"', waist: '45–48"', length: '34.0"', shoulder: '25.0"' },
      { size: '3XL', chest: '59–62"', waist: '49–52"', length: '35.0"', shoulder: '26.2"' },
    ],
  },
};

export function getDefaultFitTabForCategory(category) {
  if (['American Football', 'Ice Hockey', 'Rugby'].includes(category)) return 'padded';
  if (['Soccer', 'Tracksuit'].includes(category)) return 'slim';
  return 'regular';
}

export function buildWhatsAppUrl(message) {
  const defaultMsg = `Hi ${COMPANY_INFO.name}! I'm interested in your custom teamwear and sportswear catalog. Could you help me with pricing and turnaround times?`;
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
}

export function formatPrice(price) {
  const num = Number(price);
  if (!Number.isFinite(num)) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
}
