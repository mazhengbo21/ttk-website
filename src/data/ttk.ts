export const productSeries = [
  {
    slug: "windstorm",
    name: "风暴山行",
    en: "WINDSTORM MOUNTAIN TREK",
    description: "面向户外冲锋衣、软壳、骑行与徒步场景，强调防水、透湿、防风与弹力舒适。",
  },
  {
    slug: "function-membrane",
    name: "野行防透",
    en: "FUNCTION MEMBRANE",
    description: "以功能膜材和复合结构为核心，适合雨衣、户外外套和高指标防护面料。",
  },
  {
    slug: "eco-fabric",
    name: "源起自然",
    en: "ECO-FABRIC",
    description: "围绕再生纤维、环保整理与可持续供应链，服务品牌绿色产品线。",
  },
  {
    slug: "tech-yarn",
    name: "特纱匠造",
    en: "TECH YARN",
    description: "以特殊纱线、蓄热、羊毛混纺与质感开发为重点，提升穿着体验。",
  },
] as const;

export const products = [
  {
    slug: "windstorm-shell-fabric",
    name: "风暴山行防水透湿面料",
    series: "风暴山行",
    code: "TTK-WS-01",
    image: "https://images.unsplash.com/photo-1506629905607-d9c297dffc66?auto=format&fit=crop&w=1400&q=80",
    summary: "为冲锋衣、骑行服和轻量户外外套开发，兼顾耐水压、透湿、抗风与轻量手感。",
    specs: ["100% Polyester", "145GSM", "75D*75D", "57/58 inch"],
    features: ["防水透湿", "耐磨抗风", "轻量舒适", "适合贴膜复合"],
    processes: ["贴膜复合", "湿法涂层", "精品压光"],
  },
  {
    slug: "ultra-elastic-softshell",
    name: "超高弹软壳面料",
    series: "风暴山行",
    code: "TTK-SOFT-EL-01",
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1400&q=80",
    summary: "面向软壳服装和户外运动开发，强调弹力、舒适性与防风防泼水表现。",
    specs: ["92% Nylon 8% Spandex", "220GSM", "High Stretch", "57/58 inch"],
    features: ["四面弹力", "防风保暖", "柔软触感", "耐洗稳定"],
    processes: ["干法涂层", "贴膜复合"],
  },
  {
    slug: "techskin-membrane-fabric",
    name: "TECHSKIN 功能膜面料",
    series: "野行防透",
    code: "TTK-MEM-TS-02",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1400&q=80",
    summary: "适合雨衣、外套和功能防护产品，可结合贴膜复合与湿法涂层形成防水透湿表现。",
    specs: ["100% Polyester", "155GSM", "Membrane Lamination", "56/57 inch"],
    features: ["高耐水压", "透湿舒适", "防风防护", "结构稳定"],
    processes: ["贴膜复合", "湿法涂层"],
  },
  {
    slug: "recycled-polyester-fabric",
    name: "环保再生涤纶面料",
    series: "源起自然",
    code: "TTK-ECO-RP-03",
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1400&q=80",
    summary: "面向可持续产品线和轻量通勤服装开发，可结合防泼水、印花与压光整理。",
    specs: ["100% Recycled Polyester", "120GSM", "Plain Weave", "57/58 inch"],
    features: ["环保再生", "轻量耐用", "防泼水整理", "适合品牌系列化"],
    processes: ["干法涂层", "滚涂印花", "精品压光"],
  },
] as const;

