import { Inter, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/components/AppProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import SizeChartModal from '@/components/SizeChartModal';
import WhatsAppButton from '@/components/WhatsAppButton';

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
  title: 'Fitera Sports — Custom Teamwear, Sportswear & Athletic Gear',
  description:
    'Production-grade custom sublimated teamwear, jerseys, hoodies, tracksuits, jackets, and team bags for Volleyball, Basketball, Baseball, American Football, Rugby, Ice Hockey, and Soccer.',
  keywords: [
    'custom sportswear',
    'teamwear',
    'sublimated jerseys',
    'soccer kits',
    'basketball uniforms',
    'american football jerseys',
    'ice hockey sweaters',
    'rugby shirts',
    'custom tracksuits',
    'Fitera Sports',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${barlowCondensed.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#0D0D0F] antialiased">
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
