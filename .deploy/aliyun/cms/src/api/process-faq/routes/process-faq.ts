import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::process-faq.process-faq' as never, {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
