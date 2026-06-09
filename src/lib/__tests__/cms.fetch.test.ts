import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  fetchCollection,
  getProducts,
  getProcesses,
  getResourceCategories,
  getArticles,
  getArticlesByCategory,
  getArticle,
  getContactDepartments,
  getHomeBanners,
  getHomeFaqs,
  getNavigation,
} from '@/lib/cms';
import {
  createFetchResponse,
  sampleCmsProduct,
  sampleCmsProcess,
  sampleCmsArticle,
} from './helpers/fixtures';

beforeEach(() => {
  vi.restoreAllMocks();
});

/* ── fetchCollection ── */

describe('fetchCollection', () => {
  it('returns array data from successful fetch', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse([{ id: 1, name: 'item' }])
    );
    const result = await fetchCollection('/api/test', 'test');
    expect(result).toEqual([{ id: 1, name: 'item' }]);
  });

  it('unwraps { data: [...] } payload', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [{ id: 1, name: 'wrapped' }] })
    );
    const result = await fetchCollection('/api/test', 'test');
    expect(result).toEqual([{ id: 1, name: 'wrapped' }]);
  });

  it('returns [] on 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(createFetchResponse(null, 404, false));
    const result = await fetchCollection('/api/test', 'test');
    expect(result).toEqual([]);
  });

  it('returns [] on network error', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const result = await fetchCollection('/api/test', 'test');
    expect(result).toEqual([]);
  });

  it('returns [] on 401 when no token is configured (no retry)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(createFetchResponse(null, 401, false));
    const result = await fetchCollection('/api/test', 'test');
    expect(result).toEqual([]);
  });
});

/* ── getProducts ── */

describe('getProducts', () => {
  it('merges products from two endpoints', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [sampleCmsProduct] })
    );
    const result = await getProducts();
    expect(result.length).toBeGreaterThan(0);
    expect(result.some((p) => p.slug === 'elastic-softshell')).toBe(true);
  });

  it('falls back to local products on fetch failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const result = await getProducts();
    expect(result.length).toBeGreaterThan(0);
  });
});

/* ── getProcesses ── */

describe('getProcesses', () => {
  it('merges CMS processes with local + extraProcessDetails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [sampleCmsProcess] })
    );
    const result = await getProcesses();
    expect(result.length).toBeGreaterThan(0);
    expect(result.some((p) => p.slug === 'dry-coating')).toBe(true);
  });

  it('falls back to local processes on fetch failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const result = await getProcesses();
    expect(result.length).toBeGreaterThan(0);
  });
});

/* ── getResourceCategories ── */

describe('getResourceCategories', () => {
  it('merges CMS categories with local', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [{ slug: 'company-news', zh: '公司新闻', en: 'Company News' }] })
    );
    const result = await getResourceCategories();
    expect(result.length).toBeGreaterThan(0);
  });

  it('falls back to local on failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const result = await getResourceCategories();
    expect(result.length).toBeGreaterThan(0);
  });
});

/* ── getArticles ── */

describe('getArticles', () => {
  it('returns articles sorted by date descending', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [sampleCmsArticle] })
    );
    const result = await getArticles();
    expect(result.length).toBeGreaterThan(0);
    expect(result.some((a) => a.slug === 'test-article')).toBe(true);
    // verify sorted descending
    for (let i = 1; i < result.length; i++) {
      expect(result[i - 1].date >= result[i].date).toBe(true);
    }
  });

  it('maps category from object to slug string', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [sampleCmsArticle] })
    );
    const result = await getArticles();
    const article = result.find((a) => a.slug === 'test-article');
    expect(article).toBeDefined();
    expect(typeof article!.category).toBe('string');
  });
});

/* ── getArticlesByCategory ── */

describe('getArticlesByCategory', () => {
  it('filters articles by category', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [sampleCmsArticle] })
    );
    const result = await getArticlesByCategory('company-news');
    expect(result.every((a) => a.category === 'company-news')).toBe(true);
  });
});

/* ── getArticle ── */

describe('getArticle', () => {
  it('finds article by slug', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [sampleCmsArticle] })
    );
    const result = await getArticle('test-article');
    expect(result).toBeDefined();
    expect(result!.slug).toBe('test-article');
  });

  it('returns undefined for missing slug', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [sampleCmsArticle] })
    );
    const result = await getArticle('nonexistent');
    expect(result).toBeUndefined();
  });
});

