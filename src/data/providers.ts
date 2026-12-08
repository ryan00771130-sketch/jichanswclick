export interface ProviderPlan {
  /** 套餐名称 */
  name: string;
  /** 月付价格（人民币） */
  monthlyPrice: number;
  /** 年付折合月均价（人民币） */
  yearlyMonthlyAvg: number;
  /** 每月流量配额描述，如 "100GB/月" */
  quota: string;
}

export interface Provider {
  /** 唯一标识，供 <PickCard slug="..." /> 与 <CompareSnippet slugs={[...]} /> 调用 */
  slug: string;
  /** 品牌名称 */
  name: string;
  /** 开业年份 */
  openedAt: string;
  /** iOS 识别码（如有） */
  iosCode?: string;
  /** 一句话定位 */
  tagline: string;
  /** 专线/线路架构类型 */
  lineType: string;
  /** 主力协议 */
  protocols: string[];
  /** 实测状态 */
  status: 'verified' | 'stable' | 'maintenance';
  /** 状态徽标文案 */
  statusLabel: string;
  /** 晚高峰实测延迟（ms） */
  peakLatencyMs: number;
  /** 晚高峰实测下行速率（Mbps） */
  peakSpeedMbps: number;
  /** 入门月付套餐信息（单点维护，全站同步） */
  entryPlan: ProviderPlan;
  /** 年付特惠小包摘要 */
  annualSpecial?: string;
  /** 专属优惠码（无优惠码时为 null） */
  couponCode: string | null;
  /** 优惠说明 */
  couponNote: string;
  /** 官网/推广直达链接 */
  url: string;
  /** 特色亮点标签 */
  highlights: string[];
  /** AI / 流媒体解锁能力 */
  unlocks: ('ChatGPT' | 'Claude' | 'Netflix' | 'Disney+' | 'TikTok')[];
  /** 适配客户端 */
  supportedClients: string[];
  /** 支付方式 */
  payments: string[];
  /** 最后实测校准日期 */
  lastVerified: string;
  /** 综合推荐排序权重（1–15） */
  rank: number;
}

