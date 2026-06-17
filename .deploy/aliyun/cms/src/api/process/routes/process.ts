import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::process.process', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
