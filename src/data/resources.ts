export const resourceCategories = [
  { slug: "company-news", zh: "\u516C\u53F8\u65B0\u95FB", en: "Company News" },
  { slug: "industry-insights", zh: "\u884C\u4E1A\u8D44\u8BAF", en: "Industry Insights" },
  { slug: "process-knowledge", zh: "\u5DE5\u827A\u77E5\u8BC6", en: "Process Knowledge" },
  { slug: "product-guides", zh: "\u4EA7\u54C1\u624B\u518C", en: "Product Guides" }
] as const;

export interface ResourceArticle {
  slug: string;
  category: string;
  date: string;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  heroImage: string;
  bodyZh: string[];
  bodyEn: string[];
  bodyHtmlZh?: string;
  bodyHtmlEn?: string;
  tagsZh: string[];
  tagsEn: string[];
  /** 文章 FAQ（对应 CMS article.faq-item 组件）；页面可见展示与 FAQPage 结构化数据同源 */
  faqItems?: ResourceFaqItem[];
  /** 关联工艺页 slug（如 lamination），用于 Article.about 指向 /xx/processes/<slug>/#service */
  relatedProcessSlug?: string;
  /** 内容实质更新日期，用于 Article.dateModified；留空则等于 date */
  updatedDate?: string;
}

export interface ResourceFaqItem {
  faqLocale: "zh" | "en";
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
}

