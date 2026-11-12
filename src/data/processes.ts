export interface ProcessSlide {
  kickerZh: string;
  kickerEn: string;
  titleZh: string;
  titleEn: string;
  bodyZh: string;
  bodyEn: string;
  pointsZh: string[];
  pointsEn: string[];
}

export interface ProcessCapability {
  labelZh: string;
  labelEn: string;
  valueZh: string;
  valueEn: string;
}

export interface ProcessFaq {
  questionZh: string;
  questionEn: string;
  answerZh: string;
  answerEn: string;
}

export interface ProcessDetail {
  slug: string;
  zh: string;
  en: string;
  summaryZh: string;
  summaryEn: string;
  oneLineZh?: string;
  heroImage: string;
  applicationsZh: string[];
  applicationsEn: string[];
  introZh: string[];
  introEn: string[];
  slides: ProcessSlide[];
  flowZh: string[];
  flowEn: string[];
  capabilities: ProcessCapability[];
  qualityZh: string[];
  qualityEn: string[];
  notesZh: string[];
  notesEn: string[];
  faqs: ProcessFaq[];
}

export const processes = [
  {
    slug: 'dry-coating',
    zh: '干法涂层',
    en: 'Dry Coating',
    summaryZh: '通过涂层整理赋予面料防水、防风、手感、外观等功能表现，适用于多类功能性面料开发。',
    summaryEn: 'Dry coating enhances fabrics with water repellency, wind resistance, handfeel and surface appearance for functional textile development.',
    oneLineZh: '干法涂层是在基布表面连续施加涂层剂、经烘干固化形成功能层的后整理工艺，管的是表面功能，不是基布组织结构。',
    heroImage: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1800&q=80',
    applicationsZh: ['户外服装', '软壳面料', '轻量功能面料'],
    applicationsEn: ['Outdoor apparel', 'Softshell fabrics', 'Lightweight functional fabrics'],
    introZh: [
      '干法涂层是在基布表面连续施加功能涂层，并通过烘干、固化和定型形成稳定功能层的后整理工艺。',
      '它适合在保持面料外观和手感的基础上，提升防泼水、防风、遮光、耐磨或特定表面触感。'
    ],
    introEn: [
      'Dry coating applies a functional layer onto the fabric surface, then stabilizes it through drying, curing and setting.',
      'It is useful when a fabric needs better water repellency, wind resistance, opacity, abrasion performance or a specific handfeel while keeping a familiar textile appearance.'
    ],
    slides: [
      {
        kickerZh: '01 工艺定位',
        kickerEn: '01 Positioning',
        titleZh: '在布面上建立可控功能层',
        titleEn: 'Build a controlled functional layer on the fabric face',
        bodyZh: '通过刮刀、辊涂等方式把涂层浆料均匀铺展在织物表面，形成可设计厚度、触感和功能方向的整理层。',
        bodyEn: 'The coating compound is spread across the textile surface by knife or roller methods, creating a designed layer for thickness, handfeel and performance.',
        pointsZh: ['适合防水、防风、遮光、挺括、肤感等方向', '可根据基布组织、弹力和克重调整配方', '适用于样品开发与系列化功能面料延展'],
        pointsEn: ['Supports water repellency, wind resistance, opacity, body and touch', 'Recipe can be tuned by construction, stretch and weight', 'Works for sampling and scalable fabric programs']
      },
      {
        kickerZh: '02 关键变量',
        kickerEn: '02 Key Variables',
        titleZh: '涂层厚度、粘度与烘干节奏决定成品表现',
        titleEn: 'Thickness, viscosity and drying profile shape final performance',
        bodyZh: '干法涂层的重点不是单一涂上去，而是让浆料、基布吸附和热处理形成稳定组合。',
        bodyEn: 'The value is not only in adding coating, but in balancing compound behavior, fabric absorption and thermal treatment.',
        pointsZh: ['控制上浆量和涂层均匀性', '避免堵布、渗透过深或表面发硬', '通过烘干曲线改善剥离、耐洗和手感'],
        pointsEn: ['Control pickup and coating uniformity', 'Avoid strike-through, blocked texture or excessive stiffness', 'Use drying profile to improve bonding, wash durability and handfeel']
      },
      {
        kickerZh: '03 产品适配',
        kickerEn: '03 Product Fit',
        titleZh: '适合需要轻量功能提升的面料系列',
        titleEn: 'Best for lightweight functional upgrades',
        bodyZh: '干法涂层常用于户外、通勤、防护和软壳方向，尤其适合需要在外观、克重与功能之间取得平衡的产品。',
        bodyEn: 'Dry coating is common in outdoor, commuter, protective and softshell fabrics, especially when appearance, weight and function must be balanced.',
        pointsZh: ['轻薄外套、骑行服、徒步服', '环保再生基布的功能整理', '可与压光、印花、复合等工艺组合'],
        pointsEn: ['Light jackets, cycling apparel and trekking garments', 'Functional finishing for recycled base fabrics', 'Can combine with calendering, printing and lamination']
      }
    ],
    flowZh: ['基布检验', '配方确认', '涂层上浆', '烘干固化', '定型整理', '功能检测'],
    flowEn: ['Fabric inspection', 'Recipe confirmation', 'Coating application', 'Drying and curing', 'Setting and finishing', 'Performance testing'],
    capabilities: [
      { labelZh: '功能方向', labelEn: 'Function', valueZh: '防泼水 / 防风 / 手感 / 外观', valueEn: 'Water repellency / Windproof / Handfeel / Appearance' },
      { labelZh: '开发阶段', labelEn: 'Development', valueZh: '打样、复样、小批量与量产导入', valueEn: 'Sampling, resampling, small lots and production transfer' },
      { labelZh: '适配基布', labelEn: 'Base Fabrics', valueZh: '涤纶、尼龙、弹力与再生系列', valueEn: 'Polyester, nylon, stretch and recycled programs' }
    ],
    qualityZh: ['涂层面均匀性与边中差', '防泼水、防风或透湿等目标测试', '手感、折痕、白痕和表面瑕疵复核'],
    qualityEn: ['Coating uniformity and edge-center consistency', 'Target tests such as water repellency, wind resistance or breathability', 'Handfeel, crease mark, whitening and surface defect review'],
    notesZh: ['弹力基布需关注回缩和成品尺寸稳定。', '浅色面料需提前评估黄变、色差和涂层透底。', '若目标功能较高，建议先小样验证再进入批量。'],
    notesEn: ['Stretch fabrics require attention to shrinkage and dimensional stability.', 'Light colors should be checked for yellowing, shade change and strike-through.', 'High functional targets should be validated by lab dips before bulk production.'],
    faqs: [
      { questionZh: '干法涂层会影响手感吗？', questionEn: 'Will dry coating change handfeel?', answerZh: '会有影响，但可以通过配方、上浆量和后整理控制软硬、滑爽或挺括方向。', answerEn: 'Yes, but recipe, pickup and finishing can tune softness, smoothness or body.' },
      { questionZh: '能和其他工艺组合吗？', questionEn: 'Can it combine with other processes?', answerZh: '可以，常与压光、滚涂印花、贴膜复合等组合形成复合功能。', answerEn: 'Yes. It often combines with calendering, roller printing and lamination for multi-function fabrics.' }
    ]
  },
  {
    slug: 'wet-coating',
    zh: '湿法涂层',
    en: 'Wet Coating',
    summaryZh: '适用于透湿、防水、防风等功能需求，可服务功能膜类和户外类产品开发。',
    summaryEn: 'Wet coating supports breathable, waterproof and windproof performance for membrane and outdoor fabric applications.',
    oneLineZh: '湿法涂层是以水或溶剂体系施加涂层剂、经凝固浴成膜的后整理工艺，做的是功能膜层，不是单纯表面涂覆。',
    heroImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80',
    applicationsZh: ['功能膜面料', '雨衣面料', '户外外套'],
    applicationsEn: ['Membrane fabrics', 'Rainwear fabrics', 'Outdoor shells'],
    introZh: [
      '湿法涂层通过溶液涂布、凝固、水洗和干燥等步骤，让涂层内部形成相对稳定的微孔或功能结构。',
      '它适合对防水、透湿、防风和穿着舒适性有更高要求的户外类面料开发。'
    ],
    introEn: [
      'Wet coating uses solution coating, coagulation, washing and drying to create a stable porous or functional structure inside the coating layer.',
      'It is suited to outdoor fabrics that need stronger waterproof, breathable, windproof and comfort performance.'
    ],
    slides: [
      {
        kickerZh: '01 工艺定位',
        kickerEn: '01 Positioning',
        titleZh: '通过湿法成膜建立透湿功能结构',
        titleEn: 'Create breathable functional structure through wet formation',
        bodyZh: '湿法涂层的核心是让涂层在凝固过程中形成结构，而不是单纯依靠表面覆盖。',
        bodyEn: 'The key is structure formation during coagulation, not only surface coverage.',
        pointsZh: ['适合防水透湿、抗风和耐候方向', '可服务雨衣、户外外壳和功能膜类产品', '对配方稳定和过程控制要求更高'],
        pointsEn: ['Fits waterproof breathable, windproof and weather-resistant directions', 'Supports rainwear, outdoor shells and membrane-like products', 'Requires tighter recipe and process control']
      },
      {
        kickerZh: '02 关键变量',
        kickerEn: '02 Key Variables',
        titleZh: '凝固、水洗和干燥决定孔结构稳定性',
        titleEn: 'Coagulation, washing and drying define pore stability',
        bodyZh: '涂层从液态到固态的转变会影响透湿、防水和手感，需要同时关注速度、温度和残留控制。',
        bodyEn: 'The transition from liquid to solid affects breathability, waterproofness and handfeel, so speed, temperature and residue control matter together.',
        pointsZh: ['控制凝固节奏，避免结构不均', '水洗和干燥影响残留、手感与耐久', '基布张力会影响幅宽和外观稳定'],
        pointsEn: ['Control coagulation pace to prevent uneven structure', 'Washing and drying affect residue, touch and durability', 'Fabric tension affects width and appearance stability']
      },
      {
        kickerZh: '03 产品适配',
        kickerEn: '03 Product Fit',
        titleZh: '用于更高功能指标的户外面料',
        titleEn: 'For outdoor fabrics with higher performance targets',
        bodyZh: '当产品目标从普通防泼水升级到防水透湿体系时，湿法涂层可以作为关键工艺路径之一。',
        bodyEn: 'When a product moves from basic water repellency to waterproof breathable systems, wet coating becomes a key process route.',
        pointsZh: ['雨衣、冲锋衣、户外保护层', '适合与贴膜复合方案对比打样', '可用于品牌系列的功能等级区分'],
        pointsEn: ['Rainwear, shell jackets and outdoor protection layers', 'Useful for sampling against lamination options', 'Helps separate performance tiers in brand programs']
      }
    ],
    flowZh: ['基布预处理', '溶液涂布', '凝固成膜', '水洗控制', '烘干定型', '指标复测'],
    flowEn: ['Fabric pretreatment', 'Solution coating', 'Coagulation', 'Washing control', 'Drying and setting', 'Performance retest'],
    capabilities: [
      { labelZh: '功能方向', labelEn: 'Function', valueZh: '防水透湿 / 防风 / 耐候', valueEn: 'Waterproof breathable / Windproof / Weather resistance' },
      { labelZh: '开发重点', labelEn: 'Focus', valueZh: '微孔结构、手感和耐久平衡', valueEn: 'Balance of pore structure, handfeel and durability' },
      { labelZh: '适配产品', labelEn: 'Products', valueZh: '雨衣、户外外套、功能膜类面料', valueEn: 'Rainwear, outdoor shells and membrane-like fabrics' }
    ],
    qualityZh: ['耐水压、透湿和防风目标复核', '涂层孔结构稳定与表面均匀性', '水洗残留、异味和色变风险评估'],
    qualityEn: ['Hydrostatic pressure, breathability and windproof target review', 'Pore stability and surface uniformity', 'Residue, odor and shade-change risk evaluation'],
    notesZh: ['湿法工艺开发周期通常比普通干法更长。', '同一配方在不同基布上表现可能差异明显。', '建议围绕目标指标先做小样梯度。'],
    notesEn: ['Wet coating development usually takes longer than basic dry coating.', 'The same recipe can perform differently across base fabrics.', 'Small gradient trials are recommended around target metrics.'],
    faqs: [
      { questionZh: '湿法涂层一定比贴膜好吗？', questionEn: 'Is wet coating always better than lamination?', answerZh: '不一定。两者结构不同，应根据手感、耐久、成本、指标和产品定位选择。', answerEn: 'Not always. Selection depends on handfeel, durability, cost, target metrics and product positioning.' },
      { questionZh: '适合先做小样吗？', questionEn: 'Should sampling come first?', answerZh: '建议先做小样和指标测试，再决定量产路径。', answerEn: 'Yes. Lab sampling and testing should come before choosing the production route.' }
    ]
  },
  {
    slug: 'lamination',
    zh: '贴膜复合',
    en: 'Lamination',
    summaryZh: '将功能膜、里布或其他材料与基布复合，形成复合型功能面料结构。',
    summaryEn: 'Lamination bonds functional membranes, linings or other materials with base fabrics to create composite functional textiles.',
    oneLineZh: '复合（贴合）是用胶或热熔方式把两层及以上材料结合为一体，做的是层间结合，不是单一面料整理。',
    heroImage: 'https://images.unsplash.com/photo-1534269222346-5a896154c41d?auto=format&fit=crop&w=1800&q=80',
    applicationsZh: ['防水透湿外套', '软壳', '复合功能面料'],
    applicationsEn: ['Waterproof breathable jackets', 'Softshell', 'Composite functional fabrics'],
    introZh: [
      '贴膜复合通过胶粘、热压或复合设备把面布、功能膜、里布等材料组合成多层结构。',
      '它适合需要明确功能层、舒适层和外观层分工的中高端功能面料。'
    ],
    introEn: [
      'Lamination bonds face fabric, functional film, backing fabric or lining into a multi-layer textile structure.',
      'It suits mid-to-high performance fabrics where the appearance layer, functional layer and comfort layer need clear roles.'
    ],
    slides: [
      {
        kickerZh: '01 工艺定位',
        kickerEn: '01 Positioning',
        titleZh: '把不同材料复合成一块功能面料',
        titleEn: 'Combine different materials into one functional textile',
        bodyZh: '贴膜复合不是单一后整理，而是材料组合设计，重点在膜材、胶点、基布和最终用途的匹配。',
        bodyEn: 'Lamination is material-system design. Film, adhesive, fabric and final use must be matched together.',
        pointsZh: ['可形成 2 层、2.5 层或 3 层结构', '提升防水、透湿、防风和舒适性组合', '适合外套、软壳和防护类产品'],
        pointsEn: ['Supports 2-layer, 2.5-layer or 3-layer structures', 'Combines waterproof, breathable, windproof and comfort performance', 'Fits shell jackets, softshell and protective apparel']
      },
      {
        kickerZh: '02 关键变量',
        kickerEn: '02 Key Variables',
        titleZh: '剥离强力、手感和透湿之间需要平衡',
        titleEn: 'Peel strength, handfeel and breathability need balance',
        bodyZh: '胶量、贴合温度、压力和速度共同影响牢度，也会改变面料的柔软度与透湿空间。',
        bodyEn: 'Adhesive amount, temperature, pressure and speed affect bonding while changing softness and breathable space.',
        pointsZh: ['膜材弹性需匹配基布弹性', '复合后关注剥离、起泡、折痕和幅宽', '胶点或胶膜选择影响最终风格'],
        pointsEn: ['Film stretch should match fabric stretch', 'Check peel, bubbling, crease marks and width after bonding', 'Adhesive dot or film choice affects the final character']
      },
      {
        kickerZh: '03 产品适配',
        kickerEn: '03 Product Fit',
        titleZh: '用于结构型功能面料开发',
        titleEn: 'For structural functional fabric development',
        bodyZh: '当单层整理无法满足指标或穿着体验时，贴膜复合能通过多层结构提升产品层级。',
        bodyEn: 'When single-layer finishing cannot reach target metrics or wearing comfort, lamination raises the product tier through structure.',
        pointsZh: ['防水透湿冲锋衣', '保暖软壳和弹力复合面料', '可与表面防泼水和压光组合'],
        pointsEn: ['Waterproof breathable shell jackets', 'Thermal softshell and stretch composite fabrics', 'Can combine with face-side water repellency and calendering']
      }
    ],
    flowZh: ['材料匹配', '胶型选择', '复合贴合', '冷却稳定', '剥离测试', '成品复核'],
    flowEn: ['Material matching', 'Adhesive selection', 'Bonding', 'Cooling and stabilization', 'Peel testing', 'Final review'],
    capabilities: [
      { labelZh: '结构方向', labelEn: 'Structure', valueZh: '2L / 2.5L / 3L 复合', valueEn: '2L / 2.5L / 3L composite structures' },
      { labelZh: '功能方向', labelEn: 'Function', valueZh: '防水透湿 / 防风 / 保暖 / 舒适', valueEn: 'Waterproof breathable / Windproof / Thermal / Comfort' },
      { labelZh: '开发重点', labelEn: 'Focus', valueZh: '膜材、胶点、基布和用途匹配', valueEn: 'Match film, adhesive, fabric and end use' }
    ],
    qualityZh: ['剥离强力和复合牢度', '膜面起泡、皱折和漏贴检查', '透湿、防水、防风等目标指标复测'],
    qualityEn: ['Peel strength and bonding stability', 'Bubble, wrinkle and missed-bond inspection', 'Retest breathability, waterproofness and wind resistance'],
    notesZh: ['弹力复合需重点看伸长回复和膜材疲劳。', '高透湿目标下需控制胶量和复合覆盖率。', '客户确认样需保留作为批量手感和外观基准。'],
    notesEn: ['Stretch laminates need recovery and film fatigue checks.', 'High breathability targets require adhesive amount and coverage control.', 'Approved samples should be kept as handfeel and appearance references.'],
    faqs: [
      { questionZh: '贴膜复合适合所有面料吗？', questionEn: 'Is lamination suitable for every fabric?', answerZh: '不适合。基布平整度、弹力、耐温和最终用途都会影响是否适配。', answerEn: 'No. Fabric flatness, stretch, heat tolerance and end use all affect suitability.' },
      { questionZh: '复合后还能做表面整理吗？', questionEn: 'Can surface finishing be added after lamination?', answerZh: '可以，但需评估温度、张力和化学助剂对复合结构的影响。', answerEn: 'Yes, but temperature, tension and chemicals must be checked against the bonded structure.' }
    ]
  },
  {
    slug: 'transfer-coating',
    zh: '转移涂层',
    en: 'Transfer Coating',
    summaryZh: '通过转移方式实现表面效果与功能整理，适合对外观、触感和性能有复合要求的面料。',
    summaryEn: 'Transfer coating creates surface effects and functional finishes for fabrics requiring both appearance and performance.',
    oneLineZh: '转移涂层是先在离型辊上成膜、再转移到基布上的涂层方式，做的是膜层转移，不是直接刮涂。',
    heroImage: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1800&q=80',
    applicationsZh: ['功能时装', '仿皮效果', '户外休闲'],
    applicationsEn: ['Functional fashion', 'Leather-like effects', 'Outdoor casualwear'],
    introZh: [
      '转移涂层先在离型载体上形成表面层，再通过复合或贴合方式转移到织物上。',
      '它适合需要更细腻表面纹理、特殊光泽、仿皮触感或功能外观结合的面料。'
    ],
    introEn: [
      'Transfer coating forms the surface layer on a release carrier first, then transfers it to textile by bonding.',
      'It is suited to refined texture, special sheen, leather-like touch or combined aesthetic and functional effects.'
    ],
    slides: [
      {
        kickerZh: '01 工艺定位',
        kickerEn: '01 Positioning',
        titleZh: '把载体上的表面效果转移到面料',
        titleEn: 'Transfer carrier-side surface effects onto fabric',
        bodyZh: '转移涂层可以降低基布表面限制，让外观层先在更稳定的载体上成型，再与面料结合。',
        bodyEn: 'Transfer coating reduces fabric-surface limitations by forming the appearance layer on a stable carrier before bonding to textile.',
        pointsZh: ['适合仿皮、膜感、光泽和细纹理效果', '可兼顾外观风格和基础功能整理', '对离型纸纹理和剥离稳定性要求高'],
        pointsEn: ['Fits leather-like, film-like, glossy and fine texture effects', 'Combines appearance styling with basic function', 'Requires stable release paper texture and peeling behavior']
      },
      {
        kickerZh: '02 关键变量',
        kickerEn: '02 Key Variables',
        titleZh: '载体、涂层层次和贴合条件决定表面品质',
        titleEn: 'Carrier, layer stack and bonding condition define surface quality',
        bodyZh: '表面细节来自载体和涂层层次，成品稳定则依赖贴合牢度、剥离节奏和后固化。',
        bodyEn: 'Surface detail comes from the carrier and coating stack, while final stability depends on bonding, release and post-curing.',
        pointsZh: ['离型纸纹理影响最终视觉', '涂层层次影响耐磨、弹性和触感', '贴合温度与压力影响剥离和牢度'],
        pointsEn: ['Release paper texture drives final visual effect', 'Layer stack affects abrasion, stretch and touch', 'Bonding temperature and pressure affect release and fastness']
      },
      {
        kickerZh: '03 产品适配',
        kickerEn: '03 Product Fit',
        titleZh: '适合差异化外观和功能时装方向',
        titleEn: 'For differentiated appearance and functional fashion',
        bodyZh: '当产品需要更强视觉识别度，转移涂层可以把风格语言和基础性能放在同一个工艺方案中。',
        bodyEn: 'When stronger visual identity is needed, transfer coating can combine styling language and base performance in one process route.',
        pointsZh: ['功能时装、都市户外、休闲外套', '仿皮、蜡感、亮面或特殊纹路', '可与防泼水、压光和印花组合开发'],
        pointsEn: ['Functional fashion, urban outdoor and casual jackets', 'Leather-like, waxy, glossy or special texture effects', 'Can develop with water repellency, calendering and printing']
      }
    ],
    flowZh: ['载体选择', '表层涂布', '中间层控制', '面料贴合', '剥离转移', '固化检测'],
    flowEn: ['Carrier selection', 'Surface coating', 'Middle-layer control', 'Fabric bonding', 'Release transfer', 'Curing and testing'],
    capabilities: [
      { labelZh: '外观方向', labelEn: 'Appearance', valueZh: '仿皮 / 蜡感 / 亮面 / 纹理', valueEn: 'Leather-like / Waxy / Glossy / Textured' },
      { labelZh: '功能方向', labelEn: 'Function', valueZh: '防泼水、耐磨、挺括和触感优化', valueEn: 'Water repellency, abrasion, body and touch optimization' },
      { labelZh: '开发重点', labelEn: 'Focus', valueZh: '载体纹理、剥离稳定和表面耐久', valueEn: 'Carrier texture, release stability and surface durability' }
    ],
    qualityZh: ['表面纹理一致性与色差', '剥离完整度和复合牢度', '耐磨、折白和表面刮痕评估'],
    qualityEn: ['Texture consistency and shade difference', 'Release integrity and bonding fastness', 'Abrasion, whitening and scratch evaluation'],
    notesZh: ['深浅色效果需分别确认视觉和色牢度。', '弹力基布需提前评估表层开裂风险。', '复杂纹理建议保留载体批次信息。'],
    notesEn: ['Light and dark effects need separate visual and colorfastness confirmation.', 'Stretch bases should be checked for surface cracking risk.', 'Complex textures should keep carrier batch references.'],
    faqs: [
      { questionZh: '转移涂层和普通涂层最大区别是什么？', questionEn: 'How is transfer coating different from regular coating?', answerZh: '转移涂层先在载体上成型，再转移到面料，因此更适合精细表面效果。', answerEn: 'It forms on a carrier first, then transfers to fabric, making it better for refined surface effects.' },
      { questionZh: '能做弹力面料吗？', questionEn: 'Can it work on stretch fabrics?', answerZh: '可以尝试，但需重点验证拉伸后表层是否开裂、发白或脱层。', answerEn: 'It can be tried, but cracking, whitening and delamination after stretch must be tested.' }
    ]
  },
  {
    slug: 'roller-printing',
    zh: '滚涂印花',
    en: 'Roller Printing',
    summaryZh: '适合连续化表面整理与印花效果，可用于功能图案、视觉效果与表面处理。',
    summaryEn: 'Roller printing supports continuous surface finishing and visual effects for functional patterns and treatments.',
    oneLineZh: '辊筒印花是用雕刻辊把色浆或功能浆料印到面料上的加工方式，做的是图案与局部功能，不是满幅整理。',
    heroImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1800&q=80',
    applicationsZh: ['涂层印花', '反光印花', '功能图案'],
    applicationsEn: ['Coating print', 'Reflective print', 'Functional patterns'],
    introZh: [
      '滚涂印花通过连续辊筒把浆料、功能整理或图案效果稳定转移到布面。',
      '它适合需要批量一致性、图案定位或局部功能表现的面料开发。'
    ],
    introEn: [
      'Roller printing uses continuous rollers to transfer compound, functional finishing or visual effects onto fabric.',
      'It suits fabrics requiring batch consistency, pattern control or localized function.'
    ],
    slides: [
      {
        kickerZh: '01 工艺定位',
        kickerEn: '01 Positioning',
        titleZh: '用连续辊筒实现稳定图案与功能上浆',
        titleEn: 'Use continuous rollers for stable pattern and function application',
        bodyZh: '滚涂印花兼具整理和印花属性，可将功能浆料按照设定纹路、覆盖率或区域进行施加。',
        bodyEn: 'Roller printing combines finishing and printing, applying functional compound by planned pattern, coverage or zones.',
        pointsZh: ['适合连续化生产和重复图案', '可做视觉效果、反光效果或局部整理', '覆盖率可影响手感、透气和功能强度'],
        pointsEn: ['Suitable for continuous production and repeat patterns', 'Supports visual effects, reflective effects or local finishing', 'Coverage affects handfeel, air permeability and functional strength']
      },
      {
        kickerZh: '02 关键变量',
        kickerEn: '02 Key Variables',
        titleZh: '浆料稳定、辊筒精度和烘干决定清晰度',
        titleEn: 'Compound stability, roller precision and drying define clarity',
        bodyZh: '图案边界、色差和牢度不仅来自版辊，也来自浆料流变、基布吸附和烘干节奏。',
        bodyEn: 'Pattern edges, shade and fastness depend on roller engraving, compound rheology, fabric absorption and drying rhythm.',
        pointsZh: ['控制粘度，避免糊版或渗化', '辊压和张力影响花型清晰度', '烘干不足会影响粘附和耐久'],
        pointsEn: ['Control viscosity to avoid roller clogging or bleeding', 'Roller pressure and tension affect pattern clarity', 'Insufficient drying affects adhesion and durability']
      },
      {
        kickerZh: '03 产品适配',
        kickerEn: '03 Product Fit',
        titleZh: '适合把功能做成可见设计语言',
        titleEn: 'Make function visible as a design language',
        bodyZh: '滚涂印花能把反光、耐磨、防滑、装饰纹理等功能做成图案化表达，让面料更有辨识度。',
        bodyEn: 'Roller printing can turn reflective, abrasion, anti-slip or decorative functions into visible pattern expression.',
        pointsZh: ['户外装备、运动服、功能休闲', '局部增强或品牌化图案', '可与干法涂层、转移涂层组合'],
        pointsEn: ['Outdoor gear, sportswear and functional casualwear', 'Localized reinforcement or branded patterns', 'Can combine with dry coating and transfer coating']
      }
    ],
    flowZh: ['图案确认', '浆料调配', '辊筒设定', '滚涂印制', '烘干固化', '牢度复核'],
    flowEn: ['Pattern confirmation', 'Compound preparation', 'Roller setup', 'Roller printing', 'Drying and curing', 'Fastness review'],
    capabilities: [
      { labelZh: '效果方向', labelEn: 'Effects', valueZh: '反光、纹理、局部功能、涂层印花', valueEn: 'Reflective, texture, localized function and coating print' },
      { labelZh: '开发重点', labelEn: 'Focus', valueZh: '清晰度、覆盖率、手感和牢度', valueEn: 'Clarity, coverage, handfeel and fastness' },
      { labelZh: '适配产品', labelEn: 'Products', valueZh: '运动、户外、通勤和品牌图案系列', valueEn: 'Sports, outdoor, commuter and branded pattern programs' }
    ],
    qualityZh: ['花型对位、边界清晰和色差', '摩擦牢度、耐洗和附着稳定', '局部功能覆盖率与手感平衡'],
    qualityEn: ['Registration, edge clarity and shade difference', 'Rubbing fastness, wash durability and adhesion stability', 'Balance of functional coverage and handfeel'],
    notesZh: ['图案越精细，对浆料和基布表面要求越高。', '局部厚涂需要评估手感、折痕和耐洗。', '反光或特殊材料需单独确认耐久指标。'],
    notesEn: ['Finer patterns require tighter compound and fabric surface control.', 'Heavy local application needs handfeel, crease and wash evaluation.', 'Reflective or special materials require separate durability checks.'],
    faqs: [
      { questionZh: '滚涂印花只能做装饰吗？', questionEn: 'Is roller printing only decorative?', answerZh: '不是，它也可以用于局部功能整理，例如反光、耐磨或特定触感。', answerEn: 'No. It can also apply localized functions such as reflective, abrasion-resistant or specific-touch effects.' },
      { questionZh: '适合小批量开发吗？', questionEn: 'Is it suitable for small batches?', answerZh: '可做开发验证，但涉及版辊或图案设定时需评估成本和周期。', answerEn: 'It can be used for development trials, but roller or pattern setup affects cost and lead time.' }
    ]
  },
  {
    slug: 'mini-wet-coating',
    zh: '小湿法涂层',
    en: 'Mini Wet Coating',
    summaryZh: '适合样品开发、小批量验证和特定工艺测试，帮助缩短开发周期。',
    summaryEn: 'Mini wet coating supports sampling, small-batch validation and process testing to shorten development cycles.',
    oneLineZh: '小湿法是小批量湿法涂层试验，做的是工艺验证与打样，不是量产。',
    heroImage: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1800&q=80',
    applicationsZh: ['打样开发', '小批量测试', '功能验证'],
    applicationsEn: ['Sampling', 'Small-batch testing', 'Function validation'],
    introZh: [
      '小湿法涂层用于在较低试错成本下验证湿法体系、功能指标和基布适配性。',
      '它更像开发实验室与量产之间的桥梁，帮助客户在进入大货前看清风险。'
    ],
    introEn: [
      'Mini wet coating validates wet-process systems, functional targets and fabric compatibility at lower trial cost.',
      'It acts as a bridge between lab development and bulk production, helping customers see risks before scale-up.'
    ],
    slides: [
      {
        kickerZh: '01 工艺定位',
        kickerEn: '01 Positioning',
        titleZh: '用小规模流程验证大货方向',
        titleEn: 'Validate bulk direction with a smaller process route',
        bodyZh: '小湿法涂层不是简化版展示，而是用于判断配方、基布和目标指标是否值得进入放大阶段。',
        bodyEn: 'Mini wet coating is not a simple demo; it checks whether recipe, fabric and target metrics deserve scale-up.',
        pointsZh: ['降低湿法开发初期试错成本', '适合多配方、多基布并行比较', '为客户确认样和量产导入提供依据'],
        pointsEn: ['Reduces early-stage wet-process trial cost', 'Supports parallel comparison of recipes and fabrics', 'Provides basis for approval samples and production transfer']
      },
      {
        kickerZh: '02 关键变量',
        kickerEn: '02 Key Variables',
        titleZh: '小样条件要能映射量产风险',
        titleEn: 'Sampling conditions should reflect production risks',
        bodyZh: '小湿法关注可放大性，测试时要记录涂布、凝固、水洗、干燥等条件，避免样品好看但难以量产。',
        bodyEn: 'Mini wet trials focus on scalability, so coating, coagulation, washing and drying conditions must be recorded.',
        pointsZh: ['记录工艺窗口和异常点', '比较不同配方的指标和手感', '提前判断批量稳定性风险'],
        pointsEn: ['Record process window and abnormal points', 'Compare metrics and handfeel across recipes', 'Identify bulk stability risks early']
      },
      {
        kickerZh: '03 产品适配',
        kickerEn: '03 Product Fit',
        titleZh: '适合新功能、新基布和新客户项目',
        titleEn: 'Best for new functions, new fabrics and new customer programs',
        bodyZh: '当需求还没有完全定型，小湿法能快速收敛方向，让产品讨论从概念进入可测试样品。',
        bodyEn: 'When requirements are not fully defined, mini wet coating quickly narrows direction and turns concepts into testable samples.',
        pointsZh: ['新膜感、新透湿指标或新手感', '客户小批量验证和展会样开发', '量产前风险排查和参数确认'],
        pointsEn: ['New film feel, breathability target or handfeel', 'Customer small-lot validation and trade-show samples', 'Risk screening and parameter confirmation before bulk']
      }
    ],
    flowZh: ['需求拆解', '小样方案', '试涂验证', '指标测试', '调整复样', '放大建议'],
    flowEn: ['Requirement breakdown', 'Trial plan', 'Sample coating', 'Performance testing', 'Adjustment and resample', 'Scale-up recommendation'],
    capabilities: [
      { labelZh: '开发价值', labelEn: 'Value', valueZh: '快速验证、降低风险、缩短沟通周期', valueEn: 'Fast validation, lower risk and shorter communication loop' },
      { labelZh: '适配阶段', labelEn: 'Stage', valueZh: '概念样、确认样、小批量导入', valueEn: 'Concept sample, approval sample and small-lot transfer' },
      { labelZh: '输出内容', labelEn: 'Output', valueZh: '样品、指标、问题点和放大建议', valueEn: 'Samples, metrics, issue list and scale-up advice' }
    ],
    qualityZh: ['小样记录完整性与复样一致性', '关键指标是否接近目标区间', '放大过程可能出现的张力、幅宽和手感风险'],
    qualityEn: ['Completeness of trial records and resample consistency', 'Whether key metrics approach target range', 'Scale-up risks around tension, width and handfeel'],
    notesZh: ['小样成功不等于大货完全无风险，需要进行放大验证。', '若目标指标较多，建议先排序核心功能。', '客户确认样应记录基布批次和关键参数。'],
    notesEn: ['A successful trial sample does not remove all bulk risk; scale-up validation is still needed.', 'If there are many targets, rank the core functions first.', 'Approval samples should record base fabric batch and key parameters.'],
    faqs: [
      { questionZh: '小湿法适合做最终大货吗？', questionEn: 'Can mini wet coating be final bulk production?', answerZh: '它主要用于开发和验证，批量生产仍需进入对应的大货工艺路径。', answerEn: 'It is mainly for development and validation; bulk production should transfer to the proper production route.' },
      { questionZh: '能同时比较多个方案吗？', questionEn: 'Can multiple routes be compared?', answerZh: '可以，这正是小湿法的价值之一，适合做配方和基布的横向比较。', answerEn: 'Yes. That is one of its main values, especially for recipe and base fabric comparisons.' }
    ]
  },
  {
    slug: 'calendering',
    zh: '压光',
    en: 'Calendering',
    summaryZh: '通过压光改善面料表面光泽、密实度、手感和部分防绒、防风表现。',
    summaryEn: 'Calendering improves surface sheen, density, handfeel and selected downproof or wind-resistant performance.',
    oneLineZh: '压光（轧光）是用辊筒对织物施加压力与温度以改变表面光泽、手感与平整度，做的是物理整理，不是化学涂层。',
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1800&q=80',
    applicationsZh: ['防绒面料', '轻薄外套', '功能表面处理'],
    applicationsEn: ['Downproof fabrics', 'Lightweight jackets', 'Functional surface finishing'],
    introZh: [
      '压光通过温度、压力、速度和辊面状态改变织物表面的平整度、光泽和紧密感。',
      '它常用于轻薄外套、防绒面料和需要表面质感提升的功能织物。'
    ],
    introEn: [
      'Calendering uses temperature, pressure, speed and roller surface to change fabric smoothness, sheen and compactness.',
      'It is common for lightweight jackets, downproof fabrics and functional textiles needing a more refined surface.'
    ],
    slides: [
      {
        kickerZh: '01 工艺定位',
        kickerEn: '01 Positioning',
        titleZh: '用热与压力重塑布面状态',
        titleEn: 'Reshape fabric surface with heat and pressure',
        bodyZh: '压光可以让纱线更贴服、布面更平整，并在一定程度上改善光泽、密实度、防绒和防风表现。',
        bodyEn: 'Calendering flattens yarns, smooths the surface and can improve sheen, compactness, downproof and wind-resistant performance.',
        pointsZh: ['适合轻薄、密织和需要表面精致感的面料', '可用于功能前处理或后整理收尾', '对温度、压力和速度窗口敏感'],
        pointsEn: ['Fits lightweight, dense-woven and refined-surface fabrics', 'Can serve as pre-treatment or final finishing', 'Sensitive to temperature, pressure and speed window']
      },
      {
        kickerZh: '02 关键变量',
        kickerEn: '02 Key Variables',
        titleZh: '参数过轻无效果，过重会影响手感和强力',
        titleEn: 'Too light has little effect; too heavy can harm handfeel and strength',
        bodyZh: '压光需要在表面效果、强力损失、手感变化和尺寸稳定之间找到合适区间。',
        bodyEn: 'Calendering needs a proper window across surface effect, strength loss, handfeel change and dimensional stability.',
        pointsZh: ['温度影响纤维热定型和光泽', '压力影响密实度和防绒效果', '速度和张力影响幅宽、斜纬和折痕'],
        pointsEn: ['Temperature affects heat setting and sheen', 'Pressure affects compactness and downproof effect', 'Speed and tension affect width, skew and crease marks']
      },
      {
        kickerZh: '03 产品适配',
        kickerEn: '03 Product Fit',
        titleZh: '常作为功能面料的最后一道质感升级',
        titleEn: 'Often the final touch for functional fabric refinement',
        bodyZh: '压光不一定显眼，却能让成品更干净、挺括或细腻，是很多外套和防绒面料的重要收尾。',
        bodyEn: 'Calendering may be subtle, but it can make a fabric cleaner, crisper or smoother, making it an important final finish.',
        pointsZh: ['羽绒服防绒面料和轻薄外壳', '通勤、户外和功能休闲系列', '可与干法涂层、防泼水和复合组合'],
        pointsEn: ['Downproof shell fabrics and lightweight outer layers', 'Commuter, outdoor and functional casual programs', 'Can combine with dry coating, water repellency and lamination']
      }
    ],
    flowZh: ['布面准备', '参数设定', '试压确认', '连续压光', '冷却回缩', '外观检测'],
    flowEn: ['Fabric preparation', 'Parameter setting', 'Trial calendering', 'Continuous calendering', 'Cooling and relaxation', 'Appearance inspection'],
    capabilities: [
      { labelZh: '效果方向', labelEn: 'Effects', valueZh: '光泽、平整、密实、防绒和手感', valueEn: 'Sheen, smoothness, compactness, downproof and handfeel' },
      { labelZh: '开发重点', labelEn: 'Focus', valueZh: '参数窗口、强力影响和外观稳定', valueEn: 'Parameter window, strength impact and visual stability' },
      { labelZh: '适配产品', labelEn: 'Products', valueZh: '轻薄外套、防绒面料、表面质感整理', valueEn: 'Light jackets, downproof fabrics and surface refinement' }
    ],
    qualityZh: ['光泽、手感和布面平整度', '强力、撕裂和防绒指标影响', '折痕、压痕、幅宽和斜纬风险'],
    qualityEn: ['Sheen, handfeel and surface smoothness', 'Impact on tensile, tear and downproof performance', 'Crease, pressure mark, width and skew risks'],
    notesZh: ['浅色或敏感纤维需评估黄变与压痕。', '弹力面料需注意回缩和手感变硬。', '压光效果会受后续水洗和整理影响。'],
    notesEn: ['Light colors or sensitive fibers need yellowing and pressure-mark checks.', 'Stretch fabrics need shrinkage and stiffness evaluation.', 'Calendering effect can be affected by later washing or finishing.'],
    faqs: [
      { questionZh: '压光能替代涂层吗？', questionEn: 'Can calendering replace coating?', answerZh: '不能完全替代。压光主要改变布面状态，涂层更适合建立明确功能层。', answerEn: 'Not fully. Calendering changes surface state, while coating builds a clearer functional layer.' },
      { questionZh: '压光会让面料变硬吗？', questionEn: 'Will calendering make fabric stiff?', answerZh: '可能会，具体取决于温度、压力、速度和基布结构。', answerEn: 'It can, depending on temperature, pressure, speed and fabric construction.' }
    ]
  }
] satisfies readonly ProcessDetail[];

