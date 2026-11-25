import type { Chapter, Formula, Problem } from '../../types/chemistry';

export const CH3_FORMULAS: Formula[] = [
  {
    id: 'ch3-rate-law',
    chapterId: 'ch3',
    sectionId: 'ch3-sec1',
    code: '3.1',
    name: '反应速率方程与反应级数',
    shortName: '速率方程 v = kc^m',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'v = k\\, c_A^m c_B^n,\\qquad \\text{总反应级数 } = m + n',
    summary: '定量描述反应速率对各反应物浓度的依赖关系；指数 m、n 由实验（或基元反应计量数）确定。',
    conditions: [
      '只有明确说明是“基元反应”时，m、n 才等于反应方程式中对应反应物的化学计量数',
      '非基元（复杂）反应的速率方程和级数只能通过实验数据（如初始速率法）确定',
      '速率常数 k 只与温度、催化剂和反应本性有关，与反应物浓度无关'
    ],
    invalidWhen: [
      '把普通配平化学方程式的系数直接当成速率方程的幂指数（超级经典陷阱！）',
      '把固体或纯液体反应物写入非均相速率方程'
    ],
    unitTraps: [
      '不同级数反应的速率常数 k 单位不同：零级 mol·L⁻¹·s⁻¹，一级 s⁻¹（或 min⁻¹），二级 L·mol⁻¹·s⁻¹'
    ],
    symbols: [
      { symbolLatex: 'v', meaning: '化学反应速率', unit: 'mol·L⁻¹·s⁻¹' },
      { symbolLatex: 'k', meaning: '反应速率常数', unit: '随级数变化', trapNote: '仅受温度与催化剂影响' },
      { symbolLatex: 'm, n', meaning: '反应级数（可为整数、分数或零）', unit: '1' }
    ],
    derivation: [
      {
        title: '质量作用定律与实验幂律形式',
        explanation: '基元反应中分子碰撞概率正比于反应物浓度幂次乘积；复杂反应总速率取决于最慢的决速步，通常仍可写为幂函数形式。',
        latex: 'a\\text{A} + b\\text{B} \\xrightarrow{\\text{基元}} \\text{产物} \\implies v = k\\,c_A^a c_B^b'
      }
    ],
    parentFormulaIds: [],
    examTips: '看到“实验测得 A 浓度加倍、速率变为 4 倍”立刻得出 m=2；看到“基元反应”才能直接照抄系数！'
  },
  {
    id: 'ch3-first-order',
    chapterId: 'ch3',
    sectionId: 'ch3-sec1',
    code: '3.2',
    name: '一级反应积分速率方程与半衰期',
    shortName: '一级反应与半衰期',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\ln\\frac{c_0}{c_t} = k t,\\qquad t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}',
    summary: '药代动力学（药物血药浓度消除）、放射性衰变与大量热分解反应均遵循一级动力学；半衰期与初始浓度无关。',
    conditions: [
      '仅适用于一级反应（反应速率只与某单一物质浓度一次方成正比）',
      '零级反应半衰期 t_{1/2} = c_0/(2k)，二级反应 t_{1/2} = 1/(k c_0)，均依赖初始浓度'
    ],
    invalidWhen: [
      '未确认是一级反应就直接套用 t_{1/2} = 0.693/k',
      '把剩余百分数（如“反应掉 75%”剩 25%）当成消耗百分数直接代进 c_t（c_t 是“剩余浓度”！）'
    ],
    unitTraps: [
      'k 与 t 的时间单位必须匹配（如 k 为 min⁻¹，算出的 t 和 t_{1/2} 单位均为 min）',
      '常用倍比技巧：c_t / c_0 = (1/2)^n，其中经过的半衰期数 n = t / t_{1/2}'
    ],
    symbols: [
      { symbolLatex: 'c_0, c_t', meaning: '初始浓度与 t 时刻剩余浓度', unit: 'mol·L⁻¹（比值无量纲）', trapNote: 'c_t 是剩余量，不是转化量！' },
      { symbolLatex: 'k', meaning: '一级速率常数', unit: 's⁻¹ / min⁻¹ / h⁻¹' },
      { symbolLatex: 't_{1/2}', meaning: '半衰期', unit: '与 1/k 同单位' }
    ],
    derivation: [
      {
        title: '对一级速率微分方程分离变量积分',
        explanation: '令 [[formula:ch3-rate-law]] 中 m = 1、n = 0，即 -dc/dt = kc。',
        latex: '-\\frac{dc}{c} = k\\,dt \\implies \\int_{c_0}^{c_t}\\frac{dc}{c} = -k\\int_0^t dt \\implies \\ln\\frac{c_0}{c_t} = kt',
        refFormulaIds: ['ch3-rate-law']
      },
      {
        title: '代入 c_t = c_0 / 2 求半衰期',
        explanation: '当反应物消耗一半时，ln(c_0 / 0.5 c_0) = ln 2 ≈ 0.693。',
        latex: 't_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}'
      }
    ],
    parentFormulaIds: ['ch3-rate-law'],
    examTips: '看到“某药物消除符合一级动力学”或“t_{1/2} 与起始浓度无关”，直接锁定一级反应！注意看清题干给的是“分解了 75%（剩 25%）”还是“剩余 75%”。'
  },
  {
    id: 'ch3-arrhenius',
    chapterId: 'ch3',
    sectionId: 'ch3-sec1',
    code: '3.3',
    name: '阿伦尼乌斯方程（温度对 k 的影响）',
    shortName: '阿伦尼乌斯方程 E_a',
    tier: 2,
    tierLabel: '核心定律',
    latex: 'k = A e^{-E_a/(RT)},\\qquad \\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
    summary: '定量关联反应速率常数 k、活化能 E_a 与热力学温度 T；计算升高温度反应加速倍数的核心公式。',
    conditions: [
      '所考察温度区间内，表观活化能 E_a 与指前因子 A 近似视为常数',
      '没有更换反应机理或催化剂（催化剂通过降低 E_a 来增大 k）'
    ],
    invalidWhen: [
      '把摄氏度直接代入 T₁、T₂',
      '把 E_a（常给 kJ·mol⁻¹）和 R = 8.314 J·mol⁻¹·K⁻¹ 直接相除而不统一单位（算出来少 1000 倍！）',
      '把括号里的 1/T₁ - 1/T₂ 写成 1/T₂ - 1/T₁ 却没加负号'
    ],
    unitTraps: [
      '高频单位陷阱：E_a 常给 kJ·mol⁻¹（如 50 kJ·mol⁻¹），务必写成 50000 J·mol⁻¹ 再除以 R = 8.314！'
    ],
    symbols: [
      { symbolLatex: 'k_1, k_2', meaning: 'T₁、T₂ 温度下的速率常数', unit: '同单位即可' },
      { symbolLatex: 'E_a', meaning: '表观活化能', unit: 'J·mol⁻¹ 或 kJ·mol⁻¹', trapNote: '与 R 单位必须统一！' },
      { symbolLatex: 'T_1, T_2', meaning: '热力学温度', unit: 'K' }
    ],
    derivation: [
      {
        title: '对阿伦尼乌斯指数式取自然对数',
        explanation: '两边取 ln 化为线性形式，体现 ln k 对 1/T 作图为直线。',
        latex: '\\ln k = \\ln A - \\frac{E_a}{R T}',
        refFormulaIds: ['ch3-rate-law']
      },
      {
        title: '对两个温度状态作差消去指前因子 A',
        explanation: '假设 A 与 E_a 不随温度变化，将 T₂ 式减去 T₁ 式。',
        latex: '\\ln k_2 - \\ln k_1 = \\left(\\ln A - \\frac{E_a}{R T_2}\\right) - \\left(\\ln A - \\frac{E_a}{R T_1}\\right) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)'
      }
    ],
    parentFormulaIds: ['ch3-rate-law'],
    examTips: '验证常识不犯反号错误：升温（T₂ > T₁）时 1/T₁ - 1/T₂ > 0，而 E_a > 0，故 ln(k₂/k₁) > 0 即 k₂ > k₁（升温必加速）！'
  },
  {
    id: 'ch3-k-std',
    chapterId: 'ch3',
    sectionId: 'ch3-sec2',
    code: '3.4',
    name: '标准平衡常数 K^⊖ 表达式',
    shortName: '标准平衡常数 K^⊖',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'K^\\ominus = \\prod_{\\text{平衡}} \\left(\\frac{p_B}{p^\\ominus}\\right)^{\\nu_B} \\text{或} \\prod_{\\text{平衡}} \\left(\\frac{c_B}{c^\\ominus}\\right)^{\\nu_B}',
    summary: '化学平衡系统达到平衡态时，各气体相对分压与溶质相对浓度的计量数次幂乘积之比；只随温度变化。',
    conditions: [
      '必须是化学平衡状态的各组分平衡分压/平衡浓度（不可代初始浓度！）',
      '标准态：p^⊖ = 100 kPa，c^⊖ = 1 mol·L⁻¹',
      '纯固体 (s)、纯液体 (l) 及稀水溶液中的水 (H₂O) 活度记为 1，不写入 K^⊖ 表达式'
    ],
    invalidWhen: [
      '把非平衡初始浓度直接代入 K^⊖ 式（初始浓度代入叫反应商 J，不叫 K^⊖）',
      '改变压力或浓度后以为 K^⊖ 会变（K^⊖ 仅是温度的函数！）'
    ],
    unitTraps: [
      '标准平衡常数 K^⊖ 永远无量纲（无单位）！写方程式计量数翻倍时，K_新^⊖ = (K_旧^⊖)²；方程式反向时，K_逆^⊖ = 1/K_正^⊖。'
    ],
    symbols: [
      { symbolLatex: 'K^\\ominus', meaning: '标准平衡常数', unit: '1（无量纲）' },
      { symbolLatex: 'p_B, c_B', meaning: '平衡态气相分压 / 溶质平衡浓度', unit: 'kPa / mol·L⁻¹' },
      { symbolLatex: '\\nu_B', meaning: '化学计量数（产物正，反应物负）', unit: '1' }
    ],
    derivation: [
      {
        title: '平衡时反应商等于标准平衡常数',
        explanation: '平衡常数表达与具体计量方程式写法严格绑定，多个反应相加时总平衡常数等于各步平衡常数之积（多重平衡规则）。',
        latex: '\\text{反应}(3) = \\text{反应}(1) + \\text{反应}(2) \\implies K_3^\\ominus = K_1^\\ominus \\cdot K_2^\\ominus'
      }
    ],
    parentFormulaIds: [],
    examTips: '写平衡常数第一眼先划掉 (s)、(l) 和溶剂 H₂O(l)；第二眼看总压单位是不是 kPa（若给 atm 先 ×101.325 化 kPa 再除 100）。'
  },
  {
    id: 'ch3-dg-k',
    chapterId: 'ch3',
    sectionId: 'ch3-sec2',
    code: '3.5',
    name: '热力学与化学平衡枢纽方程（ΔG° 与 K°）',
    shortName: 'ΔG° = -RT ln K°',
    tier: 2,
    tierLabel: '核心定律',
    latex: '\\Delta_r G_m^\\ominus = -R T \\ln K^\\ominus = -2.303\\, R T \\lg K^\\ominus',
    summary: '跨章最高频枢纽：把热力学数据（Δ_r G_m^⊖）直接转化为化学平衡的限度（K^⊖）。',
    conditions: [
      '温度 T 下体系达到化学平衡（Δ_r G_m = 0，J = K^⊖）',
      'K^⊖ 必须对应相同的化学计量方程式与温度 T'
    ],
    invalidWhen: [
      'Δ_r G_m^⊖ 用 kJ·mol⁻¹，却忘记乘 1000 化为 J·mol⁻¹ 再除以 RT（最常见数量级炸裂错误！）',
      '把任意温度的 ΔG° 直接用 298 K 的系数算而未代入实际 T'
    ],
    unitTraps: [
      '298.15 K 时常记便捷值：2.303 RT = 2.303 × 8.314 × 298.15 ≈ 5708 J·mol⁻¹ = 5.708 kJ·mol⁻¹'
    ],
    symbols: [
      { symbolLatex: '\\Delta_r G_m^\\ominus', meaning: 'T 温度下的标准摩尔反应吉布斯自由能变', unit: 'J·mol⁻¹（配合 R=8.314）', trapNote: '注意 kJ → J！' },
      { symbolLatex: 'K^\\ominus', meaning: 'T 温度下的标准平衡常数', unit: '1' },
      { symbolLatex: 'R', meaning: '摩尔气体常数', unit: '8.314 J·mol⁻¹·K⁻¹' }
    ],
    derivation: [
      {
        title: '对化学反应等温方程取平衡极限',
        explanation: '引用 [[formula:ch2-isotherm]]，当化学反应达到动态平衡时，Δ_r G_m = 0 且反应商 J 等于 [[formula:ch3-k-std]]。',
        latex: '0 = \\Delta_r G_m^\\ominus + R T \\ln K^\\ominus \\implies \\Delta_r G_m^\\ominus = -R T \\ln K^\\ominus',
        refFormulaIds: ['ch2-isotherm', 'ch3-k-std']
      }
    ],
    parentFormulaIds: ['ch2-isotherm', 'ch3-k-std'],
    examTips: '检验正负号：K^⊖ > 1（反应倾向正向完成）⟺ ln K^⊖ > 0 ⟺ Δ_r G_m^⊖ < 0；K^⊖ < 1 ⟺ Δ_r G_m^⊖ > 0！'
  },
  {
    id: 'ch3-vanthoff',
    chapterId: 'ch3',
    sectionId: 'ch3-sec2',
    code: '3.6',
    name: '范特霍夫方程（温度对 K^⊖ 的影响）',
    shortName: '范特霍夫方程 ln(K₂/K₁)',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\ln\\frac{K_2^\\ominus}{K_1^\\ominus} = \\frac{\\Delta_r H_m^\\ominus}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
    summary: '定量计算温度变化对标准平衡常数 K^⊖ 的影响；也是勒夏特列原理“升温向吸热方向移动”的数学证明。',
    conditions: [
      '温度 T₁ 到 T₂ 区间内，近似认为 Δ_r H_m^⊖ 与 Δ_r S_m^⊖ 不随温度变化',
      '注意不要和阿伦尼乌斯方程混淆：这里是 K^⊖ 与 Δ_r H_m^⊖（可正可负），那里是 k 与 E_a（恒正）！'
    ],
    invalidWhen: [
      '把 Δ_r H_m^⊖ 的单位 kJ·mol⁻¹ 忘了乘 1000 化为 J·mol⁻¹',
      '漏掉吸热（ΔH° > 0）和放热（ΔH° < 0）的正负号！'
    ],
    unitTraps: [
      'R = 8.314 J·mol⁻¹·K⁻¹，Δ_r H_m^⊖ 务必化为 J·mol⁻¹ 后代入！'
    ],
    symbols: [
      { symbolLatex: 'K_1^\\ominus, K_2^\\ominus', meaning: 'T₁ 与 T₂ 时的标准平衡常数', unit: '1' },
      { symbolLatex: '\\Delta_r H_m^\\ominus', meaning: '标准摩尔反应焓变', unit: 'J·mol⁻¹', trapNote: '放热反应务必带负号！' }
    ],
    derivation: [
      {
        title: '将 ΔG° = ΔH° - TΔS° 代入 ΔG° = -RT ln K°',
        explanation: '联合 [[formula:ch3-dg-k]] 与 [[formula:ch2-gibbs]]，两边同除以 -RT。',
        latex: '\\ln K^\\ominus = -\\frac{\\Delta_r H_m^\\ominus}{R T} + \\frac{\\Delta_r S_m^\\ominus}{R}',
        refFormulaIds: ['ch3-dg-k', 'ch2-gibbs']
      },
      {
        title: '对 T₂ 与 T₁ 两态相减消去 ΔS°',
        explanation: '假定 ΔH°、ΔS° 近似不随温度变化，作差即可消去常数项 ΔS°/R。',
        latex: '\\ln K_2^\\ominus - \\ln K_1^\\ominus = \\frac{\\Delta_r H_m^\\ominus}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)'
      }
    ],
    parentFormulaIds: ['ch3-dg-k'],
    examTips: '考场自检：放热反应（ΔH° < 0）升温（T₂ > T₁）时，右边为负 × 正 = 负，所以 K₂^⊖ < K₁^⊖（平衡逆移），完全吻合！'
  },
  {
    id: 'ch3-conversion',
    chapterId: 'ch3',
    sectionId: 'ch3-sec3',
    code: '3.7',
    name: '平衡转化率与平衡移动判据（J vs K^⊖）',
    shortName: '转化率 α 与 J/K 判据',
    tier: 4,
    tierLabel: '近似速算',
    latex: '\\alpha_A = \\frac{n_{\\text{转化}}(A)}{n_{\\text{起始}}(A)}\\times 100\\%,\\qquad \\Delta_r G_m = R T \\ln\\frac{J}{K^\\ominus}',
    summary: '用“三段式（始-变-平）”求平衡转化率 α 及平衡组成；并通过比较 J 与 K^⊖ 判定系统瞬时移动方向。',
    conditions: [
      '恒温条件下：J < K^⊖ 反应正向进行；J = K^⊖ 达平衡；J > K^⊖ 反应逆向进行',
      '气相反应“三段式”若用分压计算，需满足理想气体恒温恒容（p_i ∝ n_i）或先求出平衡总压 p_总 再按 p_i = x_i p_总 计算'
    ],
    invalidWhen: [
      '恒温恒压充入惰性气体却以为分压不变（恒压充惰气导致总体积膨胀，各反应气体分压减小，等效减压！）',
      '混淆“反应转化率”与“某一特定反应物转化率”（非等计量比投料时各反应物 α 不同）'
    ],
    unitTraps: [
      '分压代入 K^⊖ 时务必除以 p^⊖ = 100 kPa（若题目数据以 kPa 为单位，各分压数值除以 100 即得无量纲项）'
    ],
    symbols: [
      { symbolLatex: '\\alpha_A', meaning: '反应物 A 的平衡转化率', unit: '1 或 %' },
      { symbolLatex: 'J', meaning: '当前状态的反应商', unit: '1' },
      { symbolLatex: 'K^\\ominus', meaning: '该温度下标准平衡常数', unit: '1' }
    ],
    derivation: [
      {
        title: '由 ΔG° = -RT ln K° 改写等温方程',
        explanation: '将 [[formula:ch3-dg-k]] 代入 [[formula:ch2-isotherm]] 消去 Δ_r G_m^⊖。',
        latex: '\\Delta_r G_m = -RT\\ln K^\\ominus + RT\\ln J = RT\\ln\\frac{J}{K^\\ominus}',
        refFormulaIds: ['ch3-dg-k', 'ch2-isotherm', 'ch3-k-std']
      }
    ],
    parentFormulaIds: ['ch3-k-std', 'ch3-dg-k'],
    examTips: '看到“平衡移动”大题：改温度→用范特霍夫判断 K^⊖ 变不变；改浓度或加压→K^⊖ 不变，只算新瞬时的 J 并比较 J 与 K^⊖！'
  }
];

