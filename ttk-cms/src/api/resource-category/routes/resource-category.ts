import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::resource-category.resource-category', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
