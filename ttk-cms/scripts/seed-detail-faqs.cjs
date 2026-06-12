const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');
const { createStrapi } = require('@strapi/strapi');

const appDir = path.resolve(__dirname, '..');
const dbPath = path.join(appDir, '.tmp', 'data.db');

const nowStamp = () => new Date().toISOString().replace(/[:.]/g, '-');

function backupDatabase() {
  const backupPath = path.join(appDir, '.tmp', `data.before-faq-seed-${nowStamp()}.db`);
  fs.copyFileSync(dbPath, backupPath);
  return backupPath;
}

function clearFaqTables() {
  const db = new Database(dbPath);
  const tables = ['product_faqs', 'process_faqs'];
  const trx = db.transaction(() => {
    for (const table of tables) {
      const exists = db.prepare("select name from sqlite_master where type = 'table' and name = ?").get(table);
      if (exists) db.prepare(`delete from ${table}`).run();
    }
  });
  trx();
  db.close();
}

function seriesName(series) {
  const map = {
    windstorm: '风暴山行',
    'function-membrane': '野行防透',
    'eco-fabric': '源起自然',
    'tech-yarn': '特纱匠造',
  };
  return map[series] || series || '功能面料';
}

function processNames(value) {
  const names = {
    'dry-coating': { zh: '干法涂层', en: 'Dry Coating' },
    'wet-coating': { zh: '湿法涂层', en: 'Wet Coating' },
    lamination: { zh: '贴膜复合', en: 'Lamination' },
    'transfer-coating': { zh: '转移涂层', en: 'Transfer Coating' },
    'roller-printing': { zh: '滚涂印花', en: 'Roller Printing' },
    'mini-wet-coating': { zh: '小湿法涂层', en: 'Mini Wet Coating' },
    calendering: { zh: '精品压光', en: 'Calendering' },
  };
  const list = Array.isArray(value) ? value : String(value || '').split(',').map((item) => item.trim()).filter(Boolean);
  return {
    zh: list.map((slug) => names[slug]?.zh || slug).join('、'),
    en: list.map((slug) => names[slug]?.en || slug).join(', '),
  };
}

function productFaqs(product) {
  const nameZh = product.nameZh || product.name || product.slug;
  const nameEn = product.nameEn || product.name || product.slug;
  const seriesZh = seriesName(product.series);
  const seriesEn = product.series || 'functional fabric';
  const processes = processNames(product.processes);

  return [
    {
      productSlug: product.slug,
      faqLocale: 'zh',
      question: `${nameZh} 适合哪些应用场景？`,
      answer: `${nameZh} 适合 ${seriesZh} 相关开发，常见于户外、运动、通勤、工装或功能性时装方向。最终适用性应以基布、目标指标和检测标准综合判定。`,
      sortOrder: 10,
      isActive: true,
    },
    {
      productSlug: product.slug,
      faqLocale: 'zh',
      question: `${nameZh} 可以搭配哪些后整理工艺？`,
      answer: `${nameZh} 可结合 ${processes.zh} 等工艺路线进行后整理。TTK 会根据防水、透湿、防风、弹力、保暖或可持续目标推荐参数。`,
      sortOrder: 20,
      isActive: true,
    },
    {
      productSlug: product.slug,
      faqLocale: 'zh',
      question: `如何索取 ${nameZh} 的报价与样品？`,
      answer: '请提供应用方向、数量、颜色、交期、目标功能和检测要求，TTK 销售团队将评估报价、打样交期和量产交付。',
      sortOrder: 30,
      isActive: true,
    },
    {
      productSlug: product.slug,
      faqLocale: 'en',
      question: `What applications is ${nameEn} suitable for?`,
      answer: `${nameEn} is suitable for ${seriesEn} related development, commonly covering outdoor, sports, commuter, workwear or functional fashion scenarios. Final suitability should be evaluated by base fabric, target performance and testing standards.`,
      sortOrder: 10,
      isActive: true,
    },
    {
      productSlug: product.slug,
      faqLocale: 'en',
      question: `Which finishing processes can be used with ${nameEn}?`,
      answer: `${nameEn} can be evaluated with ${processes.en}. TTK can recommend parameters according to waterproofness, breathability, wind resistance, stretch, warmth or sustainability targets.`,
      sortOrder: 20,
      isActive: true,
    },
    {
      productSlug: product.slug,
      faqLocale: 'en',
      question: `How can I request quotation and sampling for ${nameEn}?`,
      answer: 'Please provide application, quantity, color, lead time, target functions and testing requirements. The TTK sales team will evaluate quotation, sampling lead time and bulk delivery.',
      sortOrder: 30,
      isActive: true,
    },
  ];
}

