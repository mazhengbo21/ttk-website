import {
  asString,
  asStringArray,
  slugify,
  seriesSlug,
  categorySlug,
  processSlug,
  productFunctionIcon,
  productUsageIcon,
  contactDepartmentEnName,
  contactPersonEnName,
  toAbsoluteUrl,
} from '@/lib/cms';

/* ── asString ── */

describe('asString', () => {
  it('returns string unchanged', () => {
    expect(asString('hello')).toBe('hello');
  });

  it('converts number to string', () => {
    expect(asString(42)).toBe('42');
  });

  it('returns fallback for null', () => {
    expect(asString(null, 'default')).toBe('default');
  });

  it('returns fallback for undefined', () => {
    expect(asString(undefined, 'default')).toBe('default');
  });

  it('returns fallback for object', () => {
    expect(asString({}, 'default')).toBe('default');
  });

  it('returns empty string fallback by default', () => {
    expect(asString(null)).toBe('');
  });

  it('returns fallback for boolean', () => {
    expect(asString(true, 'nope')).toBe('nope');
  });
});

/* ── asStringArray ── */

describe('asStringArray', () => {
  it('returns array of strings as-is', () => {
    expect(asStringArray(['a', 'b'])).toEqual(['a', 'b']);
  });

  it('splits comma-separated string', () => {
    expect(asStringArray('a,b,c')).toEqual(['a', 'b', 'c']);
  });

  it('splits newline-separated string', () => {
    expect(asStringArray('a\nb\nc')).toEqual(['a', 'b', 'c']);
  });

  it('handles mixed newlines and commas', () => {
    expect(asStringArray('a,b\nc')).toEqual(['a', 'b', 'c']);
  });

  it('trims whitespace', () => {
    expect(asStringArray(' a , b ')).toEqual(['a', 'b']);
  });

  it('filters empty items', () => {
    expect(asStringArray('a,,b')).toEqual(['a', 'b']);
  });

  it('converts numbers to strings in array', () => {
    expect(asStringArray(['a', 42, null, 'b'])).toEqual(['a', '42', 'b']);
  });

  it('returns empty for null', () => {
    expect(asStringArray(null)).toEqual([]);
  });

  it('returns empty for number', () => {
    expect(asStringArray(42)).toEqual([]);
  });
});

/* ── slugify ── */

