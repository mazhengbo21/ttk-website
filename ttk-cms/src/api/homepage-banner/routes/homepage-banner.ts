import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::homepage-banner.homepage-banner' as never, {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
