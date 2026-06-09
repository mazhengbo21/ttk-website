import {
  normalizeEntry,
  imageUrl,
  mergeBySlug,
  unwrapPayload,
  asObjectArray,
  articleCategorySlug,
  mapProduct,
  mapProcess,
  mapResourceCategory,
  mapArticle,
  mapContactDepartment,
  mapHomeBanner,
  mapHomeFaq,
  mapCmsMenuItems,
} from '@/lib/cms';
import { products as localProducts } from '@/data/products';
import { processes as localProcesses, extraProcessDetails } from '@/data/processes';
import { contacts as localContacts } from '@/data/ttk';
import {
  sampleStrapiV4Entry,
  sampleStrapiV5Entry,
  sampleNormalizedEntry,
  sampleImageEntry,
  sampleImageEntryNoFormats,
  sampleImageEntryNestedData,
  sampleCmsProduct,
  sampleCmsProcess,
  sampleCmsArticle,
  sampleCmsContactDepartment,
  sampleCmsBanner,
  sampleCmsFaqEntry,
  sampleCmsNavItem,
} from './helpers/fixtures';

/* ── normalizeEntry ── */

describe('normalizeEntry', () => {
  it('normalizes Strapi v4 format (id + attributes)', () => {
    expect(normalizeEntry(sampleStrapiV4Entry)).toEqual(sampleNormalizedEntry);
  });

  it('passes Strapi v5 flat format through', () => {
    expect(normalizeEntry(sampleStrapiV5Entry)).toEqual(sampleStrapiV5Entry);
  });

  it('returns {} for null', () => {
    expect(normalizeEntry(null)).toEqual({});
  });

  it('returns {} for non-object', () => {
    expect(normalizeEntry('string')).toEqual({});
  });
});

/* ── imageUrl ── */

describe('imageUrl', () => {
  it('returns absolute URL unchanged', () => {
    expect(imageUrl('https://example.com/img.jpg')).toBe('https://example.com/img.jpg');
  });

  it('resolves relative URL from entry', () => {
    expect(imageUrl({ url: '/uploads/test.jpg' })).toBe('http://localhost:1337/uploads/test.jpg');
  });

  it('extracts url from Strapi v4 nested data', () => {
    expect(imageUrl(sampleImageEntryNestedData)).toBe('http://localhost:1337/uploads/nested.jpg');
  });

  it('falls back through format sizes (large → medium → small → thumbnail)', () => {
    // Entry with formats but no direct url — forces fallback through format sizes
    expect(imageUrl({ formats: sampleImageEntry.formats })).toBe('http://localhost:1337/uploads/large_test-image.jpg');
  });

  it('uses direct url when no formats', () => {
    expect(imageUrl(sampleImageEntryNoFormats)).toBe('http://localhost:1337/uploads/direct.jpg');
  });

  it('returns fallback for empty input', () => {
    expect(imageUrl(null, 'fallback.jpg')).toBe('fallback.jpg');
  });

  it('returns empty fallback by default', () => {
    expect(imageUrl(undefined)).toBe('');
  });
});

/* ── mergeBySlug ── */

describe('mergeBySlug', () => {
  const local = [
    { slug: 'a', name: 'Local A' },
    { slug: 'b', name: 'Local B' },
  ];

  it('returns local items when CMS items empty', () => {
    expect(mergeBySlug(local, [])).toEqual(local);
  });

  it('merges CMS items overwriting matching slugs', () => {
    const cms = [{ slug: 'a', name: 'CMS A' }];
    const result = mergeBySlug(local, cms);
    expect(result).toHaveLength(2);
    expect(result.find((x) => x.slug === 'a')!.name).toBe('CMS A');
  });

  it('adds new items from CMS', () => {
    const cms = [{ slug: 'c', name: 'CMS C' }];
    const result = mergeBySlug(local, cms);
    expect(result).toHaveLength(3);
  });
});

/* ── unwrapPayload ── */

