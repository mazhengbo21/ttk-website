const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');
const { createStrapi } = require('@strapi/strapi');

const appDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(appDir, '..');
const dbPath = path.join(appDir, '.tmp', 'data.db');
const contentPath = path.join(repoRoot, '.tmp-local-content.json');

const nowStamp = () => new Date().toISOString().replace(/[:.]/g, '-');
const readJson = (filePath) => JSON.parse(fs.readFileSync(filePath, 'utf8'));

function compactText(value) {
  if (Array.isArray(value)) return value.join('\n');
  if (value == null) return '';
  return String(value);
}

function toTextList(value) {
  if (Array.isArray(value)) return value.join(', ');
  if (value == null) return '';
  return String(value);
}

function categorySlug(value) {
  const categoryMap = {
    公司新闻: 'company-news',
    行业资讯: 'industry-insights',
    工艺知识: 'process-knowledge',
    产品知识: 'process-knowledge',
    产品手册: 'product-guides',
  };
  return categoryMap[value] || value;
}

function backupDatabase() {
  const backupPath = path.join(appDir, '.tmp', `data.before-document-service-repair-${nowStamp()}.db`);
  fs.copyFileSync(dbPath, backupPath);
  return backupPath;
}

function clearManagedTables() {
  const db = new Database(dbPath);
  const tables = [
    'articles_category_lnk',
    'articles',
    'products',
    'processes',
    'quick_products',
    'contact_departments',
    'navigations',
    'resource_categories',
  ];
  const trx = db.transaction(() => {
    for (const table of tables) {
      const exists = db.prepare("select name from sqlite_master where type = 'table' and name = ?").get(table);
      if (exists) db.prepare(`delete from ${table}`).run();
    }
  });
  trx();
  db.close();
}

async function createPublished(strapi, uid, data) {
  const cleaned = Object.fromEntries(
    Object.entries(data).filter(([key, value]) => !(key.toLowerCase().includes('email') && value === ''))
  );
  return strapi.documents(uid).create({ status: 'published', data: cleaned });
}

function contactDepartments() {
  return [
    { departmentZh: '公司总机', departmentEn: 'Head Office', personZh: '', personEn: '', mobile: '', phone: '400-600-1771', fax: '', email: 'ttk@szttk.com.cn', sortOrder: 10, isActive: true },
    { departmentZh: '总经理', departmentEn: 'General Manager', personZh: '张宏卫', personEn: 'Hongwei Zhang', mobile: '13901558866', phone: '+86.0512-63522565', fax: '+86.0512-63135433', email: 'zhw@szttk.com.cn', sortOrder: 20, isActive: true },
    { departmentZh: '成品部', departmentEn: 'Finished Products', personZh: '黄越', personEn: 'Percy Huang', mobile: '13862192555', phone: '+86.0512-88884070', fax: '+86.0512-63135433', email: 'percy@szttk.com.cn', sortOrder: 30, isActive: true },
    { departmentZh: '干法涂层部', departmentEn: 'Dry Coating', personZh: '钱卫新', personEn: 'Weixin Qian', mobile: '13306250535', phone: '+86.0512-63602555', fax: '', email: '13306250535@szttk.com.cn', sortOrder: 40, isActive: true },
    { departmentZh: '复合部', departmentEn: 'Lamination', personZh: '石磊', personEn: 'Lei Shi', mobile: '13306255899', phone: '+86.0512-81872805', fax: '', email: '13306255899@szttk.com.cn', sortOrder: 50, isActive: true },
    { departmentZh: '湿法涂层部', departmentEn: 'Wet Coating', personZh: '戴杏英', personEn: 'Xingying Dai', mobile: '18962665288', phone: '', fax: '+86.0512-63031018', email: 'SFdg@szttk.com.cn', sortOrder: 60, isActive: true },
    { departmentZh: '转移涂层部', departmentEn: 'Transfer Coating', personZh: '俞勇', personEn: 'Yong Yu', mobile: '13773177770', phone: '', fax: '', email: 'zhangyang@szttk.com.cn', sortOrder: 70, isActive: true },
    { departmentZh: '精品压光部', departmentEn: 'Calendering', personZh: '王承', personEn: 'Cheng Wang', mobile: '15962213555', phone: '+86.0512-89578820', fax: '+86.0512-63574759', email: '', sortOrder: 80, isActive: true },
    { departmentZh: '业务联系', departmentEn: 'Customer Service', personZh: '张燕文', personEn: 'Yanwen Zhang', mobile: '15162512333', phone: '', fax: '+86.0512-63135433', email: 'evonzhang@szttk.com.cn', sortOrder: 90, isActive: true },
  ];
}

