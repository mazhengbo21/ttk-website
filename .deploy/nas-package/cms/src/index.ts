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
    await migrateQuickProductSeriesValues(strapi);
    await fillQuickProductEnglishSamples(strapi);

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
            key: 'processes',
            label: '工艺中心',
            href: '/zh/processes/',
            sortOrder: 3,
            isActive: true,
            children: [
              { label: '干法涂层', href: '/zh/processes/dry-coating/', sortOrder: 1, isActive: true },
              { label: '湿法涂层', href: '/zh/processes/wet-coating/', sortOrder: 2, isActive: true },
              { label: '贴膜复合', href: '/zh/processes/lamination/', sortOrder: 3, isActive: true },
              { label: '工艺对比', href: '/zh/processes/compare/', sortOrder: 4, isActive: true },
            ],
          },
          {
            key: 'resources',
            label: '资源中心',
            href: '/zh/resources/',
            sortOrder: 4,
            isActive: true,
            children: [
              { label: '公司新闻', href: '/zh/resources/company-news/', sortOrder: 1, isActive: true },
              { label: '行业资讯', href: '/zh/resources/industry-insights/', sortOrder: 2, isActive: true },
              { label: '工艺知识', href: '/zh/resources/process-knowledge/', sortOrder: 3, isActive: true },
              { label: '产品手册', href: '/zh/resources/product-guides/', sortOrder: 4, isActive: true },
            ],
          },
          { key: 'about', label: '关于我们', href: '/zh/about/', sortOrder: 5, isActive: true },
          { key: 'contact', label: '联系我们', href: '/zh/contact/', sortOrder: 6, isActive: true },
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
            key: 'processes',
            label: '工艺中心',
            href: '/zh/processes/',
            children: [
              { label: '干法涂层', href: '/zh/processes/dry-coating/' },
              { label: '湿法涂层', href: '/zh/processes/wet-coating/' },
              { label: '贴膜复合', href: '/zh/processes/lamination/' },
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
          { key: 'about', label: '关于我们', href: '/zh/about/' },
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
              { label: 'Storm Mountain', href: '/en/products/', sortOrder: 1, isActive: true },
              { label: 'Outdoor Protection', href: '/en/products/', sortOrder: 2, isActive: true },
              { label: 'Origin Nature', href: '/en/products/', sortOrder: 3, isActive: true },
              { label: 'Special Yarn Craft', href: '/en/products/', sortOrder: 4, isActive: true },
              { label: 'Series Comparison', href: '/en/products/compare/', sortOrder: 5, isActive: true },
            ],
          },
          {
            key: 'processes',
            label: 'Processes',
            href: '/en/processes/',
            sortOrder: 3,
            isActive: true,
            children: [
              { label: 'Dry Coating', href: '/en/processes/dry-coating/', sortOrder: 1, isActive: true },
              { label: 'Wet Coating', href: '/en/processes/wet-coating/', sortOrder: 2, isActive: true },
              { label: 'Lamination', href: '/en/processes/lamination/', sortOrder: 3, isActive: true },
              { label: 'Process Comparison', href: '/en/processes/compare/', sortOrder: 4, isActive: true },
            ],
          },
          {
            key: 'resources',
            label: 'Resources',
            href: '/en/resources/',
            sortOrder: 4,
            isActive: true,
            children: [
              { label: 'Company News', href: '/en/resources/company-news/', sortOrder: 1, isActive: true },
              { label: 'Industry Insights', href: '/en/resources/industry-insights/', sortOrder: 2, isActive: true },
              { label: 'Process Knowledge', href: '/en/resources/process-knowledge/', sortOrder: 3, isActive: true },
              { label: 'Product Guides', href: '/en/resources/product-guides/', sortOrder: 4, isActive: true },
            ],
          },
          { key: 'about', label: 'About Us', href: '/en/about/', sortOrder: 5, isActive: true },
          { key: 'contact', label: 'Contact', href: '/en/contact/', sortOrder: 6, isActive: true },
        ],
        items: [
          { key: 'home', label: 'Home', href: '/en/' },
          {
            key: 'products',
            label: 'Products',
            href: '/en/products/',
            children: [
              { label: 'Storm Mountain', href: '/en/products/' },
              { label: 'Outdoor Protection', href: '/en/products/' },
              { label: 'Origin Nature', href: '/en/products/' },
              { label: 'Special Yarn Craft', href: '/en/products/' },
              { label: 'Series Comparison', href: '/en/products/compare/' },
            ],
          },
          {
            key: 'processes',
            label: 'Processes',
            href: '/en/processes/',
            children: [
              { label: 'Dry Coating', href: '/en/processes/dry-coating/' },
              { label: 'Wet Coating', href: '/en/processes/wet-coating/' },
              { label: 'Lamination', href: '/en/processes/lamination/' },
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
          { key: 'about', label: 'About Us', href: '/en/about/' },
          { key: 'contact', label: 'Contact', href: '/en/contact/' },
        ],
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

  },
};
