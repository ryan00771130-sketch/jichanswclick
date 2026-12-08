import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { DOC_CATEGORIES } from '../content.config';
import { PROVIDERS } from '../data/providers';

export const GET: APIRoute = async () => {
  const allDocs = await getCollection('docs', ({ data }) => !data.draft);
  const catMap = new Map<string, string>(DOC_CATEGORIES.map((c) => [c.id, c.shortTitle]));

  const payload = {
    docs: allDocs.map((doc) => ({
      title: doc.data.title,
      description: doc.data.description,
      href: `/docs/${doc.id}`,
      category: doc.data.category,
      categoryTitle: catMap.get(doc.data.category) ?? doc.data.category,
      keywords: doc.data.keywords,
      clients: doc.data.clients,
    })),
    providers: PROVIDERS.map((p) => ({
      slug: p.slug,
      name: p.name,
      lineType: p.lineType,
      protocols: p.protocols,
      monthlyPrice: p.entryPlan.monthlyPrice,
      peakLatencyMs: p.peakLatencyMs,
      couponCode: p.couponCode,
      url: `/go/${p.slug}`,
    })),
  };

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
