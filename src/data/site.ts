export const languages = {
  zh: {
    label: '中文',
    path: '/zh/'
  },
  en: {
    label: 'EN',
    path: '/en/'
  }
} as const;

export type Locale = keyof typeof languages;

export const nav = {
  zh: [
    { label: '首页', href: '/zh/' },
    { label: '产品中心', href: '/zh/products/' },
    { label: '工艺中心', href: '/zh/processes/' },
    { label: '资源中心', href: '/zh/resources/' },
    { label: '关于我们', href: '/zh/about/' },
    { label: '联系我们', href: '/zh/contact/' }
  ],
  en: [
    { label: 'Home', href: '/en/' },
    { label: 'Products', href: '/en/products/' },
    { label: 'Processes', href: '/en/processes/' },
    { label: 'Resources', href: '/en/resources/' },
    { label: 'About', href: '/en/about/' },
    { label: 'Contact', href: '/en/contact/' }
  ]
} satisfies Record<Locale, { label: string; href: string }[]>;

export const processList = [
  { zh: '干法涂层', en: 'Dry Coating' },
  { zh: '湿法涂层', en: 'Wet Coating' },
  { zh: '贴膜复合', en: 'Lamination' },
  { zh: '转移涂层', en: 'Transfer Coating' },
  { zh: '滚涂印花', en: 'Roller Printing' },
  { zh: '小湿法涂层', en: 'Mini Wet Coating' },
  { zh: '压光', en: 'Calendering' }
] as const;

export const productSeries = [
  {
    zh: '风暴山行',
    en: 'WINDSTORM MOUNTAIN TREK',
    items: ['ULTRA ELASTIC', 'BOOM', 'SOFTSHELL', 'RT SERIES', 'T66', 'NT SERIES', 'BAO']
  },
  {
    zh: '野行防透',
    en: 'FUNCTION MEMBRANE',
    items: ['TOLRITE SERIES', 'TECHSKIN SERIES']
  },
  {
    zh: '源起自然',
    en: 'ECO-FABRIC',
    items: ['RECYCLED SERIES', 'bluesign®']
  },
  {
    zh: '特纱匠造',
    en: 'TECH YARN',
    items: ['WOOL SERIES', 'HEAT STORAGE', 'TITANTEX SERIES', 'DAZZLE SERIES']
  }
] as const;

export const resources = [
  { zh: '公司新闻', en: 'Company News' },
  { zh: '行业资讯', en: 'Industry Insights' },
  { zh: '工艺知识', en: 'Process Knowledge' },
  { zh: '产品指南', en: 'Product Guides' }
] as const;