describe('unwrapPayload', () => {
  it('returns array as-is', () => {
    expect(unwrapPayload([{ id: 1 }], 'test')).toEqual([{ id: 1 }]);
  });

  it('unwraps { data: [...] }', () => {
    const payload = { data: [sampleStrapiV4Entry] };
    expect(unwrapPayload(payload, 'test')).toEqual([sampleNormalizedEntry]);
  });

  it('wraps { data: {...} } in array', () => {
    const payload = { data: { id: 1, name: 'single' } };
    expect(unwrapPayload(payload, 'test')).toEqual([{ id: 1, name: 'single' }]);
  });

  it('unwraps { items: [...] }', () => {
    const payload = { items: [{ id: 1, name: 'item' }] };
    expect(unwrapPayload(payload, 'test')).toEqual([{ id: 1, name: 'item' }]);
  });

  it('unwraps { [collectionName]: [...] }', () => {
    const payload = { products: [{ id: 1, name: 'prod' }] };
    expect(unwrapPayload(payload, 'products')).toEqual([{ id: 1, name: 'prod' }]);
  });

  it('returns [] for null', () => {
    expect(unwrapPayload(null, 'test')).toEqual([]);
  });

  it('returns [] for non-object', () => {
    expect(unwrapPayload(42, 'test')).toEqual([]);
  });
});

/* ── asObjectArray ── */

describe('asObjectArray', () => {
  it('normalizes array of v4 entries', () => {
    expect(asObjectArray([sampleStrapiV4Entry])).toEqual([sampleNormalizedEntry]);
  });

  it('filters empty objects', () => {
    expect(asObjectArray([sampleStrapiV4Entry, {}])).toEqual([sampleNormalizedEntry]);
  });

  it('returns [] for null', () => {
    expect(asObjectArray(null)).toEqual([]);
  });

  it('returns [] for non-array', () => {
    expect(asObjectArray('string')).toEqual([]);
  });
});

/* ── articleCategorySlug ── */

describe('articleCategorySlug', () => {
  it('maps category object with slug', () => {
    expect(articleCategorySlug({ slug: 'company-news' })).toBe('company-news');
  });

  it('maps category object with zh as fallback', () => {
    expect(articleCategorySlug({ zh: '公司新闻' })).toBe('company-news');
  });

  it('maps category string directly', () => {
    expect(articleCategorySlug('公司新闻')).toBe('company-news');
  });

  it('returns fallback for null', () => {
    expect(articleCategorySlug(null, 'fallback')).toBe('fallback');
  });
});

/* ── mapProduct ── */

describe('mapProduct', () => {
  it('maps full product entry', () => {
    const result = mapProduct(sampleCmsProduct);
    expect(result).not.toBeNull();
    expect(result!.slug).toBe('elastic-softshell');
    expect(result!.nameZh).toBe('高弹软壳面料');
    expect(result!.series).toBe('windstorm');
    expect(result!.functions.length).toBeGreaterThan(0);
    expect(result!.usages.some((u) => u.icon === 'outdoor')).toBe(true);
    expect(result!.processes).toContain('dry-coating');
  });

  it('returns null when slug and nameZh are missing', () => {
    expect(mapProduct({})).toBeNull();
  });

  it('returns null when nameZh is missing', () => {
    expect(mapProduct({ slug: 'test' })).toBeNull();
  });

  it('auto-fills nameEn from nameZh when missing', () => {
    const result = mapProduct({ slug: 'test', nameZh: '测试', image: { url: '/img.jpg' } });
    expect(result).not.toBeNull();
    expect(result!.nameEn).toBe('测试');
  });

  it('generates slug from name when missing', () => {
    const result = mapProduct({ nameZh: '测试产品', nameEn: 'Test Product', image: { url: '/img.jpg' } });
    expect(result).not.toBeNull();
    expect(result!.slug).toBe('test-product');
  });

  it('applies fallback values from local product', () => {
    const fallback = localProducts[0];
    const minimal = { nameZh: fallback.nameZh, nameEn: fallback.nameEn, slug: fallback.slug };
    const result = mapProduct(minimal, fallback);
    expect(result).not.toBeNull();
    expect(result!.code).toBe(fallback.code);
    expect(result!.composition).toBe(fallback.composition);
  });

  it('maps function icons from string array', () => {
    const entry = {
      slug: 'test',
      nameZh: '测试',
      nameEn: 'Test',
      functions: '防水, 防风',
      functionsEn: 'Water Repellent, Windproof',
      image: { url: '/img.jpg' },
    };
    const result = mapProduct(entry);
    expect(result).not.toBeNull();
    expect(result!.functions.some((f) => f.icon === 'waterproof')).toBe(true);
    expect(result!.functions.some((f) => f.icon === 'windproof')).toBe(true);
  });

  it('uses fallback functions/usages/processes when CMS has none', () => {
    const fallback = localProducts[0];
    const result = mapProduct({ slug: fallback.slug, nameZh: fallback.nameZh, nameEn: fallback.nameEn, image: { url: '/img.jpg' }, series: 'windstorm' }, fallback);
    expect(result).not.toBeNull();
    expect(result!.functions.length).toBeGreaterThan(0);
    expect(result!.usages.length).toBeGreaterThan(0);
    expect(result!.processes.length).toBeGreaterThan(0);
  });
});

