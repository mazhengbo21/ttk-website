import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::milestone.milestone' as never, {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