export const CH3_CHAPTER: Chapter = {
  id: 'ch3',
  number: 3,
  title: '第 3 章 化学动力学与化学平衡',
  shortTitle: '动力学与平衡',
  subtitle: '一级反应半衰期、阿伦尼乌斯方程、K° 与范特霍夫方程',
  examWeight: '动力学+平衡双核心（约 14~18 分）',
  overview:
    '本章解决两个不同维度的问题：动力学问“有多快”（核心参数 k 与 E_a），平衡问“能进行多少”（核心参数 K^⊖ 与 Δ_r H_m^⊖）。形式极像的阿伦尼乌斯方程与范特霍夫方程是考场最容易张冠李戴的一对公式。',
  coreIdea: 'k 决定速率快慢（看 E_a），K^⊖ 决定反应限度（看 ΔG° 与 ΔH°）；两者只受温度（及催化剂对 k）的调控。',
  sections: [
    {
      id: 'ch3-sec1',
      title: '3.1 化学反应速率、一级反应与阿伦尼乌斯方程',
      subtitle: '速率常数 k、半衰期与活化能 E_a 计算',
      keyPoints: [
        '非基元反应级数不能照抄化学计量数，必须由初始速率实验确定。',
        '一级反应特点：t_{1/2} = ln2 / k，与起始浓度无关；药代动力学消除多按一级计算。',
        '阿伦尼乌斯方程中 E_a > 0 恒成立，升温必定加快反应速率（无论放热还是吸热反应！）。'
      ],
      formulaIds: ['ch3-rate-law', 'ch3-first-order', 'ch3-arrhenius'],
      examples: [
        {
          id: 'ch3-ex1',
          title: '例题 3.1：由不同温度速率常数求活化能 E_a（注意 kJ/J）',
          domain: 'medical',
          stem: '某抗生素水溶液在 25 °C 下水解（一级反应）速率常数 k₁ = 1.20×10⁻⁴ h⁻¹，在 45 °C 下测得 k₂ = 9.60×10⁻⁴ h⁻¹。求该水解反应的活化能 E_a（kJ·mol⁻¹）及 25 °C 时的半衰期 t_{1/2}（天）。',
          clues: [
            { id: 'c1', phrase: '25 °C … k₁ = 1.20×10⁻⁴ h⁻¹，45 °C … k₂ = 9.60×10⁻⁴ h⁻¹', translation: 'T₁ = 298.15 K, T₂ = 318.15 K, k₂/k₁ = 8.00' },
            { id: 'c2', phrase: '一级反应 … 求 25 °C 时的半衰期', translation: '用 t_{1/2} = ln 2 / k₁，注意 k₁ 单位是 h⁻¹，最后除以 24 化为天' }
          ],
          steps: [
            {
              title: '利用阿伦尼乌斯两点式求活化能 E_a',
              description: '代入 T₁ = 298.15 K, T₂ = 318.15 K，注意 R = 8.314 J·mol⁻¹·K⁻¹ 算出的 E_a 单位为 J·mol⁻¹。',
              calculationLatex: '\\ln\\frac{9.60\\times 10^{-4}}{1.20\\times 10^{-4}} = \\frac{E_a}{8.314}\\left(\\frac{1}{298.15} - \\frac{1}{318.15}\\right) \\implies \\ln 8 = \\frac{E_a}{8.314}\\times 2.109\\times 10^{-4}',
              formulaIds: ['ch3-arrhenius'],
              clueIds: ['c1']
            },
            {
              title: '换算活化能为 kJ·mol⁻¹',
              description: '解出 E_a 后除以 1000 得 kJ·mol⁻¹。',
              calculationLatex: 'E_a = \\frac{2.0794 \\times 8.314}{2.109\\times 10^{-4}} = 8.197\\times 10^4\\,\\text{J}\\cdot\\text{mol}^{-1} \\approx 82.0\\,\\text{kJ}\\cdot\\text{mol}^{-1}',
              formulaIds: ['ch3-arrhenius'],
              clueIds: ['c1']
            },
            {
              title: '计算 25 °C 下的半衰期',
              description: '一级反应半衰期只与速率常数 k 有关，先算出小时数再除以 24 换算成天。',
              calculationLatex: 't_{1/2} = \\frac{0.6931}{1.20\\times 10^{-4}\\,\\text{h}^{-1}} = 5776\\,\\text{h} \\approx 241\\,\\text{天}',
              formulaIds: ['ch3-first-order'],
              clueIds: ['c2']
            }
          ],
          finalAnswer: 'E_a ≈ 82.0 kJ·mol⁻¹，25 °C 下半衰期约为 241 天'
        }
      ]
    },
    {
      id: 'ch3-sec2',
      title: '3.2 标准平衡常数 K°、ΔG° 联系与范特霍夫方程',
      subtitle: '区分“放热/吸热对 K° 的影响”与“对 k 的影响”',
      keyPoints: [
        'Δ_r G_m^⊖ = -RT ln K^⊖ 是计算高温度 K^⊖ 或由实验 K^⊖ 反推 Δ_r G_m^⊖ 的桥梁。',
        '升温：k 必增大（因为 E_a > 0）；而 K^⊖ 对吸热反应增大、对放热反应减小（看 Δ_r H_m^⊖ 符号）。'
      ],
      formulaIds: ['ch3-k-std', 'ch3-dg-k', 'ch3-vanthoff'],
      examples: []
    },
    {
      id: 'ch3-sec3',
      title: '3.3 平衡三段式计算与平衡移动判据',
      subtitle: '转化率求解及工业/实验室条件调控',
      keyPoints: [
        '列“起始-变化-平衡”三段式时，变化量之比严格等于配平方程式计量数之比。',
        '气相反应若题目只给总压 p_总，则用平衡摩尔分数乘以 p_总 得到各组分平衡分压，再除以 p^⊖ = 100 kPa。'
      ],
      formulaIds: ['ch3-conversion'],
      examples: [
        {
          id: 'ch3-ex2',
          title: '例题 3.2：气相合成氨/解离平衡三段式与 K° 计算',
          domain: 'engineering',
          stem: '在某温度下，向刚性密闭容器中充入 PCl₅(g)，使其初始分压为 200 kPa，发生分解反应 PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)。达到平衡时测得容器内总压为 320 kPa。求 PCl₅ 的平衡转化率 α 及该温度下的标准平衡常数 K^⊖（p^⊖ = 100 kPa）。',
          clues: [
            { id: 'c1', phrase: '刚性密闭容器中…初始分压 200 kPa…平衡总压 320 kPa', translation: '恒温恒容下气相分压正比于物质的量！总压增量 Δp = 320 - 200 = 120 kPa' },
            { id: 'c2', phrase: 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)', translation: '每分解 x kPa 的 PCl₅，总压净增加 x kPa，故 x = 120 kPa' }
          ],
          steps: [
            {
              title: '列分压三段式求解平衡分压',
              description: '设 PCl₅ 分压减少 x，则 PCl₃ 与 Cl₂ 各生成 x，平衡总压 = (200 - x) + x + x = 200 + x = 320 kPa。',
              calculationLatex: 'x = 320 - 200 = 120\\,\\text{kPa} \\implies p(\\text{PCl}_5)=80\\,\\text{kPa},\\; p(\\text{PCl}_3)=p(\\text{Cl}_2)=120\\,\\text{kPa}',
              formulaIds: ['ch3-conversion'],
              clueIds: ['c1', 'c2']
            },
            {
              title: '计算平衡转化率 α 与标准平衡常数 K^⊖',
              description: '代入标准平衡常数表达式，注意每个分压均需除以 p^⊖ = 100 kPa。',
              calculationLatex: '\\alpha = \\frac{120}{200} = 60.0\\%,\\qquad K^\\ominus = \\frac{(120/100)\\times(120/100)}{(80/100)} = 1.80',
              formulaIds: ['ch3-conversion', 'ch3-k-std'],
              clueIds: ['c1', 'c2']
            }
          ],
          finalAnswer: '平衡转化率 α = 60.0%，标准平衡常数 K^⊖ = 1.80'
        }
      ]
    }
  ]
};