export const processes = [
  {
    slug: "dry-coating",
    name: "干法涂层",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80",
    summary: "在基布表面建立可控功能层，适合防泼水、防风、遮光、手感和外观整理。",
    flow: ["基布评估", "配方调制", "涂布上浆", "烘干固化", "检验定型"],
    features: ["工艺灵活", "成本可控", "适合快速打样", "便于系列化开发"],
  },
  {
    slug: "wet-coating",
    name: "湿法涂层",
    image: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=1400&q=80",
    summary: "通过湿法成膜实现柔软、透湿与功能平衡，适合高舒适度功能面料。",
    flow: ["浆料准备", "湿法涂布", "凝固成膜", "水洗净化", "烘干定型"],
    features: ["手感柔软", "透湿表现好", "适合功能膜感", "穿着舒适"],
  },
  {
    slug: "lamination",
    name: "贴膜复合",
    image: "https://images.unsplash.com/photo-1609205807107-e8ec2120f9de?auto=format&fit=crop&w=1400&q=80",
    summary: "将功能膜与基布复合，形成防水、透湿、防风等高指标结构。",
    flow: ["膜材选择", "基布预处理", "胶点复合", "热压贴合", "剥离测试"],
    features: ["高耐水压", "结构清晰", "指标稳定", "适合户外外套"],
  },
  {
    slug: "transfer-coating",
    name: "转移涂层",
    image: "https://images.unsplash.com/photo-1581092919535-7146ff1a590b?auto=format&fit=crop&w=1400&q=80",
    summary: "将涂层通过离型载体转移至织物表面，兼顾外观、触感与功能一致性。",
    flow: ["离型纸准备", "转移涂布", "复合贴合", "剥离转移", "后整理"],
    features: ["表面细腻", "纹理稳定", "外观可设计", "适合高端面料"],
  },
  {
    slug: "roller-printing",
    name: "滚涂印花",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80",
    summary: "通过滚涂和印花方式实现功能与视觉效果结合，适合系列化花型开发。",
    flow: ["花型确认", "浆料调色", "滚涂印花", "烘干固色", "检验打卷"],
    features: ["图案稳定", "开发效率高", "适合批量生产", "功能外观一体"],
  },
  {
    slug: "mini-wet-coating",
    name: "小湿法涂层",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80",
    summary: "适合小批量验证、特殊需求试产与柔性开发，缩短新产品验证周期。",
    flow: ["需求确认", "小样试验", "参数记录", "小批验证", "量产评估"],
    features: ["响应快", "试错成本低", "适合研发", "数据可追溯"],
  },
  {
    slug: "calendering",
    name: "精品压光",
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1400&q=80",
    summary: "通过温度、压力和速度控制改善面料光泽、平整度、防绒和触感。",
    flow: ["面料预检", "温压设定", "压光处理", "冷却稳定", "外观检验"],
    features: ["表面平整", "防绒提升", "光泽可控", "手感优化"],
  },
] as const;

export const resourceCategories = [
  { slug: "company-news", name: "公司新闻" },
  { slug: "industry-insights", name: "行业资讯" },
  { slug: "process-knowledge", name: "工艺知识" },
  { slug: "product-guides", name: "产品手册" },
] as const;

export const articles = [
  {
    slug: "ttk-2026-spring-exhibition",
    category: "company-news",
    date: "2026-04-15",
    title: "TTK 涂泰克亮相 2026 春季国际纺织面料展",
    summary: "集中展示风暴山行、野行防透、源起自然、特纱匠造四大系列功能面料与最新后整理方案。",
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1400&q=80",
    body: ["展会以“为功能而生”为主题，呈现防水、透湿、防风、保暖、弹力、环保再生等多种功能方向。", "现场设置工艺体验区，让客户直观对比干法涂层、贴膜复合、压光和转移涂层的不同触感与效果。"],
  },
  {
    slug: "ttk-new-r-and-d-center",
    category: "company-news",
    date: "2025-12-08",
    title: "TTK 研发检测中心完成升级扩容",
    summary: "新增膜材测试、环境模拟和小批量打样能力，进一步提升产品开发响应速度。",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80",
    body: ["研发检测中心新增动态透湿、低温耐折、耐水压和模拟穿着环境测试。", "常规涂层打样周期进一步缩短，贴膜复合和湿法涂层的小批量验证更加高效。"],
  },
  {
    slug: "waterproof-breathable-selection",
    category: "product-guides",
    date: "2025-10-22",
    title: "防水透湿面料选型：从指标到穿着场景",
    summary: "从耐水压、透湿量、重量、手感和工艺路线五个维度帮助客户快速锁定方向。",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
    body: ["选型时建议先确定耐水压和透湿指标，再根据穿着场景决定重量与手感。", "贴膜复合适合高指标需求，湿法涂层在手感和透湿平衡上有优势，干法涂层更灵活。"],
  },
] as const;

export const contacts = [
  { department: "总经理", name: "张宏卫", mobile: "13901558866", phone: "", email: "zhw@szttk.com.cn" },
  { department: "贸易部", name: "黄越", mobile: "13862192555", phone: "", email: "percy@szttk.com.cn" },
  { department: "干法涂层部", name: "钱卫新", mobile: "13306250535", phone: "", email: "13306250535@szttk.com.cn" },
  { department: "复合部", name: "石磊", mobile: "13306255899", phone: "", email: "13306255899@szttk.com.cn" },
  { department: "湿法涂层部", name: "戴杏英", mobile: "18962665288", phone: "", email: "SFdg@szttk.com.cn" },
  { department: "转移涂层部", name: "俞勇", mobile: "13773177770", phone: "", email: "zhangyang@szttk.com.cn" },
  { department: "精品压光部", name: "王承", mobile: "15962213555", phone: "+86.0512-89578820", email: "" },
  { department: "外贸部", name: "张燕文", mobile: "15162512333", phone: "", email: "evonzhang@szttk.com.cn" },
  { department: "精品烫膜部", name: "左其军", mobile: "13961727758", phone: "", email: "zqj@szttk.com.cn" },
  { department: "小湿法部", name: "张定", mobile: "18762929968", phone: "", email: "" },
] as const;

