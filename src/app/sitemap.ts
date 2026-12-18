import type { MetadataRoute } from 'next';
import { machineryCategories, services } from '@/lib/catalog';
import { getPublicSettings, getPublishedCases, getPublishedProducts, mergeCategories } from '@/lib/public-data';
import { absoluteUrl, SITE_CONTENT_UPDATED } from '@/lib/seo';
import { guides } from '@/lib/guides';

// Rebuilt at most hourly so new products and projects from the admin appear without a deploy.
export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const contentDate = new Date(SITE_CONTENT_UPDATED);
  const page = (path: string, priority: number, changeFrequency: Entry['changeFrequency'] = 'monthly', lastModified: Date = contentDate): Entry => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });

  const [settings, products, cases] = await Promise.all([
    getPublicSettings(),
    getPublishedProducts({}, 500),
    getPublishedCases(200),
  ]);

  const categorySlugs = new Set([...machineryCategories.map((c) => c.slug), ...mergeCategories(settings).map((c) => c.slug)]);

  const dated = (v: unknown) => {
    const d = v ? new Date(v as string) : null;
    return d && !Number.isNaN(d.getTime()) ? d : now;
  };

  return [
    page('/', 1, 'weekly'),
    page('/equipment', 0.9, 'weekly'),
    ...[...categorySlugs].map((slug) => page(`/equipment/${slug}`, 0.9, 'weekly')),
    ...services.map((s) => page(`/${s.slug}`, 0.7)),
    page('/about', 0.6),
    page('/contact', 0.8),
    ...(products.length ? [page('/products', 0.6, 'weekly')] : []),
    ...products.filter((p) => p.slug).map((p) => page(`/products/${p.slug}`, 0.7, 'monthly', dated(p.updatedAt))),
    page('/guides', 0.7, 'weekly'),
    ...guides.map((g) => page(`/guides/${g.slug}`, 0.7, 'monthly', new Date(g.updated))),
    page('/cases', 0.6, 'weekly'),
    ...cases.filter((c) => c.slug).map((c) => page(`/cases/${c.slug}`, 0.6, 'monthly', dated(c.updatedAt || c.publishedAt))),
    ...settings.policyPages.filter((p) => p.slug && !['privacy-policy', 'terms'].includes(p.slug)).map((p) => page(`/${p.slug}`, 0.2, 'yearly')),
    page('/privacy-policy', 0.2, 'yearly'),
    page('/terms', 0.2, 'yearly'),
  ];
}
