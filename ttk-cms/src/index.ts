import type { Core } from '@strapi/strapi';

async function seedIfEmpty(strapi: Core.Strapi, uid: string, items: Array<Record<string, unknown>>) {
  const count = await strapi.documents(uid as never).count({});
  if (count > 0) return;

  for (const item of items) {
    await strapi.documents(uid as never).create({
      status: 'published',
      data: item,
    });
  }
}

async function seedNavigationLocales(strapi: Core.Strapi, items: Array<Record<string, unknown>>) {
  const navigationDocuments = strapi.documents('api::navigation.navigation' as never) as any;
  const existingNavigations = await navigationDocuments.findMany({
    status: 'published',
    limit: 100,
  });
  const existingLocales = new Set(
    (existingNavigations as Array<Record<string, unknown>>)
      .map((navigation) => navigation.navLocale)
      .filter((navLocale): navLocale is string => typeof navLocale === 'string')
  );

  for (const item of items) {
    const navLocale = item.navLocale;
    if (typeof navLocale !== 'string') continue;

    if (existingLocales.has(navLocale)) continue;

    await navigationDocuments.create({
      status: 'published',
      data: item,
    });
    existingLocales.add(navLocale);
  }
}

function resourceCategorySlug(value: unknown) {
  const map: Record<string, string> = {
    公司新闻: 'company-news',
    行业资讯: 'industry-insights',
    工艺知识: 'process-knowledge',
    产品知识: 'process-knowledge',
    产品手册: 'product-guides',
  };
  const key = String(value || '');
  return map[key] || key;
}

async function seedArticlesIfEmpty(strapi: Core.Strapi, items: Array<Record<string, unknown>>) {
  const count = await strapi.documents('api::article.article' as never).count({});
  if (count > 0) return;

  const categories = await strapi.documents('api::resource-category.resource-category' as never).findMany({
    limit: 100,
  });
  const categoriesBySlug = new Map(
    categories.map((category: Record<string, unknown>) => [category.slug, category.documentId])
  );

  for (const item of items) {
    const { category, ...article } = item;
    await strapi.documents('api::article.article' as never).create({
      status: 'published',
      data: {
        ...article,
        category: categoriesBySlug.get(resourceCategorySlug(category)),
      },
    });
  }
}

type FieldLabels = Record<string, { label: string; description?: string; placeholder?: string }>;

const contentManagerLabels: Record<string, FieldLabels> = {
  'api::product.product': {
    slug: {
      label: '页面地址（自动生成）',
      description: '系统根据中文产品名称自动生成；一般不用手动修改。',
    },
    series: { label: '产品系列', placeholder: '例如：风暴山行 / 野行防透 / 源起自然 / 特纱匠造' },
    nameZh: { label: '中文产品名称' },
    nameEn: { label: '英文产品名称' },
    code: { label: '产品编号' },
    composition: { label: '成分', placeholder: '例如：100%P / 92% Nylon 8% Spandex' },
    weight: { label: '克重' },
    yarn: { label: '纱支/纱线规格' },
    width: { label: '门幅' },
    density: { label: '密度/组织' },
    functions: { label: '功能标签', description: '系统保留字段；日常发布请使用后台菜单里的“产品”。' },
    usages: { label: '适用场景', description: '系统保留字段；日常发布请使用后台菜单里的“产品”。' },
    processes: { label: '适配工艺', description: '系统保留字段；日常发布请使用后台菜单里的“产品”。' },
    image: { label: '产品图片' },
    summaryZh: { label: '中文简介' },
    summaryEn: { label: '英文简介' },
  },
  'api::quick-product.quick-product': {
    name: { label: '中文产品名称（中文站显示）', placeholder: '例如：高弹防水软壳面料' },
    nameEn: { label: '英文产品名称（英文站显示）', description: '建议填写；如果暂时不填，英文站会临时回退显示中文名称。', placeholder: '例如：Ultra Elastic Softshell Fabric' },
    slug: {
      label: '页面地址（自动生成）',
      description: '系统根据产品名称自动生成；一般不用手动修改。',
    },
    code: { label: '产品编号' },
    series: {
      label: '产品系列（下拉选择）',
      description: '请选择：A_风暴山行、B_野行防透、C_源起自然、D_特纱匠造。',
    },
    composition: { label: '成分', placeholder: '例如：100%P / 92% Nylon 8% Spandex' },
    weight: { label: '克重' },
    functions: { label: '中文功能卖点（中文站显示）', description: '用逗号或换行分隔，像电商标签一样填写。', placeholder: '例如：防水, 防风, 透湿' },
    functionsEn: { label: '英文功能卖点（英文站显示）', description: '用英文逗号或换行分隔；建议和中文功能一一对应。', placeholder: '例如：Water Repellent, Windproof, Breathable' },
    functionIcons: { label: '功能图标（详情页显示，可选）', description: '点击添加功能图标：中文名称给中文站，英文名称给英文站；图标从下拉框选择，不需要填代码。' },
    usages: { label: '中文适用场景（中文站显示）', description: '用逗号或换行分隔。', placeholder: '例如：冲锋衣, 软壳, 骑行' },
    usagesEn: { label: '英文适用场景（英文站显示）', description: '用英文逗号或换行分隔；建议和中文场景一一对应。', placeholder: '例如：Rainwear, Softshell, Cycling' },
    usageIcons: { label: '场景图标（详情页显示，可选）', description: '点击添加场景图标：中文名称给中文站，英文名称给英文站；图标从下拉框选择，不需要填代码。' },
    processes: { label: '中文适配工艺（中文站显示）', description: '用逗号或换行分隔。', placeholder: '例如：干法涂层, 贴膜复合' },
    processesEn: { label: '英文适配工艺（英文站显示）', description: '用英文逗号或换行分隔；建议和中文工艺一一对应。', placeholder: '例如：Dry Coating, Lamination' },
    yarn: { label: '纱支/纱线规格' },
    width: { label: '门幅' },
    density: { label: '密度/组织' },
    summary: { label: '中文产品简介（中文站显示）' },
    summaryEn: { label: '英文产品简介（英文站显示）', description: '建议填写；如果暂时不填，英文站会临时回退显示中文简介。' },
    image: { label: '产品图片' },
  },
  'api::article.article': {
    slug: { label: '页面地址（自动生成）', description: '系统根据中文标题自动生成；一般不用手动修改。' },
    category: { label: '文章分类', placeholder: '公司新闻 / 行业资讯 / 工艺知识 / 产品手册' },
    date: { label: '发布日期' },
    titleZh: { label: '中文标题' },
    titleEn: { label: '英文标题' },
    summaryZh: { label: '中文摘要' },
    summaryEn: { label: '英文摘要' },
    heroImage: { label: '封面图片' },
    bodyZh: { label: '中文正文' },
    bodyEn: { label: '英文正文' },
    tagsZh: { label: '中文标签' },
    tagsEn: { label: '英文标签' },
  },
  'api::process.process': {
    slug: { label: '页面地址（自动生成）', description: '系统根据中文工艺名称自动生成；一般不用手动修改。' },
    zh: { label: '中文工艺名称' },
    en: { label: '英文工艺名称' },
    summaryZh: { label: '中文摘要' },
    summaryEn: { label: '英文摘要' },
    heroImage: { label: '工艺封面图' },
    applicationsZh: { label: '中文应用场景' },
    applicationsEn: { label: '英文应用场景' },
    introZh: { label: '中文详细介绍' },
    introEn: { label: '英文详细介绍' },
    slides: { label: '工艺介绍模块' },
    flowZh: { label: '中文流程步骤' },
    flowEn: { label: '英文流程步骤' },
    capabilities: { label: '工艺能力参数' },
    qualityZh: { label: '中文品质控制' },
    qualityEn: { label: '英文品质控制' },
    notesZh: { label: '中文注意事项' },
    notesEn: { label: '英文注意事项' },
    faqs: { label: '常见问题' },
  },
  'api::contact-department.contact-department': {
    departmentZh: { label: '中文部门名称' },
    departmentEn: { label: '英文部门名称' },
    personZh: { label: '中文联系人' },
    personEn: { label: '英文联系人' },
    mobile: { label: '手机' },
    phone: { label: '电话' },
    fax: { label: '传真' },
    email: { label: '邮箱' },
    sortOrder: { label: '排序', description: '数字越小越靠前。' },
    isActive: { label: '是否启用' },
    noteZh: { label: '中文备注' },
    noteEn: { label: '英文备注' },
  },
  'api::resource-category.resource-category': {
    slug: { label: '页面地址（自动生成）' },
    zh: { label: '中文分类名称' },
    en: { label: '英文分类名称' },
  },
  'api::navigation.navigation': {
    menuName: { label: '菜单名称', description: '列表页显示用，例如：中文菜单 / 英文菜单。' },
    navLocale: { label: '语言', description: 'zh = 中文菜单；en = 英文菜单。', placeholder: 'zh 或 en' },
    menuItems: {
      label: '导航菜单',
      description: '像 WordPress 一样添加菜单：先添加一级菜单，再在菜单项里添加二级/三级菜单。',
    },
    items: { label: '旧版 JSON 菜单', description: '系统兼容字段，不建议手动编辑。' },
  },
  'api::homepage-banner.homepage-banner': {
    homeLocale: { label: '语言', description: 'zh = 中文首页；en = 英文首页。' },
    title: { label: '主标题', placeholder: '例如：涂泰克 / TTK Tutaike' },
    subtitle: { label: '副标题', placeholder: '一句话说明这张 Banner 的主题。' },
    description: { label: '详细说明', description: '可选，建议 1-2 句话，不要太长。' },
    eyebrow: { label: '顶部小标题', placeholder: '例如：BORN FOR FUNCTIONAL FABRIC' },
    image: { label: 'Banner 图片', description: '建议上传横向高清图，推荐比例约 16:9 或 21:9。' },
    imageUrl: { label: '图片地址', description: '可选：如果不用上传图片，也可以填写 /banner/slide-01.jpg 这类地址。' },
    primaryLabel: { label: '主按钮文字', placeholder: '例如：了解涂泰克 / 获取报价' },
    primaryHref: { label: '主按钮链接', placeholder: '例如：/zh/about/company/' },
    secondaryLabel: { label: '副按钮文字' },
    secondaryHref: { label: '副按钮链接' },
    sortOrder: { label: '排序', description: '数字越小越靠前。' },
    isActive: { label: '是否显示' },
  },
  'api::homepage-faq.homepage-faq': {
    homeLocale: { label: '语言', description: 'zh = 中文首页；en = 英文首页。' },
    question: { label: '问题' },
    answer: { label: '回答' },
    sortOrder: { label: '排序', description: '数字越小越靠前。' },
    isActive: { label: '是否显示' },
  },
  'api::inquiry.inquiry': {
    name: { label: '姓名 / 公司' },
    email: { label: '邮箱' },
    phone: { label: '电话' },
    inquiry: { label: '需求描述' },
    locale: { label: '语言' },
  },
};

