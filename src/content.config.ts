import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const DOC_CATEGORIES = [
  {
    id: 'buying-guide',
    code: '01',
    title: '2027 新手避坑与选购总纲',
    shortTitle: '选购总纲',
    href: '/docs/buying-guide/2027-airport-selection-guide',
    description: '从线路原理、计费陷阱到预算分层，建立长期稳定的节点选购标准。',
  },
  {
    id: 'desktop-clients',
    code: '02',
    title: '桌面端教程（Clash Verge Rev / v2rayN / Stash / sing-box）',
    shortTitle: '桌面端教程',
    href: '/docs/desktop-clients/clash-verge-rev-setup',
    description: 'Windows 与 macOS 主流代理内核安装、TUN 模式、分流规则与覆写实战。',
  },
  {
    id: 'mobile-clients',
    code: '03',
    title: '移动端教程（Shadowrocket 小火箭 / Quantumult X / Loon）',
    shortTitle: '移动端教程',
    href: '/docs/mobile-clients/shadowrocket-quickstart',
    description: 'iOS 与 Android 移动客户端订阅导入、按需连接、省电策略与模块配置。',
  },
  {
    id: 'protocols-lines',
    code: '04',
    title: '专线架构与协议深度解析（IEPL / IPLC / VLESS / Trojan）',
    shortTitle: '协议与专线',
    href: '/docs/protocols-lines/iepl-vs-iplc-vs-transit',
    description: '拆解跨境专线入口、过墙协议特征、晚高峰 QoS 机制与延迟优化。',
  },
  {
    id: 'troubleshooting',
    code: '05',
    title: '订阅报错与晚高峰排障手册',
    shortTitle: '排障手册',
    href: '/docs/troubleshooting/subscription-fetch-failed',
    description: '覆盖 TLS 握手失败、DNS 污染、订阅拉取超时、断流与高丢包排查。',
  },
  {
    id: 'ai-streaming',
    code: '06',
    title: 'ChatGPT / Claude 与流媒体解锁专篇',
    shortTitle: 'AI 与流媒体',
    href: '/docs/ai-streaming/claude-chatgpt-clean-ip-guide',
    description: '解决 OpenAI 降智、Claude 封号风控、Netflix/Disney+ 原生解锁与家宽分流。',
  },
  {
    id: 'provider-reviews',
    code: '07',
    title: '2027 实测品牌深度评测（15 家全收录）',
    shortTitle: '品牌评测',
    href: '/docs/provider-reviews/shenxing-jiasu',
    description: '15 家实测专线服务商独立深度评测：架构拆解、晚高峰表现、客户端适配与选型建议。',
  },
] as const;

export type DocCategoryId = (typeof DOC_CATEGORIES)[number]['id'];

const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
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
      'provider-reviews',
    ]),
    order: z.number().int().default(99),
    updatedAt: z.string(), // e.g. '2026-12-08'
    readingTime: z.string().optional(), // e.g. '6 分钟'
    clients: z.array(z.string()).default([]), // e.g. ['Clash Verge Rev', 'Shadowrocket']
    recommendedSlugs: z.array(z.string()).length(3).optional(), // 右侧栏同款 Top 3 方案 slug
    schemaType: z.enum(['TechArticle', 'HowTo', 'FAQPage']).default('TechArticle'),
    keywords: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { docs };