function processFaqs(process) {
  const nameZh = process.zh || process.nameZh || process.name || process.slug;
  const nameEn = process.en || process.nameEn || process.name || process.slug;

  return [
    {
      processSlug: process.slug,
      faqLocale: 'zh',
      question: '这个工艺适合哪些项目？',
      answer: '适合需要围绕功能指标、手感、外观或量产稳定性进行后整理设计的面料项目。',
      sortOrder: 10,
      isActive: true,
    },
    {
      processSlug: process.slug,
      faqLocale: 'zh',
      question: '是否支持先打样再量产？',
      answer: '支持。可先根据基布和目标功能进行小样或小批验证，再评估量产参数。',
      sortOrder: 20,
      isActive: true,
    },
    {
      processSlug: process.slug,
      faqLocale: 'zh',
      question: '如何判断工艺路线？',
      answer: '建议结合基布组织、克重、弹力、应用场景和目标指标综合判断，TTK 团队可协助评估。',
      sortOrder: 30,
      isActive: true,
    },
    {
      processSlug: process.slug,
      faqLocale: 'zh',
      question: `${nameZh}通常关注哪些关键指标？`,
      answer: `${nameZh}通常会结合克重、门幅、手感、牢度、防水压、透湿率、色牢度、环保要求和客户验收标准进行综合评估。具体指标应以产品应用场景和检测标准为准。`,
      sortOrder: 40,
      isActive: true,
    },
    {
      processSlug: process.slug,
      faqLocale: 'zh',
      question: `${nameZh}如何与产品系列匹配？`,
      answer: 'TTK 会先判断产品应用场景，再结合基布材质和目标功能匹配工艺。户外防护、软壳、环保再生和特殊纱线产品可能采用不同的参数组合。',
      sortOrder: 50,
      isActive: true,
    },
    {
      processSlug: process.slug,
      faqLocale: 'en',
      question: 'What projects is this process suitable for?',
      answer: 'It is suitable for fabric projects that need finishing design around target performance, hand feel, appearance or production stability.',
      sortOrder: 10,
      isActive: true,
    },
    {
      processSlug: process.slug,
      faqLocale: 'en',
      question: 'Can TTK support sampling before bulk production?',
      answer: 'Yes. TTK can support sample or small-batch validation based on base fabric and target functions before production parameters are confirmed.',
      sortOrder: 20,
      isActive: true,
    },
    {
      processSlug: process.slug,
      faqLocale: 'en',
      question: 'How should a process route be selected?',
      answer: 'The route should be evaluated by base fabric structure, weight, stretch, application scenario, target performance, testing standards, cost and lead time.',
      sortOrder: 30,
      isActive: true,
    },
    {
      processSlug: process.slug,
      faqLocale: 'en',
      question: `What indicators does ${nameEn} usually focus on?`,
      answer: `${nameEn} is usually evaluated by weight, width, hand feel, fastness, waterproofness, breathability, environmental requirements and customer acceptance standards.`,
      sortOrder: 40,
      isActive: true,
    },
    {
      processSlug: process.slug,
      faqLocale: 'en',
      question: `How does ${nameEn} match product series?`,
      answer: 'TTK first evaluates application scenario, then matches process parameters by base fabric and target functions.',
      sortOrder: 50,
      isActive: true,
    },
  ];
}

async function createPublished(strapi, uid, data) {
  return strapi.documents(uid).create({ status: 'published', data });
}

async function main() {
  if (!fs.existsSync(dbPath)) throw new Error(`Database not found: ${dbPath}`);

  const backupPath = backupDatabase();
  clearFaqTables();

  const strapi = await createStrapi({ appDir, distDir: path.join(appDir, 'dist') }).load();
  try {
    const products = await strapi.documents('api::product.product').findMany({ status: 'published', limit: 200 });
    const quickProducts = await strapi.documents('api::quick-product.quick-product').findMany({ status: 'published', limit: 200 });
    const processes = await strapi.documents('api::process.process').findMany({ status: 'published', limit: 200 });

    let productFaqCount = 0;
    for (const product of [...products, ...quickProducts]) {
      if (!product.slug) continue;
      for (const faq of productFaqs(product)) {
        await createPublished(strapi, 'api::product-faq.product-faq', faq);
        productFaqCount += 1;
      }
    }

    let processFaqCount = 0;
    for (const process of processes) {
      if (!process.slug) continue;
      for (const faq of processFaqs(process)) {
        await createPublished(strapi, 'api::process-faq.process-faq', faq);
        processFaqCount += 1;
      }
    }

    console.log(JSON.stringify({
      backupPath,
      products: products.length,
      quickProducts: quickProducts.length,
      processes: processes.length,
      productFaqs: productFaqCount,
      processFaqs: processFaqCount,
    }, null, 2));
  } finally {
    await strapi.destroy();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
