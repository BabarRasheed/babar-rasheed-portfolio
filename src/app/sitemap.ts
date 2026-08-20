import { MetadataRoute } from 'next';
import { projectsData, insightsData, seoConfig } from '@/data/portfolioData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = seoConfig.domain;

  // Static routes
  const routes = [
    '',
    '/about',
    '/experience',
    '/services',
    '/projects',
    '/govcon',
    '/insights',
    '/resume',
    '/contact',
    '/privacy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Dynamic project case-studies
  const projectRoutes = projectsData.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Dynamic technical insights articles
  const insightRoutes = insightsData
    .filter((article) => !article.isDraft)
    .map((article) => ({
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

  return [...routes, ...projectRoutes, ...insightRoutes];
}
