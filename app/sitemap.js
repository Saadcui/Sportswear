import { COMPANY_INFO } from '@/lib/constants';
import { getProducts } from '@/lib/products';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const siteUrl = COMPANY_INFO.siteUrl.replace(/\/+$/, '');
  const now = new Date();
  const products = await getProducts();

  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/products`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...products.map((product) => ({
      url: `${siteUrl}/products/${product.id}`,
      lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
      changeFrequency: 'weekly',
      priority: 0.7,
    })),
  ];
}
