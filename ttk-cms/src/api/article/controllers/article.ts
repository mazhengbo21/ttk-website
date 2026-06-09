import { factories } from '@strapi/strapi';

function withCategory<T extends Record<string, unknown>>(sanitized: T, original: Record<string, unknown>) {
  const category = original.category as Record<string, unknown> | undefined;
  if (!category) return sanitized;

  return {
    ...sanitized,
    category: {
      id: category.id,
      documentId: category.documentId,
      slug: category.slug,
      zh: category.zh,
      en: category.en,
    },
  };
}

export default factories.createCoreController('api::article.article', ({ strapi }) => ({
  async find(ctx) {
    const query = ctx.query as Record<string, unknown>;
    const pagination = (query.pagination as Record<string, unknown> | undefined) || {};
    const page = Number(pagination.page || 1);
    const pageSize = Number(pagination.pageSize || 100);
    const sort = query.sort || 'date:desc';

    const articles = await strapi.documents('api::article.article').findMany({
      status: 'published',
      sort,
      limit: pageSize,
      start: (page - 1) * pageSize,
      populate: {
        category: true,
        heroImage: true,
      },
    });

    const sanitized = (await this.sanitizeOutput(articles, ctx)) as Array<Record<string, unknown>>;

    return {
      data: sanitized.map((article: Record<string, unknown>, index: number) =>
        withCategory(article, articles[index] as Record<string, unknown>)
      ),
      meta: {
        pagination: {
          page,
          pageSize,
          pageCount: 1,
          total: articles.length,
        },
      },
    };
  },

  async findOne(ctx) {
    const { id } = ctx.params;
    const article = await strapi.documents('api::article.article').findOne({
      documentId: id,
      status: 'published',
      populate: {
        category: true,
        heroImage: true,
      },
    });

    const sanitized = (await this.sanitizeOutput(article, ctx)) as Record<string, unknown>;

    return {
      data: article ? withCategory(sanitized as Record<string, unknown>, article as Record<string, unknown>) : null,
      meta: {},
    };
  },
}));
