import { notFound } from 'next/navigation';
import ProductDetailClient from '@/components/ProductDetailClient';
import { getProductById, getProducts } from '@/lib/products';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) {
    return { title: 'Product Not Found — Fitera Sports' };
  }
  const description =
    product.description ||
    `Custom ${product.category} teamwear and sports uniforms by Fitera Sports.`;
  const image = product.images?.[0]?.url;
  const title = `${product.title} | Fitera Sports`;

  return {
    title,
    description,
    keywords: [
      `custom ${product.category.toLowerCase()} uniforms`,
      `${product.category.toLowerCase()} teamwear`,
      product.title,
      'Fitera Sports',
    ],
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      type: 'website',
      siteName: 'Fitera Sports',
      title,
      description,
      url: `/products/${product.id}`,
      images: image
        ? [{ url: image, alt: `${product.title} custom ${product.category} teamwear` }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const allProducts = await getProducts();
  const sameCategory = allProducts.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = allProducts.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  const relatedProducts = [...sameCategory, ...others].slice(0, 4);

  return (
    <ProductDetailClient product={product} relatedProducts={relatedProducts} />
  );
}