const componentManagerLabels: Record<string, FieldLabels> = {
  'navigation.menu-item': {
    key: { label: '菜单标识', description: '系统识别用，可留空。' },
    label: { label: '菜单名称', placeholder: '例如：首页 / 产品中心' },
    href: { label: '链接地址', placeholder: '例如：/zh/products/' },
    sortOrder: { label: '排序', description: '数字越小越靠前。' },
    isActive: { label: '是否显示' },
    openInNewTab: { label: '新窗口打开' },
    children: { label: '二级菜单', description: '需要下拉菜单时，在这里添加二级菜单项。' },
  },
  'navigation.sub-menu-item': {
    label: { label: '菜单名称', placeholder: '例如：干法涂层' },
    href: { label: '链接地址', placeholder: '例如：/zh/processes/dry-coating/' },
    sortOrder: { label: '排序', description: '数字越小越靠前。' },
    isActive: { label: '是否显示' },
    openInNewTab: { label: '新窗口打开' },
    children: { label: '三级菜单', description: '一般不用填写；只有需要第三级下拉菜单时再添加。' },
  },
  'navigation.third-menu-item': {
    label: { label: '菜单名称' },
    href: { label: '链接地址' },
    sortOrder: { label: '排序', description: '数字越小越靠前。' },
    isActive: { label: '是否显示' },
    openInNewTab: { label: '新窗口打开' },
  },
  'product.function-icon': {
    labelZh: { label: '中文名称', placeholder: '例如：防水 / 防风 / 高弹' },
    labelEn: { label: '英文名称', placeholder: '例如：Water Repellent / Windproof / High Stretch' },
    icon: { label: '图标', description: '从下拉框选择，不需要填写代码。' },
    sortOrder: { label: '排序', description: '数字越小越靠前。' },
  },
  'product.usage-icon': {
    labelZh: { label: '中文名称', placeholder: '例如：户外 / 骑行 / 跑步 / 软壳' },
    labelEn: { label: '英文名称', placeholder: '例如：OUTDOOR / CYCLING / RUNNING / SOFTSHELL' },
    icon: { label: '图标', description: '从下拉框选择，不需要填写代码。' },
    sortOrder: { label: '排序', description: '数字越小越靠前。' },
  },
};

function normalizeMenuItems(value: unknown) {
  if (!Array.isArray(value)) return [];

  return value
    .map((item, index) => {
      if (!item || typeof item !== 'object') return null;
      const record = item as Record<string, unknown>;
      const children = normalizeMenuItems(record.children).map(({ key, ...child }) => child);

      return {
        key: typeof record.key === 'string' ? record.key : '',
        label: String(record.label || ''),
        href: String(record.href || ''),
        sortOrder: index + 1,
        isActive: true,
        openInNewTab: false,
        children,
      };
    })
    .filter((item) => item && item.label && item.href);
}

