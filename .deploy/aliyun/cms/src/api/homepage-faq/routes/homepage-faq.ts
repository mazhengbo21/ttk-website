import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::homepage-faq.homepage-faq' as never, {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
