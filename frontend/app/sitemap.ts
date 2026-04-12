import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://rastthack.me';

  return ['/', '/about', '/projects', '/blog', '/contact'].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.8,
    lastModified: new Date(),
  }));
}
