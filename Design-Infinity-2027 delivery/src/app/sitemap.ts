import type { MetadataRoute } from 'next';
import { POSTS } from '@/data/posts';
import { PROJECTS } from '@/data/projects';

const BASE = 'https://designinfinity.co.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/work`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/services`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/journal`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/careers`, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url: `${BASE}/work/${p.slug}`,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const postRoutes: MetadataRoute.Sitemap = POSTS.map((post) => ({
    url: `${BASE}/journal/${post.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