/* ── getContactDepartments ── */

describe('getContactDepartments', () => {
  it('returns CMS contact departments when fetch succeeds', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({
        data: [
          {
            departmentZh: '公司总机',
            personZh: '张宏卫',
            mobile: '13901558866',
            phone: '400-600-1771',
            email: 'zhw@szttk.com.cn',
            sortOrder: 10,
            isActive: true,
          },
        ],
      })
    );
    const result = await getContactDepartments();
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].departmentZh).toBe('公司总机');
  });

  it('falls back to local contacts on fetch failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const result = await getContactDepartments();
    expect(result.length).toBeGreaterThan(0);
    expect(result[0]).toHaveProperty('departmentEn');
    expect(result[0]).toHaveProperty('personEn');
  });

  it('filters inactive contacts and sorts by sortOrder', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({
        data: [
          { departmentZh: 'A', personZh: 'P1', sortOrder: 20, isActive: true },
          { departmentZh: 'B', personZh: 'P2', sortOrder: 10, isActive: true },
          { departmentZh: 'C', personZh: 'P3', sortOrder: 30, isActive: false },
        ],
      })
    );
    const result = await getContactDepartments();
    expect(result).toHaveLength(2);
    expect(result[0].departmentZh).toBe('B');
    expect(result[1].departmentZh).toBe('A');
  });
});

/* ── getHomeBanners ── */

describe('getHomeBanners', () => {
  const fallbackBanners = [
    { title: 'Fallback', subtitle: '', description: '', eyebrow: '', image: '/fallback.jpg', primaryLabel: '', primaryHref: '', secondaryLabel: '', secondaryHref: '', sortOrder: 1, isActive: true },
  ];

  it('returns CMS banners filtered by locale', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({
        data: [
          { title: 'Banner ZH', image: { url: '/zh-banner.jpg' }, homeLocale: 'zh', sortOrder: 10, isActive: true },
        ],
      })
    );
    const result = await getHomeBanners('zh', fallbackBanners);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].title).toBe('Banner ZH');
  });

  it('falls back when CMS returns empty', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [] })
    );
    const result = await getHomeBanners('zh', fallbackBanners);
    expect(result).toEqual(fallbackBanners);
  });

  it('falls back on fetch failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const result = await getHomeBanners('zh', fallbackBanners);
    expect(result).toEqual(fallbackBanners);
  });
});

/* ── getHomeFaqs ── */

describe('getHomeFaqs', () => {
  const fallbackFaqs: [string, string][] = [
    ['Q?', 'A!'],
  ];

  it('returns CMS FAQs filtered by locale', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({
        data: [
          { question: 'Question?', answer: 'Answer!', homeLocale: 'zh' },
        ],
      })
    );
    const result = await getHomeFaqs('zh', fallbackFaqs);
    expect(result).toEqual([['Question?', 'Answer!']]);
  });

  it('falls back when CMS returns empty', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse({ data: [] })
    );
    const result = await getHomeFaqs('zh', fallbackFaqs);
    expect(result).toEqual(fallbackFaqs);
  });

  it('falls back on fetch failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const result = await getHomeFaqs('zh', fallbackFaqs);
    expect(result).toEqual(fallbackFaqs);
  });
});

/* ── getNavigation ── */

describe('getNavigation', () => {
  const navData = {
    data: [
      {
        id: 1,
        navLocale: 'zh',
        menuItems: [
          {
            label: '首页',
            href: '/zh/',
            sortOrder: 1,
            isActive: true,
          },
          {
            label: '产品中心',
            href: '/zh/products/',
            sortOrder: 2,
            isActive: true,
            children: [
              { label: '风暴山行', href: '/zh/products/', sortOrder: 1, isActive: true },
            ],
          },
        ],
      },
      {
        id: 2,
        navLocale: 'en',
        menuItems: [
          {
            label: 'Home',
            href: '/en/',
            sortOrder: 1,
            isActive: true,
          },
        ],
      },
    ],
  };

  it('returns navigation for matching locale', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse(navData)
    );
    const result = await getNavigation('zh');
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].label).toBe('首页');
  });

  it('returns navigation for English locale', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createFetchResponse(navData)
    );
    const result = await getNavigation('en');
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].label).toBe('Home');
  });

  it('returns empty array on fetch failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const result = await getNavigation('zh');
    expect(result).toEqual([]);
  });
});

