import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::quick-product.quick-product', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