function parseNavigationItems(value: unknown) {
  if (Array.isArray(value)) return value;
  if (typeof value !== 'string') return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function migrateNavigationMenuItems(strapi: Core.Strapi) {
  const navigationDocuments = strapi.documents('api::navigation.navigation' as never) as any;
  const navigations = await navigationDocuments.findMany({
    limit: 100,
    populate: {
      menuItems: {
        populate: {
          children: {
            populate: {
              children: true,
            },
          },
        },
      },
    },
  });

  for (const navigation of navigations as Array<Record<string, unknown>>) {
    if (Array.isArray(navigation.menuItems) && navigation.menuItems.length > 0) continue;

    const legacyItems = parseNavigationItems(navigation.items);
    const menuItems = normalizeMenuItems(legacyItems);
    if (!menuItems.length || typeof navigation.documentId !== 'string') continue;

    await navigationDocuments.update({
      documentId: navigation.documentId,
      data: { menuItems },
    });

    await navigationDocuments.publish({
      documentId: navigation.documentId,
    });
  }
}

async function syncNavigationNames(strapi: Core.Strapi) {
  const navigationDocuments = strapi.documents('api::navigation.navigation' as never) as any;
  const navigations = await navigationDocuments.findMany({
    limit: 100,
  });
  const names: Record<string, string> = {
    zh: '中文菜单',
    en: '英文菜单',
  };

  for (const navigation of navigations as Array<Record<string, unknown>>) {
    const navLocale = typeof navigation.navLocale === 'string' ? navigation.navLocale : '';
    const menuName = names[navLocale];
    if (!menuName || navigation.menuName === menuName || typeof navigation.documentId !== 'string') continue;

    await navigationDocuments.update({
      documentId: navigation.documentId,
      data: { menuName },
    });

    await navigationDocuments.publish({
      documentId: navigation.documentId,
    });
  }
}

async function syncNavigationFromFallback(strapi: Core.Strapi) {
  const navigationDocuments = strapi.documents('api::navigation.navigation' as never) as any;
  const navigations = await navigationDocuments.findMany({
    status: 'published',
    limit: 100,
    populate: {
      menuItems: {
        populate: {
          children: {
            populate: {
              children: true,
            },
          },
        },
      },
    },
  });

  const fullData: Record<string, { menuItems: Array<Record<string, unknown>>; items: Array<Record<string, unknown>> }> = {
    zh: {
      menuItems: [
        { key: 'home', label: '首页', href: '/zh/', sortOrder: 1, isActive: true },
        {
          key: 'products',
          label: '产品中心',
          href: '/zh/products/',
          sortOrder: 2,
          isActive: true,
          children: [
            { label: '风暴山行', href: '/zh/products/', sortOrder: 1, isActive: true },
            { label: '野行防透', href: '/zh/products/', sortOrder: 2, isActive: true },
            { label: '源起自然', href: '/zh/products/', sortOrder: 3, isActive: true },
            { label: '特纱匠造', href: '/zh/products/', sortOrder: 4, isActive: true },
            { label: '产品系列对比', href: '/zh/products/compare/', sortOrder: 5, isActive: true },
          ],
        },
        {
          key: 'membranes',
          label: '膜材',
          href: '/zh/membranes/',
          sortOrder: 3,
          isActive: true,
          children: [
            { label: '涂睿特膜材', href: '/zh/membranes/turight/', sortOrder: 1, isActive: true },
            { label: '涂睿适膜材', href: '/zh/membranes/turis/', sortOrder: 2, isActive: true },
          ],
        },
        {
          key: 'processes',
          label: '部门·工艺中心',
          href: '/zh/processes/',
          sortOrder: 4,
          isActive: true,
          children: [
            { label: '干法涂层部', href: '/zh/processes/dry-coating/', sortOrder: 1, isActive: true },
            { label: '湿法涂层部', href: '/zh/processes/wet-coating/', sortOrder: 2, isActive: true },
            { label: '小湿法涂层部', href: '/zh/processes/mini-wet-coating/', sortOrder: 3, isActive: true },
            { label: '贴膜复合部', href: '/zh/processes/lamination/', sortOrder: 4, isActive: true },
            { label: '转移涂层部', href: '/zh/processes/transfer-coating/', sortOrder: 5, isActive: true },
            { label: '滚涂印花部', href: '/zh/processes/roller-printing/', sortOrder: 6, isActive: true },
            { label: '精品压光部', href: '/zh/processes/calendering/', sortOrder: 7, isActive: true },
            { label: '检测中心', href: '/zh/processes/test-centre/', sortOrder: 8, isActive: true },
            { label: '贸易部', href: '/zh/processes/trading/', sortOrder: 9, isActive: true },
            { label: '工艺对比', href: '/zh/processes/compare/', sortOrder: 10, isActive: true },
          ],
        },
        {
          key: 'resources',
          label: '资源中心',
          href: '/zh/resources/',
          sortOrder: 5,
          isActive: true,
          children: [
            { label: '公司新闻', href: '/zh/resources/company-news/', sortOrder: 1, isActive: true },
            { label: '行业资讯', href: '/zh/resources/industry-insights/', sortOrder: 2, isActive: true },
            { label: '工艺知识', href: '/zh/resources/process-knowledge/', sortOrder: 3, isActive: true },
            { label: '产品手册', href: '/zh/resources/product-guides/', sortOrder: 4, isActive: true },
          ],
        },
        {
          key: 'about',
          label: '关于我们',
          href: '/zh/about/',
          sortOrder: 6,
          isActive: true,
          children: [
            { label: '品牌背书', href: '/zh/about/brand/', sortOrder: 1, isActive: true },
            { label: '关于涂泰克', href: '/zh/about/company/', sortOrder: 2, isActive: true },
            { label: '企业文化', href: '/zh/about/culture/', sortOrder: 3, isActive: true },
          ],
        },
        { key: 'contact', label: '联系我们', href: '/zh/contact/', sortOrder: 7, isActive: true },
      ],
      items: [
        { key: 'home', label: '首页', href: '/zh/' },
        {
          key: 'products',
          label: '产品中心',
          href: '/zh/products/',
          children: [
            { label: '风暴山行', href: '/zh/products/' },
            { label: '野行防透', href: '/zh/products/' },
            { label: '源起自然', href: '/zh/products/' },
            { label: '特纱匠造', href: '/zh/products/' },
            { label: '产品系列对比', href: '/zh/products/compare/' },
          ],
        },
        {
          key: 'membranes',
          label: '膜材',
          href: '/zh/membranes/',
          children: [
            { label: '涂睿特膜材', href: '/zh/membranes/turight/' },
            { label: '涂睿适膜材', href: '/zh/membranes/turis/' },
          ],
        },
        {
          key: 'processes',
          label: '部门·工艺中心',
          href: '/zh/processes/',
          children: [
            { label: '干法涂层部', href: '/zh/processes/dry-coating/' },
            { label: '湿法涂层部', href: '/zh/processes/wet-coating/' },
            { label: '小湿法涂层部', href: '/zh/processes/mini-wet-coating/' },
            { label: '贴膜复合部', href: '/zh/processes/lamination/' },
            { label: '转移涂层部', href: '/zh/processes/transfer-coating/' },
            { label: '滚涂印花部', href: '/zh/processes/roller-printing/' },
            { label: '精品压光部', href: '/zh/processes/calendering/' },
            { label: '检测中心', href: '/zh/processes/test-centre/' },
            { label: '贸易部', href: '/zh/processes/trading/' },
            { label: '工艺对比', href: '/zh/processes/compare/' },
          ],
        },
        {
          key: 'resources',
          label: '资源中心',
          href: '/zh/resources/',
          children: [
            { label: '公司新闻', href: '/zh/resources/company-news/' },
            { label: '行业资讯', href: '/zh/resources/industry-insights/' },
            { label: '工艺知识', href: '/zh/resources/process-knowledge/' },
            { label: '产品手册', href: '/zh/resources/product-guides/' },
          ],
        },
        {
          key: 'about',
          label: '关于我们',
          href: '/zh/about/',
          children: [
            { label: '品牌背书', href: '/zh/about/brand/' },
            { label: '关于涂泰克', href: '/zh/about/company/' },
            { label: '企业文化', href: '/zh/about/culture/' },
          ],
        },
        { key: 'contact', label: '联系我们', href: '/zh/contact/' },
      ],
    },
    en: {
      menuItems: [
        { key: 'home', label: 'Home', href: '/en/', sortOrder: 1, isActive: true },
        {
          key: 'products',
          label: 'Products',
          href: '/en/products/',
          sortOrder: 2,
          isActive: true,
          children: [
            { label: 'WINDSTORM MOUNTAIN TREK', href: '/en/products/', sortOrder: 1, isActive: true },
            { label: 'FUNCTION MEMBRANE', href: '/en/products/', sortOrder: 2, isActive: true },
            { label: 'ECO-FABRIC', href: '/en/products/', sortOrder: 3, isActive: true },
            { label: 'TECH YARN', href: '/en/products/', sortOrder: 4, isActive: true },
            { label: 'Product Comparison', href: '/en/products/compare/', sortOrder: 5, isActive: true },
          ],
        },
        {
          key: 'membranes',
          label: 'Membranes',
          href: '/en/membranes/',
          sortOrder: 3,
          isActive: true,
          children: [
            { label: 'TURIGHT Membrane', href: '/en/membranes/turight/', sortOrder: 1, isActive: true },
            { label: 'TURIS Membrane', href: '/en/membranes/turis/', sortOrder: 2, isActive: true },
          ],
        },
        {
          key: 'processes',
          label: 'Departments & Processes',
          href: '/en/processes/',
          sortOrder: 4,
          isActive: true,
          children: [
            { label: 'Dry Coating', href: '/en/processes/dry-coating/', sortOrder: 1, isActive: true },
            { label: 'Wet Coating', href: '/en/processes/wet-coating/', sortOrder: 2, isActive: true },
            { label: 'Mini Wet Coating', href: '/en/processes/mini-wet-coating/', sortOrder: 3, isActive: true },
            { label: 'Lamination', href: '/en/processes/lamination/', sortOrder: 4, isActive: true },
            { label: 'Transfer Coating', href: '/en/processes/transfer-coating/', sortOrder: 5, isActive: true },
            { label: 'Roller Printing', href: '/en/processes/roller-printing/', sortOrder: 6, isActive: true },
            { label: 'Calendering', href: '/en/processes/calendering/', sortOrder: 7, isActive: true },
            { label: 'Test Centre', href: '/en/processes/test-centre/', sortOrder: 8, isActive: true },
            { label: 'Trading Dept.', href: '/en/processes/trading/', sortOrder: 9, isActive: true },
            { label: 'Process Comparison', href: '/en/processes/compare/', sortOrder: 10, isActive: true },
          ],
        },
        {
          key: 'resources',
          label: 'Resources',
          href: '/en/resources/',
          sortOrder: 5,
          isActive: true,
          children: [
            { label: 'Company News', href: '/en/resources/company-news/', sortOrder: 1, isActive: true },
            { label: 'Industry Insights', href: '/en/resources/industry-insights/', sortOrder: 2, isActive: true },
            { label: 'Process Knowledge', href: '/en/resources/process-knowledge/', sortOrder: 3, isActive: true },
            { label: 'Product Guides', href: '/en/resources/product-guides/', sortOrder: 4, isActive: true },
          ],
        },
        {
          key: 'about',
          label: 'About',
          href: '/en/about/',
          sortOrder: 6,
          isActive: true,
          children: [
            { label: 'Brand Backing', href: '/en/about/brand/', sortOrder: 1, isActive: true },
            { label: 'About Tutaike', href: '/en/about/company/', sortOrder: 2, isActive: true },
            { label: 'Culture', href: '/en/about/culture/', sortOrder: 3, isActive: true },
          ],
        },
        { key: 'contact', label: 'Contact', href: '/en/contact/', sortOrder: 7, isActive: true },
      ],
      items: [
        { key: 'home', label: 'Home', href: '/en/' },
        {
          key: 'products',
          label: 'Products',
          href: '/en/products/',
          children: [
            { label: 'WINDSTORM MOUNTAIN TREK', href: '/en/products/' },
            { label: 'FUNCTION MEMBRANE', href: '/en/products/' },
            { label: 'ECO-FABRIC', href: '/en/products/' },
            { label: 'TECH YARN', href: '/en/products/' },
            { label: 'Product Comparison', href: '/en/products/compare/' },
          ],
        },
        {
          key: 'membranes',
          label: 'Membranes',
          href: '/en/membranes/',
          children: [
            { label: 'TURIGHT Membrane', href: '/en/membranes/turight/' },
            { label: 'TURIS Membrane', href: '/en/membranes/turis/' },
          ],
        },
        {
          key: 'processes',
          label: 'Departments & Processes',
          href: '/en/processes/',
          children: [
            { label: 'Dry Coating', href: '/en/processes/dry-coating/' },
            { label: 'Wet Coating', href: '/en/processes/wet-coating/' },
            { label: 'Mini Wet Coating', href: '/en/processes/mini-wet-coating/' },
            { label: 'Lamination', href: '/en/processes/lamination/' },
            { label: 'Transfer Coating', href: '/en/processes/transfer-coating/' },
            { label: 'Roller Printing', href: '/en/processes/roller-printing/' },
            { label: 'Calendering', href: '/en/processes/calendering/' },
            { label: 'Test Centre', href: '/en/processes/test-centre/' },
            { label: 'Trading Dept.', href: '/en/processes/trading/' },
            { label: 'Process Comparison', href: '/en/processes/compare/' },
          ],
        },
        {
          key: 'resources',
          label: 'Resources',
          href: '/en/resources/',
          children: [
            { label: 'Company News', href: '/en/resources/company-news/' },
            { label: 'Industry Insights', href: '/en/resources/industry-insights/' },
            { label: 'Process Knowledge', href: '/en/resources/process-knowledge/' },
            { label: 'Product Guides', href: '/en/resources/product-guides/' },
          ],
        },
        {
          key: 'about',
          label: 'About',
          href: '/en/about/',
          children: [
            { label: 'Brand Backing', href: '/en/about/brand/' },
            { label: 'About Tutaike', href: '/en/about/company/' },
            { label: 'Culture', href: '/en/about/culture/' },
          ],
        },
        { key: 'contact', label: 'Contact', href: '/en/contact/' },
      ],
    },
  };

  for (const navigation of navigations as Array<Record<string, unknown>>) {
    const navLocale = typeof navigation.navLocale === 'string' ? navigation.navLocale : '';
    const localeData = fullData[navLocale];
    if (!localeData || typeof navigation.documentId !== 'string') continue;

    const { menuItems, items } = localeData;
    await navigationDocuments.update({
      documentId: navigation.documentId,
      data: { menuItems, items },
    });

    await navigationDocuments.publish({
      documentId: navigation.documentId,
    });
  }
}

function normalizeQuickProductSeriesValue(value: unknown) {
  const map: Record<string, string> = {
    风暴山行: 'A_风暴山行',
    野行防透: 'B_野行防透',
    源起自然: 'C_源起自然',
    特纱匠造: 'D_特纱匠造',
    windstorm: 'A_风暴山行',
    'function-membrane': 'B_野行防透',
    'eco-fabric': 'C_源起自然',
    'tech-yarn': 'D_特纱匠造',
  };
  const series = String(value || '');
  return map[series] || series;
}

async function migrateQuickProductSeriesValues(strapi: Core.Strapi) {
  const quickProductDocuments = strapi.documents('api::quick-product.quick-product' as never) as any;
  const quickProducts = await quickProductDocuments.findMany({
    limit: 1000,
  });

  for (const product of quickProducts as Array<Record<string, unknown>>) {
    const nextSeries = normalizeQuickProductSeriesValue(product.series);
    if (!nextSeries || product.series === nextSeries || typeof product.documentId !== 'string') continue;

    await quickProductDocuments.update({
      documentId: product.documentId,
      data: { series: nextSeries },
    });

    if (product.publishedAt) {
      await quickProductDocuments.publish({
        documentId: product.documentId,
      });
    }
  }

  const map: Record<string, string> = {
    风暴山行: 'A_风暴山行',
    野行防透: 'B_野行防透',
    源起自然: 'C_源起自然',
    特纱匠造: 'D_特纱匠造',
    windstorm: 'A_风暴山行',
    'function-membrane': 'B_野行防透',
    'eco-fabric': 'C_源起自然',
    'tech-yarn': 'D_特纱匠造',
  };

  for (const [from, to] of Object.entries(map)) {
    await strapi.db.connection('quick_products').where({ series: from }).update({ series: to });
  }
}

async function fillQuickProductEnglishSamples(strapi: Core.Strapi) {
  const samples = [
    {
      slug: 'elastic-waterproof-softshell',
      name_en: 'Elastic Water-Repellent Softshell Fabric',
      functions_en: 'High Stretch, Windproof, Water Repellent',
      usages_en: 'Softshell, Outdoor, Hiking',
      processes_en: 'Dry Coating, Lamination',
      summary_en:
        'A softshell fabric solution for outdoor jackets, hiking and commuter performance apparel, balancing stretch, wind resistance and water-repellent finishing.',
    },
    {
      slug: 'recycled-functional-fabric',
      name_en: 'Recycled Functional Fabric',
      functions_en: 'Recycled, Water Repellent, Lightweight',
      usages_en: 'Urban, Eco Apparel, Sustainable Collection',
      processes_en: 'Dry Coating, Roller Printing, Calendering',
      summary_en:
        'A recycled functional fabric for sustainable product lines, lightweight commuter apparel and eco-focused brand collections.',
    },
  ];

  for (const sample of samples) {
    await strapi.db
      .connection('quick_products')
      .where({ slug: sample.slug })
      .where((builder) => {
        builder.whereNull('name_en').orWhere({ name_en: '' });
      })
      .update(sample);
  }
}

async function migrateHomepageLocaleFields(strapi: Core.Strapi) {
  const tables = ['homepage_banners', 'homepage_faqs'];

  for (const table of tables) {
    const hasTable = await strapi.db.connection.schema.hasTable(table);
    if (!hasTable) continue;

    const hasOldLocale = await strapi.db.connection.schema.hasColumn(table, 'locale');
    const hasHomeLocale = await strapi.db.connection.schema.hasColumn(table, 'home_locale');
    if (!hasOldLocale || !hasHomeLocale) continue;

    await strapi.db
      .connection(table)
      .whereNull('home_locale')
      .whereIn('locale', ['zh', 'en'])
      .update({
        home_locale: strapi.db.connection.ref('locale'),
      });
  }
}

async function applyContentManagerLabels(strapi: Core.Strapi) {
  for (const [uid, labels] of Object.entries(contentManagerLabels)) {
    const key = `plugin_content_manager_configuration_content_types::${uid}`;
    const row = await strapi.db.connection('strapi_core_store_settings').where({ key }).first();
    if (!row?.value) continue;

    const config = JSON.parse(row.value);
    config.metadatas = config.metadatas || {};
    config.settings = config.settings || {};
    config.layouts = config.layouts || {};

    for (const [fieldName, fieldConfig] of Object.entries(labels)) {
      const metadata = config.metadatas[fieldName];
      if (!metadata) continue;

      metadata.edit = {
        ...(metadata.edit || {}),
        label: fieldConfig.label,
        description: fieldConfig.description ?? metadata.edit?.description ?? '',
        placeholder: fieldConfig.placeholder ?? metadata.edit?.placeholder ?? '',
      };

      metadata.list = {
        ...(metadata.list || {}),
        label: fieldConfig.label,
      };
    }

    if (uid === 'api::article.article') {
      config.settings.mainField = 'titleZh';
      config.settings.defaultSortBy = 'date';
      config.settings.defaultSortOrder = 'DESC';
      config.layouts.list = ['titleZh', 'category', 'date', 'publishedAt'];
      config.layouts.edit = [
        [{ name: 'titleZh', size: 8 }, { name: 'date', size: 4 }],
        [{ name: 'category', size: 6 }, { name: 'slug', size: 6 }],
        [{ name: 'summaryZh', size: 12 }],
        [{ name: 'bodyZh', size: 12 }],
        [{ name: 'heroImage', size: 6 }, { name: 'tagsZh', size: 6 }],
        [{ name: 'titleEn', size: 6 }, { name: 'summaryEn', size: 6 }],
        [{ name: 'bodyEn', size: 12 }],
        [{ name: 'tagsEn', size: 12 }],
      ];
      if (config.metadatas.category?.edit) {
        config.metadatas.category.edit.mainField = 'zh';
        config.metadatas.category.edit.description = '点击选择已有分类；分类在“资源分类”里维护。';
        config.metadatas.category.edit.placeholder = '';
      }
      if (config.metadatas.category?.list) {
        config.metadatas.category.list.sortable = false;
        config.metadatas.category.list.searchable = false;
      }
    }

    if (uid === 'api::resource-category.resource-category') {
      config.settings.mainField = 'zh';
      config.settings.defaultSortBy = 'zh';
      config.settings.defaultSortOrder = 'ASC';
      config.layouts.list = ['zh', 'slug', 'en'];
      config.layouts.edit = [
        [{ name: 'zh', size: 6 }, { name: 'en', size: 6 }],
        [{ name: 'slug', size: 12 }],
      ];
    }

    if (uid === 'api::product.product') {
      config.settings.mainField = 'nameZh';
      config.settings.defaultSortBy = 'nameZh';
      config.layouts.list = ['nameZh', 'series', 'code', 'weight', 'publishedAt'];
    }

    if (uid === 'api::quick-product.quick-product') {
      config.settings.mainField = 'name';
      config.settings.defaultSortBy = 'name';
      config.layouts.list = ['name', 'nameEn', 'series', 'code', 'publishedAt'];
      config.layouts.edit = [
        [{ name: 'name', size: 6 }, { name: 'nameEn', size: 6 }],
        [{ name: 'code', size: 6 }, { name: 'series', size: 6 }],
        [{ name: 'image', size: 6 }],
        [{ name: 'summary', size: 6 }, { name: 'summaryEn', size: 6 }],
        [{ name: 'functions', size: 6 }, { name: 'functionsEn', size: 6 }],
        [{ name: 'usages', size: 6 }, { name: 'usagesEn', size: 6 }],
        [{ name: 'processes', size: 6 }, { name: 'processesEn', size: 6 }],
        [{ name: 'composition', size: 6 }, { name: 'weight', size: 6 }],
        [{ name: 'yarn', size: 4 }, { name: 'width', size: 4 }, { name: 'density', size: 4 }],
        [{ name: 'functionIcons', size: 12 }],
        [{ name: 'usageIcons', size: 12 }],
        [{ name: 'slug', size: 6 }],
      ];
      if (config.metadatas.slug?.edit) {
        config.metadatas.slug.edit.visible = false;
      }
    }

    if (uid === 'api::navigation.navigation') {
      config.settings.mainField = 'menuName';
      config.settings.defaultSortBy = 'navLocale';
      config.layouts.list = ['menuName', 'navLocale', 'updatedAt', 'publishedAt'];
      config.layouts.edit = [
        [{ name: 'menuName', size: 6 }, { name: 'navLocale', size: 6 }],
        [{ name: 'menuItems', size: 12 }],
        [{ name: 'items', size: 12 }],
      ];
      if (config.metadatas.items?.edit) {
        config.metadatas.items.edit.visible = false;
      }
      if (config.metadatas.menuItems?.edit) {
        config.metadatas.menuItems.edit.label = '导航菜单';
        config.metadatas.menuItems.edit.description = '点击“添加一级菜单项”，填写菜单名称和链接；需要下拉菜单时，在该菜单项里继续添加二级菜单。';
      }
    }

    if (uid === 'api::homepage-banner.homepage-banner') {
      config.settings.mainField = 'title';
      config.settings.defaultSortBy = 'sortOrder';
      config.settings.defaultSortOrder = 'ASC';
      config.layouts.list = ['title', 'homeLocale', 'sortOrder', 'isActive', 'publishedAt'];
      config.layouts.edit = [
        [{ name: 'homeLocale', size: 4 }, { name: 'sortOrder', size: 4 }, { name: 'isActive', size: 4 }],
        [{ name: 'title', size: 6 }, { name: 'eyebrow', size: 6 }],
        [{ name: 'subtitle', size: 12 }],
        [{ name: 'description', size: 12 }],
        [{ name: 'image', size: 6 }, { name: 'imageUrl', size: 6 }],
        [{ name: 'primaryLabel', size: 6 }, { name: 'primaryHref', size: 6 }],
        [{ name: 'secondaryLabel', size: 6 }, { name: 'secondaryHref', size: 6 }],
      ];
    }

    if (uid === 'api::homepage-faq.homepage-faq') {
      config.settings.mainField = 'question';
      config.settings.defaultSortBy = 'sortOrder';
      config.settings.defaultSortOrder = 'ASC';
      config.layouts.list = ['question', 'homeLocale', 'sortOrder', 'isActive', 'publishedAt'];
      config.layouts.edit = [
        [{ name: 'homeLocale', size: 4 }, { name: 'sortOrder', size: 4 }, { name: 'isActive', size: 4 }],
        [{ name: 'question', size: 12 }],
        [{ name: 'answer', size: 12 }],
      ];
    }

    if (uid === 'api::inquiry.inquiry') {
      config.settings.mainField = 'name';
      config.settings.defaultSortBy = 'createdAt';
      config.settings.defaultSortOrder = 'DESC';
      config.layouts.list = ['name', 'email', 'locale', 'createdAt'];
      config.layouts.edit = [
        [{ name: 'name', size: 6 }, { name: 'email', size: 6 }],
        [{ name: 'phone', size: 6 }, { name: 'locale', size: 6 }],
        [{ name: 'inquiry', size: 12 }],
      ];
    }

    await strapi.db.connection('strapi_core_store_settings').where({ key }).update({
      value: JSON.stringify(config),
    });
  }
}

async function applyComponentManagerLabels(strapi: Core.Strapi) {
  for (const [uid, labels] of Object.entries(componentManagerLabels)) {
    const key = `plugin_content_manager_configuration_components::${uid}`;
    const row = await strapi.db.connection('strapi_core_store_settings').where({ key }).first();
    if (!row?.value) continue;

    const config = JSON.parse(row.value);
    config.metadatas = config.metadatas || {};
    config.settings = {
      ...(config.settings || {}),
      mainField: uid.startsWith('product.') ? 'labelZh' : 'label',
      defaultSortBy: 'sortOrder',
      defaultSortOrder: 'ASC',
    };

    for (const [fieldName, fieldConfig] of Object.entries(labels)) {
      const metadata = config.metadatas[fieldName];
      if (!metadata) continue;

      metadata.edit = {
        ...(metadata.edit || {}),
        label: fieldConfig.label,
        description: fieldConfig.description ?? metadata.edit?.description ?? '',
        placeholder: fieldConfig.placeholder ?? metadata.edit?.placeholder ?? '',
      };
      metadata.list = {
        ...(metadata.list || {}),
        label: fieldConfig.label,
      };
    }

    if (uid === 'navigation.menu-item') {
      config.layouts = {
        ...(config.layouts || {}),
        list: ['label', 'href', 'sortOrder'],
        edit: [
          [{ name: 'label', size: 6 }, { name: 'href', size: 6 }],
          [{ name: 'sortOrder', size: 4 }, { name: 'isActive', size: 4 }, { name: 'openInNewTab', size: 4 }],
          [{ name: 'children', size: 12 }],
          [{ name: 'key', size: 6 }],
        ],
      };
      if (config.metadatas.key?.edit) config.metadatas.key.edit.visible = false;
    }

    if (uid === 'navigation.sub-menu-item') {
      config.layouts = {
        ...(config.layouts || {}),
        list: ['label', 'href', 'sortOrder'],
        edit: [
          [{ name: 'label', size: 6 }, { name: 'href', size: 6 }],
          [{ name: 'sortOrder', size: 4 }, { name: 'isActive', size: 4 }, { name: 'openInNewTab', size: 4 }],
          [{ name: 'children', size: 12 }],
        ],
      };
    }

    if (uid === 'navigation.third-menu-item') {
      config.layouts = {
        ...(config.layouts || {}),
        list: ['label', 'href', 'sortOrder'],
        edit: [
          [{ name: 'label', size: 6 }, { name: 'href', size: 6 }],
          [{ name: 'sortOrder', size: 4 }, { name: 'isActive', size: 4 }, { name: 'openInNewTab', size: 4 }],
        ],
      };
    }

    await strapi.db.connection('strapi_core_store_settings').where({ key }).update({
      value: JSON.stringify(config),
    });
  }
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await applyContentManagerLabels(strapi);
    await applyComponentManagerLabels(strapi);
    await migrateNavigationMenuItems(strapi);
    await syncNavigationNames(strapi);
    await syncNavigationFromFallback(strapi);
    await migrateQuickProductSeriesValues(strapi);
    await fillQuickProductEnglishSamples(strapi);
    await migrateHomepageLocaleFields(strapi);

    await seedNavigationLocales(strapi, [
      {
        navLocale: 'zh',
        menuName: '中文菜单',
        menuItems: [
          { key: 'home', label: '首页', href: '/zh/', sortOrder: 1, isActive: true },
          {
            key: 'products',
            label: '产品中心',
            href: '/zh/products/',
            sortOrder: 2,
            isActive: true,
            children: [
              { label: '风暴山行', href: '/zh/products/', sortOrder: 1, isActive: true },
              { label: '野行防透', href: '/zh/products/', sortOrder: 2, isActive: true },
              { label: '源起自然', href: '/zh/products/', sortOrder: 3, isActive: true },
              { label: '特纱匠造', href: '/zh/products/', sortOrder: 4, isActive: true },
              { label: '产品系列对比', href: '/zh/products/compare/', sortOrder: 5, isActive: true },
            ],
          },
          {
            key: 'membranes',
            label: '膜材',
            href: '/zh/membranes/',
            sortOrder: 3,
            isActive: true,
            children: [
              { label: '涂睿特膜材', href: '/zh/membranes/turight/', sortOrder: 1, isActive: true },
              { label: '涂睿适膜材', href: '/zh/membranes/turis/', sortOrder: 2, isActive: true },
            ],
          },
          {
            key: 'processes',
            label: '部门·工艺中心',
            href: '/zh/processes/',
            sortOrder: 4,
            isActive: true,
            children: [
              { label: '干法涂层部', href: '/zh/processes/dry-coating/', sortOrder: 1, isActive: true },
              { label: '湿法涂层部', href: '/zh/processes/wet-coating/', sortOrder: 2, isActive: true },
              { label: '小湿法涂层部', href: '/zh/processes/mini-wet-coating/', sortOrder: 3, isActive: true },
              { label: '贴膜复合部', href: '/zh/processes/lamination/', sortOrder: 4, isActive: true },
              { label: '转移涂层部', href: '/zh/processes/transfer-coating/', sortOrder: 5, isActive: true },
              { label: '滚涂印花部', href: '/zh/processes/roller-printing/', sortOrder: 6, isActive: true },
              { label: '精品压光部', href: '/zh/processes/calendering/', sortOrder: 7, isActive: true },
              { label: '检测中心', href: '/zh/processes/test-centre/', sortOrder: 8, isActive: true },
              { label: '贸易部', href: '/zh/processes/trading/', sortOrder: 9, isActive: true },
              { label: '工艺对比', href: '/zh/processes/compare/', sortOrder: 10, isActive: true },
            ],
          },
          {
            key: 'resources',
            label: '资源中心',
            href: '/zh/resources/',
            sortOrder: 5,
            isActive: true,
            children: [
              { label: '公司新闻', href: '/zh/resources/company-news/', sortOrder: 1, isActive: true },
              { label: '行业资讯', href: '/zh/resources/industry-insights/', sortOrder: 2, isActive: true },
              { label: '工艺知识', href: '/zh/resources/process-knowledge/', sortOrder: 3, isActive: true },
              { label: '产品手册', href: '/zh/resources/product-guides/', sortOrder: 4, isActive: true },
            ],
          },
          {
            key: 'about',
            label: '关于我们',
            href: '/zh/about/',
            sortOrder: 6,
            isActive: true,
            children: [
              { label: '品牌背书', href: '/zh/about/brand/', sortOrder: 1, isActive: true },
              { label: '关于涂泰克', href: '/zh/about/company/', sortOrder: 2, isActive: true },
              { label: '企业文化', href: '/zh/about/culture/', sortOrder: 3, isActive: true },
            ],
          },
          { key: 'contact', label: '联系我们', href: '/zh/contact/', sortOrder: 7, isActive: true },
        ],
        items: [
          { key: 'home', label: '首页', href: '/zh/' },
          {
            key: 'products',
            label: '产品中心',
            href: '/zh/products/',
            children: [
              { label: '风暴山行', href: '/zh/products/' },
              { label: '野行防透', href: '/zh/products/' },
              { label: '源起自然', href: '/zh/products/' },
              { label: '特纱匠造', href: '/zh/products/' },
              { label: '产品系列对比', href: '/zh/products/compare/' },
            ],
          },
          {
            key: 'membranes',
            label: '膜材',
            href: '/zh/membranes/',
            children: [
              { label: '涂睿特膜材', href: '/zh/membranes/turight/' },
              { label: '涂睿适膜材', href: '/zh/membranes/turis/' },
            ],
          },
          {
            key: 'processes',
            label: '部门·工艺中心',
            href: '/zh/processes/',
            children: [
              { label: '干法涂层部', href: '/zh/processes/dry-coating/' },
              { label: '湿法涂层部', href: '/zh/processes/wet-coating/' },
              { label: '小湿法涂层部', href: '/zh/processes/mini-wet-coating/' },
              { label: '贴膜复合部', href: '/zh/processes/lamination/' },
              { label: '转移涂层部', href: '/zh/processes/transfer-coating/' },
              { label: '滚涂印花部', href: '/zh/processes/roller-printing/' },
              { label: '精品压光部', href: '/zh/processes/calendering/' },
              { label: '检测中心', href: '/zh/processes/test-centre/' },
              { label: '贸易部', href: '/zh/processes/trading/' },
              { label: '工艺对比', href: '/zh/processes/compare/' },
            ],
          },
          {
            key: 'resources',
            label: '资源中心',
            href: '/zh/resources/',
            children: [
              { label: '公司新闻', href: '/zh/resources/company-news/' },
              { label: '行业资讯', href: '/zh/resources/industry-insights/' },
              { label: '工艺知识', href: '/zh/resources/process-knowledge/' },
              { label: '产品手册', href: '/zh/resources/product-guides/' },
            ],
          },
          {
            key: 'about',
            label: '关于我们',
            href: '/zh/about/',
            children: [
              { label: '品牌背书', href: '/zh/about/brand/' },
              { label: '关于涂泰克', href: '/zh/about/company/' },
              { label: '企业文化', href: '/zh/about/culture/' },
            ],
          },
          { key: 'contact', label: '联系我们', href: '/zh/contact/' },
        ],
      },
      {
        navLocale: 'en',
        menuName: '英文菜单',
        menuItems: [
          { key: 'home', label: 'Home', href: '/en/', sortOrder: 1, isActive: true },
          {
            key: 'products',
            label: 'Products',
            href: '/en/products/',
            sortOrder: 2,
            isActive: true,
            children: [
              { label: 'WINDSTORM MOUNTAIN TREK', href: '/en/products/', sortOrder: 1, isActive: true },
              { label: 'FUNCTION MEMBRANE', href: '/en/products/', sortOrder: 2, isActive: true },
              { label: 'ECO-FABRIC', href: '/en/products/', sortOrder: 3, isActive: true },
              { label: 'TECH YARN', href: '/en/products/', sortOrder: 4, isActive: true },
              { label: 'Product Comparison', href: '/en/products/compare/', sortOrder: 5, isActive: true },
            ],
          },
          {
            key: 'membranes',
            label: 'Membranes',
            href: '/en/membranes/',
            sortOrder: 3,
            isActive: true,
            children: [
              { label: 'TURIGHT Membrane', href: '/en/membranes/turight/', sortOrder: 1, isActive: true },
              { label: 'TURIS Membrane', href: '/en/membranes/turis/', sortOrder: 2, isActive: true },
            ],
          },
          {
            key: 'processes',
            label: 'Departments & Processes',
            href: '/en/processes/',
            sortOrder: 4,
            isActive: true,
            children: [
              { label: 'Dry Coating', href: '/en/processes/dry-coating/', sortOrder: 1, isActive: true },
              { label: 'Wet Coating', href: '/en/processes/wet-coating/', sortOrder: 2, isActive: true },
              { label: 'Mini Wet Coating', href: '/en/processes/mini-wet-coating/', sortOrder: 3, isActive: true },
              { label: 'Lamination', href: '/en/processes/lamination/', sortOrder: 4, isActive: true },
              { label: 'Transfer Coating', href: '/en/processes/transfer-coating/', sortOrder: 5, isActive: true },
              { label: 'Roller Printing', href: '/en/processes/roller-printing/', sortOrder: 6, isActive: true },
              { label: 'Calendering', href: '/en/processes/calendering/', sortOrder: 7, isActive: true },
              { label: 'Test Centre', href: '/en/processes/test-centre/', sortOrder: 8, isActive: true },
              { label: 'Trading Dept.', href: '/en/processes/trading/', sortOrder: 9, isActive: true },
              { label: 'Process Comparison', href: '/en/processes/compare/', sortOrder: 10, isActive: true },
            ],
          },
          {
            key: 'resources',
            label: 'Resources',
            href: '/en/resources/',
            sortOrder: 5,
            isActive: true,
            children: [
              { label: 'Company News', href: '/en/resources/company-news/', sortOrder: 1, isActive: true },
              { label: 'Industry Insights', href: '/en/resources/industry-insights/', sortOrder: 2, isActive: true },
              { label: 'Process Knowledge', href: '/en/resources/process-knowledge/', sortOrder: 3, isActive: true },
              { label: 'Product Guides', href: '/en/resources/product-guides/', sortOrder: 4, isActive: true },
            ],
          },
          {
            key: 'about',
            label: 'About',
            href: '/en/about/',
            sortOrder: 6,
            isActive: true,
            children: [
              { label: 'Brand Backing', href: '/en/about/brand/', sortOrder: 1, isActive: true },
              { label: 'About Tutaike', href: '/en/about/company/', sortOrder: 2, isActive: true },
              { label: 'Culture', href: '/en/about/culture/', sortOrder: 3, isActive: true },
            ],
          },
          { key: 'contact', label: 'Contact', href: '/en/contact/', sortOrder: 7, isActive: true },
        ],
        items: [
          { key: 'home', label: 'Home', href: '/en/' },
          {
            key: 'products',
            label: 'Products',
            href: '/en/products/',
            children: [
              { label: 'WINDSTORM MOUNTAIN TREK', href: '/en/products/' },
              { label: 'FUNCTION MEMBRANE', href: '/en/products/' },
              { label: 'ECO-FABRIC', href: '/en/products/' },
              { label: 'TECH YARN', href: '/en/products/' },
              { label: 'Product Comparison', href: '/en/products/compare/' },
            ],
          },
          {
            key: 'membranes',
            label: 'Membranes',
            href: '/en/membranes/',
            children: [
              { label: 'TURIGHT Membrane', href: '/en/membranes/turight/' },
              { label: 'TURIS Membrane', href: '/en/membranes/turis/' },
            ],
          },
          {
            key: 'processes',
            label: 'Departments & Processes',
            href: '/en/processes/',
            children: [
              { label: 'Dry Coating', href: '/en/processes/dry-coating/' },
              { label: 'Wet Coating', href: '/en/processes/wet-coating/' },
              { label: 'Mini Wet Coating', href: '/en/processes/mini-wet-coating/' },
              { label: 'Lamination', href: '/en/processes/lamination/' },
              { label: 'Transfer Coating', href: '/en/processes/transfer-coating/' },
              { label: 'Roller Printing', href: '/en/processes/roller-printing/' },
              { label: 'Calendering', href: '/en/processes/calendering/' },
              { label: 'Test Centre', href: '/en/processes/test-centre/' },
              { label: 'Trading Dept.', href: '/en/processes/trading/' },
              { label: 'Process Comparison', href: '/en/processes/compare/' },
            ],
          },
          {
            key: 'resources',
            label: 'Resources',
            href: '/en/resources/',
            children: [
              { label: 'Company News', href: '/en/resources/company-news/' },
              { label: 'Industry Insights', href: '/en/resources/industry-insights/' },
              { label: 'Process Knowledge', href: '/en/resources/process-knowledge/' },
              { label: 'Product Guides', href: '/en/resources/product-guides/' },
            ],
          },
          {
            key: 'about',
            label: 'About',
            href: '/en/about/',
            children: [
              { label: 'Brand Backing', href: '/en/about/brand/' },
              { label: 'About Tutaike', href: '/en/about/company/' },
              { label: 'Culture', href: '/en/about/culture/' },
            ],
          },
          { key: 'contact', label: 'Contact', href: '/en/contact/' },
        ],
      },
    ]);

    await seedIfEmpty(strapi, 'api::homepage-banner.homepage-banner', [
      {
        homeLocale: 'zh',
        title: '涂泰克',
        subtitle: '为功能面料而生，我们坚持高性能标准。',
        description: '苏州涂泰克纺织科技集团有限公司深耕功能性科技面料后整理，提供涂层、复合、压光、检测与贸易交付能力。',
        eyebrow: 'BORN FOR FUNCTIONAL FABRIC',
        imageUrl: '/banner/slide-01.jpg',
        primaryLabel: '了解涂泰克',
        primaryHref: '/zh/about/company/',
        secondaryLabel: '获取报价',
        secondaryHref: '/zh/contact/',
        sortOrder: 10,
        isActive: true,
      },
      {
        homeLocale: 'zh',
        title: '七大核心工艺',
        subtitle: '干法涂层、湿法涂层、贴膜复合、转移涂层、滚涂印花、小湿法涂层、精品压光。',
        eyebrow: 'MULTI-PROCESS CAPABILITY',
        imageUrl: '/banner/slide-02.jpg',
        primaryLabel: '了解工艺中心',
        primaryHref: '/zh/processes/',
        secondaryLabel: '工艺对比',
        secondaryHref: '/zh/processes/compare/',
        sortOrder: 20,
        isActive: true,
      },
      {
        homeLocale: 'zh',
        title: '涂睿特膜材',
        subtitle: '面向防水透湿、防风、户外防护和耐久复合项目的功能膜材解决方案。',
        eyebrow: 'TOLRITE MEMBRANE',
        imageUrl: '/banner/slide-03.jpg',
        primaryLabel: '了解涂睿特',
        primaryHref: '/zh/membranes/turight/',
        secondaryLabel: '所有膜材',
        secondaryHref: '/zh/membranes/',
        sortOrder: 30,
        isActive: true,
      },
      {
        homeLocale: 'en',
        title: 'TTK Tutaike',
        subtitle: 'Born for functional fabric. We are committed to the highest standards.',
        description: 'TTK Tutaike is a functional textile finishing group with long-term capability in coating, lamination, testing and global delivery.',
        eyebrow: 'BORN FOR FUNCTIONAL FABRIC',
        imageUrl: '/banner/slide-01.jpg',
        primaryLabel: 'About TTK',
        primaryHref: '/en/about/company/',
        secondaryLabel: 'Get Quote',
        secondaryHref: '/en/contact/',
        sortOrder: 10,
        isActive: true,
      },
      {
        homeLocale: 'en',
        title: 'Seven Core Processes',
        subtitle: 'Dry coating, wet coating, lamination, transfer coating, roller printing, mini wet coating and calendering.',
        eyebrow: 'MULTI-PROCESS CAPABILITY',
        imageUrl: '/banner/slide-02.jpg',
        primaryLabel: 'View Processes',
        primaryHref: '/en/processes/',
        secondaryLabel: 'Compare Processes',
        secondaryHref: '/en/processes/compare/',
        sortOrder: 20,
        isActive: true,
      },
      {
        homeLocale: 'en',
        title: 'Tolrite Membrane',
        subtitle: 'Urban Comfort Tech-Membrane for waterproof breathable, windproof, outdoor protection and durable lamination projects.',
        eyebrow: 'TOLRITE MEMBRANE',
        imageUrl: '/banner/slide-03.jpg',
        primaryLabel: 'Discover Tolrite',
        primaryHref: '/en/membranes/turight/',
        secondaryLabel: 'All Membranes',
        secondaryHref: '/en/membranes/',
        sortOrder: 30,
        isActive: true,
      },
    ]);

    await seedIfEmpty(strapi, 'api::homepage-faq.homepage-faq', [
      {
        homeLocale: 'zh',
        question: 'TTK 提供哪些核心服务？',
        answer: 'TTK 提供功能性纺织后整理服务，覆盖干法涂层、湿法涂层、贴膜复合、转移涂层、滚涂印花、小湿法涂层和精品压光等核心工艺。',
        sortOrder: 10,
        isActive: true,
      },
      {
        homeLocale: 'zh',
        question: '是否支持定制开发和打样？',
        answer: '支持。客户可提供基布、目标功能和应用场景，TTK 会评估产品方向、工艺路线、打样周期和量产可行性。',
        sortOrder: 20,
        isActive: true,
      },
      {
        homeLocale: 'zh',
        question: 'TTK 有哪些认证资质？',
        answer: 'TTK 建立了 ISO 9001、ISO 14001、OHSAS 18001、Bluesign、OEKO-TEX STANDARD 100、RWS 等认证和质量体系。',
        sortOrder: 30,
        isActive: true,
      },
      {
        homeLocale: 'zh',
        question: '如何选择合适的面料工艺？',
        answer: '建议先明确防水、透湿、防风、手感、克重和成本目标，再结合基布材质选择干法涂层、湿法涂层、贴膜复合或压光等方案。',
        sortOrder: 40,
        isActive: true,
      },
      {
        homeLocale: 'zh',
        question: 'TTK 面料适合哪些应用？',
        answer: '适用于户外运动、骑行、徒步、软壳、雨衣、防绒、环保再生、工装防护和功能时装等 B2B 项目。',
        sortOrder: 50,
        isActive: true,
      },
      {
        homeLocale: 'zh',
        question: '如何获取报价？',
        answer: '可以通过网站联系表单、电话 400-600-1771 或邮箱 ttk@szttk.com.cn 提供需求信息，业务团队会根据产品、工艺、数量和交期评估报价。',
        sortOrder: 60,
        isActive: true,
      },
      {
        homeLocale: 'en',
        question: 'What core services does TTK provide?',
        answer: 'TTK provides functional textile finishing services covering dry coating, wet coating, lamination, transfer coating, roller printing, mini wet coating and calendering.',
        sortOrder: 10,
        isActive: true,
      },
      {
        homeLocale: 'en',
        question: 'Does TTK support custom development and sampling?',
        answer: 'Yes. Customers can provide base fabric, target functions and application scenarios. TTK evaluates the product direction, process route, sampling lead time and production feasibility.',
        sortOrder: 20,
        isActive: true,
      },
      {
        homeLocale: 'en',
        question: 'What certifications does TTK have?',
        answer: 'TTK works with ISO 9001, ISO 14001, OHSAS 18001, Bluesign, OEKO-TEX STANDARD 100 and RWS certification systems.',
        sortOrder: 30,
        isActive: true,
      },
      {
        homeLocale: 'en',
        question: 'How should customers choose a finishing process?',
        answer: 'Start with target functions such as waterproofness, breathability, wind resistance, hand feel, weight and cost, then evaluate dry coating, wet coating, lamination or calendering routes.',
        sortOrder: 40,
        isActive: true,
      },
      {
        homeLocale: 'en',
        question: 'What applications are TTK fabrics suitable for?',
        answer: 'TTK fabrics serve outdoor sports, cycling, trekking, softshell, rainwear, downproof fabrics, recycled fabrics, protective workwear and functional fashion.',
        sortOrder: 50,
        isActive: true,
      },
      {
        homeLocale: 'en',
        question: 'How can customers request a quote?',
        answer: 'Customers can send base fabric details, target functions, estimated quantity, color, lead time and testing requirements through the contact page, phone or email.',
        sortOrder: 60,
        isActive: true,
      },
    ]);

    if (process.env.TTK_SEED_CMS !== 'true') return;

    await seedIfEmpty(strapi, 'api::resource-category.resource-category', [
      { zh: '公司新闻', en: 'Company News', slug: 'company-news' },
      { zh: '行业资讯', en: 'Industry Insights', slug: 'industry-insights' },
      { zh: '工艺知识', en: 'Process Knowledge', slug: 'process-knowledge' },
      { zh: '产品手册', en: 'Product Guides', slug: 'product-guides' },
    ]);

    await seedIfEmpty(strapi, 'api::contact-department.contact-department', [
      {
        departmentZh: '公司总机',
        departmentEn: 'Head Office',
        personZh: '',
        personEn: '',
        mobile: '',
        phone: '400-600-1771',
        fax: '',
        email: 'ttk@szttk.com.cn',
        sortOrder: 10,
        isActive: true,
      },
      {
        departmentZh: '总经理',
        departmentEn: 'General Manager',
        personZh: '张宏卫',
        personEn: 'Hongwei Zhang',
        mobile: '13901558866',
        phone: '+86.0512-63522565',
        fax: '+86.0512-63135433',
        email: 'zhw@szttk.com.cn',
        sortOrder: 20,
        isActive: true,
      },
      {
        departmentZh: '成品部',
        departmentEn: 'Finished Products',
        personZh: '黄越',
        personEn: 'Percy Huang',
        mobile: '13862192555',
        phone: '+86.0512-88884070',
        fax: '+86.0512-63135433',
        email: 'percy@szttk.com.cn',
        sortOrder: 30,
        isActive: true,
      },
      {
        departmentZh: '干法涂层部',
        departmentEn: 'Dry Coating',
        personZh: '钱卫新',
        personEn: 'Weixin Qian',
        mobile: '13306250535',
        phone: '+86.0512-63602555',
        fax: '',
        email: '13306250535@szttk.com.cn',
        sortOrder: 40,
        isActive: true,
      },
      {
        departmentZh: '复合部',
        departmentEn: 'Lamination',
        personZh: '石磊',
        personEn: 'Lei Shi',
        mobile: '13306255899',
        phone: '+86.0512-81872805',
        fax: '',
        email: '13306255899@szttk.com.cn',
        sortOrder: 50,
        isActive: true,
      },
      {
        departmentZh: '湿法涂层部',
        departmentEn: 'Wet Coating',
        personZh: '戴杏英',
        personEn: 'Xingying Dai',
        mobile: '18962665288',
        phone: '',
        fax: '+86.0512-63031018',
        email: 'SFdg@szttk.com.cn',
        sortOrder: 60,
        isActive: true,
      },
      {
        departmentZh: '转移涂层部',
        departmentEn: 'Transfer Coating',
        personZh: '俞勇',
        personEn: 'Yong Yu',
        mobile: '13773177770',
        phone: '',
        fax: '',
        email: 'zhangyang@szttk.com.cn',
        sortOrder: 70,
        isActive: true,
      },
      {
        departmentZh: '精品压光部',
        departmentEn: 'Calendering',
        personZh: '王承',
        personEn: 'Cheng Wang',
        mobile: '15962213555',
        phone: '+86.0512-89578820',
        fax: '+86.0512-63574759',
        email: '',
        sortOrder: 80,
        isActive: true,
      },
      {
        departmentZh: '业务联系',
        departmentEn: 'Customer Service',
        personZh: '张燕文',
        personEn: 'Yanwen Zhang',
        mobile: '15162512333',
        phone: '',
        fax: '+86.0512-63135433',
        email: 'evonzhang@szttk.com.cn',
        sortOrder: 90,
        isActive: true,
      },
    ]);

    await seedIfEmpty(strapi, 'api::quick-product.quick-product', [
      {
        name: '高弹防水软壳面料',
        slug: 'elastic-waterproof-softshell',
        code: 'TTK-SOFT-EL-CMS',
        series: 'A_风暴山行',
        composition: '92% Nylon 8% Spandex',
        weight: '220GSM',
        yarn: '70D*160D',
        width: '57/58 inch',
        density: 'High Stretch',
        functions: '高弹, 防风, 防泼水',
        usages: '软壳, 户外, 徒步',
        processes: '干法涂层, 贴膜复合',
        summary: '面向软壳外套、徒步和通勤户外产品开发，兼顾弹力、防风与防泼水表现，可结合干法涂层和贴膜复合评估量产方案。',
      },
      {
        name: '环保再生功能面料',
        slug: 'recycled-functional-fabric',
        code: 'TTK-ECO-RP-CMS',
        series: 'C_源起自然',
        composition: '100% Recycled Polyester',
        weight: '120GSM',
        yarn: '50D*75D',
        width: '57/58 inch',
        density: 'Plain Weave',
        functions: '环保再生, 防泼水, 轻量',
        usages: '通勤, 环保服装, 品牌可持续系列',
        processes: '干法涂层, 滚涂印花, 精品压光',
        summary: '适合品牌可持续产品线、轻量通勤与环保服装开发，可结合防泼水、滚涂印花和精品压光等后整理方案。',
      },
    ]);

    await seedIfEmpty(strapi, 'api::process.process', [
      {
        zh: '干法涂层工艺方案',
        en: 'Dry Coating Process Solution',
        slug: 'dry-coating-solution',
        summaryZh: '适合防泼水、防风、遮光、手感和表面效果整理，可根据基布与目标指标进行配方和参数调整。',
        summaryEn: 'A dry coating process solution for water repellency, wind resistance, handfeel and surface finishing, adjustable by base fabric and target performance.',
        flowZh: ['基布评估', '配方确认', '涂层上浆', '烘干固化', '检测定型'],
        flowEn: ['Fabric review', 'Recipe confirmation', 'Coating', 'Drying and curing', 'Testing'],
        capabilities: [
          { labelZh: '功能方向', valueZh: '防泼水 / 防风 / 手感整理', labelEn: 'Function', valueEn: 'Water repellency / Windproof / Handfeel' },
          { labelZh: '适用场景', valueZh: '软壳、户外外套、轻量功能面料', labelEn: 'Applications', valueEn: 'Softshell, outdoor shells and lightweight functional fabrics' },
        ],
      },
    ]);

    await seedArticlesIfEmpty(strapi, [
      {
        titleZh: '涂泰克官网内容中心完成升级',
        titleEn: 'TTK Website Content Center Upgraded',
        slug: 'website-content-center-upgrade',
        category: '公司新闻',
        date: '2026-06-04',
        summaryZh: '官网内容中心支持产品、工艺、资源文章和导航菜单统一维护，帮助客户更快获取功能性面料资料。',
        summaryEn: 'The website content center now supports product, process, article and navigation management for faster access to functional fabric information.',
        bodyZh: '涂泰克官网内容中心完成升级，产品中心、工艺中心和资源中心内容可统一维护。\n客户可以通过官网快速了解功能性面料系列、后整理工艺路线和产品选型信息，也可以直接提交咨询需求。',
        bodyEn: 'TTK has upgraded the website content center to manage products, processes and resources in one place.\nCustomers can quickly review functional fabric series, finishing processes and selection guidance, then submit inquiries through the website.',
        tagsZh: '官网升级, 功能面料, 内容中心',
        tagsEn: 'Website Upgrade, Functional Fabrics, Content Center',
      },
      {
        titleZh: '产品知识：功能面料上架资料应包含哪些信息',
        titleEn: 'Product Guide: What Information Functional Fabric Listings Need',
        slug: 'functional-fabric-listing-guide',
        category: '产品手册',
        date: '2026-06-04',
        summaryZh: '功能面料资料建议包含名称、编号、系列、规格、功能、用途、兼容工艺、简介和图片，便于客户快速判断适用性。',
        summaryEn: 'Quick products support name, code, series, specs, functions, usages, compatible processes, summary and image.',
        bodyZh: '功能面料上架资料越完整，客户越容易判断是否适合自己的产品线。\n建议至少填写产品名称、编号、产品系列、成分、克重、门幅、功能、用途、兼容工艺和简要应用说明。',
        bodyEn: 'Quick products are designed for simple ecommerce-like product publishing.\nFunctions, usages and processes can be entered by comma or line breaks.',
        tagsZh: '产品上架, CMS, 使用说明',
        tagsEn: 'Product Publishing, CMS, Guide',
      },
    ]);

    await seedIfEmpty(strapi, 'api::product-series.product-series', [
      {
        code: 'WINDSTORM MOUNTAIN TREK',
        nameZh: '风暴山行',
        nameEn: 'Windstorm Mountain Trek',
        textZh: '面向户外冲锋衣、软壳、骑行与徒步场景，强调防水、透湿、防风与弹力舒适。',
        textEn: 'For outdoor shells, softshell, cycling and trekking applications with waterproof, breathable, windproof and stretch comfort.',
        sortOrder: 10,
        isActive: true,
      },
      {
        code: 'FUNCTION MEMBRANE',
        nameZh: '野行防透',
        nameEn: 'Function Membrane',
        textZh: '以功能膜材和复合结构为核心，适合雨衣、户外外套和高指标防护面料。',
        textEn: 'Membrane and laminated structures for rainwear, outdoor jackets and high-performance protective fabrics.',
        sortOrder: 20,
        isActive: true,
      },
      {
        code: 'ECO-FABRIC',
        nameZh: '源起自然',
        nameEn: 'Eco-Fabric',
        textZh: '围绕再生纤维、环保整理与可持续供应链，服务品牌绿色产品线。',
        textEn: 'Recycled fibers, responsible finishing and sustainable supply chain support for eco product lines.',
        sortOrder: 30,
        isActive: true,
      },
      {
        code: 'TECH YARN',
        nameZh: '特纱匠造',
        nameEn: 'Tech Yarn',
        textZh: '以特殊纱线、蓄热、羊毛混纺与质感开发为重点，提升穿着体验。',
        textEn: 'Special yarn, heat-retention, wool blend and texture development for improved wearing experience.',
        sortOrder: 40,
        isActive: true,
      },
    ]);

  },
};
