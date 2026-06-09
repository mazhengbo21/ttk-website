import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::contact-department.contact-department', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
