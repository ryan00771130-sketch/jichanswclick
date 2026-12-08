export type CategoryId =
  | 'buying-guide'
  | 'desktop-clients'
  | 'mobile-clients'
  | 'protocols-lines'
  | 'troubleshooting'
  | 'ai-streaming'
  | 'provider-reviews';

export interface DocsCategory {
  id: CategoryId;
  order: number;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  defaultOpen?: boolean;
}

export const DOCS_CATEGORIES: DocsCategory[] = [
  {
    id: 'buying-guide',
    order: 1,
    code: '01',
    title: '2027 新手避坑与选购总纲',
    shortTitle: '选购总纲',
    description: '机场防跑路筛选标准、计费模式拆解与不同预算实测推荐。',
    defaultOpen: true,
  },
  {
    id: 'desktop-clients',
    order: 2,
    code: '02',
    title: '桌面端教程（Clash Verge Rev / v2rayN / Stash / sing-box）',
    shortTitle: '桌面端教程',
    description: 'Windows 与 macOS 主流代理内核安装、订阅导入与分流规则配置。',
    defaultOpen: true,
  },
  {
    id: 'mobile-clients',
    order: 3,
    code: '03',
    title: '移动端教程（Shadowrocket 小火箭 / Quantumult X / Loon）',
    shortTitle: '移动端教程',
    description: 'iOS 与 Android 代理客户端配置、外区 Apple ID 准备与省电策略。',
    defaultOpen: false,
  },
  {
    id: 'protocols-lines',
    order: 4,
    code: '04',
    title: '专线架构与协议深度解析（IEPL / IPLC / VLESS / Trojan）',
    shortTitle: '协议与专线',
    description: '深入理解跨境专线架构、传输层抗封锁协议与晚高峰 QoS 机制。',
    defaultOpen: false,
  },
  {
    id: 'troubleshooting',
    order: 5,
    code: '05',
    title: '订阅报错与晚高峰排障手册',
    shortTitle: '排障手册',
    description: '高频报错代码速查、TLS 握手超时、TUN 网卡冲突与 DNS 污染修复。',
    defaultOpen: false,
  },
  {
    id: 'ai-streaming',
    order: 6,
    code: '06',
    title: 'ChatGPT / Claude 与流媒体解锁专篇',
    shortTitle: 'AI 与流媒体',
    description: '解决 Claude 封号降智、ChatGPT 403 拦截与 Netflix / Disney+ 地域锁。',
    defaultOpen: false,
  },
  {
    id: 'provider-reviews',
    order: 7,
    code: '07',
    title: '2027 实测品牌深度评测（15 家全收录）',
    shortTitle: '品牌评测',
    description: '15 家实测专线服务商独立深度评测：架构拆解、晚高峰表现、客户端适配与选型建议。',
    defaultOpen: false,
  },
];

export const CATEGORY_MAP: Record<CategoryId, DocsCategory> = DOCS_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategoryId, DocsCategory>
);