export const articles: ResourceArticle[] = [
  {
    slug: "ttk-2026-spring-exhibition",
    category: "company-news",
    date: "2026-04-15",
    titleZh: "TTK \u6D82\u6CF0\u514B\u4EAE\u76F8 2026 \u6625\u5B63\u56FD\u9645\u7EBD\u7EC7\u9762\u6599\u5C55",
    titleEn: "TTK Tutaike at 2026 Spring International Textile Expo",
    summaryZh: "\u643A\u98CE\u66B4\u5C71\u884C\u3001\u91CE\u884C\u9632\u900F\u3001\u6E90\u8D77\u81EA\u7136\u3001\u7279\u7EB9\u5320\u9020\u56DB\u5927\u7CFB\u5217\u529F\u80FD\u9762\u6599\u4E0E\u6700\u65B0\u540E\u6574\u7406\u65B9\u6848\u53C2\u5C55\u3002",
    summaryEn: "Showcased four functional fabric series and latest finishing solutions at the expo.",
    heroImage: "/images/stock/unsplash-1516826957135-700dedea698c.jpg",
    bodyZh: [
      "TTK \u6D82\u6CF0\u514B\u4E8E 2026 \u5E744 \u6708\u53C2\u52A0\u4E86\u5728\u4E0A\u6D77\u4E3E\u529E\u7684\u56FD\u9645\u7EBD\u7EC7\u9762\u6599\u53CA\u8F85\u6599\u535A\u89C8\u4F1A\uFF0C\u96C6\u4E2D\u5C55\u793A\u4E86\u516C\u53F8\u5728\u529F\u80FD\u6027\u7EBD\u7EC7\u540E\u6574\u7406\u9886\u57DF\u7684\u6700\u65B0\u6210\u679C\u3002",
      "\u672C\u6B21\u5C55\u4F4D\u4EE5\u201C\u4E3A\u529F\u80FD\u800C\u751F\u201D\u4E3A\u4E3B\u9898\uFF0C\u901A\u8FC7\u98CE\u66B4\u5C71\u884C\u3001\u91CE\u884C\u9632\u900F\u3001\u6E90\u8D77\u81EA\u7136\u548C\u7279\u7EB9\u5320\u9020\u56DB\u5927\u7CFB\u5217\uFF0C\u5411\u56FD\u5185\u5916\u5BA2\u6237\u5448\u73B0\u4E86\u9632\u6C34\u3001\u900F\u6E7F\u3001\u9632\u98CE\u3001\u4FDD\u6696\u3001\u5F39\u529B\u3001\u73AF\u4FDD\u518D\u751F\u7B49\u591A\u79CD\u529F\u80FD\u65B9\u5411\u7684\u9762\u6599\u65B9\u6848\u3002",
      "\u5C55\u53F0\u8BBE\u7F6E\u4E86\u5DE5\u827A\u4F53\u9A8C\u533A\uFF0C\u89C2\u5BA2\u53EF\u4EE5\u73B0\u573A\u611F\u53D7\u5E72\u6CD5\u6D82\u5C42\u3001\u8D34\u819C\u590D\u5408\u3001\u538B\u5149\u548C\u8F6C\u79FB\u6D82\u5C42\u7684\u4E0D\u540C\u89E6\u611F\u4E0E\u6548\u679C\u3002\u591A\u4F4D\u56FD\u9645\u54C1\u724C\u4EE3\u8868\u5728\u5C55\u540E\u8FDB\u884C\u4E86\u4E00\u5BF9\u4E00\u6280\u672F\u4EA4\u6D41\u548C\u540E\u7EED\u6253\u6837\u8BA1\u5212\u6C9F\u901A\u3002"
    ],
    bodyEn: [
      "TTK Tutaike participated in the International Textile Fabrics and Accessories Expo in Shanghai during April 2026, showcasing the latest achievements in functional textile finishing.",
      "Under the theme \"Born for Functions\", the booth presented fabric solutions covering water repellency, breathability, wind resistance, thermal comfort, stretch and recycled performance across four series.",
      "A process experience zone allowed visitors to feel the differences between dry coating, lamination, calendering and transfer coating finishes. Several international brand representatives continued technical discussions and sampling plans after the show."
    ],
    tagsZh: ["\u5C55\u4F1A", "\u529F\u80FD\u9762\u6599", "\u4EA7\u54C1\u53D1\u5E03"],
    tagsEn: ["Exhibition", "Functional Fabrics", "Product Launch"]
  },
  {
    slug: "ttk-new-r-and-d-center",
    category: "company-news",
    date: "2025-12-08",
    titleZh: "TTK \u7814\u53D1\u68C0\u6D4B\u4E2D\u5FC3\u5B8C\u6210\u5347\u7EA7\u6269\u5BB9",
    titleEn: "TTK R&D and Testing Center Completes Expansion",
    summaryZh: "\u65B0\u589E\u819C\u6750\u6D4B\u8BD5\u3001\u73AF\u5883\u6A21\u62DF\u548C\u6279\u91CF\u6253\u6837\u80FD\u529B\uFF0C\u8FDB\u4E00\u6B65\u63D0\u5347\u4EA7\u54C1\u5F00\u53D1\u54CD\u5E94\u901F\u5EA6\u3002",
    summaryEn: "New capabilities in film testing, environmental simulation and batch sampling accelerate product development.",
    heroImage: "/images/stock/unsplash-1581092580497-e0d23cbdf1dc.jpg",
    bodyZh: [
      "TTK \u6D82\u6CF0\u514B\u7814\u53D1\u68C0\u6D4B\u4E2D\u5FC3\u4E8E 2025 \u5E74\u5E95\u5B8C\u6210\u4E86\u8BBE\u5907\u4E0E\u5B9E\u9A8C\u5BA4\u7684\u5347\u7EA7\u6269\u5BB9\uFF0C\u65B0\u589E\u4E86\u591A\u79CD\u6D4B\u8BD5\u4EEA\u5668\u548C\u6253\u6837\u8BBE\u5907\u3002",
      "\u5728\u6D4B\u8BD5\u80FD\u529B\u65B9\u9762\uFF0C\u4E2D\u5FC3\u65B0\u589E\u4E86\u52A8\u6001\u900F\u6E7F\u3001\u4F4E\u6E29\u8010\u6298\u3001\u8010\u6C34\u538B\u548C\u6A21\u62DF\u7A7F\u7740\u73AF\u5883\u6D4B\u8BD5\uFF0C\u53EF\u4EE5\u66F4\u7CBE\u51C6\u5730\u8BC4\u4F30\u529F\u80FD\u9762\u6599\u7684\u5B9E\u9645\u4F7F\u7528\u8868\u73B0\u3002",
      "\u6253\u6837\u54CD\u5E94\u5468\u671F\u4E5F\u5F97\u5230\u660E\u663E\u7F29\u77ED\uFF0C\u5E38\u89C4\u6D82\u5C42\u6253\u6837\u53EF\u4ECE 7-10 \u5929\u538B\u7F29\u81F3 5-7 \u5929\uFF0C\u8D34\u819C\u590D\u5408\u548C\u6E7F\u6CD5\u6D82\u5C42\u7684\u5C0F\u6279\u91CF\u9A8C\u8BC1\u4E5F\u66F4\u52A0\u9AD8\u6548\u3002"
    ],
    bodyEn: [
      "TTK Tutaike upgraded its R&D and Testing Center at the end of 2025 with new equipment and expanded lab facilities.",
      "New testing capabilities include dynamic breathability, low-temperature flex, hydrostatic pressure and simulated wear-environment evaluation for more accurate functional fabric assessment.",
      "Sampling lead times have improved, with routine coating samples shortened from 7-10 days to 5-7 days, and small-batch verification for lamination and wet coating has become more efficient."
    ],
    tagsZh: ["\u7814\u53D1", "\u68C0\u6D4B", "\u80FD\u529B\u5347\u7EA7"],
    tagsEn: ["R&D", "Testing", "Capability Upgrade"]
  }
] as const;

export function getArticlesByCategory(category: string): readonly ResourceArticle[] {
  return articles.filter((a) => a.category === category);
}

export function getArticle(slug: string): ResourceArticle | undefined {
  return articles.find((a) => a.slug === slug);
}