function quickProducts() {
  return [
    {
      name: '高弹防水软壳面料',
      slug: 'elastic-waterproof-softshell',
      code: 'TTK-SOFT-EL-CMS',
      series: '风暴山行',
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
      series: '源起自然',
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
  ];
}

function navigationItems() {
  return [
    { key: 'home', label: '首页', href: '/zh/' },
    {
      key: 'products', label: '产品中心', href: '/zh/products/', children: [
        { label: '风暴山行', href: '/zh/products/' },
        { label: '野行防透', href: '/zh/products/' },
        { label: '源起自然', href: '/zh/products/' },
        { label: '特纱匠造', href: '/zh/products/' },
        { label: '产品系列对比', href: '/zh/products/compare/' },
      ],
    },
    {
      key: 'processes', label: '工艺中心', href: '/zh/processes/', children: [
        { label: '干法涂层', href: '/zh/processes/dry-coating/' },
        { label: '湿法涂层', href: '/zh/processes/wet-coating/' },
        { label: '贴膜复合', href: '/zh/processes/lamination/' },
        { label: '转移涂层', href: '/zh/processes/transfer-coating/' },
        { label: '滚涂印花', href: '/zh/processes/roller-printing/' },
        { label: '小湿法涂层', href: '/zh/processes/mini-wet-coating/' },
        { label: '精品压光', href: '/zh/processes/calendering/' },
        { label: '工艺对比', href: '/zh/processes/compare/' },
      ],
    },
    {
      key: 'resources', label: '资源中心', href: '/zh/resources/', children: [
        { label: '公司新闻', href: '/zh/resources/company-news/' },
        { label: '行业资讯', href: '/zh/resources/industry-insights/' },
        { label: '工艺知识', href: '/zh/resources/process-knowledge/' },
        { label: '产品手册', href: '/zh/resources/product-guides/' },
      ],
    },
    { key: 'about', label: '关于我们', href: '/zh/about/' },
    { key: 'contact', label: '联系我们', href: '/zh/contact/' },
  ];
}

async function seed(strapi) {
  const local = readJson(contentPath);
  const categoriesBySlug = new Map();

  for (const category of local.categories) {
    const created = await createPublished(strapi, 'api::resource-category.resource-category', category);
    categoriesBySlug.set(category.slug, created.documentId);
  }

  for (const contact of contactDepartments()) {
    await createPublished(strapi, 'api::contact-department.contact-department', contact);
  }

  for (const product of local.products) {
    const { image, ...data } = product;
    await createPublished(strapi, 'api::product.product', data);
  }

  for (const product of quickProducts()) {
    await createPublished(strapi, 'api::quick-product.quick-product', product);
  }

  for (const process of local.processes) {
    const { heroImage, ...data } = process;
    await createPublished(strapi, 'api::process.process', data);
  }

  for (const article of local.articles) {
    const { heroImage, ...rest } = article;
    const linkedCategory = categoriesBySlug.get(categorySlug(rest.category));
    await createPublished(strapi, 'api::article.article', {
      ...rest,
      category: linkedCategory,
      bodyZh: compactText(rest.bodyZh),
      bodyEn: compactText(rest.bodyEn),
      tagsZh: toTextList(rest.tagsZh),
      tagsEn: toTextList(rest.tagsEn),
    });
  }

  await createPublished(strapi, 'api::navigation.navigation', {
    navLocale: 'zh',
    items: navigationItems(),
  });
}

async function verify(strapi) {
  const uids = [
    'api::resource-category.resource-category',
    'api::contact-department.contact-department',
    'api::product.product',
    'api::quick-product.quick-product',
    'api::process.process',
    'api::article.article',
    'api::navigation.navigation',
  ];

  const result = {};
  for (const uid of uids) {
    const draftVisible = await strapi.documents(uid).findMany({ limit: 200 });
    const publishedVisible = await strapi.documents(uid).findMany({ status: 'published', limit: 200 });
    result[uid] = { adminDraftRows: draftVisible.length, publishedRows: publishedVisible.length };
  }
  return result;
}

async function main() {
  if (!fs.existsSync(dbPath)) throw new Error(`Database not found: ${dbPath}`);
  if (!fs.existsSync(contentPath)) throw new Error(`Content JSON not found: ${contentPath}`);

  const verifyOnly = process.argv.includes('--verify-only');
  let backupPath = null;
  if (!verifyOnly) {
    backupPath = backupDatabase();
    clearManagedTables();
  }

  const strapi = await createStrapi({ appDir, distDir: path.join(appDir, 'dist') }).load();
  try {
    if (!verifyOnly) {
      await seed(strapi);
    }
    const result = await verify(strapi);
    console.log(JSON.stringify({ backupPath, result }, null, 2));
  } finally {
    await strapi.destroy();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
