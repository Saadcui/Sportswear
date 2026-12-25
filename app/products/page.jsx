import { Suspense } from 'react';
import CatalogClient from '@/components/CatalogClient';
import { ProductCardSkeleton } from '@/components/MotionWrappers';
import { getProducts } from '@/lib/products';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Catalog — Fitera Sports Custom Teamwear & Gear',
  description:
    'Browse customizable sportswear across Volleyball, Basketball, Baseball, American Football, Rugby, Ice Hockey, Soccer, Hoodies, Bags, Jackets, and Tracksuit.',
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
