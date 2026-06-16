// Run: node ttk-cms/scripts/seed-product-series.cjs
// Requires Strapi to be running (npm run develop)

const { createStrapi } = require('@strapi/strapi');
const path = require('path');

async function main() {
  const appDir = path.resolve(__dirname, '..');
  const strapi = await createStrapi({ appDir }).load();

  const uid = 'api::product-series.product-series';
  const count = await strapi.documents(uid).count({});
  
  if (count > 0) {
    console.log(`Product series already has ${count} records, skipping.`);
    await strapi.destroy();
    return;
  }

  const items = [
    {
      code: 'WINDSTORM MOUNTAIN TREK',
      nameZh: '风暴山行',
      nameEn: 'Windstorm Mountain Trek',
      textZh: '面向户外冲锋衣、软壳、骑行与徒步场景，强调防水、透湿、防风与弹力舒适。',
      textEn: 'For outdoor shells, softshell, cycling and trekking applications with waterproof, breathable, windproof and stretch comfort.',
      sortOrder: 10,
      isActive: true,
    },
    {
      code: 'FUNCTION MEMBRANE',
      nameZh: '野行防透',
      nameEn: 'Function Membrane',
      textZh: '以功能膜材和复合结构为核心，适合雨衣、户外外套和高指标防护面料。',
      textEn: 'Membrane and laminated structures for rainwear, outdoor jackets and high-performance protective fabrics.',
      sortOrder: 20,
      isActive: true,
    },
    {
      code: 'ECO-FABRIC',
      nameZh: '源起自然',
      nameEn: 'Eco-Fabric',
      textZh: '围绕再生纤维、环保整理与可持续供应链，服务品牌绿色产品线。',
      textEn: 'Recycled fibers, responsible finishing and sustainable supply chain support for eco product lines.',
      sortOrder: 30,
      isActive: true,
    },
    {
      code: 'TECH YARN',
      nameZh: '特纱匠造',
      nameEn: 'Tech Yarn',
      textZh: '以特殊纱线、蓄热、羊毛混纺与质感开发为重点，提升穿着体验。',
      textEn: 'Special yarn, heat-retention, wool blend and texture development for improved wearing experience.',
      sortOrder: 40,
      isActive: true,
    },
  ];

  for (const item of items) {
    await strapi.documents(uid).create({
      status: 'published',
      data: item,
    });
    console.log(`  ✓ Created: ${item.nameZh}`);
  }

  console.log(`Seeded ${items.length} product series.`);
  await strapi.destroy();
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
