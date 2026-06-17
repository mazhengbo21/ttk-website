export default () => {
  return async (ctx, next) => {
    const isArticleList =
      ctx.path === '/content-manager/collection-types/api::article.article' ||
      ctx.path === '/content-manager/collection-types/api%3A%3Aarticle.article';

    if (isArticleList && String(ctx.query.sort || '').toLowerCase() === 'category:asc') {
      ctx.query.sort = 'date:desc';
    }

    await next();
  };
};
