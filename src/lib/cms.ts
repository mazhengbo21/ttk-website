import { products as localProducts, seriesLabels } from "@/data/products";
import { processes as localProcesses, extraProcessDetails } from "@/data/processes";
import {
  articles as localArticles,
  resourceCategories as localResourceCategories,
  type ResourceArticle
} from "@/data/resources";
import { contacts as localContacts, productSeries as localProductSeries } from "@/data/ttk";

type LocalProduct = (typeof localProducts)[number];
type LocalProcess = (typeof localProcesses)[number];
type ResourceCategory = (typeof localResourceCategories)[number];
type LocalContact = (typeof localContacts)[number];

export type ContactDepartment = {
  departmentZh: string;
  departmentEn: string;
  personZh: string;
  personEn: string;
  mobile: string;
  phone: string;
  fax: string;
  email: string;
  sortOrder: number;
  isActive: boolean;
  noteZh: string;
  noteEn: string;
};

export type HomeBanner = {
  title: string;
  subtitle: string;
  description: string;
  eyebrow: string;
  image: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  sortOrder: number;
  isActive: boolean;
};

export type HomeFaq = [question: string, answer: string];

const cmsBaseUrl = (import.meta.env.CMS_API_URL || "").trim();
const cmsToken = (import.meta.env.CMS_API_TOKEN || "").trim();
const isCmsEnabled = Boolean(cmsBaseUrl);
const cmsTimeoutMs = Number(import.meta.env.CMS_TIMEOUT_MS || 3000);
const cmsCacheTtlMs = Number(import.meta.env.CMS_CACHE_TTL_MS || 0);

const endpoints = {
  products: import.meta.env.CMS_PRODUCTS_ENDPOINT || "/api/products?populate=*&pagination[pageSize]=200",
  quickProducts: import.meta.env.CMS_QUICK_PRODUCTS_ENDPOINT || "/api/quick-products?populate=*&pagination[pageSize]=200",
  processes: import.meta.env.CMS_PROCESSES_ENDPOINT || "/api/processes?populate=*",
  resourceCategories:
    import.meta.env.CMS_RESOURCE_CATEGORIES_ENDPOINT || "/api/resource-categories?populate=*",
  articles:
    import.meta.env.CMS_ARTICLES_ENDPOINT ||
    "/api/articles?populate=*&pagination[pageSize]=100&sort=date:desc",
  contactDepartments:
    import.meta.env.CMS_CONTACT_DEPARTMENTS_ENDPOINT ||
    "/api/contact-departments?pagination[pageSize]=100&sort=sortOrder:asc&filters[isActive][$eq]=true",
  homeBanners:
    import.meta.env.CMS_HOME_BANNERS_ENDPOINT ||
    "/api/homepage-banners?populate=*&pagination[pageSize]=20&sort=sortOrder:asc&filters[isActive][$eq]=true",
  homeFaqs:
    import.meta.env.CMS_HOME_FAQS_ENDPOINT ||
    "/api/homepage-faqs?pagination[pageSize]=50&sort=sortOrder:asc&filters[isActive][$eq]=true",
  productFaqs:
    import.meta.env.CMS_PRODUCT_FAQS_ENDPOINT ||
    "/api/product-faqs?pagination[pageSize]=50&sort=sortOrder:asc&filters[isActive][$eq]=true",
  processFaqs:
    import.meta.env.CMS_PROCESS_FAQS_ENDPOINT ||
    "/api/process-faqs?pagination[pageSize]=50&sort=sortOrder:asc&filters[isActive][$eq]=true",
  productSeries:
    import.meta.env.CMS_PRODUCT_SERIES_ENDPOINT ||
    "/api/product-series-list?populate=*&pagination[pageSize]=4&sort=sortOrder:asc&filters[isActive][$eq]=true",
};

const cache = new Map<string, { expiresAt: number; request: Promise<unknown> }>();

