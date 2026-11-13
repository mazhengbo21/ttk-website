export const products = [
  {
    slug: '50d-dull-double-warp-weft',
    series: 'windstorm',
    nameZh: '50D 消光双经双纬',
    nameEn: '50D Dull Double Warp & Weft',
    code: 'TTK2403489BF-08',
    composition: '100%P',
    weight: '160GSM',
    yarn: '50D*50D',
    width: '55"/56"',
    density: '101*91',
    functions: [
      { zh: '防水', en: 'Water Repellent', icon: 'water-drop' }
    ],
    usages: [
      { zh: '骑行', en: 'CYCLING', icon: 'cycling' },
      { zh: '徒步', en: 'ON FOOT', icon: 'hiking' }
    ],
    processes: ['dry-coating', 'calendering'],
    image: 'https://file.style3d.com/website/Company/30045374-36f2-4384-84fc-b6f2eb4cbd16/resource/fabric/models/20260114133348_3963_TTK2403489BF-08%E6%AD%A3/hdPreview.png',
    summaryZh: '适用于骑行、徒步等户外场景的轻量功能面料，可根据目标功能进行防水、压光等后整理。',
    summaryEn: 'A lightweight functional fabric for cycling and trekking applications, suitable for water-repellent and calendering finishing.'
  },
  {
    slug: 'ultra-elastic-softshell',
    series: 'windstorm',
    nameZh: '超高弹软壳面料',
    nameEn: 'Ultra Elastic Softshell Fabric',
    code: 'TTK-SOFT-EL-01',
    composition: '92%N 8%SP',
    weight: '220GSM',
    yarn: '70D*160D',
    width: '57"/58"',
    density: 'High Stretch',
    functions: [
      { zh: '高弹', en: 'High Stretch', icon: 'stretch' },
      { zh: '防风', en: 'Windproof', icon: 'wind' },
      { zh: '防水', en: 'Water Repellent', icon: 'water-drop' }
    ],
    usages: [
      { zh: '户外', en: 'OUTDOOR', icon: 'mountain' },
      { zh: '软壳', en: 'SOFTSHELL', icon: 'jacket' }
    ],
    processes: ['lamination', 'dry-coating'],
    image: '/assets/img/product-windstorm-nw.jpg',
    summaryZh: '面向软壳服装和户外运动开发，强调弹力、舒适性与防风防泼水表现。',
    summaryEn: 'Designed for softshell and outdoor apparel, balancing stretch, comfort, wind resistance and water repellency.'
  },
  {
    slug: 'techskin-membrane-fabric',
    series: 'function-membrane',
    nameZh: '涂睿适功能膜面料',
    nameEn: 'TECHSKIN Functional Membrane Fabric',
    code: 'TTK-MEM-TS-02',
    composition: '100%P',
    weight: '145GSM',
    yarn: '75D*75D',
    width: '56"/57"',
    density: '210T',
    functions: [
      { zh: '防风', en: 'Windproof', icon: 'wind' },
      { zh: '透湿', en: 'Breathable', icon: 'breathable' },
      { zh: '防水', en: 'Waterproof', icon: 'water-drop' }
    ],
    usages: [
      { zh: '雨衣', en: 'RAINWEAR', icon: 'rainwear' },
      { zh: '户外', en: 'OUTDOOR', icon: 'mountain' }
    ],
    processes: ['lamination', 'wet-coating'],
    image: '/images/stock/unsplash-1516826957135-700dedea698c.jpg',
    summaryZh: '适合雨衣、户外外套等产品方向，可结合贴膜复合与湿法涂层形成防水透湿表现。',
    summaryEn: 'Suitable for rainwear and outdoor shells, combining lamination and wet coating for waterproof breathable performance.'
  },
  {
    slug: 'recycled-polyester-fabric',
    series: 'eco-fabric',
    nameZh: '环保再生涤纶面料',
    nameEn: 'Recycled Polyester Fabric',
    code: 'TTK-ECO-RP-03',
    composition: '100% Recycled P',
    weight: '120GSM',
    yarn: '50D*75D',
    width: '57"/58"',
    density: 'Plain Weave',
    functions: [
      { zh: '环保再生', en: 'Recycled', icon: 'recycle' },
      { zh: '防泼水', en: 'Water Repellent', icon: 'water-drop' }
    ],
    usages: [
      { zh: '环保服装', en: 'ECO APPAREL', icon: 'leaf' },
      { zh: '通勤', en: 'URBAN', icon: 'city' }
    ],
    processes: ['dry-coating', 'roller-printing'],
    image: '/images/stock/unsplash-1598550476439-6847785fcea6.jpg',
    summaryZh: '面向环保再生系列开发，适合品牌可持续产品线与轻量通勤服装。',
    summaryEn: 'Developed for sustainable product lines and lightweight urban functional apparel.'
  },
  {
    slug: 'heat-storage-tech-yarn',
    series: 'tech-yarn',
    nameZh: '蓄热特纱面料',
    nameEn: 'Heat Storage Tech Yarn Fabric',
    code: 'TTK-YARN-HS-04',
    composition: 'P/R Blend',
    weight: '180GSM',
    yarn: 'Special Yarn',
    width: '56"/57"',
    density: 'Twill',
    functions: [
      { zh: '蓄热', en: 'Heat Storage', icon: 'heat' },
      { zh: '保暖', en: 'Thermal', icon: 'thermal' },
      { zh: '舒适', en: 'Comfort', icon: 'comfort' }
    ],
    usages: [
      { zh: '保暖', en: 'THERMAL', icon: 'thermal-wear' },
      { zh: '休闲', en: 'CASUAL', icon: 'casual' }
    ],
    processes: ['calendering', 'transfer-coating'],
    image: '/images/stock/unsplash-1558618666-fcd25c85cd64.jpg',
    summaryZh: '围绕秋冬保暖与舒适穿着开发，可结合压光、转移涂层等工艺优化手感与外观。',
    summaryEn: 'A thermal comfort fabric for autumn and winter apparel, compatible with calendering and transfer coating.'
  }
] as const;