// Test Centre and Trading Dept data
export const extraProcessDetails: ProcessDetail[] = [
  {
    slug: 'test-centre',
    zh: '检测中心',
    en: 'Test Centre',
    summaryZh: 'TTK 检测中心配备完善的物理、化学和功能检测设备，支持面料开发全周期的指标测试、合规验证与质量追溯。',
    summaryEn: 'TTK Test Centre is equipped with comprehensive physical, chemical and functional testing facilities to support full-cycle fabric testing, compliance validation and quality traceability.',
    heroImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=80',
    applicationsZh: ['质量检测', '合规验证', '研发支持'],
    applicationsEn: ['Quality testing', 'Compliance validation', 'R&D support'],
    introZh: [
      'TTK 检测中心覆盖从原材料进厂到成品出库的全流程检测能力，包括防水、透湿、防风、剥离、撕裂、拉伸、色牢度、耐洗、耐磨和环保合规等测试项目。',
      '检测中心参照 ISO、AATCC、ASTM、GB 等国内外标准建立检测体系，并持续根据客户要求和认证标准更新检测能力。'
    ],
    introEn: [
      'TTK Test Centre covers full-process testing from incoming raw materials to finished goods, including waterproof, breathable, windproof, peel, tear, tensile, colorfastness, wash durability, abrasion and environmental compliance. ',
      'Testing procedures follow ISO, AATCC, ASTM, GB and other standards, and the scope is continuously updated based on customer requirements and certification criteria.'
    ],
    slides: [
      {
        kickerZh: '01 检测能力',
        kickerEn: '01 Testing Capabilities',
        titleZh: '覆盖全流程的功能与合规检测',
        titleEn: 'Full-process functional and compliance testing',
        bodyZh: '检测中心围绕 TTK 后整理工艺链配置设备，能够对干法涂层、湿法涂层、贴膜复合、压光等各工艺对应的关键指标进行独立检测与复核。',
        bodyEn: 'The Test Centre is organized around TTK\'s finishing process chain, enabling independent testing of key metrics for dry coating, wet coating, lamination, calendering and more.',
        pointsZh: ['防水性：静水压、防泼水、邦迪斯门雨淋', '透湿性：倒杯法、正杯法、干燥剂法', '物理性能：剥离、撕裂、拉伸、胀破', '耐久性：耐洗、耐水解、耐低温折挠'],
        pointsEn: ['Water resistance: hydrostatic pressure, spray rating, Bundesmann', 'Breathability: inverted cup, upright cup, desiccant method', 'Physical: peel, tear, tensile, burst', 'Durability: wash, hydrolysis, cold flex']
      },
      {
        kickerZh: '02 合规与认证',
        kickerEn: '02 Compliance & Certification',
        titleZh: '支持多标准检测体系与客户定制方案',
        titleEn: 'Multi-standard testing system and custom programs',
        bodyZh: '检测中心可参照不同市场标准出具检测数据，帮助客户提前判断目标市场的合规要求。',
        bodyEn: 'The Test Centre can generate data per multiple standard systems, helping customers assess target-market compliance early.',
        pointsZh: ['国际标准：ISO、AATCC、ASTM', '中国标准：GB、FZ', '客户定制：品牌企业标准和方法', '环保合规：Bluesign、OEKO-TEX、REACH'],
        pointsEn: ['Global: ISO, AATCC, ASTM', 'China: GB, FZ', 'Custom: brand-specific methods and criteria', 'Environmental: Bluesign, OEKO-TEX, REACH']
      },
      {
        kickerZh: '03 服务模式',
        kickerEn: '03 Service Model',
        titleZh: '从研发辅助到量产监控的检测服务',
        titleEn: 'Testing from R&D support to production monitoring',
        bodyZh: '检测中心不仅服务于内部产线质量监控，也可为客户提供第三方视角的检测数据和问题诊断。',
        bodyEn: 'The Test Centre not only supports internal QC lines but also provides third-party-level data and issue diagnosis for customers.',
        pointsZh: ['新品开发阶段的指标验证与工艺优化', '量产阶段的首件检测与周期性抽检', '客诉问题的根因分析与改善验证'],
        pointsEn: ['Metric validation and process optimization during development', 'First-article and periodic batch testing in production', 'Root-cause analysis and corrective verification for claims']
      }
    ],
    flowZh: ['收样登记', '检测方案确认', '样品制备', '上机检测', '数据分析', '报告出具'],
    flowEn: ['Sample registration', 'Test plan confirmation', 'Sample preparation', 'Instrument testing', 'Data analysis', 'Report generation'],
    capabilities: [
      { labelZh: '检测方向', labelEn: 'Scope', valueZh: '防水 / 透湿 / 物理 / 耐久 / 环保', valueEn: 'Waterproof / Breathable / Physical / Durability / Environmental' },
      { labelZh: '标准体系', labelEn: 'Standards', valueZh: 'ISO / AATCC / ASTM / GB / FZ', valueEn: 'ISO / AATCC / ASTM / GB / FZ' },
      { labelZh: '服务阶段', labelEn: 'Stage', valueZh: '研发 / 量产 / 客诉 / 认证', valueEn: 'R&D / Production / Claims / Certification' }
    ],
    qualityZh: ['对标标准方法的操作规范', '数据准确性与可追溯性', '检测周期与客户交付时效'],
    qualityEn: ['Standard-compliant operating procedures', 'Data accuracy and traceability', 'Turnaround time and delivery commitment'],
    notesZh: ['非常规检测项目建议提前沟通标准和周期。', '批量检测需预留样品准备和测试排期时间。', '检测数据仅针对送样本身，结果供工艺评价参考。'],
    notesEn: ['Non-standard tests should be discussed in advance for method and timing.', 'Batch testing requires sample preparation and scheduling lead time.', 'Test data applies to submitted samples and serves as process reference.'],
    faqs: [
      { questionZh: '检测中心是否对外接受第三方送检？', questionEn: 'Does the Test Centre accept third-party submissions?', answerZh: '检测中心主要服务内部产线和客户项目，对外送检需提前确认排期和能力范围。', answerEn: 'The Test Centre primarily supports internal lines and customer projects; external submissions require prior scheduling and scope confirmation.' },
      { questionZh: '可以按照品牌标准定制检测方案吗？', questionEn: 'Can custom test programs be set up per brand standards?', answerZh: '可以。检测中心可根据客户提供的品牌标准和检测方法进行定制化测试。', answerEn: 'Yes. The Test Centre can run custom tests per brand-specific standards and methods.' }
    ]
  },
  {
    slug: 'trading',
    zh: '贸易部',
    en: 'Trading Dept.',
    summaryZh: 'TTK 贸易部负责全球功能性面料贸易业务，连接国内外品牌客户与供应链资源，提供从订单到交付的全链路服务。',
    summaryEn: 'TTK Trading Dept. manages global functional fabric trading, connecting international brand customers with supply resources across the full order-to-delivery chain.',
    heroImage: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1800&q=80',
    applicationsZh: ['国际贸易', '品牌对接', '供应链协同'],
    applicationsEn: ['International trade', 'Brand partnerships', 'Supply chain coordination'],
    introZh: [
      '贸易部是 TTK 面向全球品牌客户和采购团队的服务窗口，覆盖从需求沟通、样品开发、订单执行到物流交付的全流程。',
      '依托 TTK 自有的涂层、复合、压光等后整理产线，贸易部能够为海外客户提供从基布采购到功能整理的一站式交付方案。'
    ],
    introEn: [
      'The Trading Dept. is the service interface for global brand customers and sourcing teams, covering communication, sample development, order execution and logistics. ',
      'Backed by TTK\'s in-house coating, lamination and calendering lines, the Trading Dept. offers one-stop delivery from base fabric sourcing to finished functional textile.'
    ],
    slides: [
      {
        kickerZh: '01 服务范围',
        kickerEn: '01 Service Scope',
        titleZh: '从需求到交付的全链路贸易服务',
        titleEn: 'End-to-end trade service from inquiry to delivery',
        bodyZh: '贸易部围绕功能性面料的开发与交付，帮助品牌和采购团队降低多供应商管理复杂度，实现单点对接。',
        bodyEn: 'The Trading Dept. streamlines development and delivery of functional fabrics, reducing multi-supplier complexity through single-point contact.',
        pointsZh: ['基布采购与供应链资源协调', '功能整理打样与量产排期管理', '出口单证、商检、物流与通关支持'],
        pointsEn: ['Base fabric sourcing and supply coordination', 'Finishing sampling and production scheduling', 'Export documentation, inspection, logistics and customs clearance']
      },
      {
        kickerZh: '02 品牌合作',
        kickerEn: '02 Brand Partnerships',
        titleZh: '服务国际品牌与专业采购团队',
        titleEn: 'Serving international brands and professional sourcing teams',
        bodyZh: '贸易部已与多家国际户外、运动和功能时装品牌建立合作，熟悉品牌技术标准、开发流程和品质要求。',
        bodyEn: 'The Trading Dept. has established partnerships with international outdoor, sportswear and functional fashion brands, familiar with their technical standards and quality requirements.',
        pointsZh: ['合作品牌：北面、菲乐、波司登、优衣库', '开发支持：定向推荐、打样追踪、进度透明化', '质量管控：过程检验、出货前检、客诉协同'],
        pointsEn: ['Partner brands: The North Face, Fila, Bosideng, Uniqlo', 'Development support: guided recommendation, sample tracking, transparent updates', 'QC: in-process inspection, pre-shipment inspection, claims coordination']
      },
      {
        kickerZh: '03 交付能力',
        kickerEn: '03 Delivery Capability',
        titleZh: '稳定的交付节奏与灵活的订单响应',
        titleEn: 'Stable delivery rhythm and flexible order response',
        bodyZh: '面对多品种、小批量、快交期等行业趋势，贸易部结合 TTK 产线弹性与供应链资源，持续提升交付可靠性。',
        bodyEn: 'Addressing industry trends like multi-SKU, small lots and fast lead times, the Trading Dept. leverages TTK\'s production flexibility to improve delivery reliability.',
        pointsZh: ['标准交期管理与异常预警机制', '支持 FOB、CIF、EXW 等贸易条款', '可提供样品卡、色卡、检测报告等配套文件'],
        pointsEn: ['Standard lead-time management with exception alerts', 'Supports FOB, CIF, EXW and other trade terms', 'Provides sample cards, shade cards and test reports']
      }
    ],
    flowZh: ['需求沟通', '方案报价', '样品开发', '订单确认', '生产跟踪', '验货出运'],
    flowEn: ['Requirement discussion', 'Solution & quotation', 'Sample development', 'Order confirmation', 'Production tracking', 'Inspection & shipment'],
    capabilities: [
      { labelZh: '服务方向', labelEn: 'Service', valueZh: '国际贸易 / 品牌开发 / 供应链协同', valueEn: 'International trade / Brand development / Supply chain coordination' },
      { labelZh: '贸易条款', labelEn: 'Terms', valueZh: 'FOB / CIF / EXW / 定制方案', valueEn: 'FOB / CIF / EXW / Custom arrangements' },
      { labelZh: '开发重点', labelEn: 'Focus', valueZh: '定向推样、进度透明、全程品控', valueEn: 'Targeted sampling, transparent progress, end-to-end QC' }
    ],
    qualityZh: ['开发与量产阶段的交付时效', '产品品质与客户标准一致性', '出口合规文件完整性与准确性'],
    qualityEn: ['On-time delivery across development and production', 'Product quality aligned with customer specifications', 'Complete and accurate export documentation'],
    notesZh: ['新项目建议提前安排需求沟通与初样评估。', '旺季产能建议提前锁定排期窗口。', '定制开发项目需签订保密和供货协议。'],
    notesEn: ['New programs should begin with early requirement discussion and sample evaluation.', 'Peak-season capacity should be reserved with advance scheduling.', 'Custom development programs require NDA and supply agreements.'],
    faqs: [
      { questionZh: '贸易部是否支持小批量订单？', questionEn: 'Does the Trading Dept. support small-lot orders?', answerZh: '支持。可根据项目阶段和需求灵活安排打样、试单和小批量生产。', answerEn: 'Yes. Sampling, trial orders and small-lot production can be arranged flexibly per project stage.' },
      { questionZh: '如何与贸易部建立合作？', questionEn: 'How to start cooperation with the Trading Dept.?', answerZh: '可通过官网联系页、电话 400-600-1771 或邮箱 ttk@szttk.com.cn 与贸易部团队取得联系。', answerEn: 'Contact the Trading Dept. via the website contact page, phone 400-600-1771, or email ttk@szttk.com.cn.' }
    ]
  }
];

export type Process = (typeof processes)[number];
