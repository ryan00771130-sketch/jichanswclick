import { defineCollection, z } from 'astro:content';

const docs = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'buying-guide',
      'desktop-clients',
      'mobile-clients',
      'protocols-lines',
      'troubleshooting',
      'ai-streaming',
    ]),
    order: z.number().int().default(99),
    /** 最后实测校准日期，如 "2027-01-15" */
    updatedAt: z.string(),
    /** 预计阅读时间（分钟） */
    readingTime: z.number().int().default(6),
    /** 适用客户端/平台标签 */
    clients: z.array(z.string()).default([]),
    /** 右侧栏与文内推荐的服务商 slug 列表（严格从 providers.ts 动态读取） */
    recommendedSlugs: z.array(z.string()).default(['huanqiuti', 'dalaoyun', 'yunjie']),
    /** 页面结构化 Schema 类型 */
    schemaType: z.enum(['TechArticle', 'HowTo', 'FAQPage']).default('TechArticle'),
    /** 可选 FAQ 列表，用于自动注入 FAQPage JSON-LD */
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(),
    /** 是否为首页各板块优先展示的核心长尾文章 */
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { docs };
