import type { HomeFaq } from '@/lib/cms';

/* ── Sample Strapi API responses ── */

export const sampleStrapiV4Entry = {
  id: 1,
  attributes: {
    nameZh: '测试产品',
    nameEn: 'Test Product',
    slug: 'test-product',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-02T00:00:00.000Z',
  },
};

export const sampleNormalizedEntry = {
  id: 1,
  nameZh: '测试产品',
  nameEn: 'Test Product',
  slug: 'test-product',
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-02T00:00:00.000Z',
};

/* ── Sample Strapi v5 (flat) entry ── */

export const sampleStrapiV5Entry = {
  id: 2,
  documentId: 'abc123',
  nameZh: '产品二',
  nameEn: 'Product Two',
  slug: 'product-two',
};

/* ── Image fixtures ── */

export const sampleImageEntry = {
  id: 10,
  url: '/uploads/test-image.jpg',
  formats: {
    large: { url: '/uploads/large_test-image.jpg' },
    medium: { url: '/uploads/medium_test-image.jpg' },
    small: { url: '/uploads/small_test-image.jpg' },
    thumbnail: { url: '/uploads/thumb_test-image.jpg' },
  },
};

export const sampleImageEntryNoFormats = {
  id: 11,
  url: '/uploads/direct.jpg',
};

export const sampleImageEntryNestedData = {
  data: {
    id: 12,
    attributes: {
      url: '/uploads/nested.jpg',
    },
  },
};

/* ── Product fixtures ── */

export const sampleCmsProduct = {
  slug: 'elastic-softshell',
  nameZh: '高弹软壳面料',
  nameEn: 'Elastic Softshell',
  code: 'TTK-001',
  series: '风暴山行',
  composition: '92% N 8% SP',
  weight: '280g/m²',
  yarn: '100D*100D',
  width: '150cm',
  density: '190T',
  functions: '防水, 防风, 透湿',
  functionsEn: 'Water Repellent, Windproof, Breathable',
  usages: '户外, 徒步',
  usagesEn: 'Outdoor, Hiking',
  processes: '干法涂层, 贴膜复合',
  processesEn: 'Dry Coating, Lamination',
  image: { url: '/uploads/product.jpg' },
  summaryZh: '高弹软壳面料简介',
  summaryEn: 'Elastic softshell summary',
};

export const sampleCmsProductMinimal = {
  nameZh: '最小产品',
};

/* ── Process fixtures ── */

export const sampleCmsProcess = {
  slug: 'dry-coating',
  zh: '干法涂层',
  en: 'Dry Coating',
  summaryZh: '干法涂层工艺简介',
  summaryEn: 'Dry coating process summary',
  heroImage: { url: '/uploads/dry-coating.jpg' },
};

/* ── Article fixtures ── */

export const sampleCmsArticle = {
  slug: 'test-article',
  titleZh: '测试文章',
  titleEn: 'Test Article',
  category: { slug: 'company-news', zh: '公司新闻', en: 'Company News' },
  date: '2024-06-01',
  summaryZh: '文章摘要',
  summaryEn: 'Article summary',
  heroImage: { url: '/uploads/article.jpg' },
  bodyZh: ['第一段', '第二段'],
  bodyEn: ['Paragraph 1', 'Paragraph 2'],
  tagsZh: '标签1, 标签2',
  tagsEn: 'tag1, tag2',
};

/* ── Contact department fixtures ── */

export const sampleCmsContactDepartment = {
  departmentZh: '公司总机',
  personZh: '张宏卫',
  mobile: '13901558866',
  phone: '400-600-1771',
  fax: '+86.0512-63135433',
  email: 'zhw@szttk.com.cn',
  sortOrder: 10,
  isActive: true,
};

/* ── Banner fixtures ── */

export const sampleCmsBanner = {
  title: '涂泰克',
  subtitle: '为功能面料而生',
  description: '深耕功能性面料',
  eyebrow: 'BORN FOR FUNCTIONAL FABRIC',
  image: { url: '/uploads/banner.jpg' },
  primaryLabel: '了解涂泰克',
  primaryHref: '/zh/about/company/',
  secondaryLabel: '获取报价',
  secondaryHref: '/zh/contact/',
  sortOrder: 10,
  isActive: true,
};

/* ── FAQ fixtures ── */

export const sampleCmsFaq: [string, string] = [
  '你们有哪些涂层工艺？',
  '我们有干法涂层、湿法涂层等七种工艺。',
];

export const sampleCmsFaqEntry = {
  question: '你们有哪些涂层工艺？',
  answer: '我们有干法涂层、湿法涂层等七种工艺。',
};

/* ── Navigation fixtures ── */

export const sampleCmsNavItem = {
  key: 'products',
  label: '产品中心',
  href: '/zh/products/',
  sortOrder: 1,
  isActive: true,
  children: [
    {
      key: '',
      label: '风暴山行',
      href: '/zh/products/',
      sortOrder: 1,
      isActive: true,
    },
  ],
};

/* ── Fetch response fixtures ── */

export function createFetchResponse(data: unknown, status = 200, ok = true): Response {
  return {
    ok,
    status,
    statusText: ok ? 'OK' : 'Error',
    json: () => Promise.resolve(data),
    headers: new Headers(),
    redirected: false,
    type: 'basic' as const,
    url: 'http://localhost:1337/api/test',
    clone: () => createFetchResponse(data, status, ok),
    body: null,
    bodyUsed: false,
    arrayBuffer: () => Promise.resolve(new ArrayBuffer(0)),
    blob: () => Promise.resolve(new Blob()),
    formData: () => Promise.resolve(new FormData()),
    text: () => Promise.resolve(JSON.stringify(data)),
  };
}
