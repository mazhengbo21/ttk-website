import {
  getArticles,
  getArticlesByCategory,
  getProcesses,
  getProducts,
  getResourceCategories,
  seriesLabels,
} from "@/lib/cms";
import {
  productSeries as fallbackProductSeries,
  processes as fallbackProcesses,
  products as fallbackProducts,
  resourceCategories as fallbackResourceCategories,
  articles as fallbackArticles,
} from "@/data/ttk";

type CmsProduct = Awaited<ReturnType<typeof getProducts>>[number];
type CmsProcess = Awaited<ReturnType<typeof getProcesses>>[number];
type CmsArticle = Awaited<ReturnType<typeof getArticles>>[number];
type CmsCategory = Awaited<ReturnType<typeof getResourceCategories>>[number];

export type ZhProductCard = {
  slug: string;
  series: string;
  code: string;
  name: string;
  image: string;
  summary: string;
  specs: Array<{ label: string; value: string }>;
  features: string[];
  functionIcons: Array<{ label: string; en: string; icon: string }>;
  usageIcons: Array<{ label: string; en: string; icon: string }>;
  processes: string[];
  processString?: string;
  style3dUrl?: string;
  style3dFabricId?: string;
  faqItems?: Array<[string, string]>;
};

export type ZhProcessCard = {
  slug: string;
  name: string;
  image: string;
  summary: string;
  oneLineZh?: string;
  flow: string[];
  features: string[];
};

export type ZhResourceCategory = {
  slug: string;
  name: string;
};

export type ZhArticleCard = {
  slug: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  body: string[];
  bodyHtml?: string;
  tags: string[];
  faqItems?: Array<[string, string]>;
  relatedProcessSlug?: string;
};

function compact(values: Array<string | undefined>) {
  return values.filter((value): value is string => Boolean(value?.trim()));
}

function buildSpecs(product: { composition?: string; weight?: string; yarn?: string; width?: string }) {
  return [
    { label: "材质", value: product.composition },
    { label: "克重", value: product.weight },
    { label: "纱支", value: product.yarn },
    { label: "门幅", value: product.width },
  ].filter((row): row is { label: string; value: string } => Boolean(row.value?.trim()));
}

function productSeriesName(series: string) {
  const label = seriesLabels[series as keyof typeof seriesLabels]?.zh;
  return label || fallbackProductSeries.find((item) => item.slug === series)?.name || series;
}

function mapProduct(product: CmsProduct): ZhProductCard {
  const processString = (product as Record<string, unknown>).processString;
  return {
    slug: product.slug,
    series: productSeriesName(product.series),
    code: product.code,
    name: product.nameZh,
    image: product.image || fallbackProducts[0].image,
    summary: product.summaryZh,
    specs: buildSpecs(product),
    features: product.functions.map((item) => item.zh).filter(Boolean),
    functionIcons: product.functions
      .map((item) => ({ label: item.zh, en: item.en, icon: item.icon }))
      .filter((item) => Boolean(item.label)),
    usageIcons: product.usages
      .map((item) => ({ label: item.zh, en: item.en, icon: item.icon }))
      .filter((item) => Boolean(item.label)),
    processes: product.processes.map((slug) => fallbackProcesses.find((item) => item.slug === slug)?.name || slug),
    processString: typeof processString === "string" ? processString : "",
    style3dUrl: product.style3dUrl,
    style3dFabricId: product.style3dFabricId,
    faqItems: product.faqItems
      ?.filter((item) => item.isActive && item.faqLocale === "zh")
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((item) => [item.question, item.answer] as [string, string]),
  };
}

function mapProcess(process: CmsProcess): ZhProcessCard {
  return {
    slug: process.slug,
    name: process.zh,
    image: process.heroImage || fallbackProcesses[0].image,
    summary: process.summaryZh,
    oneLineZh: process.oneLineZh,
    flow: process.flowZh?.length ? [...process.flowZh] : fallbackProcesses.find((item) => item.slug === process.slug)?.flow || [],
    features: process.capabilities?.length
      ? process.capabilities.map((item) => `${item.labelZh}: ${item.valueZh}`)
      : fallbackProcesses.find((item) => item.slug === process.slug)?.features || [],
  };
}

function mapCategory(category: CmsCategory): ZhResourceCategory {
  return {
    slug: category.slug,
    name: category.zh,
  };
}

function mapArticle(article: CmsArticle): ZhArticleCard {
  return {
    slug: article.slug,
    category: article.category,
    date: article.date,
    title: article.titleZh,
    summary: article.summaryZh,
    image: article.heroImage || fallbackArticles[0].image,
    body: article.bodyZh?.length ? [...article.bodyZh] : fallbackArticles.find((item) => item.slug === article.slug)?.body || [],
    bodyHtml: article.bodyHtmlZh,
    tags: article.tagsZh?.length ? [...article.tagsZh] : [],
    faqItems: (article.faqItems ?? [])
      .filter((item) => item.isActive && item.faqLocale === "zh")
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((item) => [item.question, item.answer] as [string, string]),
    relatedProcessSlug: article.relatedProcessSlug,
  };
}

export async function getZhProducts() {
  const products = await getProducts();
  return products.map(mapProduct);
}

export async function getZhProcesses() {
  const processes = await getProcesses();
  return processes.map(mapProcess);
}

export async function getZhResourceCategories() {
  const categories = await getResourceCategories();
  return categories.map(mapCategory);
}

export async function getZhArticles() {
  const articles = await getArticles();
  return articles.map(mapArticle);
}

export async function getZhArticlesByCategory(category: string) {
  const articles = await getArticlesByCategory(category);
  return articles.map(mapArticle);
}

export { fallbackProductSeries as productSeries };
