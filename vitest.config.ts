import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  define: {
    'import.meta.env.CMS_API_URL': JSON.stringify('http://localhost:1337'),
    'import.meta.env.CMS_API_TOKEN': JSON.stringify(''),
    'import.meta.env.CMS_TIMEOUT_MS': JSON.stringify('3000'),
    'import.meta.env.CMS_CACHE_TTL_MS': JSON.stringify('0'),
    'import.meta.env.CMS_PRODUCTS_ENDPOINT': JSON.stringify('/api/products?populate=*'),
    'import.meta.env.CMS_QUICK_PRODUCTS_ENDPOINT': JSON.stringify('/api/quick-products?populate=*'),
    'import.meta.env.CMS_PROCESSES_ENDPOINT': JSON.stringify('/api/processes?populate=*'),
    'import.meta.env.CMS_RESOURCE_CATEGORIES_ENDPOINT': JSON.stringify('/api/resource-categories?populate=*'),
    'import.meta.env.CMS_ARTICLES_ENDPOINT': JSON.stringify('/api/articles?populate=*&pagination[pageSize]=100&sort=date:desc'),
    'import.meta.env.CMS_CONTACT_DEPARTMENTS_ENDPOINT': JSON.stringify('/api/contact-departments?pagination[pageSize]=100&sort=sortOrder:asc&filters[isActive][$eq]=true'),
    'import.meta.env.CMS_HOME_BANNERS_ENDPOINT': JSON.stringify('/api/homepage-banners?populate=*&pagination[pageSize]=20&sort=sortOrder:asc&filters[isActive][$eq]=true'),
    'import.meta.env.CMS_HOME_FAQS_ENDPOINT': JSON.stringify('/api/homepage-faqs?pagination[pageSize]=50&sort=sortOrder:asc&filters[isActive][$eq]=true'),
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['src/lib/__tests__/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/lib/cms.ts'],
      reporter: ['text', 'lcov', 'html'],
    },
  },
});
