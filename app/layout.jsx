import { Inter, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/components/AppProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import SizeChartModal from '@/components/SizeChartModal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { COMPANY_INFO, SITE_IMAGES } from '@/lib/constants';

const SITE_ORIGIN = new URL(COMPANY_INFO.siteUrl).origin;

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: 'Fitera Sports | Custom Teamwear, Jerseys & Sports Uniforms',
  description:
    'Design custom team jerseys, sports uniforms, tracksuits and training apparel for soccer, basketball, volleyball and more. Made for clubs and teams worldwide.',
  keywords: [
    'custom teamwear',
    'custom sports uniforms',
    'custom team jerseys',
    'custom sportswear manufacturer',
    'soccer kits',
    'custom basketball uniforms',
    'custom volleyball jerseys',
    'American football team uniforms',
    'custom ice hockey jerseys',
    'custom rugby teamwear',
    'custom team tracksuits',
    'Fitera Sports',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: COMPANY_INFO.name,
    title: 'Fitera Sports | Custom Teamwear, Jerseys & Sports Uniforms',
    description:
      'Design custom team jerseys, sports uniforms, tracksuits and training apparel for clubs and teams worldwide.',
    images: [
      {
        url: SITE_IMAGES.homeBanners.jerseys,
        width: 1344,
        height: 756,
        alt: 'Custom Fitera team jerseys with coordinated team colors',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fitera Sports | Custom Teamwear, Jerseys & Sports Uniforms',
    description:
      'Design custom team jerseys, sports uniforms, tracksuits and training apparel for clubs and teams worldwide.',
    images: [SITE_IMAGES.homeBanners.jerseys],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY_INFO.name,
  url: SITE_ORIGIN,
  logo: SITE_IMAGES.logo,
  description:
    'Fitera Sports designs custom teamwear, sports jerseys, uniforms and training apparel for clubs and teams.',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: COMPANY_INFO.name,
  url: SITE_ORIGIN,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_ORIGIN}/products?search={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${barlowCondensed.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#0D0D0F] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c'),
          }}
        />
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <QuoteModal />
          <SizeChartModal />
          <WhatsAppButton />
        </AppProvider>
      </body>
    </html>
  );
}