export const PROVIDERS: Provider[] = [
  {
    slug: 'shenxing-jiasu',
    name: '神行加速',
    openedAt: '2025年9月',
    iosCode: 'sxjs',
    tagline: 'IEPL 专线 + VLESS，不限设备数，含 ¥96/年特惠与 100GB–555GB 一次性不限时流量包',
    lineType: 'IEPL 专线',
    protocols: ['VLESS'],
    status: 'verified',
    statusLabel: '实测可用 · 专线稳定',
    peakLatencyMs: 29,
    peakSpeedMbps: 780,
    entryPlan: { name: '神行·性价比包', monthlyPrice: 19.88, yearlyMonthlyAvg: 15.9, quota: '100GB/月' },
    annualSpecial: '¥96/年（60GB/月）',
    couponCode: 'sx0077',
    couponNote: '8折优惠券',
    url: 'https://wuhan01.shenxingaff.com/#/?code=WUQMrgI8',
    highlights: ['不限制设备数', '自研客户端+通用订阅', '100GB–555GB 不限时包'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'TikTok'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 1,
  },
  {
    slug: 'dalaoyun',
    name: '大佬云',
    openedAt: '2024年7月',
    iosCode: 'dly',
    tagline: 'IEPL 专线 + VLESS，支持 ¥96/年活动包及 200GB/500GB 不限时随心包',
    lineType: 'IEPL 专线',
    protocols: ['VLESS'],
    status: 'verified',
    statusLabel: '实测可用 · 专线稳定',
    peakLatencyMs: 31,
    peakSpeedMbps: 740,
    entryPlan: { name: '财云·福利版', monthlyPrice: 19.99, yearlyMonthlyAvg: 15.75, quota: '100GB/月' },
    annualSpecial: '¥96/年（60GB/月）',
    couponCode: 'dly88',
    couponNote: '8折券（限月付）',
    url: 'https://fugui0077.dalaoyunaff.com/#/?code=Wpfk4XD5',
    highlights: ['不限制设备数', '200GB/500GB 不限时随心包', '自研客户端+通用订阅'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'TikTok'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 2,
  },
  {
    slug: 'liulianyun',
    name: '榴莲云',
    openedAt: '2024年11月',
    iosCode: 'lly',
    tagline: 'IEPL 专线，含金枕小包年付特惠与 140GB–800GB 月付，另有 100GB/500GB 终身不限时包',
    lineType: 'IEPL 专线',
    protocols: ['主流通用订阅'],
    status: 'verified',
    statusLabel: '实测可用 · 专线稳定',
    peakLatencyMs: 33,
    peakSpeedMbps: 690,
    entryPlan: { name: '小榴莲', monthlyPrice: 24, yearlyMonthlyAvg: 19.17, quota: '140GB/月' },
    annualSpecial: '¥96/年（60GB/月）',
    couponCode: 'll88',
    couponNote: '8折优惠券',
    url: 'https://zyrrz.liulianyunaff.com/#/?code=Y6A1M1MN',
    highlights: ['不限制设备数', '100GB/500GB 终身不限时', '大流量最高 800GB/月'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 3,
  },
  {
    slug: 'shandianshu',
    name: '闪电鼠',
    openedAt: '2024年8月',
    iosCode: 'sds',
    tagline: 'IEPL 专线，提供 ¥96/年限时钜惠小包与 200GB/500GB 一次性不限时流量包',
    lineType: 'IEPL 专线',
    protocols: ['VLESS', 'Shadowsocks'],
    status: 'verified',
    statusLabel: '实测可用 · 专线稳定',
    peakLatencyMs: 32,
    peakSpeedMbps: 710,
    entryPlan: { name: '闪电鼠·性价版', monthlyPrice: 19.88, yearlyMonthlyAvg: 15.67, quota: '100GB/月' },
    annualSpecial: '¥96/年（60GB/月）',
    couponCode: 'sd88',
    couponNote: '8折券（仅限月付）',
    url: 'https://fugui0077.shandianshuaff.com/#/?code=KSByEAn9',
    highlights: ['不限制设备数', '200GB/500GB 专线独享包', '每 30 天重置'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 4,
  },
  {
    slug: 'huanqiuti',
    name: '环球梯',
    openedAt: '2025年1月',
    iosCode: 'hqt',
    tagline: 'IEPL 专线 + VLESS，覆盖学生年付至 1.2TB 极客版，另设 30GB 永久备用包',
    lineType: 'IEPL 专线',
    protocols: ['VLESS'],
    status: 'verified',
    statusLabel: '实测可用 · 专线稳定',
    peakLatencyMs: 30,
    peakSpeedMbps: 760,
    entryPlan: { name: '环球轻享', monthlyPrice: 19, yearlyMonthlyAvg: 15.67, quota: '110GB/月' },
    annualSpecial: '¥96/年（60GB/月）',
    couponCode: 'HQ66',
    couponNote: '8折优惠券',
    url: 'https://fugui0077.huanqiutiaff.com/#/?code=rJyQn4xG',
    highlights: ['不限制设备数', '30GB 永久备用包', '最高 1.2TB/月极客版'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'TikTok'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 5,
  },
  {
    slug: 'yunjiexian',
    name: '云界线',
    openedAt: '2024年4月',
    iosCode: 'yjx',
    tagline: 'IEPL 专线 + VLESS，提供 ¥96/年特惠与 50GB–500GB 四档一次性不限时流量包',
    lineType: 'IEPL 专线',
    protocols: ['VLESS'],
    status: 'verified',
    statusLabel: '实测可用 · 专线稳定',
    peakLatencyMs: 31,
    peakSpeedMbps: 730,
    entryPlan: { name: '云界线·性价包', monthlyPrice: 19.88, yearlyMonthlyAvg: 17.67, quota: '100GB/月' },
    annualSpecial: '¥96/年（60GB/月）',
    couponCode: 'yjx888',
    couponNote: '8折优惠券',
    url: 'https://fugui0077.yunjiexianaff.com/#/?code=FVkiFyAx',
    highlights: ['不限制设备数', '50G/100G/200G/500G 四档不限时', '自研客户端+通用订阅'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 6,
  },
  {
    slug: 'jilianyun',
    name: '极连云',
    openedAt: '2024年10月',
    tagline: '全 IPLC 专线接入，最高 2.5Gbps 速率，全节点 x1 倍率且原生解锁流媒体及 AI',
    lineType: '全 IPLC 专线',
    protocols: ['Trojan', 'Shadowsocks'],
    status: 'verified',
    statusLabel: '实测可用 · 全 IPLC',
    peakLatencyMs: 26,
    peakSpeedMbps: 950,
    entryPlan: { name: 'IPLC 标准版', monthlyPrice: 25, yearlyMonthlyAvg: 20, quota: '150GB/月' },
    couponCode: null,
    couponNote: '全节点 x1 倍率',
    url: 'https://haozevpn.jlyvipaff.com/#/?code=hoh0D6cM',
    highlights: ['最高 2.5Gbps 速率', '全节点 x1 倍率', '原生 IP 解锁 ChatGPT/TikTok'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'TikTok'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 7,
  },
  {
    slug: 'guangsuyun',
    name: '光速云',
    openedAt: '2025年3月',
    tagline: 'IEPL 企业级内网专线，含致敬斯诺克 147 永久 C 套餐（247GB 不限时），全节点 x1 倍率',
    lineType: 'IEPL 企业级内网专线',
    protocols: ['Trojan', 'Shadowsocks', 'VLESS'],
    status: 'verified',
    statusLabel: '实测可用 · 企业专线',
    peakLatencyMs: 28,
    peakSpeedMbps: 840,
    entryPlan: { name: '光速云·极速A版', monthlyPrice: 25, yearlyMonthlyAvg: 14.92, quota: '168GB/月' },
    annualSpecial: '¥99/年（69GB/月）',
    couponCode: null,
    couponNote: '全节点 x1 · 不限设备',
    url: 'https://j98j.gsyvipaff.com/#/?code=9506F5Sq',
    highlights: ['247GB 永久不限时 C 套餐', '全节点 x1 倍率', '支持纯净静态家宽定制'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'TikTok'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 8,
  },
  {
    slug: 'feiv',
    name: '飞V (FlyV)',
    openedAt: '2024年3月',
    tagline: 'IEPL 专线 + BGP Anycast 多线调度，最高 1.8TB 商业方案及原生 IP 独享专线',
    lineType: 'IEPL + BGP Anycast',
    protocols: ['QUIC / HTTP/3', 'VLESS', 'Trojan'],
    status: 'verified',
    statusLabel: '实测可用 · Anycast',
    peakLatencyMs: 32,
    peakSpeedMbps: 820,
    entryPlan: { name: 'FlyV 入门方案', monthlyPrice: 25, yearlyMonthlyAvg: 21.25, quota: '150GB/月' },
    annualSpecial: '¥99/年（65GB/月）',
    couponCode: null,
    couponNote: '全档位不限速不限设备',
    url: 'https://cola.flyvaff.com/#/register/?code=gxmUajhy',
    highlights: ['BGP Anycast 多线调度', '支持 1.8TB 商业方案', '可选原生 IP 独享专线'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'TikTok'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 9,
  },
  {
    slug: 'lingdongyun',
    name: '灵动云',
    openedAt: '2025年5月',
    tagline: '专线接入 + Trojan，全节点 1.0 倍率不限设备，覆盖年付特惠至 1.5TB 凌霄版',
    lineType: '专线接入',
    protocols: ['Trojan'],
    status: 'verified',
    statusLabel: '实测可用 · 1x 倍率',
    peakLatencyMs: 34,
    peakSpeedMbps: 680,
    entryPlan: { name: '灵动·拂风', monthlyPrice: 20, yearlyMonthlyAvg: 17, quota: '100GB/月' },
    annualSpecial: '¥99/年（70GB/月）',
    couponCode: null,
    couponNote: '全节点 1.0 倍率',
    url: 'https://fugui.lingdongaff.com/#/?code=lyfEXnqR',
    highlights: ['全节点 1.0 倍率', '不限速不限设备', '可选至尊私人定制独享 IP'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 10,
  },
  {
    slug: 'shanyue',
    name: '闪跃',
    openedAt: '2024年9月',
    tagline: '全 IPLC 纯专线，提供 ¥96/年与 ¥180/年双档年付及最高 1TB 跃迁版，全节点 x1 倍率',
    lineType: '全 IPLC 纯专线',
    protocols: ['主流通用订阅'],
    status: 'verified',
    statusLabel: '实测可用 · 纯 IPLC',
    peakLatencyMs: 27,
    peakSpeedMbps: 860,
    entryPlan: { name: '闪动 (Flicker)', monthlyPrice: 24, yearlyMonthlyAvg: 19.17, quota: '150GB/月' },
    annualSpecial: '¥96/年（60GB/月）',
    couponCode: null,
    couponNote: '全节点 x1 倍率',
    url: 'https://fugui0077.flashleapaff.com/#/?code=BrzXbgLG',
    highlights: ['全 IPLC 纯专线', '全节点 x1 倍率', '最高支持 1TB/月跃迁版'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 11,
  },
  {
    slug: 'yinxingren',
    name: '隐形人',
    openedAt: '2024年12月',
    tagline: '全链路专线架构 + 云端多路智能优化，全节点 1x 倍率不限设备，原生解锁 AI 与流媒体',
    lineType: '全链路专线架构',
    protocols: ['主流通用订阅'],
    status: 'verified',
    statusLabel: '实测可用 · 智能多路',
    peakLatencyMs: 33,
    peakSpeedMbps: 720,
    entryPlan: { name: '白银纪元', monthlyPrice: 24, yearlyMonthlyAvg: 20.4, quota: '144GB/月' },
    annualSpecial: '¥109/年（80GB/月）',
    couponCode: null,
    couponNote: '全节点 1x 倍率',
    url: 'https://lw.invisibleaff.com/#/?code=q3MyIwlR',
    highlights: ['云端多路智能优化', '全节点 1x 倍率', '最高 1.6TB 钻石穹顶版'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 12,
  },
  {
    slug: 'tiziyun',
    name: '梯子云',
    openedAt: '2025年2月',
    tagline: 'BGP 三网优化 + IEPL 专线，含 ¥89/年保活方案，深度适配 ChatGPT/Claude 与 4K/8K 流媒体',
    lineType: 'BGP 三网优化 + IEPL',
    protocols: ['VLESS'],
    status: 'verified',
    statusLabel: '实测可用 · 三网优化',
    peakLatencyMs: 34,
    peakSpeedMbps: 700,
    entryPlan: { name: '初阶网络·基础视界', monthlyPrice: 25, yearlyMonthlyAvg: 21.25, quota: '125GB/月' },
    annualSpecial: '¥89/年（60GB/月）',
    couponCode: null,
    couponNote: '全节点 1x 倍率',
    url: 'https://hz.ladderaff.com/#/?code=oPXkik7l',
    highlights: ['¥89/年超低保活门槛', '多入口智能调度', '深度适配 4K/8K 与 AI'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 13,
  },
  {
    slug: 'muguang',
    name: '幕光加速',
    openedAt: '2025年6月',
    iosCode: 'mgjs',
    tagline: 'BGP 多线智能调度 + 专线级出口，全节点 1x 倍率不限设备，支持流媒体与 AI 全解锁',
    lineType: 'BGP 多线 + 专线出口',
    protocols: ['Shadowsocks'],
    status: 'verified',
    statusLabel: '实测可用 · 1x 倍率',
    peakLatencyMs: 35,
    peakSpeedMbps: 670,
    entryPlan: { name: '暮光·基础版', monthlyPrice: 20, yearlyMonthlyAvg: 17, quota: '120GB/月' },
    annualSpecial: '¥109/年（70GB/月）',
    couponCode: 'mm88',
    couponNote: '新人8折优惠券',
    url: 'https://njn.twilightaff.com/#/?code=2bnmMa6o',
    highlights: ['新人 8 折券 mm88', '全节点 1x 倍率', '不限在线设备数'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 14,
  },
  {
    slug: 'langwang',
    name: '浪网 (WaveNet)',
    openedAt: '2025年4月',
    iosCode: 'lw3',
    tagline: 'BGP 多线智能调度 + 纯专线出口，新人首单 6 折，覆盖日常办公与 2.0TB 商业团队需求',
    lineType: 'BGP 多线 + 纯专线出口',
    protocols: ['VLESS'],
    status: 'verified',
    statusLabel: '实测可用 · 首单 6 折',
    peakLatencyMs: 34,
    peakSpeedMbps: 750,
    entryPlan: { name: '浪网·入门', monthlyPrice: 30, yearlyMonthlyAvg: 25.5, quota: '150GB/月' },
    annualSpecial: '¥119/年（80GB/月）',
    couponCode: 'lw888',
    couponNote: '新人首单 6 折',
    url: 'https://sa.wavenetaff.com/#/?code=S0kSlULT',
    highlights: ['新人首单 6 折 lw888', '最高 2.0TB/月商业版', '全节点 1x 倍率不限设备'],
    unlocks: ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'TikTok'],
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'sing-box', '自研客户端'],
    payments: ['支付宝', '微信', 'USDT'],
    lastVerified: '2026-12-07',
    rank: 15,
  },
];

const PROVIDER_MAP = new Map<string, Provider>(PROVIDERS.map((p) => [p.slug, p]));

/** 兼容旧占位 slug 自动映射至真实 15 家品牌，确保全站 30 篇 MDX 组件零报错 */
const LEGACY_SLUG_ALIAS: Record<string, string> = {
  yunjie: 'yunjiexian',
  shandianmao: 'shandianshu',
  xinglian: 'shenxing-jiasu',
  qingfeng: 'jilianyun',
  fengniao: 'liulianyun',
  huojianyun: 'guangsuyun',
  mohe: 'feiv',
  taikong: 'lingdongyun',
  yinhu: 'shanyue',
  heifeng: 'yinxingren',
  beijixing: 'tiziyun',
  lanjing: 'muguang',
  shanhai: 'langwang',
  jisuhe: 'shenxing-jiasu',
  feiniaoyun: 'dalaoyun',
  jimu: 'yunjiexian',
  yunhai: 'feiv',
  xunlei_alt: 'guangsuyun',
};

export function getProviderBySlug(slug: string): Provider | undefined {
  const resolvedSlug = LEGACY_SLUG_ALIAS[slug] ?? slug;
  return PROVIDER_MAP.get(resolvedSlug);
}

export function getProvidersBySlugs(slugs: string[]): Provider[] {
  const seen = new Set<string>();
  const result: Provider[] = [];
  for (const slug of slugs) {
    const provider = getProviderBySlug(slug);
    if (provider && !seen.has(provider.slug)) {
      seen.add(provider.slug);
      result.push(provider);
    }
  }
  return result;
}

export function getTopProviders(limit = 3): Provider[] {
  return [...PROVIDERS].sort((a, b) => a.rank - b.rank).slice(0, limit);
}