/* ── mapProcess ── */

describe('mapProcess', () => {
  it('maps full process entry', () => {
    const result = mapProcess(sampleCmsProcess);
    expect(result).not.toBeNull();
    expect(result!.slug).toBe('dry-coating');
    expect(result!.zh).toBe('干法涂层');
    expect(result!.heroImage).toContain('dry-coating.jpg');
  });

  it('returns null for empty entry', () => {
    expect(mapProcess({})).toBeNull();
  });

  it('auto-generates slug from English name', () => {
    const result = mapProcess({ zh: '新工艺', en: 'New Process' });
    expect(result).not.toBeNull();
    expect(result!.slug).toBe('new-process');
  });

  it('applies fallback values from local process for missing fields', () => {
    const fallback = localProcesses[0];
    const result = mapProcess({ slug: fallback.slug, zh: fallback.name, en: 'Dry Coating' }, fallback as any);
    expect(result).not.toBeNull();
    expect(result!.slug).toBe(fallback.slug);
  });
});

/* ── mapResourceCategory ── */

describe('mapResourceCategory', () => {
  it('maps full category entry', () => {
    const result = mapResourceCategory({ slug: 'company-news', zh: '公司新闻', en: 'Company News' });
    expect(result).toEqual({ slug: 'company-news', zh: '公司新闻', en: 'Company News' });
  });

  it('returns null for empty entry', () => {
    expect(mapResourceCategory({})).toBeNull();
  });

  it('generates slug from en when missing', () => {
    const result = mapResourceCategory({ zh: '测试分类', en: 'Test Category' });
    expect(result).not.toBeNull();
    expect(result!.slug).toBe('test-category');
  });
});

/* ── mapArticle ── */

describe('mapArticle', () => {
  it('maps full article entry', () => {
    const result = mapArticle(sampleCmsArticle);
    expect(result).not.toBeNull();
    expect(result!.slug).toBe('test-article');
    expect(result!.category).toBe('company-news');
    expect(result!.bodyZh).toEqual(['第一段', '第二段']);
    expect(result!.tagsEn).toEqual(['tag1', 'tag2']);
  });

  it('returns null when required fields missing', () => {
    expect(mapArticle({})).toBeNull();
  });

  it('maps category from inline object to slug string', () => {
    const entry = {
      slug: 'a',
      titleZh: '标题',
      titleEn: 'Title',
      date: '2024-01-01',
      category: { zh: '公司新闻', en: 'Company News' },
    };
    const result = mapArticle(entry);
    expect(result).not.toBeNull();
    expect(result!.category).toBe('company-news');
  });

  it('applies fallback body/tags when CMS arrays are empty', () => {
    const fallback = {
      slug: 'test',
      category: 'company-news',
      date: '2024-01-01',
      titleZh: '标题',
      titleEn: 'Title',
      summaryZh: '',
      summaryEn: '',
      heroImage: '',
      bodyZh: ['fallback body'],
      bodyEn: ['fallback body en'],
      tagsZh: ['fallback tag'],
      tagsEn: ['fallback tag en'],
    };
    const entry = {
      slug: 'test',
      titleZh: '标题',
      titleEn: 'Title',
      date: '2024-01-01',
      category: 'company-news',
    };
    const result = mapArticle(entry, fallback);
    expect(result).not.toBeNull();
    expect(result!.bodyZh).toEqual(['fallback body']);
    expect(result!.tagsEn).toEqual(['fallback tag en']);
  });
});

/* ── mapContactDepartment ── */