export function toAbsoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  if (!cmsBaseUrl) return pathOrUrl;
  return `${cmsBaseUrl.replace(/\/$/, "")}/${pathOrUrl.replace(/^\//, "")}`;
}

export function unwrapPayload(payload: unknown, collectionName: string): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return [];

  const data = (payload as Record<string, unknown>).data;
  if (Array.isArray(data)) return data.map(normalizeEntry);
  if (data && typeof data === "object") return [normalizeEntry(data)];

  const items = (payload as Record<string, unknown>).items;
  if (Array.isArray(items)) return items.map(normalizeEntry);

  const named = (payload as Record<string, unknown>)[collectionName];
  if (Array.isArray(named)) return named.map(normalizeEntry);

  return [];
}

export function normalizeEntry(entry: unknown): Record<string, unknown> {
  if (!entry || typeof entry !== "object") return {};

  const record = entry as Record<string, unknown>;
  const attributes = record.attributes;
  if (attributes && typeof attributes === "object") {
    return { id: record.id, ...(attributes as Record<string, unknown>) };
  }

  return record;
}

export function asString(value: unknown, fallback = "") {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return fallback;
}

export function asStringArray(value: unknown) {
  if (Array.isArray(value)) return value.map((item) => asString(item)).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

export function asObjectArray(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value
    .map(normalizeEntry)
    .filter((item) => Object.keys(item).length > 0);
}

export function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/['“”]/g, '')
    .replace(/[^a-z0-9一-龥]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function seriesSlug(value: string) {
  const normalized = value.trim();
  if (!normalized) return normalized;

  const stripped = normalized.replace(/^[A-Z]_[\s-]*/i, "").trim();
  const aliases: Record<string, string> = {};

  for (const [slug, label] of Object.entries(seriesLabels)) {
    aliases[slug] = slug;
    aliases[slug.toLowerCase()] = slug;
    aliases[label.zh] = slug;
    aliases[label.en] = slug;
    aliases[label.en.toLowerCase()] = slug;
    aliases[label.en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")] = slug;
  }

  return aliases[stripped] || aliases[stripped.toLowerCase()] || stripped;
}

export function categorySlug(value: string) {
  const map: Record<string, string> = {
    '公司新闻': 'company-news',
    '行业资讯': 'industry-insights',
    '工艺知识': 'process-knowledge',
    '产品知识': 'process-knowledge',
    '产品手册': 'product-guides',
    company_news: 'company-news',
    industry_insights: 'industry-insights',
    process_knowledge: 'process-knowledge',
    product_guides: 'product-guides',
  };
  return map[value] || value;
}

export function articleCategorySlug(value: unknown, fallback = '') {
  if (typeof value === 'object' && value) {
    const category = normalizeEntry(value);
    return categorySlug(asString(category.slug ?? category.zh ?? category.en, fallback));
  }

  return categorySlug(asString(value, fallback));
}

export function processSlug(value: string) {
  const normalized = value.trim();
  const map: Record<string, string> = {
    '干法涂层': 'dry-coating',
    '湿法涂层': 'wet-coating',
    '贴膜复合': 'lamination',
    '复合': 'lamination',
    '转移涂层': 'transfer-coating',
    '滚涂印花': 'roller-printing',
    '小湿法涂层': 'mini-wet-coating',
    '精品压光': 'calendering',
    '压光': 'calendering',
    'Dry Coating': 'dry-coating',
    'Wet Coating': 'wet-coating',
    Lamination: 'lamination',
    'Transfer Coating': 'transfer-coating',
    'Roller Printing': 'roller-printing',
    'Mini Wet Coating': 'mini-wet-coating',
    Calendering: 'calendering',
  };
  return map[normalized] || normalized;
}

export function productFunctionIcon(value: string) {
  const map: Record<string, string> = {
    '防水': 'waterproof',
    '防泼水': 'waterproof',
    'Water Repellent': 'waterproof',
    Waterproof: 'waterproof',
    'water-drop': 'waterproof',
    '防风': 'windproof',
    Windproof: 'windproof',
    wind: 'windproof',
    '透气': 'breathable',
    '透湿': 'breathable',
    Breathable: 'breathable',
    breathable: 'breathable',
    '高弹': 'stretch',
    '弹力': 'stretch',
    'High Stretch': 'stretch',
    stretch: 'stretch',
    '环保再生': 'recycle',
    Recycled: 'recycle',
    recycle: 'recycle',
    '保暖': 'thermal',
    '蓄热': 'thermal',
    Thermal: 'thermal',
    thermal: 'thermal',
    '舒适': 'comfort',
    Comfort: 'comfort',
    comfort: 'comfort',
    '抗紫外线': 'uv-protection',
    'UV Protection': 'uv-protection',
    'uv-protection': 'uv-protection',
    '抗菌': 'antibacterial',
    Antibacterial: 'antibacterial',
    antibacterial: 'antibacterial',
  };
  return map[value] || value || 'waterproof';
}

export function productUsageIcon(value: string) {
  const map: Record<string, string> = {
    '户外': 'outdoor',
    OUTDOOR: 'outdoor',
    mountain: 'outdoor',
    outdoor: 'outdoor',
    '骑行': 'cycling',
    CYCLING: 'cycling',
    cycling: 'cycling',
    '跑步': 'running',
    RUNNING: 'running',
    running: 'running',
    '徒步': 'hiking',
    Hiking: 'hiking',
    hiking: 'hiking',
    '软壳': 'softshell',
    SOFTSHELL: 'softshell',
    jacket: 'softshell',
    softshell: 'softshell',
    '雨衣': 'rainwear',
    RAINWEAR: 'rainwear',
    rainwear: 'rainwear',
    '环保服装': 'eco-apparel',
    'ECO APPAREL': 'eco-apparel',
    leaf: 'eco-apparel',
    'eco-apparel': 'eco-apparel',
    '通勤': 'urban',
    URBAN: 'urban',
    city: 'urban',
    urban: 'urban',
    '保暖服装': 'thermal-wear',
    THERMAL: 'thermal-wear',
    'thermal-wear': 'thermal-wear',
    '休闲': 'casual',
    CASUAL: 'casual',
    casual: 'casual',
  };
  return map[value] || value || 'outdoor';
}

export function imageUrl(value: unknown, fallback = '') {
  if (typeof value === 'string') return value;
  const entry = normalizeEntry(value);
  const url = asString(entry.url);
  if (url) return url.startsWith('/') ? toAbsoluteUrl(url) : url;

  const data = entry.data;
  if (data) return imageUrl(data, fallback);

  const formats = entry.formats as Record<string, unknown> | undefined;
  const large = formats?.large || formats?.medium || formats?.small || formats?.thumbnail;
  return large ? imageUrl(large, fallback) : fallback;
}

export async function fetchCollection(endpoint: string, collectionName: string) {
  if (!isCmsEnabled) return [];

  const url = toAbsoluteUrl(endpoint);
  const cached = cache.get(url);
  if (cmsCacheTtlMs > 0 && cached && cached.expiresAt > Date.now()) {
    return cached.request as Promise<unknown[]>;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), cmsTimeoutMs);

  const request = fetch(url, {
    headers: cmsToken ? { Authorization: `Bearer ${cmsToken}` } : undefined,
    signal: controller.signal
  })
    .then((response) => {
      if (response.status === 401 && cmsToken) {
        console.warn(`[cms] Token rejected, retrying public request: ${url}`);
        return fetch(url, { signal: controller.signal });
      }
      return response;
    })
    .then((response) => {
      if (!response.ok) throw new Error(`CMS ${response.status} ${response.statusText}: ${url}`);
      return response.json();
    })
    .then((payload) => unwrapPayload(payload, collectionName))
    .catch((error) => {
      console.warn(`[cms] ${error instanceof Error ? error.message : String(error)}`);
      return [];
    })
    .finally(() => clearTimeout(timeout));

  if (cmsCacheTtlMs > 0) {
    cache.set(url, {
      expiresAt: Date.now() + cmsCacheTtlMs,
      request,
    });
  }

  return request as Promise<unknown[]>;
}

export function mapProduct(entry: Record<string, unknown>, fallback?: LocalProduct): LocalProduct | null {
  const nameZh = asString(entry.nameZh ?? entry.name ?? entry.titleZh, fallback?.nameZh);
  const nameEn = asString(entry.nameEn ?? entry.titleEn, fallback?.nameEn || nameZh);
  const series = seriesSlug(asString(entry.series, fallback?.series || "windstorm"));
  const summaryZh = asString(entry.summaryZh ?? entry.summary, fallback?.summaryZh);
  const summaryEn = asString(entry.summaryEn, fallback?.summaryEn || summaryZh);
  const functionNames = asStringArray(entry.functions);
  const functionNamesEn = asStringArray(entry.functionsEn);
  const usageNames = asStringArray(entry.usages);
  const usageNamesEn = asStringArray(entry.usagesEn);
  const processNames = asStringArray(entry.processes);
  const processNamesEn = asStringArray(entry.processesEn);
  const product = {
    slug: asString(entry.slug, fallback?.slug),
    series,
    nameZh,
    nameEn,
    code: asString(entry.code, fallback?.code),
    composition: asString(entry.composition, fallback?.composition),
    weight: asString(entry.weight, fallback?.weight),
    yarn: asString(entry.yarn, fallback?.yarn),
    width: asString(entry.width, fallback?.width),
    density: asString(entry.density, fallback?.density),
    functions: asObjectArray(entry.functionIcons).map((item) => ({
      zh: asString(item.labelZh ?? item.zh),
      en: asString(item.labelEn ?? item.en),
      icon: productFunctionIcon(asString(item.icon ?? item.labelZh ?? item.zh))
    })).concat(asObjectArray(entry.functions).map((item) => ({
      zh: asString(item.zh),
      en: asString(item.en),
      icon: productFunctionIcon(asString(item.icon ?? item.zh))
    }))).concat(functionNames.map((name, index) => ({
      zh: name,
      en: functionNamesEn[index] || name,
      icon: productFunctionIcon(name)
    }))),
    usages: asObjectArray(entry.usageIcons).map((item) => ({
      zh: asString(item.labelZh ?? item.zh),
      en: asString(item.labelEn ?? item.en),
      icon: productUsageIcon(asString(item.icon ?? item.labelZh ?? item.zh))
    })).concat(asObjectArray(entry.usages).map((item) => ({
      zh: asString(item.zh),
      en: asString(item.en),
      icon: productUsageIcon(asString(item.icon ?? item.zh))
    }))).concat(usageNames.map((name, index) => ({
      zh: name,
      en: usageNamesEn[index] || name,
      icon: productUsageIcon(name)
    }))),
    processes: processNames.length ? processNames.map(processSlug) : processNamesEn.map(processSlug),
    image: imageUrl(entry.image, fallback?.image),
    summaryZh,
    summaryEn,
    style3dUrl: asString(entry.style3dUrl, fallback?.style3dUrl),
    showOnHomepage: entry.showOnHomepage === true || entry.show_on_homepage === true || false,
  } as LocalProduct;

  if (!product.slug && product.nameZh) product.slug = slugify(product.nameEn || product.nameZh);
  if (!product.slug || !product.nameZh || !product.nameEn) return null;
  if (!product.functions.length && fallback?.functions) product.functions = fallback.functions;
  if (!product.usages.length && fallback?.usages) product.usages = fallback.usages;
  if (!product.processes.length && fallback?.processes) product.processes = fallback.processes;

  return product;
}

export function mapProcess(entry: Record<string, unknown>, fallback?: LocalProcess): LocalProcess | null {
  const zh = asString(entry.zh ?? entry.titleZh, fallback?.zh);
  const en = asString(entry.en ?? entry.titleEn, fallback?.en || zh);
  const summaryZh = asString(entry.summaryZh, fallback?.summaryZh);
  const summaryEn = asString(entry.summaryEn, fallback?.summaryEn || summaryZh);
  const process = {
    ...fallback,
    ...entry,
    slug: asString(entry.slug, fallback?.slug),
    zh,
    en,
    summaryZh,
    summaryEn,
    heroImage: imageUrl(entry.heroImage ?? entry.image, fallback?.heroImage)
  } as LocalProcess;

  if (!process.slug && process.zh) process.slug = slugify(process.en || process.zh);
  if (!process.slug || !process.zh || !process.en) return null;
  return process;
}

export function mapResourceCategory(entry: Record<string, unknown>, fallback?: ResourceCategory): ResourceCategory | null {
  const zh = asString(entry.zh ?? entry.titleZh, fallback?.zh);
  const en = asString(entry.en ?? entry.titleEn, fallback?.en || zh);
  const category = {
    slug: asString(entry.slug, fallback?.slug),
    zh,
    en
  } as ResourceCategory;

  if (!category.slug && category.zh) category.slug = slugify(category.en || category.zh);
  if (!category.slug || !category.zh || !category.en) return null;
  return category;
}

export function mapArticle(entry: Record<string, unknown>, fallback?: ResourceArticle): ResourceArticle | null {
  const titleZh = asString(entry.titleZh ?? entry.title, fallback?.titleZh);
  const titleEn = asString(entry.titleEn, fallback?.titleEn || titleZh);
  const summaryZh = asString(entry.summaryZh ?? entry.summary, fallback?.summaryZh);
  const summaryEn = asString(entry.summaryEn, fallback?.summaryEn || summaryZh);
  const article = {
    slug: asString(entry.slug, fallback?.slug),
    category: articleCategorySlug(entry.category, fallback?.category),
    date: asString(entry.date, fallback?.date),
    titleZh,
    titleEn,
    summaryZh,
    summaryEn,
    heroImage: imageUrl(entry.heroImage ?? entry.image, fallback?.heroImage),
    bodyZh: asStringArray(entry.bodyZh),
    bodyEn: asStringArray(entry.bodyEn),
    tagsZh: asStringArray(entry.tagsZh),
    tagsEn: asStringArray(entry.tagsEn)
  };

  if (!article.slug && article.titleZh) article.slug = slugify(article.titleEn || article.titleZh);
  if (!article.slug || !article.category || !article.titleZh || !article.titleEn) return null;
  if (!article.bodyZh.length && fallback?.bodyZh) article.bodyZh = [...fallback.bodyZh];
  if (!article.bodyEn.length && fallback?.bodyEn) article.bodyEn = [...fallback.bodyEn];
  if (!article.tagsZh.length && fallback?.tagsZh) article.tagsZh = [...fallback.tagsZh];
  if (!article.tagsEn.length && fallback?.tagsEn) article.tagsEn = [...fallback.tagsEn];

  return article;
}

export function contactDepartmentEnName(departmentZh: string) {
  const map: Record<string, string> = {
    '公司总机': "Head Office",
    '总经理': "General Manager",
    '成品部': "Finished Products",
    '干法涂层部': "Dry Coating",
    '复合部': "Lamination",
    '湿法涂层部': "Wet Coating",
    '转移涂层部': "Transfer Coating",
    '精品压光部': "Calendering",
    '业务联系': "Customer Service",
    '客户服务': "Customer Service",
  };
  return map[departmentZh] || departmentZh;
}

export function contactPersonEnName(personZh: string) {
  const map: Record<string, string> = {
    '张宏卫': "Hongwei Zhang",
    '黄越': "Percy Huang",
    '钱卫新': "Weixin Qian",
    '石磊': "Lei Shi",
    '戴杏英': "Xingying Dai",
    '俞勇': "Yong Yu",
    '王承': "Cheng Wang",
    '张燕文': "Yanwen Zhang",
  };
  return map[personZh] || personZh;
}

function mapLocalContact(contact: LocalContact, index: number): ContactDepartment {
  return {
    departmentZh: contact.department,
    departmentEn: contactDepartmentEnName(contact.department),
    personZh: contact.name,
    personEn: contactPersonEnName(contact.name),
    mobile: contact.mobile,
    phone: contact.phone,
    fax: "",
    email: contact.email,
    sortOrder: (index + 1) * 10,
    isActive: true,
    noteZh: "",
    noteEn: "",
  };
}

export function mapContactDepartment(entry: Record<string, unknown>, fallback?: ContactDepartment): ContactDepartment | null {
  const departmentZh = asString(entry.departmentZh ?? entry.department ?? entry.dept, fallback?.departmentZh);
  const personZh = asString(entry.personZh ?? entry.person ?? entry.name, fallback?.personZh);
  const contact = {
    departmentZh,
    departmentEn: asString(entry.departmentEn, fallback?.departmentEn || contactDepartmentEnName(departmentZh)),
    personZh,
    personEn: asString(entry.personEn, fallback?.personEn || contactPersonEnName(personZh)),
    mobile: asString(entry.mobile, fallback?.mobile),
    phone: asString(entry.phone, fallback?.phone),
    fax: asString(entry.fax, fallback?.fax),
    email: asString(entry.email, fallback?.email),
    sortOrder: Number(entry.sortOrder ?? fallback?.sortOrder ?? 100),
    isActive: entry.isActive === undefined ? fallback?.isActive ?? true : Boolean(entry.isActive),
    noteZh: asString(entry.noteZh, fallback?.noteZh),
    noteEn: asString(entry.noteEn, fallback?.noteEn),
  };

  if (!contact.departmentZh) return null;
  return contact;
}

export function mapHomeBanner(entry: Record<string, unknown>): HomeBanner | null {
  const title = asString(entry.title);
  const image = imageUrl(entry.image, asString(entry.imageUrl));
  if (!title || !image) return null;

  return {
    title,
    subtitle: asString(entry.subtitle),
    description: asString(entry.description),
    eyebrow: asString(entry.eyebrow),
    image,
    primaryLabel: asString(entry.primaryLabel),
    primaryHref: asString(entry.primaryHref),
    secondaryLabel: asString(entry.secondaryLabel),
    secondaryHref: asString(entry.secondaryHref),
    sortOrder: Number(entry.sortOrder ?? 100),
    isActive: entry.isActive === undefined ? true : Boolean(entry.isActive),
  };
}

export function mapHomeFaq(entry: Record<string, unknown>): HomeFaq | null {
  const question = asString(entry.question);
  const answer = asString(entry.answer);
  if (!question || !answer) return null;
  return [question, answer];
}

export function mergeBySlug<T extends { slug: string }>(localItems: readonly T[], cmsItems: T[]) {
  if (!cmsItems.length) return [...localItems];
  const merged = new Map<string, T>();
  localItems.forEach((item) => merged.set(item.slug, item));
  cmsItems.forEach((item) => merged.set(item.slug, item));
  return Array.from(merged.values());
}

export async function getProducts() {
  const [rawProducts, rawQuickProducts] = await Promise.all([
    fetchCollection(endpoints.products, "products"),
    fetchCollection(endpoints.quickProducts, "quickProducts")
  ]);
  const cmsProducts = [...rawProducts, ...rawQuickProducts]
    .map((entry) => {
      const record = normalizeEntry(entry);
      const fallback = localProducts.find((item) => item.slug === record.slug);
      return mapProduct(record, fallback);
    })
    .filter(Boolean) as LocalProduct[];

  return mergeBySlug(localProducts, cmsProducts);
}

export async function getProcesses() {
  const raw = await fetchCollection(endpoints.processes, "processes");
  const allLocal = [...localProcesses, ...extraProcessDetails];
  const cmsProcesses = raw
    .map((entry) => {
      const record = normalizeEntry(entry);
      const fallback = allLocal.find((item) => item.slug === record.slug);
      return mapProcess(record, fallback);
    })
    .filter(Boolean) as LocalProcess[];

  return mergeBySlug(allLocal, cmsProcesses);
}

export async function getResourceCategories() {
  const raw = await fetchCollection(endpoints.resourceCategories, "resourceCategories");
  const cmsCategories = raw
    .map((entry) => {
      const record = normalizeEntry(entry);
      const fallback = localResourceCategories.find((item) => item.slug === record.slug);
      return mapResourceCategory(record, fallback);
    })
    .filter(Boolean) as ResourceCategory[];

  return mergeBySlug(localResourceCategories, cmsCategories);
}

export async function getArticles() {
  const raw = await fetchCollection(endpoints.articles, "articles");
  const cmsArticles = raw
    .map((entry) => {
      const record = normalizeEntry(entry);
      const fallback = localArticles.find((item) => item.slug === record.slug);
      return mapArticle(record, fallback);
    })
    .filter(Boolean) as ResourceArticle[];

  return mergeBySlug(localArticles, cmsArticles).sort((a, b) => b.date.localeCompare(a.date));
}

export async function getArticlesByCategory(category: string) {
  const articles = await getArticles();
  return articles.filter((article) => article.category === category);
}

export async function getArticle(slug: string) {
  const articles = await getArticles();
  return articles.find((article) => article.slug === slug);
}

export async function getContactDepartments() {
  const fallbackContacts = localContacts.map(mapLocalContact);
  const raw = await fetchCollection(endpoints.contactDepartments, "contactDepartments");
  const cmsContacts = raw
    .map((entry) => mapContactDepartment(normalizeEntry(entry)))
    .filter((item): item is ContactDepartment => Boolean(item));

  const contacts = cmsContacts.length ? cmsContacts : fallbackContacts;
  return contacts
    .filter((contact) => contact.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getHomeBanners(locale: "zh" | "en", fallback: HomeBanner[]) {
  const raw = await fetchCollection(
    `${endpoints.homeBanners}&filters[homeLocale][$eq]=${locale}`,
    "homepageBanners"
  );
  const cmsBanners = raw
    .map((entry) => mapHomeBanner(normalizeEntry(entry)))
    .filter((item): item is HomeBanner => Boolean(item))
    .filter((item) => item.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return cmsBanners.length ? cmsBanners : fallback;
}

export async function getMilestones(): Promise<any[]> {
  const raw = await fetchCollection("/api/milestones?populate[image]=true&pagination[pageSize]=20&sort=sortOrder:asc", "milestones");
  return raw.map(normalizeEntry).filter((item: any) => Boolean(item.year));
}

export async function getHomeFaqs(locale: "zh" | "en", fallback: HomeFaq[]) {
  const raw = await fetchCollection(
    `${endpoints.homeFaqs}&filters[homeLocale][$eq]=${locale}`,
    "homepageFaqs"
  );
  const cmsFaqs = raw
    .map((entry) => mapHomeFaq(normalizeEntry(entry)))
    .filter((item): item is HomeFaq => Boolean(item));

  return cmsFaqs.length ? cmsFaqs : fallback;
}

export async function getProductQAs(): Promise<any[]> {
  const raw = await fetchCollection("/api/product-qas?populate[options][populate][recommendedProducts][populate]=image&pagination[pageSize]=20&sort=sortOrder:asc", "productQAs");
  return raw.map(normalizeEntry).filter((item: any) => Boolean(item.questionZh));
}

export async function getProductFaqs(slug: string, locale: "zh" | "en", fallback: HomeFaq[]) {
  const raw = await fetchCollection(
    `${endpoints.productFaqs}&filters[productSlug][$eq]=${encodeURIComponent(slug)}&filters[faqLocale][$eq]=${locale}`,
    "productFaqs"
  );
  const cmsFaqs = raw
    .map((entry) => mapHomeFaq(normalizeEntry(entry)))
    .filter((item): item is HomeFaq => Boolean(item));

  return cmsFaqs.length ? cmsFaqs : fallback;
}

export async function getProcessFaqs(slug: string, locale: "zh" | "en", fallback: HomeFaq[]) {
  const raw = await fetchCollection(
    `${endpoints.processFaqs}&filters[processSlug][$eq]=${encodeURIComponent(slug)}&filters[faqLocale][$eq]=${locale}`,
    "processFaqs"
  );
  const cmsFaqs = raw
    .map((entry) => mapHomeFaq(normalizeEntry(entry)))
    .filter((item): item is HomeFaq => Boolean(item));

  return cmsFaqs.length ? cmsFaqs : fallback;
}

export { seriesLabels };

// Product Series types and functions
export type ProductSeries = {
  code: string;
  nameZh: string;
  nameEn: string;
  textZh: string;
  textEn: string;
  image: string;
};

function mapSeries(entry: Record<string, unknown>): ProductSeries | null {
  const name = asString(entry.name ?? entry.nameZh ?? entry.titleZh);
  if (!name) return null;
  const nameEn = asString(entry.nameEn ?? entry.en ?? entry.titleEn, name);
  const rawCode = asString(entry.slug ?? entry.code, nameEn || name);
  const code = seriesSlug(rawCode) || rawCode.trim().toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
  return {
    code,
    nameZh: name,
    nameEn,
    textZh: asString(entry.description ?? entry.textZh, ""),
    textEn: asString(entry.descriptionEn ?? entry.textEn, asString(entry.description ?? entry.textZh, "")),
    image: imageUrl(entry.image as never, "/og-image.jpg"),
  };
}

export async function getSeries(): Promise<ProductSeries[]> {
  const raw = await fetchCollection(endpoints.productSeries, "productSeries");
  const cmsSeries = raw
    .map((entry) => mapSeries(normalizeEntry(entry)))
    .filter((item): item is ProductSeries => Boolean(item));
  const localSeries = localProductSeries
    .map((entry) => mapSeries(normalizeEntry(entry)))
    .filter((item): item is ProductSeries => Boolean(item));

  if (!cmsSeries.length) return localSeries;

  const merged = new Map<string, ProductSeries>();
  localSeries.forEach((item) => merged.set(item.code, item));
  cmsSeries.forEach((item) => merged.set(item.code, item));
  return Array.from(merged.values());
}

// Navigation functions
type CmsNavItem = {
  key?: string;
  label: string;
  href: string;
  sortOrder?: number;
  isActive?: boolean;
  openInNewTab?: boolean;
  children?: CmsNavItem[];
};

export function mapCmsMenuItems(value: unknown): CmsNavItem[] {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => {
      const entry = normalizeEntry(item);
      const label = asString(entry.label);
      const href = asString(entry.href);
      if (!label || !href || entry.isActive === false) return null;

      return {
        key: asString(entry.key),
        label,
        href,
        sortOrder: typeof entry.sortOrder === "number" ? entry.sortOrder : 0,
        openInNewTab: entry.openInNewTab === true,
        children: mapCmsMenuItems(entry.children)
      };
    })
    .filter((item): item is CmsNavItem => Boolean(item))
    .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
    .map(({ sortOrder, isActive, openInNewTab, ...item }) => item);
}

export async function getNavigation(locale: string) {
  const raw = await fetchCollection(
    "/api/navigations?populate[menuItems][populate][children][populate][children]=true&pagination[pageSize]=100",
    "navigations"
  );
  const navigations = raw.map(normalizeEntry);
  const navigation =
    navigations.find((entry) => asString(entry.locale || entry.navLocale) === locale) ??
    navigations.find((entry) => !entry.locale && !entry.navLocale);

  if (navigation) {
    const entry = normalizeEntry(navigation);
    const menuItems = mapCmsMenuItems(entry.menuItems);
    if (menuItems.length) return menuItems;

    return entry.items || [];
  }
  return [];
}
