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
  return {
    title: `${product.title} — Fitera Sports`,
    description: product.description || `Custom ${product.category} teamwear by Fitera Sports.`,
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
