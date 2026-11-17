import {
  getArticles,
  getArticlesByCategory,
  getProcesses,
  getProducts,
  getResourceCategories,
  seriesLabels,
} from "@/lib/cms";
import { products as fallbackProducts, processes as fallbackProcesses, articles as fallbackArticles } from "@/data/ttk";

type CmsProduct = Awaited<ReturnType<typeof getProducts>>[number];
type CmsProcess = Awaited<ReturnType<typeof getProcesses>>[number];
type CmsArticle = Awaited<ReturnType<typeof getArticles>>[number];
type CmsCategory = Awaited<ReturnType<typeof getResourceCategories>>[number];

export const productSeries = [
  {
    slug: "windstorm",
    name: "WINDSTORM MOUNTAIN TREK",
    zh: "椋庢毚灞辫",
    description: "Outdoor performance fabrics for softshell, cycling, trekking and weather protection.",
  },
  {
    slug: "function-membrane",
    name: "FUNCTION MEMBRANE",
    zh: "野行防透",
    description: "Waterproof, windproof and breathable membrane fabrics for protective apparel.",
  },
  {
    slug: "eco-fabric",
    name: "ECO-FABRIC",
    zh: "婧愯捣鑷劧",
    description: "Sustainable and recycled fabric solutions for brand eco product lines.",
  },
  {
    slug: "tech-yarn",
    name: "TECH YARN",
    zh: "特纱匠造",
    description: "Special yarn and thermal comfort fabrics for texture, warmth and daily wear.",
  },
] as const;

export type EnProductCard = {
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
  style3dUrl?: string;
  style3dFabricId?: string;
  faqItems?: Array<[string, string]>;
};

export type EnProcessCard = {
  slug: string;
  name: string;
  image: string;
  summary: string;
  flow: string[];
  features: string[];
};

export type EnResourceCategory = {
  slug: string;
  name: string;
};

export type EnArticleCard = {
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
    { label: "Material", value: product.composition },
    { label: "Weight", value: product.weight },
    { label: "Structure", value: product.yarn },
    { label: "Width", value: product.width },
].filter((row): row is { label: string; value: string } => Boolean(row.value?.trim()));
}

function productSeriesName(series: string) {
  return seriesLabels[series as keyof typeof seriesLabels]?.en || productSeries.find((item) => item.slug === series)?.name || series;
}

function fallbackProcessName(slug: string) {
  const fallback = fallbackProcesses.find((item) => item.slug === slug);
  const map: Record<string, string> = {
    "dry-coating": "Dry Coating",
    "wet-coating": "Wet Coating",
    lamination: "Lamination",
    "transfer-coating": "Transfer Coating",
    "roller-printing": "Roller Printing",
    "mini-wet-coating": "Mini Wet Coating",
    calendering: "Calendering",
  };
  return map[slug] || fallback?.name || slug;
}

function mapProduct(product: CmsProduct): EnProductCard {
  return {
    slug: product.slug,
    series: productSeriesName(product.series),
    code: product.code,
    name: product.nameEn,
    image: product.image || fallbackProducts[0].image,
    summary: product.summaryEn,
    specs: buildSpecs(product),
    features: product.functions.map((item) => item.en).filter(Boolean),
    functionIcons: product.functions
      .map((item) => ({ label: item.en || item.zh, en: item.en || item.zh, icon: item.icon }))
      .filter((item) => Boolean(item.label)),
    usageIcons: product.usages
      .map((item) => ({ label: item.en || item.zh, en: item.en || item.zh, icon: item.icon }))
      .filter((item) => Boolean(item.label)),
    processes: product.processes.map(fallbackProcessName),
    style3dUrl: product.style3dUrl,
    style3dFabricId: product.style3dFabricId,
    faqItems: product.faqItems
      ?.filter((item) => item.isActive && item.faqLocale === "en")
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((item) => [item.question, item.answer] as [string, string]),
  };
}

function mapProcess(process: CmsProcess): EnProcessCard {
  const fallback = fallbackProcesses.find((item) => item.slug === process.slug);
  return {
    slug: process.slug,
    name: process.en,
    image: process.heroImage || fallback?.image || fallbackProcesses[0].image,
    summary: process.summaryEn,
    flow: process.flowEn?.length ? [...process.flowEn] : fallback?.flow || [],
    features: process.capabilities?.length
      ? process.capabilities.map((item) => `${item.labelEn}: ${item.valueEn}`)
      : fallback?.features || [],
  };
}

function mapCategory(category: CmsCategory): EnResourceCategory {
  return {
    slug: category.slug,
    name: category.en,
  };
}

function mapArticle(article: CmsArticle): EnArticleCard {
  const fallback = fallbackArticles.find((item) => item.slug === article.slug);
  return {
    slug: article.slug,
    category: article.category,
    date: article.date,
    title: article.titleEn,
    summary: article.summaryEn,
    image: article.heroImage || fallback?.image || fallbackArticles[0].image,
    body: article.bodyEn?.length ? [...article.bodyEn] : fallback?.body || [],
    bodyHtml: article.bodyHtmlEn,
    tags: article.tagsEn?.length ? [...article.tagsEn] : [],
    faqItems: (article.faqItems ?? [])
      .filter((item) => item.isActive && item.faqLocale === "en")
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((item) => [item.question, item.answer] as [string, string]),
    relatedProcessSlug: article.relatedProcessSlug,
  };
}

export async function getEnProducts() {
  const products = await getProducts();
  return products.map(mapProduct);
}

export async function getEnProcesses() {
  const processes = await getProcesses();
  return processes.map(mapProcess);
}

export async function getEnResourceCategories() {
  const categories = await getResourceCategories();
  return categories.map(mapCategory);
}

export async function getEnArticles() {
  const articles = await getArticles();
  return articles.map(mapArticle);
}

export async function getEnArticlesByCategory(category: string) {
  const articles = await getArticlesByCategory(category);
  return articles.map(mapArticle);
}


