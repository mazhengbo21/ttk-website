export const languages = {
  zh: { label: "中文", path: "/zh/" },
  en: { label: "EN", path: "/en/" },
} as const;

export type Locale = keyof typeof languages;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const processList = [
  { slug: "dry-coating", zh: "干法涂层", en: "Dry Coating" },
  { slug: "wet-coating", zh: "湿法涂层", en: "Wet Coating" },
  { slug: "lamination", zh: "贴膜复合", en: "Lamination" },
  { slug: "transfer-coating", zh: "转移涂层", en: "Transfer Coating" },
  { slug: "roller-printing", zh: "滚涂印花", en: "Roller Printing" },
  { slug: "mini-wet-coating", zh: "小湿法涂层", en: "Mini Wet Coating" },
  { slug: "calendering", zh: "精品压光", en: "Calendering" },
] as const;

export const productSeries = [
  {
    zh: "风暴山行",
    en: "WINDSTORM MOUNTAIN TREK",
    slug: "windstorm",
    items: ["ULTRA ELASTIC", "BOOM", "SOFTSHELL", "RT SERIES", "T66", "NT SERIES", "BAO"],
  },
  {
    zh: "野行防透",
    en: "FUNCTION MEMBRANE",
    slug: "function-membrane",
    items: ["TOLRITE SERIES", "TECHSKIN SERIES"],
  },
  {
    zh: "源起自然",
    en: "ECO-FABRIC",
    slug: "eco-fabric",
    items: ["RECYCLED SERIES", "bluesign®"],
  },
  {
    zh: "特纱匠造",
    en: "TECH YARN",
    slug: "tech-yarn",
    items: ["WOOL SERIES", "HEAT STORAGE", "TITANTEX SERIES", "DAZZLE SERIES"],
  },
] as const;

export const resources = [
  { slug: "company-news", zh: "公司新闻", en: "Company News" },
  { slug: "industry-insights", zh: "行业资讯", en: "Industry Insights" },
  { slug: "process-knowledge", zh: "工艺知识", en: "Process Knowledge" },
  { slug: "product-guides", zh: "产品手册", en: "Product Guides" },
] as const;

function buildZhNav(): NavItem[] {
  return [
    { label: "首页", href: "/zh/" },
    { label: "产品中心", href: "/zh/products/", children: productSeries.map((item) => ({ label: item.zh, href: "/zh/products/" })) },
    { label: "工艺中心", href: "/zh/processes/", children: processList.map((item) => ({ label: item.zh, href: `/zh/processes/${item.slug}/` })) },
    { label: "资源中心", href: "/zh/resources/", children: resources.map((item) => ({ label: item.zh, href: `/zh/resources/${item.slug}/` })) },
    { label: "关于我们", href: "/zh/about/" },
    { label: "联系我们", href: "/zh/contact/" },
  ];
}

function buildEnNav(): NavItem[] {
  return [
    { label: "Home", href: "/en/" },
    { label: "Products", href: "/en/products/", children: productSeries.map((item) => ({ label: item.en, href: "/en/products/" })) },
    { label: "Processes", href: "/en/processes/", children: processList.map((item) => ({ label: item.en, href: `/en/processes/${item.slug}/` })) },
    { label: "Resources", href: "/en/resources/", children: resources.map((item) => ({ label: item.en, href: `/en/resources/${item.slug}/` })) },
    { label: "About", href: "/en/about/" },
    { label: "Contact", href: "/en/contact/" },
  ];
}

export const nav: Record<Locale, NavItem[]> = {
  zh: buildZhNav(),
  en: buildEnNav(),
};
