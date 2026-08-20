import { MetadataRoute } from 'next';
import { seoConfig } from '@/data/portfolioData';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${seoConfig.domain}/sitemap.xml`,
  };
}