describe('slugify', () => {
  it('lowercases English phrase', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('preserves Chinese characters', () => {
    expect(slugify('风暴山行')).toBe('风暴山行');
  });

  it('handles mixed Chinese and English', () => {
    expect(slugify('干法涂层 process')).toBe('干法涂层-process');
  });

  it('removes quotes', () => {
    expect(slugify("men's jacket")).toBe('mens-jacket');
  });

  it('replaces special chars with hyphens', () => {
    expect(slugify('a!b@c#d')).toBe('a-b-c-d');
  });

  it('trims leading and trailing dashes', () => {
    expect(slugify(' --hello-- ')).toBe('hello');
  });

  it('collapses multiple separators', () => {
    expect(slugify('a   b---c')).toBe('a-b-c');
  });

  it('returns empty for empty string', () => {
    expect(slugify('')).toBe('');
  });
});

/* ── seriesSlug ── */

describe('seriesSlug', () => {
  it('maps Chinese name 风暴山行 to windstorm', () => {
    expect(seriesSlug('风暴山行')).toBe('windstorm');
  });

  it('maps prefixed Chinese A_风暴山行 to windstorm', () => {
    expect(seriesSlug('A_风暴山行')).toBe('windstorm');
  });

  it('passes English slug windstorm through', () => {
    expect(seriesSlug('windstorm')).toBe('windstorm');
  });

  it('maps all four series correctly', () => {
    expect(seriesSlug('B_野行防透')).toBe('function-membrane');
    expect(seriesSlug('C_源起自然')).toBe('eco-fabric');
    expect(seriesSlug('D_特纱匠造')).toBe('tech-yarn');
  });

  it('passes unknown value through', () => {
    expect(seriesSlug('unknown')).toBe('unknown');
  });
});

/* ── categorySlug ── */

describe('categorySlug', () => {
  it('maps 公司新闻 to company-news', () => {
    expect(categorySlug('公司新闻')).toBe('company-news');
  });

  it('maps 行业资讯 to industry-insights', () => {
    expect(categorySlug('行业资讯')).toBe('industry-insights');
  });

  it('maps 工艺知识 to process-knowledge', () => {
    expect(categorySlug('工艺知识')).toBe('process-knowledge');
  });

  it('maps 产品手册 to product-guides', () => {
    expect(categorySlug('产品手册')).toBe('product-guides');
  });

  it('passes unknown value through', () => {
    expect(categorySlug('unknown')).toBe('unknown');
  });
});

/* ── processSlug ── */

describe('processSlug', () => {
  it('maps 干法涂层 to dry-coating', () => {
    expect(processSlug('干法涂层')).toBe('dry-coating');
  });

  it('maps 复合 to lamination', () => {
    expect(processSlug('复合')).toBe('lamination');
  });

  it('maps English Dry Coating to dry-coating', () => {
    expect(processSlug('Dry Coating')).toBe('dry-coating');
  });

  it('passes unknown through', () => {
    expect(processSlug('unknown')).toBe('unknown');
  });

  it('trims whitespace before mapping', () => {
    expect(processSlug(' 干法涂层 ')).toBe('dry-coating');
  });
});

/* ── productFunctionIcon ── */

describe('productFunctionIcon', () => {
  it('maps 防水 to waterproof', () => {
    expect(productFunctionIcon('防水')).toBe('waterproof');
  });

  it('maps 防泼水 to waterproof', () => {
    expect(productFunctionIcon('防泼水')).toBe('waterproof');
  });

  it('maps English Water Repellent to waterproof', () => {
    expect(productFunctionIcon('Water Repellent')).toBe('waterproof');
  });

  it('maps 透气 and 透湿 to breathable', () => {
    expect(productFunctionIcon('透气')).toBe('breathable');
    expect(productFunctionIcon('透湿')).toBe('breathable');
  });

  it('maps 高弹 to stretch', () => {
    expect(productFunctionIcon('高弹')).toBe('stretch');
  });

  it('maps 抗菌 to antibacterial', () => {
    expect(productFunctionIcon('抗菌')).toBe('antibacterial');
  });

  it('maps 保暖 to thermal', () => {
    expect(productFunctionIcon('保暖')).toBe('thermal');
  });

  it('maps 环保再生 to recycle', () => {
    expect(productFunctionIcon('环保再生')).toBe('recycle');
  });

  it('falls back to input for unknown value', () => {
    expect(productFunctionIcon('nonexistent')).toBe('nonexistent');
  });

  it('falls back to waterproof for empty string', () => {
    expect(productFunctionIcon('')).toBe('waterproof');
  });
});

/* ── productUsageIcon ── */

describe('productUsageIcon', () => {
  it('maps 户外 to outdoor', () => {
    expect(productUsageIcon('户外')).toBe('outdoor');
  });

  it('maps uppercase OUTDOOR to outdoor', () => {
    expect(productUsageIcon('OUTDOOR')).toBe('outdoor');
  });

  it('maps 骑行 to cycling', () => {
    expect(productUsageIcon('骑行')).toBe('cycling');
  });

  it('maps 跑步 to running', () => {
    expect(productUsageIcon('跑步')).toBe('running');
  });

  it('maps 徒步 to hiking', () => {
    expect(productUsageIcon('徒步')).toBe('hiking');
  });

  it('maps 通勤 to urban', () => {
    expect(productUsageIcon('通勤')).toBe('urban');
  });

  it('falls back to input for unknown', () => {
    expect(productUsageIcon('nonexistent')).toBe('nonexistent');
  });

  it('falls back to outdoor for empty string', () => {
    expect(productUsageIcon('')).toBe('outdoor');
  });
});

/* ── contactDepartmentEnName ── */

describe('contactDepartmentEnName', () => {
  it('maps 公司总机 to Head Office', () => {
    expect(contactDepartmentEnName('公司总机')).toBe('Head Office');
  });

  it('maps 总经理 to General Manager', () => {
    expect(contactDepartmentEnName('总经理')).toBe('General Manager');
  });

  it('maps 成品部 to Finished Products', () => {
    expect(contactDepartmentEnName('成品部')).toBe('Finished Products');
  });

  it('maps 客户服务 to Customer Service', () => {
    expect(contactDepartmentEnName('客户服务')).toBe('Customer Service');
  });

  it('passes unknown through', () => {
    expect(contactDepartmentEnName('研发部')).toBe('研发部');
  });
});

/* ── contactPersonEnName ── */

describe('contactPersonEnName', () => {
  it('maps 张宏卫 to Hongwei Zhang', () => {
    expect(contactPersonEnName('张宏卫')).toBe('Hongwei Zhang');
  });

  it('maps 黄越 to Percy Huang', () => {
    expect(contactPersonEnName('黄越')).toBe('Percy Huang');
  });

  it('maps 石磊 to Lei Shi', () => {
    expect(contactPersonEnName('石磊')).toBe('Lei Shi');
  });

  it('passes unknown through', () => {
    expect(contactPersonEnName('张三')).toBe('张三');
  });
});

/* ── toAbsoluteUrl ── */

describe('toAbsoluteUrl', () => {
  it('returns absolute URL unchanged', () => {
    expect(toAbsoluteUrl('https://example.com/img.jpg')).toBe('https://example.com/img.jpg');
  });

  it('resolves relative path', () => {
    expect(toAbsoluteUrl('uploads/img.jpg')).toBe('http://localhost:1337/uploads/img.jpg');
  });

  it('handles leading slash', () => {
    expect(toAbsoluteUrl('/uploads/img.jpg')).toBe('http://localhost:1337/uploads/img.jpg');
  });
});
