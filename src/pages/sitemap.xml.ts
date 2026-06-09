import type { APIRoute } from "astro";
import { getZhArticles, getZhProcesses, getZhProducts, getZhResourceCategories } from "@/lib/zh-page-data";

function xmlEscape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function alternateLinks(siteUrl: string, path: string) {
  const zhPath = path.replace(/^\/en\//, "/zh/");
  const enPath = path.replace(/^\/zh\//, "/en/");
  const hasZh = zhPath !== path;
  const hasEn = enPath !== path;
  if (!hasZh && !hasEn) return "";
  const links: string[] = [];
  if (hasZh) links.push(`    <xhtml:link rel="alternate" hreflang="zh-CN" href="${xmlEscape(`${siteUrl}${zhPath}`)}" />`);
  if (hasEn) links.push(`    <xhtml:link rel="alternate" hreflang="en" href="${xmlEscape(`${siteUrl}${enPath}`)}" />`);
  links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(`${siteUrl}${zhPath}`)}" />`);
  return "\n" + links.join("\n");
}

function urlEntry(siteUrl: string, path: string, priority: string, lastmod?: string) {
  const loc = `${siteUrl}${path}`;
  const alts = alternateLinks(siteUrl, path);
  const lm = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
  return `  <url>
    <loc>${xmlEscape(loc)}</loc>${alts}${lm}
    <priority>${priority}</priority>
  </url>`;
}

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site?.origin ?? "https://www.szttk.com.cn";

  const [products, processes, categories, articles] = await Promise.all([
    getZhProducts(),
    getZhProcesses(),
    getZhResourceCategories(),
    getZhArticles(),
  ]);

  const urls = [
    urlEntry(siteUrl, "/zh/", "1.0"),
    urlEntry(siteUrl, "/en/", "0.9"),
    urlEntry(siteUrl, "/zh/membranes/", "0.9"),
    urlEntry(siteUrl, "/zh/membranes/turight/", "0.85"),
    urlEntry(siteUrl, "/zh/membranes/turis/", "0.85"),
    urlEntry(siteUrl, "/zh/products/", "0.9"),
    urlEntry(siteUrl, "/zh/products/compare/", "0.85"),
    ...products.map((product) => urlEntry(siteUrl, `/zh/products/${product.slug}/`, "0.8")),
    urlEntry(siteUrl, "/zh/processes/", "0.9"),
    urlEntry(siteUrl, "/zh/processes/compare/", "0.85"),
    ...processes.map((process) => urlEntry(siteUrl, `/zh/processes/${process.slug}/`, "0.8")),
    urlEntry(siteUrl, "/zh/resources/", "0.8"),
    ...categories.map((category) => urlEntry(siteUrl, `/zh/resources/${category.slug}/`, "0.75")),
    ...articles.map((article) => urlEntry(siteUrl, `/zh/resources/${article.category}/${article.slug}/`, "0.7", article.date)),
    urlEntry(siteUrl, "/zh/ai-summary/", "0.9"),
    urlEntry(siteUrl, "/zh/about/", "0.75"),
    urlEntry(siteUrl, "/zh/about/brand/", "0.7"),
    urlEntry(siteUrl, "/zh/about/company/", "0.7"),
    urlEntry(siteUrl, "/zh/about/culture/", "0.7"),
    urlEntry(siteUrl, "/zh/contact/", "0.75"),
    urlEntry(siteUrl, "/zh/privacy/", "0.3"),
    urlEntry(siteUrl, "/en/products/", "0.9"),
    urlEntry(siteUrl, "/en/products/compare/", "0.85"),
    ...products.map((product) => urlEntry(siteUrl, `/en/products/${product.slug}/`, "0.8")),
    urlEntry(siteUrl, "/en/processes/", "0.9"),
    urlEntry(siteUrl, "/en/processes/compare/", "0.85"),
    ...processes.map((process) => urlEntry(siteUrl, `/en/processes/${process.slug}/`, "0.8")),
    urlEntry(siteUrl, "/en/resources/", "0.8"),
    ...categories.map((category) => urlEntry(siteUrl, `/en/resources/${category.slug}/`, "0.75")),
    ...articles.map((article) => urlEntry(siteUrl, `/en/resources/${article.category}/${article.slug}/`, "0.7", article.date)),
    urlEntry(siteUrl, "/en/ai-summary/", "0.9"),
    urlEntry(siteUrl, "/en/about/", "0.85"),
    urlEntry(siteUrl, "/en/about/brand/", "0.8"),
    urlEntry(siteUrl, "/en/about/company/", "0.8"),
    urlEntry(siteUrl, "/en/about/culture/", "0.8"),
    urlEntry(siteUrl, "/en/contact/", "0.85"),
    urlEntry(siteUrl, "/en/privacy/", "0.3"),
    urlEntry(siteUrl, "/en/membranes/", "0.9"),
    urlEntry(siteUrl, "/en/membranes/turight/", "0.85"),
    urlEntry(siteUrl, "/en/membranes/turis/", "0.85"),
  ];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    }
  );
};
