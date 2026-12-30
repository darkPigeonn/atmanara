import { getCmsSitemap } from '../lib/cms';

const SITE_URL = 'https://atmanara.id';

export default async function sitemap() {
  const staticPages = [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  const cmsSitemap = await getCmsSitemap();
  const cmsUrls = Array.isArray(cmsSitemap?.urls) ? cmsSitemap.urls : [];

  const blogEntries = cmsUrls
    .filter((entry) => entry && typeof entry.slug === 'string' && entry.slug.trim().length > 0)
    .map((entry) => {
      const rawDate = entry.updatedAt || entry.publishedAt;
      const parsedDate = rawDate ? new Date(rawDate) : new Date();
      const lastModified = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

      return {
        url: `${SITE_URL}/blog/${encodeURIComponent(entry.slug.trim())}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.8,
      };
    });

  return [...staticPages, ...blogEntries];
}