export type Product = (typeof products)[number];

export const seriesLabels = {
  windstorm: { zh: '风暴山行', en: 'WINDSTORM MOUNTAIN TREK' },
  'function-membrane': { zh: '野行防透', en: 'FUNCTION MEMBRANE' },
  'eco-fabric': { zh: '源起自然', en: 'ECO-FABRIC' },
  'tech-yarn': { zh: '特纱匠造', en: 'TECH YARN' },
  softshell: { zh: '软壳', en: 'Softshell' },
  'super-stretch': { zh: '超高弹', en: 'Super Stretch' },
  turight: { zh: '涂睿特', en: 'TURIGHT' },
  t66: { zh: 'T66', en: 'T66' },
  'heat-storage': { zh: '蓄热', en: 'Heat Storage' },
  'vibrant-color': { zh: '炫彩', en: 'Vibrant Color' },
  'eco-friendly': { zh: '环保', en: 'Eco-Friendly' },
  'ultra-light-shell': { zh: '超轻壳类', en: 'Ultra-Light Shell' },
  wool: { zh: '羊毛', en: 'Wool' },
  'industrial-workwear': { zh: '工装工业', en: 'Industrial Workwear' },
  'bluesign-certified': { zh: '全链条蓝标认证', en: 'Bluesign Certified' },
  bao: { zh: 'BAO', en: 'BAO' },
  silk: { zh: 'SILK', en: 'SILK' },
  'ultra-light-down': { zh: '超轻羽绒', en: 'Ultra-Light Down' },
  nt: { zh: 'NT', en: 'NT' },
  rt: { zh: 'RT', en: 'RT' },
  zr: { zh: 'ZR', en: 'ZR' },
  z: { zh: 'Z', en: 'Z' },
  turishi: { zh: '涂睿仕', en: 'Turishi' },
  's-series': { zh: 'S系列', en: 'S-Series' },
  'taitan-si': { zh: '泰坦丝', en: 'Taitan Si' },
  'h-series': { zh: 'H系列', en: 'H-Series' },
  'boom-series': { zh: 'Boom系列', en: 'Boom Series' },
  'z-q-zai': { zh: 'Z-Q仔', en: 'Z-Qzai' },
  'kaodula-series': { zh: '考杜拉系列', en: 'Kaodula Series' },
  tongdaobu: { zh: '通道布', en: 'Tongdaobu' },
} as const;
