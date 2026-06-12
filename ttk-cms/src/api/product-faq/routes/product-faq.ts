import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::product-faq.product-faq' as never, {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