describe('mapContactDepartment', () => {
  it('maps full contact department entry', () => {
    const result = mapContactDepartment(sampleCmsContactDepartment);
    expect(result).not.toBeNull();
    expect(result!.departmentZh).toBe('公司总机');
    expect(result!.departmentEn).toBe('Head Office');
    expect(result!.personZh).toBe('张宏卫');
    expect(result!.personEn).toBe('Hongwei Zhang');
    expect(result!.mobile).toBe('13901558866');
    expect(result!.isActive).toBe(true);
  });

  it('returns null when departmentZh is missing', () => {
    expect(mapContactDepartment({})).toBeNull();
  });

  it('auto-resolves English names', () => {
    const result = mapContactDepartment({ departmentZh: '成品部', personZh: '黄越', mobile: '138', phone: '0512', email: 'test@test.com' });
    expect(result).not.toBeNull();
    expect(result!.departmentEn).toBe('Finished Products');
    expect(result!.personEn).toBe('Percy Huang');
  });

  it('uses fallback values for missing fields', () => {
    const fallback = {
      departmentZh: '公司总机',
      departmentEn: 'Head Office',
      personZh: '张宏卫',
      personEn: 'Hongwei Zhang',
      mobile: '13901558866',
      phone: '400-600-1771',
      fax: '+86.0512-63135433',
      email: 'zhw@szttk.com.cn',
      sortOrder: 10,
      isActive: true,
      noteZh: '',
      noteEn: '',
    };
    const result = mapContactDepartment({ departmentZh: '公司总机', personZh: '张宏卫' }, fallback);
    expect(result).not.toBeNull();
    expect(result!.phone).toBe('400-600-1771');
  });
});

/* ── mapHomeBanner ── */

describe('mapHomeBanner', () => {
  it('maps full banner entry', () => {
    const result = mapHomeBanner(sampleCmsBanner);
    expect(result).not.toBeNull();
    expect(result!.title).toBe('涂泰克');
    expect(result!.image).toContain('/uploads/banner.jpg');
    expect(result!.isActive).toBe(true);
  });

  it('returns null when title is missing', () => {
    expect(mapHomeBanner({ image: { url: '/img.jpg' } })).toBeNull();
  });

  it('returns null when image is missing', () => {
    expect(mapHomeBanner({ title: 'Title' })).toBeNull();
  });
});

/* ── mapHomeFaq ── */

describe('mapHomeFaq', () => {
  it('maps FAQ entry to tuple', () => {
    const result = mapHomeFaq(sampleCmsFaqEntry);
    expect(result).toEqual(['你们有哪些涂层工艺？', '我们有干法涂层、湿法涂层等七种工艺。']);
  });

  it('returns null when question is missing', () => {
    expect(mapHomeFaq({ answer: 'Answer' })).toBeNull();
  });

  it('returns null when answer is missing', () => {
    expect(mapHomeFaq({ question: 'Question' })).toBeNull();
  });
});

/* ── mapCmsMenuItems ── */

describe('mapCmsMenuItems', () => {
  it('maps full menu structure with children', () => {
    const items = [sampleCmsNavItem];
    const result = mapCmsMenuItems(items);
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe('产品中心');
    expect(result[0].children).toHaveLength(1);
    expect(result[0].children![0].label).toBe('风暴山行');
  });

  it('returns [] for null input', () => {
    expect(mapCmsMenuItems(null)).toEqual([]);
  });

  it('returns [] for non-array input', () => {
    expect(mapCmsMenuItems('string')).toEqual([]);
  });

  it('filters out items where isActive is false', () => {
    const items = [
      { label: 'Active', href: '/active', isActive: true },
      { label: 'Inactive', href: '/inactive', isActive: false },
    ];
    const result = mapCmsMenuItems(items);
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe('Active');
  });

  it('filters out items missing label or href', () => {
    const items = [
      { label: 'Good', href: '/good' },
      { label: 'No Href' },
      { href: '/no-label' },
    ];
    const result = mapCmsMenuItems(items);
    expect(result).toHaveLength(1);
    expect(result[0].label).toBe('Good');
  });

  it('sorts by sortOrder ascending', () => {
    const items = [
      { label: 'Second', href: '/2', sortOrder: 2 },
      { label: 'First', href: '/1', sortOrder: 1 },
      { label: 'Third', href: '/3', sortOrder: 3 },
    ];
    const result = mapCmsMenuItems(items);
    expect(result.map((x) => x.label)).toEqual(['First', 'Second', 'Third']);
  });

  it('strips sortOrder, isActive, openInNewTab from output', () => {
    const items = [
      { label: 'Test', href: '/test', sortOrder: 1, isActive: true, openInNewTab: true },
    ];
    const result = mapCmsMenuItems(items);
    expect(result[0]).not.toHaveProperty('sortOrder');
    expect(result[0]).not.toHaveProperty('isActive');
    expect(result[0]).not.toHaveProperty('openInNewTab');
  });
});
