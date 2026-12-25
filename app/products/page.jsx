import { Suspense } from 'react';
import CatalogClient from '@/components/CatalogClient';
import { ProductCardSkeleton } from '@/components/MotionWrappers';
import { getProducts } from '@/lib/products';
import { SITE_IMAGES } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Custom Team Jerseys & Sports Uniforms | Fitera Sports Catalog',
  description:
    'Shop custom team jerseys, sports uniforms, hoodies, jackets and tracksuits. Explore made-to-order soccer, basketball, volleyball, baseball and more teamwear.',
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    type: 'website',
    siteName: 'Fitera Sports',
    title: 'Custom Team Jerseys & Sports Uniforms | Fitera Sports Catalog',
    description:
      'Explore made-to-order jerseys, sports uniforms and teamwear for clubs across 11 sports and gear categories.',
    url: '/products',
    images: [
      {
        url: SITE_IMAGES.homeBanners.jerseys,
        width: 1344,
        height: 756,
        alt: 'Custom Fitera team jerseys and sportswear collection',
      },
    ],
  },
};

function CatalogFallback() {
  return (
    <div className="min-h-screen bg-[#F4F4F5] pt-36 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <Suspense fallback={<CatalogFallback />}>
      <CatalogClient initialProducts={products} />
    </Suspense>
  );
}
