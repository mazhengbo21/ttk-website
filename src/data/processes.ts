export const processes = [
  {
    slug: 'dry-coating',
    zh: '干法涂层',
    en: 'Dry Coating',
    summaryZh: '通过涂层整理赋予面料防水、防风、手感、外观等功能表现，适用于多类功能性面料开发。',
    summaryEn: 'Dry coating enhances fabrics with water repellency, wind resistance, handfeel and surface appearance for functional textile development.',
    applicationsZh: ['户外服装', '软壳面料', '轻量功能面料'],
    applicationsEn: ['Outdoor apparel', 'Softshell fabrics', 'Lightweight functional fabrics']
  },
  {
    slug: 'wet-coating',
    zh: '湿法涂层',
    en: 'Wet Coating',
    summaryZh: '适用于透湿、防水、防风等功能需求，可服务功能膜类和户外类产品开发。',
    summaryEn: 'Wet coating supports breathable, waterproof and windproof performance for membrane and outdoor fabric applications.',
    applicationsZh: ['功能膜面料', '雨衣面料', '户外外套'],
    applicationsEn: ['Membrane fabrics', 'Rainwear fabrics', 'Outdoor shells']
  },
  {
    slug: 'lamination',
    zh: '贴膜复合',
    en: 'Lamination',
    summaryZh: '将功能膜、里布或其他材料与基布复合，形成复合型功能面料结构。',
    summaryEn: 'Lamination bonds functional membranes, linings or other materials with base fabrics to create composite functional textiles.',
    applicationsZh: ['防水透湿外套', '软壳', '复合功能面料'],
    applicationsEn: ['Waterproof breathable jackets', 'Softshell', 'Composite functional fabrics']
  },
  {
    slug: 'transfer-coating',
    zh: '转移涂层',
    en: 'Transfer Coating',
    summaryZh: '通过转移方式实现表面效果与功能整理，适合对外观、触感和性能有复合要求的面料。',
    summaryEn: 'Transfer coating creates surface effects and functional finishes for fabrics requiring both appearance and performance.',
    applicationsZh: ['功能时装', '仿皮效果', '户外休闲'],
    applicationsEn: ['Functional fashion', 'Leather-like effects', 'Outdoor casualwear']
  },
  {
    slug: 'roller-printing',
    zh: '滚涂印花',
    en: 'Roller Printing',
    summaryZh: '适合连续化表面整理与印花效果，可用于功能图案、视觉效果与表面处理。',
    summaryEn: 'Roller printing supports continuous surface finishing and visual effects for functional patterns and treatments.',
    applicationsZh: ['涂层印花', '反光印花', '功能图案'],
    applicationsEn: ['Coating print', 'Reflective print', 'Functional patterns']
  },
  {
    slug: 'mini-wet-coating',
    zh: '小湿法涂层',
    en: 'Mini Wet Coating',
    summaryZh: '适合样品开发、小批量验证和特定工艺测试，帮助缩短开发周期。',
    summaryEn: 'Mini wet coating supports sampling, small-batch validation and process testing to shorten development cycles.',
    applicationsZh: ['打样开发', '小批量测试', '功能验证'],
    applicationsEn: ['Sampling', 'Small-batch testing', 'Function validation']
  },
  {
    slug: 'calendering',
    zh: '压光',
    en: 'Calendering',
    summaryZh: '通过压光改善面料表面光泽、密实度、手感和部分防绒、防风表现。',
    summaryEn: 'Calendering improves surface sheen, density, handfeel and selected downproof or wind-resistant performance.',
    applicationsZh: ['防绒面料', '轻薄外套', '功能表面处理'],
    applicationsEn: ['Downproof fabrics', 'Lightweight jackets', 'Functional surface finishing']
  }
] as const;

export type Process = (typeof processes)[number];
