export const SITE_IMAGES = {
  logo: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798212236/fitera-site/fitera-sports-logo.png',
  hero: 'https://res.cloudinary.com/jwpxavsw/image/upload/v1798280074/hero.png',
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
  infoEmail: 'info@fiterasport.com',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923127873124').replace(/\D/g, ''),
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || '+92 312 7873124',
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

export function buildWhatsAppUrl(message) {
  const defaultMsg = `Hi ${COMPANY_INFO.name}! I'm interested in your custom teamwear and sportswear catalog. Could you help me with customization options and turnaround times?`;
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
}
