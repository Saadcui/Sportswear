import { COMPANY_INFO } from '@/lib/constants';

export default function robots() {
  const siteUrl = COMPANY_INFO.siteUrl.replace(/\/+$/, '');

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
