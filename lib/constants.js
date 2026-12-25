export const SITE_IMAGES = {
  logo: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212236/fitera-site/fitera-sports-logo.png',
  hero: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212233/fitera-site/home-hero-athlete.jpg',
  homeBanners: {
    jerseys: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212228/fitera-site/home-banner-team-jerseys.jpg',
    training: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212229/fitera-site/home-banner-team-training.jpg',
    tracksuits: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212230/fitera-site/home-banner-team-tracksuits.jpg',
  },
  sports: {
    americanFootball: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212220/fitera-site/category-american-football.jpg',
    baseball: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212221/fitera-site/category-baseball.jpg',
    basketball: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212222/fitera-site/category-basketball.jpg',
    iceHockey: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212223/fitera-site/category-ice-hockey.jpg',
    rugby: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212224/fitera-site/category-rugby.jpg',
    soccer: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212225/fitera-site/category-soccer.jpg',
    volleyball: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212226/fitera-site/category-volleyball.jpg',
  },
  gear: {
    bag: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212227/fitera-site/gear-team-bag.jpg',
    hoodie: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212234/fitera-site/gear-team-hoodies.jpg',
    jacket: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212232/fitera-site/gear-custom-jackets.jpg',
    tracksuit: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212232/fitera-site/gear-custom-tracksuits.jpg',
  },
  customOrders: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212231/fitera-site/custom-team-orders-banner.jpg',
  products: {
    basketball: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212236/fitera-site/product-basketball-uniform.jpg',
    football: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212237/fitera-site/product-football-jersey.jpg',
    soccer: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212238/fitera-site/product-soccer-kit.jpg',
  },
};

const DEFAULT_SITE_URL = 'https://sportswear-pi.vercel.app';

export const COMPANY_INFO = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME || 'Fitera Sports',
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'Fiterasports@gmail.com',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923478404835').replace(/\D/g, ''),
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || '+92 347 8404835',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL,
};

export const TEAM_SPORTS = [
  {
    name: 'Volleyball',
    slug: 'Volleyball',
    group: 'Team Sports',
    tagline: 'Lightweight sleeveless & short-sleeve kits built for explosive court movement.',
    image: SITE_IMAGES.sports.volleyball,
    fitProfile: 'Athletic Regular',
    moq: '10 Sets',
  },
  {
    name: 'Basketball',
    slug: 'Basketball',
    group: 'Team Sports',
    tagline: 'Breathable mesh jerseys and split-hem shorts with sublimated team graphics.',
    image: SITE_IMAGES.sports.basketball,
    fitProfile: 'Athletic Relaxed',
    moq: '10 Sets',
  },
  {
    name: 'Baseball',
    slug: 'Baseball',
    group: 'Team Sports',
    tagline: 'Button-up & two-button diamond jerseys with reinforced double-knit pants.',
    image: SITE_IMAGES.sports.baseball,
    fitProfile: 'Athletic Regular',
    moq: '12 Sets',
  },
  {
    name: 'American Football',
    slug: 'American Football',
    group: 'Team Sports',
    tagline: 'Heavy-duty tackle-twill & sublimated jerseys engineered to fit over shoulder pads.',
    image: SITE_IMAGES.sports.americanFootball,
    fitProfile: 'Padded / Pro-Cut',
    moq: '12 Sets',
  },
  {
    name: 'Rugby',
    slug: 'Rugby',
    group: 'Team Sports',
    tagline: 'Tear-resistant reinforced collar jerseys built to endure scrums and impact.',
    image: SITE_IMAGES.sports.rugby,
    fitProfile: 'Pro-Cut / Padded Compatible',
    moq: '12 Sets',
  },
  {
    name: 'Ice Hockey',
    slug: 'Ice Hockey',
    group: 'Team Sports',
    tagline: 'Full-volume cut-and-sew sweaters with lace-up collars and durable fight straps.',
    image: SITE_IMAGES.sports.iceHockey,
    fitProfile: 'Padded / Oversized',
    moq: '10 Sets',
  },
  {
    name: 'Soccer',
    slug: 'Soccer',
    group: 'Team Sports',
    tagline: 'Featherlight moisture-wicking slim-fit match kits with crisp laser-cut vents.',
    image: SITE_IMAGES.sports.soccer,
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
    image: SITE_IMAGES.gear.hoodie,
    fitProfile: 'Athletic Regular',
    moq: '10 Units',
  },
  {
    name: 'Bags',
    slug: 'Bags',
    group: 'Apparel & Gear',
    tagline: 'Water-resistant team duffels, cleat backpacks, and travel gear bags.',
    image: SITE_IMAGES.gear.bag,
    fitProfile: 'One Size',
    moq: '10 Units',
  },
  {
    name: 'Jackets',
    slug: 'Jackets',
    group: 'Apparel & Gear',
    tagline: 'All-weather windbreakers, coach shells, and insulated sideline parkas.',
    image: SITE_IMAGES.gear.jacket,
    fitProfile: 'Athletic Regular',
    moq: '10 Units',
  },
  {
    name: 'Tracksuit',
    slug: 'Tracksuit',
    group: 'Apparel & Gear',
    tagline: 'Tapered stretch-woven travel tracksuits built for unified squad arrivals.',
    image: SITE_IMAGES.gear.tracksuit,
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

export function buildWhatsAppUrl(message) {
  const defaultMsg = `Hi ${COMPANY_INFO.name}! I'm interested in your custom teamwear and sportswear catalog. Could you help me with customization options and turnaround times?`;
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
}