export const CH3_PROBLEMS: Problem[] = [
  {
    id: 'prob-ch3-1',
    chapterId: 'ch3',
    title: '放热平衡升温时 K° 与速率常数的反向辨析',
    domain: 'general',
    difficulty: '基础',
    stem: '某可逆放热反应（Δ_r H_m^⊖ = -45.0 kJ·mol⁻¹）的活化能 E_a = 60.0 kJ·mol⁻¹。已知 298 K 时 K_1^⊖ = 100，若将反应温度升高到 350 K，判断 K_2^⊖ 与速率常数 k_2 如何变化，并计算 350 K 时的标准平衡常数 K_2^⊖。',
    stemSegments: [
      { text: '某可逆' },
      { text: '放热反应（Δ_r H_m^⊖ = -45.0 kJ·mol⁻¹）', clueId: 'c1' },
      { text: '的活化能 ' },
      { text: 'E_a = 60.0 kJ·mol⁻¹', clueId: 'c2' },
      { text: '。已知 ' },
      { text: '298 K 时 K_1^⊖ = 100', clueId: 'c3' },
      { text: '，若将温度升高到 350 K，计算 350 K 时的标准平衡常数 K_2^⊖。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '放热反应（Δ_r H_m^⊖ = -45.0 kJ·mol⁻¹）',
        options: [
          'Δ_r H_m^⊖ = -45000 J·mol⁻¹，用于范特霍夫方程求 K_2^⊖（升温使 K^⊖ 减小）',
          '因为是放热反应，应使用阿伦尼乌斯方程并代入 -45000',
          '升温使放热反应平衡常数 K^⊖ 增大'
        ],
        correctIndex: 0,
        translation: 'Δ_r H_m^⊖ = -45000 J·mol⁻¹，决定 K^⊖ 随温度的移动（升温放热平衡逆移）',
        explanation: '求 K^⊖ 随温度的变化用范特霍夫方程（带 ΔH°），且放热 ΔH° 为负！'
      },
      {
        id: 'c2',
        phrase: 'E_a = 60.0 kJ·mol⁻¹',
        options: [
          '干扰信息！E_a 只决定速率常数 k 随温度的变化，与平衡常数 K^⊖ 无关',
          '必须把 E_a 与 ΔH° 相加再代入范特霍夫方程',
          '说明 K_2^⊖ 一定比 K_1^⊖ 大'
        ],
        correctIndex: 0,
        translation: 'E_a 为动力学参数，不影响热力学平衡常数 K^⊖ 的数值',
        explanation: '经典混搭干扰项！题干故意同时给出 ΔH° 和 E_a，专门抓把阿伦尼乌斯和范特霍夫混为一谈的同学。'
      },
      {
        id: 'c3',
        phrase: '298 K 时 K_1^⊖ = 100',
        options: [
          'T₁ = 298 K，K_1^⊖ = 100；T₂ = 350 K',
          'T₁ = 298 + 273 = 571 K',
          'K_1^⊖ 单位为 mol·L⁻¹'
        ],
        correctIndex: 0,
        translation: 'T₁ = 298 K, T₂ = 350 K, K_1^⊖ = 100',
        explanation: '题干已直接给出热力学温度 K，切勿再加 273.15！'
      }
    ],
    formulaDecision: {
      prompt: '已知两温度及反应焓变 Δ_r H_m^⊖，求另一温度下的平衡常数 K_2^⊖，应选？',
      correctFormulaId: 'ch3-vanthoff',
      distractors: [
        {
          formulaId: 'ch3-arrhenius',
          whyWrong: '阿伦尼乌斯方程联系的是速率常数 k 与活化能 E_a，不能用来直接算平衡常数 K^⊖！'
        },
        {
          formulaId: 'ch3-dg-k',
          whyWrong: '题干未给出熵变 ΔS°，无法直接求 350 K 的 ΔG°，因此用两点式范特霍夫方程消去了 ΔS°。'
        }
      ],
      decisionSummary: '求温度对平衡常数 K^⊖ 的影响用范特霍夫方程（代 Δ_r H_m^⊖），注意 ΔH° 必须化为 J·mol⁻¹ 并保留负号！'
    },
    answerType: 'numeric',
    numericAnswer: 6.7,
    numericTolerance: 0.4,
    answerUnit: '（无量纲）',
    solutionSteps: [
      {
        title: '代入范特霍夫方程（注意负号与 J/kJ）',
        description: '将 Δ_r H_m^⊖ = -45000 J·mol⁻¹，T₁ = 298 K，T₂ = 350 K 代入。',
        calculationLatex: '\\ln\\frac{K_2^\\ominus}{100} = \\frac{-45000}{8.314}\\left(\\frac{1}{298} - \\frac{1}{350}\\right) = -5412.6 \\times 4.9856\\times 10^{-4} = -2.698',
        formulaIds: ['ch3-vanthoff'],
        clueIds: ['c1', 'c3']
      },
      {
        title: '取指数求得 K_2^⊖',
        description: '升温使放热反应平衡常数 K^⊖ 显著减小，符合勒夏特列原理。',
        calculationLatex: 'K_2^\\ominus = 100 \\times e^{-2.698} \\approx 6.73',
        formulaIds: ['ch3-vanthoff'],
        clueIds: ['c1']
      }
    ],
    examSummary: '记住：升温永远加快反应（k₂ > k₁），但对可逆放热反应而言平衡常数反而变小（K₂° < K₁°）！'
  },
  {
    id: 'prob-ch3-2',
    chapterId: 'ch3',
    title: '药物一级消除半衰期与血药浓度计算',
    domain: 'medical',
    difficulty: '基础',
    stem: '某抗菌药物在人体内的消除遵循一级动力学，其消除半衰期 t_{1/2} = 4.0 h。静注后血药初始浓度 c_0 = 32.0 mg·L⁻¹，求经过 12.0 h 后的血药浓度（mg·L⁻¹），以及需经多少小时血药浓度才能降至初始浓度的 10%？',
    stemSegments: [
      { text: '某抗菌药物在人体内的消除' },
      { text: '遵循一级动力学，t_{1/2} = 4.0 h', clueId: 'c1' },
      { text: '。静注后初始浓度 c_0 = 32.0 mg·L⁻¹，求经过 12.0 h 后的血药浓度，以及' },
      { text: '降至初始浓度的 10%', clueId: 'c2' },
      { text: '所需时间（h）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '遵循一级动力学，t_{1/2} = 4.0 h',
        options: [
          '由 k = ln 2 / t_{1/2} = 0.6931 / 4.0 = 0.1733 h⁻¹，且 12.0 h 恰为 3 个半衰期',
          '一级反应每 4 小时固定减少 16 mg·L⁻¹，12 小时后降为 0',
          '需要知道 c_0 才能求速率常数 k'
        ],
        correctIndex: 0,
        translation: 'k = 0.1733 h⁻¹；经过 12 h 即 n = 3 个半衰期，剩余 32×(1/2)³ = 4.0 mg·L⁻¹',
        explanation: '只有零级反应才每半衰期减少固定量；一级反应每次减少当前剩余量的一半！'
      },
      {
        id: 'c2',
        phrase: '降至初始浓度的 10%',
        options: [
          '剩余浓度 c_t = 0.10 c_0，即 c_0 / c_t = 10',
          'c_t = 0.90 c_0（误把 10% 当作消耗掉的浓度）',
          '直接取 ln(0.10) = kt（反号）'
        ],
        correctIndex: 0,
        translation: 'c_t / c_0 = 0.10 ⟹ ln(c_0 / c_t) = ln 10 = 2.3026',
        explanation: '“降至 10%”指剩余量为 10%，若是“消除了 10%”剩余量才是 90%。'
      }
    ],
    formulaDecision: {
      prompt: '已知半衰期求任意时刻剩余浓度及所需时间，应选哪个公式？',
      correctFormulaId: 'ch3-first-order',
      distractors: [
        {
          formulaId: 'ch3-arrhenius',
          whyWrong: '题目是同一体温下的时间演进，没有涉及不同温度变化。'
        },
        {
          formulaId: 'ch3-conversion',
          whyWrong: '这是单向消除动力学过程，不是可逆平衡。'
        }
      ],
      decisionSummary: '使用一级反应积分式 ln(c_0/c_t) = kt 与半衰期式 t_{1/2} = ln2 / k。'
    },
    answerType: 'numeric',
    numericAnswer: 13.3,
    numericTolerance: 0.2,
    answerUnit: 'h（降至 10% 所需时间）',
    solutionSteps: [
      {
        title: '求 12.0 h 后的血药浓度及速率常数 k',
        description: '12.0 h 恰好是 3 个半衰期，故 12 h 后浓度为 32.0 × (1/2)³ = 4.00 mg·L⁻¹；同时由半衰期求 k。',
        calculationLatex: 'k = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{4.0} = 0.1733\\,\\text{h}^{-1}',
        formulaIds: ['ch3-first-order'],
        clueIds: ['c1']
      },
      {
        title: '求降至 10% 所需时间 t',
        description: '代入 c_0 / c_t = 1 / 0.10 = 10 求解 t。',
        calculationLatex: 't = \\frac{\\ln(c_0/c_t)}{k} = \\frac{\\ln 10}{0.1733} = \\frac{2.3026}{0.1733} \\approx 13.3\\,\\text{h}',
        formulaIds: ['ch3-first-order'],
        clueIds: ['c2']
      }
    ],
    examSummary: '记忆一个药代动力学黄金数字：一级过程经过约 3.32 个半衰期时，体内残余药量恰为初始的 10%（消除 90%）。'
  },
  {
    id: 'prob-ch3-3',
    chapterId: 'ch3',
    title: '由 ΔG° 求解平衡常数及总压改变对平衡的影响',
    domain: 'engineering',
    difficulty: '进阶',
    stem: '298.15 K 时，合成氨反应 N₂(g) + 3H₂(g) ⇌ 2NH₃(g) 的 Δ_r G_m^⊖ = -33.0 kJ·mol⁻¹。求该反应在 298.15 K 下的标准平衡常数 K^⊖，并判断若某瞬时分压为 p(N₂)=100 kPa, p(H₂)=100 kPa, p(NH₃)=1000 kPa 时反应进行方向。',
    stemSegments: [
      { text: '298.15 K 时，N₂(g) + 3H₂(g) ⇌ 2NH₃(g) 的 ' },
      { text: 'Δ_r G_m^⊖ = -33.0 kJ·mol⁻¹', clueId: 'c1' },
      { text: '。求 K^⊖，并判断 ' },
      { text: 'p(N₂)=100 kPa, p(H₂)=100 kPa, p(NH₃)=1000 kPa', clueId: 'c2' },
      { text: ' 时反应进行方向。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: 'Δ_r G_m^⊖ = -33.0 kJ·mol⁻¹',
        options: [
          '务必化为 -33000 J·mol⁻¹ 后代入 Δ_r G_m^⊖ = -RT ln K^⊖，得 K^⊖ ≈ 6.0×10⁵',
          '直接用 -33.0 / (-8.314×298) 求 ln K^⊖',
          'ΔG° 为负只代表反应很快'
        ],
        correctIndex: 0,
        translation: 'Δ_r G_m^⊖ = -33000 J·mol⁻¹ ⟹ ln K^⊖ = 33000 / (8.314×298.15) = 13.313',
        explanation: '单位不乘 1000 会算出 K^⊖ ≈ 1.013，完全偏离真实的数量级 10⁵！'
      },
      {
        id: 'c2',
        phrase: 'p(N₂)=100 kPa, p(H₂)=100 kPa, p(NH₃)=1000 kPa',
        options: [
          '分别除以 p^⊖ = 100 kPa 得相对分压 1、1、10，算出 J = 10² / (1×1³) = 100 < K^⊖',
          '直接代入 kPa 数值计算 J = 1000² / (100×100³)',
          '因氨分压高达 1000 kPa，必然逆向进行'
        ],
        correctIndex: 0,
        translation: 'J = (10)² / (1 × 1³) = 100，远小于 K^⊖ (6.0×10⁵)，仍正向自发！',
        explanation: '必须先把所有分压除以标准压力 p^⊖ = 100 kPa 变成无量纲再算 J！'
      }
    ],
    formulaDecision: {
      prompt: '已知标准自由能变 Δ_r G_m^⊖ 求平衡常数 K^⊖，应选用哪个跨章枢纽公式？',
      correctFormulaId: 'ch3-dg-k',
      distractors: [
        {
          formulaId: 'ch3-vanthoff',
          whyWrong: '本题温度始终为 298.15 K，没有变温。'
        },
        {
          formulaId: 'ch2-gibbs',
          whyWrong: '题干未给 ΔH° 和 ΔS°，已直接给出 ΔG°，需要连接 K^⊖。'
        }
      ],
      decisionSummary: '先用 Δ_r G_m^⊖ = -RT ln K^⊖ 算出 K^⊖，再计算当前反应商 J 并比较 J 与 K^⊖ 的大小。'
    },
    answerType: 'choice',
    choices: [
      'K^⊖ ≈ 6.0×10⁵，J = 100 < K^⊖，正向进行',
      'K^⊖ ≈ 6.0×10⁵，J = 100 > K^⊖，逆向进行',
      'K^⊖ ≈ 1.01，J = 100 > K^⊖，逆向进行',
      'K^⊖ ≈ 6.0×10⁻⁶，J = 100 > K^⊖，逆向进行'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '由 Δ_r G_m^⊖ 计算标准平衡常数 K^⊖',
        description: '注意把 -33.0 kJ·mol⁻¹ 化为 -33000 J·mol⁻¹（或者直接除以 5.708 kJ·mol⁻¹ 求 lg K^⊖）。',
        calculationLatex: '\\lg K^\\ominus = \\frac{-\\Delta_r G_m^\\ominus}{2.303\\, R T} = \\frac{33.0}{5.708} = 5.781 \\implies K^\\ominus = 10^{5.781} \\approx 6.04\\times 10^5',
        formulaIds: ['ch3-dg-k'],
        clueIds: ['c1']
      },
      {
        title: '计算反应商 J 并与 K^⊖ 比较',
        description: '所有分压先除以 100 kPa，然后代入 J 表达式。',
        calculationLatex: 'J = \\frac{(1000/100)^2}{(100/100)(100/100)^3} = 100 < K^\\ominus\\;(\\text{正向进行})',
        formulaIds: ['ch3-conversion', 'ch3-k-std'],
        clueIds: ['c2']
      }
    ],
    examSummary: '298.15 K 下速算口诀：ΔG°（单位 kJ）每负 5.71 kJ，K^⊖ 就放大 10 倍！-33.0 / -5.71 ≈ 5.78，一眼锁定 10^5.8！'
  }
];
