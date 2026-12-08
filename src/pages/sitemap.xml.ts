import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.origin ?? 'https://docs.example.com').replace(/\/$/, '');
  const docs = await getCollection('docs', ({ data }) => !data.draft);

  const urls = [
    { loc: `${origin}/`, lastmod: '2026-12-08', changefreq: 'daily', priority: '1.0' },
    { loc: `${origin}/about`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.7' },
    ...docs.map((doc) => ({
      loc: `${origin}/docs/${doc.id}`,
      lastmod: doc.data.updatedAt,
      changefreq: 'weekly',
      priority: doc.data.category === 'provider-reviews' ? '0.9' : '0.8',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
