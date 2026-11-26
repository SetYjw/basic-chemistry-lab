import type { Chapter, Formula, Problem } from '../../types/chemistry';

export const CH3_FORMULAS: Formula[] = [
  {
    id: 'ch3-rate-law',
    chapterId: 'ch3',
    sectionId: 'ch3-sec1',
    code: '3.1',
    name: '反应速率方程与反应级数',
    shortName: '速率方程 $v = kc^m$',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'v = k\\, c_A^m c_B^n,\\qquad \\text{总反应级数 } = m + n',
    mapLatex: 'v = k\\,c_A^m c_B^n',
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
    mapLatex: 't_{1/2} = \\frac{\\ln 2}{k}',
    summary: '药代动力学（药物血药浓度消除）、放射性衰变与大量热分解反应均遵循一级动力学；半衰期与初始浓度无关。',
    conditions: [
      '仅适用于一级反应（反应速率只与某单一物质浓度一次方成正比）',
      '零级反应半衰期 $t_{1/2} = c_0$/(2k)，二级反应 $t_{1/2} = 1$/($k c_0$)，均依赖初始浓度'
    ],
    invalidWhen: [
      '未确认是一级反应就直接套用 $t_{1/2} = 0.693/k$',
      '把剩余百分数（如“反应掉 75%”剩 25%）当成消耗百分数直接代进 $c_t$（$c_t$ 是“剩余浓度”！）'
    ],
    unitTraps: [
      'k 与 t 的时间单位必须匹配（如 k 为 min⁻¹，算出的 t 和 $t_{1/2}$ 单位均为 min）',
      '常用倍比技巧：$c_t / c_0 = (1/2)^n$，其中经过的半衰期数 $n = t / t_{1/2}$'
    ],
    symbols: [
      { symbolLatex: 'c_0, c_t', meaning: '初始浓度与 t 时刻剩余浓度', unit: 'mol·L⁻¹（比值无量纲）', trapNote: '$c_t$ 是剩余量，不是转化量！' },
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
        title: '代入 $c_t = c_0 / 2$ 求半衰期',
        explanation: '当反应物消耗一半时，$\\ln (c_0 / 0.5 c_0) = ln$ 2 ≈ 0.693。',
        latex: 't_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}'
      }
    ],
    parentFormulaIds: ['ch3-rate-law'],
    examTips: '看到“某药物消除符合一级动力学”或“$t_{1/2}$ 与起始浓度无关”，直接锁定一级反应！注意看清题干给的是“分解了 75%（剩 25%）”还是“剩余 75%”。'
  },
  {
    id: 'ch3-arrhenius',
    chapterId: 'ch3',
    sectionId: 'ch3-sec1',
    code: '3.3',
    name: '阿伦尼乌斯方程（温度对 k 的影响）',
    shortName: '阿伦尼乌斯方程 $E_a$',
    tier: 2,
    tierLabel: '核心定律',
    latex: 'k = A e^{-E_a/(RT)},\\qquad \\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
    mapLatex: '\\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}(\\frac{1}{T_1}-\\frac{1}{T_2})',
    summary: '定量关联反应速率常数 k、活化能 $E_a$ 与热力学温度 T；计算升高温度反应加速倍数的核心公式。',
    conditions: [
      '所考察温度区间内，表观活化能 $E_a$ 与指前因子 A 近似视为常数',
      '没有更换反应机理或催化剂（催化剂通过降低 $E_a$ 来增大 k）'
    ],
    invalidWhen: [
      '把摄氏度直接代入 T₁、T₂',
      '把 $E_a$（常给 kJ·mol⁻¹）和 R = 8.314 J·mol⁻¹·K⁻¹ 直接相除而不统一单位（算出来少 1000 倍！）',
      '把括号里的 1/T₁ - 1/T₂ 写成 1/T₂ - 1/T₁ 却没加负号'
    ],
    unitTraps: [
      '高频单位陷阱：$E_a$ 常给 kJ·mol⁻¹（如 50 kJ·mol⁻¹），务必写成 50000 J·mol⁻¹ 再除以 R = 8.314！'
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
        explanation: '假设 A 与 $E_a$ 不随温度变化，将 T₂ 式减去 T₁ 式。',
        latex: '\\ln k_2 - \\ln k_1 = \\left(\\ln A - \\frac{E_a}{R T_2}\\right) - \\left(\\ln A - \\frac{E_a}{R T_1}\\right) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)'
      }
    ],
    parentFormulaIds: ['ch3-rate-law'],
    examTips: '验证常识不犯反号错误：升温（T₂ > T₁）时 1/T₁ - 1/T₂ > 0，而 $E_a > 0$，故 ln(k₂/k₁) > 0 即 k₂ > k₁（升温必加速）！'
  },
  {
    id: 'ch3-k-std',
    chapterId: 'ch3',
    sectionId: 'ch3-sec2',
    code: '3.4',
    name: '标准平衡常数 $K^\\ominus$ 表达式',
    shortName: '标准平衡常数 $K^\\ominus$',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'K^\\ominus = \\prod_{\\text{平衡}} \\left(\\frac{p_B}{p^\\ominus}\\right)^{\\nu_B} \\text{或} \\prod_{\\text{平衡}} \\left(\\frac{c_B}{c^\\ominus}\\right)^{\\nu_B}',
    mapLatex: 'K^\\ominus = \\prod (a_B)^{\\nu_B}',
    summary: '化学平衡系统达到平衡态时，各气体相对分压与溶质相对浓度的计量数次幂乘积之比；只随温度变化。',
    conditions: [
      '必须是化学平衡状态的各组分平衡分压/平衡浓度（不可代初始浓度！）',
      '标准态：$p^\\ominus = 100$ kPa，$c^\\ominus = 1$ mol·L⁻¹',
      '纯固体 (s)、纯液体 (l) 及稀水溶液中的水 (H₂O) 活度记为 1，不写入 $K^\\ominus$ 表达式'
    ],
    invalidWhen: [
      '把非平衡初始浓度直接代入 $K^\\ominus$ 式（初始浓度代入叫反应商 J，不叫 $K^\\ominus$）',
      '改变压力或浓度后以为 $K^\\ominus$ 会变（$K^\\ominus$ 仅是温度的函数！）'
    ],
    unitTraps: [
      '标准平衡常数 $K^\\ominus$ 永远无量纲（无单位）！写方程式计量数翻倍时，$K_{\\text{新}}^\\ominus$ = ($K_{\\text{旧}}^\\ominus$)²；方程式反向时，$K_{\\text{逆}}^\\ominus = 1/K_{\\text{正}}^\\ominus$。'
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
    mapLatex: '\\Delta_r G_m^\\ominus = -RT\\ln K^\\ominus',
    summary: '跨章最高频枢纽：把热力学数据（$\\Delta_r G_m^\\ominus$）直接转化为化学平衡的限度（$K^\\ominus$）。',
    conditions: [
      '温度 T 下体系达到化学平衡（$\\Delta_r G_m = 0$，$J = K^\\ominus$）',
      '$K^\\ominus$ 必须对应相同的化学计量方程式与温度 T'
    ],
    invalidWhen: [
      '$\\Delta_r G_m^\\ominus$ 用 kJ·mol⁻¹，却忘记乘 1000 化为 J·mol⁻¹ 再除以 RT（最常见数量级炸裂错误！）',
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
        explanation: '引用 [[formula:ch2-isotherm]]，当化学反应达到动态平衡时，$\\Delta_r G_m = 0$ 且反应商 J 等于 [[formula:ch3-k-std]]。',
        latex: '0 = \\Delta_r G_m^\\ominus + R T \\ln K^\\ominus \\implies \\Delta_r G_m^\\ominus = -R T \\ln K^\\ominus',
        refFormulaIds: ['ch2-isotherm', 'ch3-k-std']
      }
    ],
    parentFormulaIds: ['ch2-isotherm', 'ch3-k-std'],
    examTips: '检验正负号：$K^\\ominus > 1$（反应倾向正向完成）⟺ $\\ln K^\\ominus > 0$ ⟺ $\\Delta_r G_m^\\ominus < 0$；$K^\\ominus < 1$ ⟺ $\\Delta_r G_m^\\ominus > 0$！'
  },
  {
    id: 'ch3-vanthoff',
    chapterId: 'ch3',
    sectionId: 'ch3-sec2',
    code: '3.6',
    name: '范特霍夫方程（温度对 $K^\\ominus$ 的影响）',
    shortName: '范特霍夫方程 ln(K₂/K₁)',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\ln\\frac{K_2^\\ominus}{K_1^\\ominus} = \\frac{\\Delta_r H_m^\\ominus}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
    mapLatex: '\\ln\\frac{K_2^\\ominus}{K_1^\\ominus} = \\frac{\\Delta_r H_m^\\ominus}{R}(\\frac{1}{T_1}-\\frac{1}{T_2})',
    summary: '定量计算温度变化对标准平衡常数 $K^\\ominus$ 的影响；也是勒夏特列原理“升温向吸热方向移动”的数学证明。',
    conditions: [
      '温度 T₁ 到 T₂ 区间内，近似认为 $\\Delta_r H_m^\\ominus$ 与 $\\Delta_r S_m^\\ominus$ 不随温度变化',
      '注意不要和阿伦尼乌斯方程混淆：这里是 $K^\\ominus$ 与 $\\Delta_r H_m^\\ominus$（可正可负），那里是 k 与 $E_a$（恒正）！'
    ],
    invalidWhen: [
      '把 $\\Delta_r H_m^\\ominus$ 的单位 kJ·mol⁻¹ 忘了乘 1000 化为 J·mol⁻¹',
      '漏掉吸热（ΔH° > 0）和放热（ΔH° < 0）的正负号！'
    ],
    unitTraps: [
      'R = 8.314 J·mol⁻¹·K⁻¹，$\\Delta_r H_m^\\ominus$ 务必化为 J·mol⁻¹ 后代入！'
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
    examTips: '考场自检：放热反应（ΔH° < 0）升温（T₂ > T₁）时，右边为负 × 正 = 负，所以 $K_2^\\ominus < K_1^\\ominus$（平衡逆移），完全吻合！'
  },
  {
    id: 'ch3-conversion',
    chapterId: 'ch3',
    sectionId: 'ch3-sec3',
    code: '3.7',
    name: '平衡转化率与平衡移动判据（J $vs K^\\ominus$）',
    shortName: '转化率 α 与 J/K 判据',
    tier: 4,
    tierLabel: '近似速算',
    latex: '\\alpha_A = \\frac{n_{\\text{转化}}(A)}{n_{\\text{起始}}(A)}\\times 100\\%,\\qquad \\Delta_r G_m = R T \\ln\\frac{J}{K^\\ominus}',
    mapLatex: '\\Delta_r G_m = RT\\ln(J/K^\\ominus)',
    summary: '用“三段式（始-变-平）”求平衡转化率 α 及平衡组成；并通过比较 J 与 $K^\\ominus$ 判定系统瞬时移动方向。',
    conditions: [
      '恒温条件下：$J < K^\\ominus$ 反应正向进行；$J = K^\\ominus$ 达平衡；$J > K^\\ominus$ 反应逆向进行',
      '气相反应“三段式”若用分压计算，需满足理想气体恒温恒容（$p_i$ ∝ $n_i$）或先求出平衡总压 $p_{\\text{总}}$ 再按 $p_i = x_i p_{\\text{总}}$ 计算'
    ],
    invalidWhen: [
      '恒温恒压充入惰性气体却以为分压不变（恒压充惰气导致总体积膨胀，各反应气体分压减小，等效减压！）',
      '混淆“反应转化率”与“某一特定反应物转化率”（非等计量比投料时各反应物 α 不同）'
    ],
    unitTraps: [
      '分压代入 $K^\\ominus$ 时务必除以 $p^\\ominus = 100$ kPa（若题目数据以 kPa 为单位，各分压数值除以 100 即得无量纲项）'
    ],
    symbols: [
      { symbolLatex: '\\alpha_A', meaning: '反应物 A 的平衡转化率', unit: '1 或 %' },
      { symbolLatex: 'J', meaning: '当前状态的反应商', unit: '1' },
      { symbolLatex: 'K^\\ominus', meaning: '该温度下标准平衡常数', unit: '1' }
    ],
    derivation: [
      {
        title: '由 ΔG° = -RT ln K° 改写等温方程',
        explanation: '将 [[formula:ch3-dg-k]] 代入 [[formula:ch2-isotherm]] 消去 $\\Delta_r G_m^\\ominus$。',
        latex: '\\Delta_r G_m = -RT\\ln K^\\ominus + RT\\ln J = RT\\ln\\frac{J}{K^\\ominus}',
        refFormulaIds: ['ch3-dg-k', 'ch2-isotherm', 'ch3-k-std']
      }
    ],
    parentFormulaIds: ['ch3-k-std', 'ch3-dg-k'],
    examTips: '看到“平衡移动”大题：改温度→用范特霍夫判断 $K^\\ominus$ 变不变；改浓度或加压→$K^\\ominus$ 不变，只算新瞬时的 J 并比较 J 与 $K^\\ominus$！'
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
    '本章解决两个不同维度的问题：动力学问“有多快”（核心参数 k 与 $E_a$），平衡问“能进行多少”（核心参数 $K^\\ominus$ 与 $\\Delta_r H_m^\\ominus$）。形式极像的阿伦尼乌斯方程与范特霍夫方程是考场最容易张冠李戴的一对公式。',
  coreIdea: 'k 决定速率快慢（看 $E_a$），$K^\\ominus$ 决定反应限度（看 ΔG° 与 ΔH°）；两者只受温度（及催化剂对 k）的调控。',
  sections: [
    {
      id: 'ch3-sec1',
      title: '3.1 化学反应速率、一级反应与阿伦尼乌斯方程',
      subtitle: '速率常数 k、半衰期与活化能 $E_a$ 计算',
      keyPoints: [
        '非基元反应级数不能照抄化学计量数，必须由初始速率实验确定。',
        '一级反应特点：$t_{1/2} = \\ln 2 / k$，与起始浓度无关；药代动力学消除多按一级计算。',
        '阿伦尼乌斯方程中 $E_a > 0$ 恒成立，升温必定加快反应速率（无论放热还是吸热反应！）。'
      ],
      formulaIds: ['ch3-rate-law', 'ch3-first-order', 'ch3-arrhenius'],
      examples: [
        {
          id: 'ch3-ex1',
          title: '例题 3.1：由不同温度速率常数求活化能 $E_a$（注意 kJ/J）',
          domain: 'medical',
          stem: '某抗生素水溶液在 25 °C 下水解（一级反应）速率常数 k₁ = 1.20×10⁻⁴ h⁻¹，在 45 °C 下测得 k₂ = 9.60×10⁻⁴ h⁻¹。求该水解反应的活化能 $E_a$（kJ·mol⁻¹）及 25 °C 时的半衰期 $t_{1/2}$（天）。',
          clues: [
            { id: 'c1', phrase: '25 °C … k₁ = 1.20×10⁻⁴ h⁻¹，45 °C … k₂ = 9.60×10⁻⁴ h⁻¹', translation: 'T₁ = 298.15 K, T₂ = 318.15 K, k₂/k₁ = 8.00' },
            { id: 'c2', phrase: '一级反应 … 求 25 °C 时的半衰期', translation: '用 $t_{1/2} = ln$ 2 / k₁，注意 k₁ 单位是 h⁻¹，最后除以 24 化为天' }
          ],
          steps: [
            {
              title: '利用阿伦尼乌斯两点式求活化能 $E_a$',
              description: '代入 T₁ = 298.15 K, T₂ = 318.15 K，注意 R = 8.314 J·mol⁻¹·K⁻¹ 算出的 $E_a$ 单位为 J·mol⁻¹。',
              calculationLatex: '\\ln\\frac{9.60\\times 10^{-4}}{1.20\\times 10^{-4}} = \\frac{E_a}{8.314}\\left(\\frac{1}{298.15} - \\frac{1}{318.15}\\right) \\implies \\ln 8 = \\frac{E_a}{8.314}\\times 2.109\\times 10^{-4}',
              formulaIds: ['ch3-arrhenius'],
              clueIds: ['c1']
            },
            {
              title: '换算活化能为 kJ·mol⁻¹',
              description: '解出 $E_a$ 后除以 1000 得 kJ·mol⁻¹。',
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
          finalAnswer: '$E_a \\approx 82.0$ kJ·mol⁻¹，25 °C 下半衰期约为 241 天'
        }
      ]
    },
    {
      id: 'ch3-sec2',
      title: '3.2 标准平衡常数 K°、ΔG° 联系与范特霍夫方程',
      subtitle: '区分“放热/吸热对 K° 的影响”与“对 k 的影响”',
      keyPoints: [
        '$\\Delta_r G_m^\\ominus$ = -RT $\\ln K^\\ominus$ 是计算高温度 $K^\\ominus$ 或由实验 $K^\\ominus$ 反推 $\\Delta_r G_m^\\ominus$ 的桥梁。',
        '升温：k 必增大（因为 $E_a > 0$）；而 $K^\\ominus$ 对吸热反应增大、对放热反应减小（看 $\\Delta_r H_m^\\ominus$ 符号）。'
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
        '气相反应若题目只给总压 $p_{\\text{总}}$，则用平衡摩尔分数乘以 $p_{\\text{总}}$ 得到各组分平衡分压，再除以 $p^\\ominus = 100$ kPa。'
      ],
      formulaIds: ['ch3-conversion'],
      examples: [
        {
          id: 'ch3-ex2',
          title: '例题 3.2：气相合成氨/解离平衡三段式与 K° 计算',
          domain: 'engineering',
          stem: '在某温度下，向刚性密闭容器中充入 PCl₅(g)，使其初始分压为 200 kPa，发生分解反应 PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)。达到平衡时测得容器内总压为 320 kPa。求 PCl₅ 的平衡转化率 α 及该温度下的标准平衡常数 $K^\\ominus$（$p^\\ominus = 100$ kPa）。',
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
              title: '计算平衡转化率 α 与标准平衡常数 $K^\\ominus$',
              description: '代入标准平衡常数表达式，注意每个分压均需除以 $p^\\ominus = 100$ kPa。',
              calculationLatex: '\\alpha = \\frac{120}{200} = 60.0\\%,\\qquad K^\\ominus = \\frac{(120/100)\\times(120/100)}{(80/100)} = 1.80',
              formulaIds: ['ch3-conversion', 'ch3-k-std'],
              clueIds: ['c1', 'c2']
            }
          ],
          finalAnswer: '平衡转化率 α = 60.0%，标准平衡常数 $K^\\ominus = 1.80$'
        }
      ]
    }
  ]
};

export const CH3_PROBLEMS: Problem[] = [
  {
    id: 'prob-ch3-1',
    chapterId: 'ch3',
    sectionId: 'ch3-sec2',
    angleTag: '变温与辨析',
    title: '放热平衡升温时 K° 与速率常数的反向辨析',
    domain: 'general',
    difficulty: '基础',
    stem: '某可逆放热反应（$\\Delta_r H_m^\\ominus$ = -45.0 kJ·mol⁻¹）的活化能 $E_a = 60.0$ kJ·mol⁻¹。已知 298 K 时 $K_1^\\ominus = 100$，若将反应温度升高到 350 K，判断 $K_2^\\ominus$ 与速率常数 $k_2$ 如何变化，并计算 350 K 时的标准平衡常数 $K_2^\\ominus$。',
    stemSegments: [
      { text: '某可逆' },
      { text: '放热反应（$\\Delta_r H_m^\\ominus$ = -45.0 kJ·mol⁻¹）', clueId: 'c1' },
      { text: '的活化能 ' },
      { text: '$E_a = 60.0$ kJ·mol⁻¹', clueId: 'c2' },
      { text: '。已知 ' },
      { text: '298 K 时 $K_1^\\ominus = 100$', clueId: 'c3' },
      { text: '，若将温度升高到 350 K，计算 350 K 时的标准平衡常数 $K_2^\\ominus$。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '放热反应（$\\Delta_r H_m^\\ominus$ = -45.0 kJ·mol⁻¹）',
        options: [
          '$\\Delta_r H_m^\\ominus$ = -45000 J·mol⁻¹，用于范特霍夫方程求 $K_2^\\ominus$（升温使 $K^\\ominus$ 减小）',
          '因为是放热反应，应使用阿伦尼乌斯方程并代入 -45000',
          '升温使放热反应平衡常数 $K^\\ominus$ 增大'
        ],
        correctIndex: 0,
        translation: '$\\Delta_r H_m^\\ominus$ = -45000 J·mol⁻¹，决定 $K^\\ominus$ 随温度的移动（升温放热平衡逆移）',
        explanation: '求 $K^\\ominus$ 随温度的变化用范特霍夫方程（带 ΔH°），且放热 ΔH° 为负！'
      },
      {
        id: 'c2',
        phrase: '$E_a = 60.0$ kJ·mol⁻¹',
        options: [
          '干扰信息！$E_a$ 只决定速率常数 k 随温度的变化，与平衡常数 $K^\\ominus$ 无关',
          '必须把 $E_a$ 与 ΔH° 相加再代入范特霍夫方程',
          '说明 $K_2^\\ominus$ 一定比 $K_1^\\ominus$ 大'
        ],
        correctIndex: 0,
        translation: '$E_a$ 为动力学参数，不影响热力学平衡常数 $K^\\ominus$ 的数值',
        explanation: '经典混搭干扰项！题干故意同时给出 ΔH° 和 $E_a$，专门抓把阿伦尼乌斯和范特霍夫混为一谈的同学。'
      },
      {
        id: 'c3',
        phrase: '298 K 时 $K_1^\\ominus = 100$',
        options: [
          'T₁ = 298 K，$K_1^\\ominus = 100$；T₂ = 350 K',
          'T₁ = 298 + 273 = 571 K',
          '$K_1^\\ominus$ 单位为 mol·L⁻¹'
        ],
        correctIndex: 0,
        translation: 'T₁ = 298 K, T₂ = 350 K, $K_1^\\ominus = 100$',
        explanation: '题干已直接给出热力学温度 K，切勿再加 273.15！'
      }
    ],
    formulaDecision: {
      prompt: '已知两温度及反应焓变 $\\Delta_r H_m^\\ominus$，求另一温度下的平衡常数 $K_2^\\ominus$，应选？',
      correctFormulaId: 'ch3-vanthoff',
      distractors: [
        {
          formulaId: 'ch3-arrhenius',
          whyWrong: '阿伦尼乌斯方程联系的是速率常数 k 与活化能 $E_a$，不能用来直接算平衡常数 $K^\\ominus$！'
        },
        {
          formulaId: 'ch3-dg-k',
          whyWrong: '题干未给出熵变 ΔS°，无法直接求 350 K 的 ΔG°，因此用两点式范特霍夫方程消去了 ΔS°。'
        }
      ],
      decisionSummary: '求温度对平衡常数 $K^\\ominus$ 的影响用范特霍夫方程（代 $\\Delta_r H_m^\\ominus$），注意 ΔH° 必须化为 J·mol⁻¹ 并保留负号！'
    },
    answerType: 'numeric',
    numericAnswer: 6.7,
    numericTolerance: 0.4,
    answerUnit: '（无量纲）',
    solutionSteps: [
      {
        title: '代入范特霍夫方程（注意负号与 J/kJ）',
        description: '将 $\\Delta_r H_m^\\ominus$ = -45000 J·mol⁻¹，T₁ = 298 K，T₂ = 350 K 代入。',
        calculationLatex: '\\ln\\frac{K_2^\\ominus}{100} = \\frac{-45000}{8.314}\\left(\\frac{1}{298} - \\frac{1}{350}\\right) = -5412.6 \\times 4.9856\\times 10^{-4} = -2.698',
        formulaIds: ['ch3-vanthoff'],
        clueIds: ['c1', 'c3']
      },
      {
        title: '取指数求得 $K_2^\\ominus$',
        description: '升温使放热反应平衡常数 $K^\\ominus$ 显著减小，符合勒夏特列原理。',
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
    sectionId: 'ch3-sec1',
    angleTag: '药代动力学',
    title: '药物一级消除半衰期与血药浓度计算',
    domain: 'medical',
    difficulty: '基础',
    stem: '某抗菌药物在人体内的消除遵循一级动力学，其消除半衰期 $t_{1/2} = 4.0$ h。静注后血药初始浓度 $c_0 = 32.0$ mg·L⁻¹，求经过 12.0 h 后的血药浓度（mg·L⁻¹），以及需经多少小时血药浓度才能降至初始浓度的 10%？',
    stemSegments: [
      { text: '某抗菌药物在人体内的消除' },
      { text: '遵循一级动力学，$t_{1/2} = 4.0$ h', clueId: 'c1' },
      { text: '。静注后初始浓度 $c_0 = 32.0$ mg·L⁻¹，求经过 12.0 h 后的血药浓度，以及' },
      { text: '降至初始浓度的 10%', clueId: 'c2' },
      { text: '所需时间（h）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '遵循一级动力学，$t_{1/2} = 4.0$ h',
        options: [
          '由 k = ln $2 / t_{1/2} = 0.6931 / 4.0 = 0.1733$ h⁻¹，且 12.0 h 恰为 3 个半衰期',
          '一级反应每 4 小时固定减少 16 mg·L⁻¹，12 小时后降为 0',
          '需要知道 $c_0$ 才能求速率常数 k'
        ],
        correctIndex: 0,
        translation: 'k = 0.1733 h⁻¹；经过 12 h 即 n = 3 个半衰期，剩余 32×(1/2)³ = 4.0 mg·L⁻¹',
        explanation: '只有零级反应才每半衰期减少固定量；一级反应每次减少当前剩余量的一半！'
      },
      {
        id: 'c2',
        phrase: '降至初始浓度的 10%',
        options: [
          '剩余浓度 $c_t = 0.10 c_0$，即 $c_0 / c_t = 10$',
          '$c_t = 0.90 c_0$（误把 10% 当作消耗掉的浓度）',
          '直接取 ln(0.10) = kt（反号）'
        ],
        correctIndex: 0,
        translation: '$c_t / c_0 = 0.10 \\implies \\ln (c_0 / c_t) = ln$ 10 = 2.3026',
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
      decisionSummary: '使用一级反应积分式 $\\ln (c_0/c_t) = kt$ 与半衰期式 $t_{1/2} = \\ln 2 / k$。'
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
        description: '代入 $c_0 / c_t = 1 / 0.10 = 10$ 求解 t。',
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
    sectionId: 'ch3-sec2',
    angleTag: '枢纽联立',
    title: '由 ΔG° 求解平衡常数及总压改变对平衡的影响',
    domain: 'engineering',
    difficulty: '进阶',
    stem: '298.15 K 时，合成氨反应 N₂(g) + 3H₂(g) ⇌ 2NH₃(g) 的 $\\Delta_r G_m^\\ominus$ = -33.0 kJ·mol⁻¹。求该反应在 298.15 K 下的标准平衡常数 $K^\\ominus$，并判断若某瞬时分压为 p(N₂)=100 kPa, p(H₂)=100 kPa, p(NH₃)=1000 kPa 时反应进行方向。',
    stemSegments: [
      { text: '298.15 K 时，N₂(g) + 3H₂(g) ⇌ 2NH₃(g) 的 ' },
      { text: '$\\Delta_r G_m^\\ominus$ = -33.0 kJ·mol⁻¹', clueId: 'c1' },
      { text: '。求 $K^\\ominus$，并判断 ' },
      { text: 'p(N₂)=100 kPa, p(H₂)=100 kPa, p(NH₃)=1000 kPa', clueId: 'c2' },
      { text: ' 时反应进行方向。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '$\\Delta_r G_m^\\ominus$ = -33.0 kJ·mol⁻¹',
        options: [
          '务必化为 -33000 J·mol⁻¹ 后代入 $\\Delta_r G_m^\\ominus$ = -RT $\\ln K^\\ominus$，得 $K^\\ominus \\approx 6.0\\times 10^5$',
          '直接用 -33.0 / (-8.314×298) 求 $\\ln K^\\ominus$',
          'ΔG° 为负只代表反应很快'
        ],
        correctIndex: 0,
        translation: '$\\Delta_r G_m^\\ominus$ = -33000 $J\\cdot mol^{-1} \\implies \\ln K^\\ominus = 33000$ / (8.314×298.15) = 13.313',
        explanation: '单位不乘 1000 会算出 $K^\\ominus \\approx 1.013$，完全偏离真实的数量级 10⁵！'
      },
      {
        id: 'c2',
        phrase: 'p(N₂)=100 kPa, p(H₂)=100 kPa, p(NH₃)=1000 kPa',
        options: [
          '分别除以 $p^\\ominus = 100$ kPa 得相对分压 1、1、10，算出 J = 10² / (1×1³) = $100 < K^\\ominus$',
          '直接代入 kPa 数值计算 J = 1000² / (100×100³)',
          '因氨分压高达 1000 kPa，必然逆向进行'
        ],
        correctIndex: 0,
        translation: 'J = (10)² / (1 × 1³) = 100，远小于 $K^\\ominus$ (6.0×10⁵)，仍正向自发！',
        explanation: '必须先把所有分压除以标准压力 $p^\\ominus = 100$ kPa 变成无量纲再算 J！'
      }
    ],
    formulaDecision: {
      prompt: '已知标准自由能变 $\\Delta_r G_m^\\ominus$ 求平衡常数 $K^\\ominus$，应选用哪个跨章枢纽公式？',
      correctFormulaId: 'ch3-dg-k',
      distractors: [
        {
          formulaId: 'ch3-vanthoff',
          whyWrong: '本题温度始终为 298.15 K，没有变温。'
        },
        {
          formulaId: 'ch2-gibbs',
          whyWrong: '题干未给 ΔH° 和 ΔS°，已直接给出 ΔG°，需要连接 $K^\\ominus$。'
        }
      ],
      decisionSummary: '先用 $\\Delta_r G_m^\\ominus$ = -RT $\\ln K^\\ominus$ 算出 $K^\\ominus$，再计算当前反应商 J 并比较 J 与 $K^\\ominus$ 的大小。'
    },
    answerType: 'choice',
    choices: [
      '$K^\\ominus \\approx 6.0\\times 10^5$，$J = 100 < K^\\ominus$，正向进行',
      '$K^\\ominus \\approx 6.0\\times 10^5$，$J = 100 > K^\\ominus$，逆向进行',
      '$K^\\ominus \\approx 1.01$，$J = 100 > K^\\ominus$，逆向进行',
      '$K^\\ominus \\approx 6.0\\times 10^{-6}$，$J = 100 > K^\\ominus$，逆向进行'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '由 $\\Delta_r G_m^\\ominus$ 计算标准平衡常数 $K^\\ominus$',
        description: '注意把 -33.0 kJ·mol⁻¹ 化为 -33000 J·mol⁻¹（或者直接除以 5.708 kJ·mol⁻¹ 求 $\\lg K^\\ominus$）。',
        calculationLatex: '\\lg K^\\ominus = \\frac{-\\Delta_r G_m^\\ominus}{2.303\\, R T} = \\frac{33.0}{5.708} = 5.781 \\implies K^\\ominus = 10^{5.781} \\approx 6.04\\times 10^5',
        formulaIds: ['ch3-dg-k'],
        clueIds: ['c1']
      },
      {
        title: '计算反应商 J 并与 $K^\\ominus$ 比较',
        description: '所有分压先除以 100 kPa，然后代入 J 表达式。',
        calculationLatex: 'J = \\frac{(1000/100)^2}{(100/100)(100/100)^3} = 100 < K^\\ominus\\;(\\text{正向进行})',
        formulaIds: ['ch3-conversion', 'ch3-k-std'],
        clueIds: ['c2']
      }
    ],
    examSummary: '298.15 K 下速算口诀：ΔG°（单位 kJ）每负 5.71 kJ，$K^\\ominus$ 就放大 10 倍！-33.0 / -5.71 ≈ 5.78，一眼锁定 $10^{5.8}$！'
  },
  {
    id: 'prob-ch3-4',
    chapterId: 'ch3',
    sectionId: 'ch3-sec1',
    angleTag: '实验推导',
    title: '初始速率法判定非基元反应级数与 k 单位',
    domain: 'engineering',
    difficulty: '基础',
    stem: '某化学反应 2A + B → 产物，在恒温下测得三组初始速率实验数据：① c(A)=0.10, c(B)=0.10 mol·L⁻¹ 时 v = 2.0×10⁻³；② c(A)=0.20, c(B)=0.10 mol·L⁻¹ 时 v = 8.0×10⁻³；③ c(A)=0.20, c(B)=0.20 mol·L⁻¹ 时 v = 8.0×10⁻³ mol·L⁻¹·s⁻¹。写出该反应的速率方程及速率常数 k 的数值与单位。',
    stemSegments: [
      { text: '反应 2A + B → 产物（' },
      { text: '非基元反应', clueId: 'c1' },
      { text: '）三组数据：① c(A)=0.10, c(B)=0.10 时 v=2.0×10⁻³；② ' },
      { text: 'c(A)=0.20, c(B)=0.10 时 v=8.0×10⁻³', clueId: 'c2' },
      { text: '；③ ' },
      { text: 'c(A)=0.20, c(B)=0.20 时 v=8.0×10⁻³', clueId: 'c3' },
      { text: '。确定速率方程及 k。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '非基元反应',
        options: [
          '绝不可照抄化学计量数 2 和 1，必须通过实验倍比关系求 m 和 n',
          '因为是 2A + B，可直接写出 v = k c(A)² c(B)',
          '总反应级数必为 3 级'
        ],
        correctIndex: 0,
        translation: '反应级数 m, n 只能由实验数据确定',
        explanation: '看到题干给了多组实验速率，就说明它不是一步基元反应，照抄系数必落陷阱！'
      },
      {
        id: 'c2',
        phrase: 'c(A)=0.20, c(B)=0.10 时 v=8.0×10⁻³',
        options: [
          '对比 ① 与 ②：c(B) 不变，c(A) 变为 2 倍而速率变为 4 倍，故 $2^m = 4 \\implies m = 2$',
          'm = 4',
          'm = 1'
        ],
        correctIndex: 0,
        translation: '对 A 为二级反应（m = 2）',
        explanation: '$v_2/v_1 = (0.20/0.10)^m = 4 \\implies m = 2$。'
      },
      {
        id: 'c3',
        phrase: 'c(A)=0.20, c(B)=0.20 时 v=8.0×10⁻³',
        options: [
          '对比 ② 与 ③：c(A) 不变，c(B) 加倍而速率完全不变，故 n = 0（对 B 为零级）',
          'n = 1',
          'B 是催化剂'
        ],
        correctIndex: 0,
        translation: '对 B 为零级反应（n = 0），总反应为二级，k = 0.20 L·mol⁻¹·s⁻¹',
        explanation: '零级意味着速率不随 c(B) 变化（常见于 B 参与快步骤而非决速步），因此总级数是 2+0=2 级！'
      }
    ],
    formulaDecision: {
      prompt: '由初始浓度与速率实验表确定反应级数及 k，应选？',
      correctFormulaId: 'ch3-rate-law',
      distractors: [
        {
          formulaId: 'ch3-first-order',
          whyWrong: '本题总级数由实验确定为二级，且未给时间序列。'
        },
        {
          formulaId: 'ch3-k-std',
          whyWrong: '$K^\\ominus$ 是平衡常数，与反应速率无关。'
        }
      ],
      decisionSummary: '设速率方程 $v = k c_A^m c_B^n$，控制变量逐个求得 m=2, n=0，再代回任一组数据算 $k = v / c_A^2$。'
    },
    answerType: 'choice',
    choices: [
      'v = k c(A)²，总级数 2 级，k = 0.20 L·mol⁻¹·s⁻¹',
      'v = k c(A)² c(B)，总级数 3 级，k = 2.0 L²·mol⁻²·s⁻¹',
      'v = k c(A) c(B)，总级数 2 级，k = 0.20 L·mol⁻¹·s⁻¹',
      'v = k c(A)²，总级数 2 级，k = 0.20 s⁻¹'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '控制变量求各反应物级数 m、n',
        description: '①② 组比值 $2^m = 4 \\to m = 2$；②③ 组比值 $2^n = 1 \\to n = 0$。故速率方程为 v = k c(A)²（总级数 2 级）。',
        calculationLatex: 'v = k\\,c(\\text{A})^2',
        formulaIds: ['ch3-rate-law'],
        clueIds: ['c1', 'c2', 'c3']
      },
      {
        title: '代回第 ① 组数据求 k 及其单位',
        description: 'k = v / c(A)² = 2.0×10⁻³ / (0.10)² = 0.20，二级反应 k 单位为 L·mol⁻¹·s⁻¹。',
        calculationLatex: 'k = \\frac{2.0\\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}}{(0.10\\,\\text{mol}\\cdot\\text{L}^{-1})^2} = 0.20\\,\\text{L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}',
        formulaIds: ['ch3-rate-law'],
        clueIds: ['c2']
      }
    ],
    examSummary: '看到反应级数题记住两件事：① 不写“基元反应”绝不照抄系数；② 速率常数 k 的单位由总级数决定（二级为 L·mol⁻¹·s⁻¹）。'
  },
  {
    id: 'prob-ch3-5',
    chapterId: 'ch3',
    sectionId: 'ch3-sec1',
    angleTag: '变温加速',
    title: '阿伦尼乌斯方程计算升温对反应速率的加速倍数',
    domain: 'medical',
    difficulty: '进阶',
    stem: '某生物酶催化反应的表观活化能 $E_a = 50.0$ kJ·mol⁻¹。若人体发热使体温由正常 27.0 °C（300.15 K）升高至 37.0 °C（310.15 K），估算反应速率常数比值 k₂ / k₁（即速率变为原来的多少倍）？',
    stemSegments: [
      { text: '某反应的' },
      { text: '表观活化能 $E_a = 50.0$ kJ·mol⁻¹', clueId: 'c1' },
      { text: '。若温度由 ' },
      { text: '27.0 °C（300.15 K）升高至 37.0 °C（310.15 K）', clueId: 'c2' },
      { text: '，估算 k₂ / k₁。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '表观活化能 $E_a = 50.0$ kJ·mol⁻¹',
        options: [
          '必须乘 1000 化为 $E_a = 50000$ J·mol⁻¹ 后再除以 R = 8.314',
          '直接用 50.0 / 8.314',
          '放热反应要取 -50000'
        ],
        correctIndex: 0,
        translation: '$E_a = 50000$ J·mol⁻¹（活化能恒正）',
        explanation: 'R = 8.314 J·mol⁻¹·K⁻¹，所以 $E_a$ 必须化为焦耳！否则算出 ln(k₂/k₁) 几乎为 0。'
      },
      {
        id: 'c2',
        phrase: '27.0 °C（300.15 K）升高至 37.0 °C（310.15 K）',
        options: [
          '代入 (1/300.15 - 1/310.15) > 0，故 k₂ > k₁（升温必加速）',
          '可以直接代 1/27 - 1/37',
          '括号内写为 1/310.15 - 1/300.15'
        ],
        correctIndex: 0,
        translation: 'T₁ = 300.15 K，T₂ = 310.15 K，1/T₁ - 1/T₂ = 1.074×10⁻⁴ K⁻¹',
        explanation: '所有热力学温度必须用 K，且保持 k₂/k₁ 对应 1/T₁ - 1/T₂ 顺序不错号。'
      }
    ],
    formulaDecision: {
      prompt: '已知活化能 $E_a$ 与两个温度 T₁、T₂，求速率常数之比 k₂/k₁ 应选？',
      correctFormulaId: 'ch3-arrhenius',
      distractors: [
        {
          formulaId: 'ch3-vanthoff',
          whyWrong: '范特霍夫方程用于算平衡常数 K°（代 ΔH°），不是算速率常数 k！'
        },
        {
          formulaId: 'ch3-first-order',
          whyWrong: '未涉及恒温时间消耗过程。'
        }
      ],
      decisionSummary: '使用阿伦尼乌斯两点式 ln(k₂/k₁) = ($E_a/R$)(1/T₁ - 1/T₂)，先求自然对数再取 e 的指数。'
    },
    answerType: 'numeric',
    numericAnswer: 1.91,
    numericTolerance: 0.06,
    answerUnit: '倍 (k₂/k₁)',
    solutionSteps: [
      {
        title: '统一单位代入阿伦尼乌斯两点式',
        description: '$E_a = 50000$ J·mol⁻¹，R = 8.314 J·mol⁻¹·K⁻¹。',
        calculationLatex: '\\ln\\frac{k_2}{k_1} = \\frac{50000}{8.314}\\left(\\frac{1}{300.15} - \\frac{1}{310.15}\\right) = 6013.95 \\times 1.0742\\times 10^{-4} = 0.6460',
        formulaIds: ['ch3-arrhenius'],
        clueIds: ['c1', 'c2']
      },
      {
        title: '求加速倍数 k₂/k₁',
        description: '对 0.6460 取自然指数 $e^{0.6460}$，恰印证了经验规则“室温每升 10 °C 速率约翻 2~4 倍”。',
        calculationLatex: '\\frac{k_2}{k_1} = e^{0.6460} \\approx 1.91',
        formulaIds: ['ch3-arrhenius'],
        clueIds: ['c2']
      }
    ],
    examSummary: '$E_a$ 在 50 kJ 左右时室温升 10 °C 加速约 1.9~2.0 倍，若算出 1.0006 或 1000 倍，立刻自检是不是 kJ/J 漏了 1000！'
  },
  {
    id: 'prob-ch3-6',
    chapterId: 'ch3',
    sectionId: 'ch3-sec2',
    angleTag: '规则变换',
    title: '多重平衡组合与反应计量数翻倍/反向时的 $K^\\ominus$ 变换',
    domain: 'general',
    difficulty: '基础',
    stem: '某温度下已知两个反应的标准平衡常数：① A(g) + B(g) ⇌ C(g)，$K_1^\\ominus = 4.0$；② C(g) + D(g) ⇌ 2E(g)，$K_2^\\ominus = 9.0$。求同温度下反应 4E(g) ⇌ 2A(g) + 2B(g) + 2D(g) 的标准平衡常数 $K_3^\\ominus$。（科学计数法如 7.72e-4）',
    stemSegments: [
      { text: '已知 ① A + B ⇌ C（$K_1^\\ominus = 4.0$）；② C + D ⇌ 2E（$K_2^\\ominus = 9.0$）。求 ' },
      { text: '4E(g) ⇌ 2A(g) + 2B(g) + 2D(g)', clueId: 'c1' },
      { text: ' 的 $K_3^\\ominus$。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '4E(g) ⇌ 2A(g) + 2B(g) + 2D(g)',
        options: [
          '目标反应等于 -[2×(① + ②)]：先相加使 K = K₁·K₂ = 36，再乘 2 变成 36²，再反向取倒数 1/36²',
          '目标反应 K = -(2×(K₁ + K₂))',
          '系数乘 2 则 K 乘 2，反向取负号'
        ],
        correctIndex: 0,
        translation: '①+② 得 A+B+D ⇌ 2E (K = 4.0×9.0 = 36)；目标为逆反应且翻倍，故 $K_3^\\ominus = 1 / 36^2$',
        explanation: '平衡常数是乘积指数规律：反应相加→K 相乘；系数乘 n→K 取 n 次方；反应反向→K 取倒数！'
      }
    ],
    formulaDecision: {
      prompt: '组合多个化学平衡求新方程式平衡常数时，依据哪条规则？',
      correctFormulaId: 'ch3-k-std',
      distractors: [
        {
          formulaId: 'ch3-vanthoff',
          whyWrong: '温度未发生改变。'
        },
        {
          formulaId: 'ch3-dg-k',
          whyWrong: '直接用多重平衡法则即可一步算完，不必绕道 ΔG°。'
        }
      ],
      decisionSummary: '应用多重平衡规则：$K_3^\\ominus = (K_1^\\ominus \\cdot K_2^\\ominus)^{-2}$。'
    },
    answerType: 'numeric',
    numericAnswer: 7.72e-4,
    numericTolerance: 0.2e-4,
    answerUnit: '（无量纲）',
    solutionSteps: [
      {
        title: '由多重平衡规则组合计算 $K_3^\\ominus$',
        description: '① + ② 得到 A+B+D ⇌ 2E（K = K₁·K₂ = 36）；将其反向并整体乘以 2 即得目标方程式。',
        calculationLatex: 'K_3^\\ominus = \\left(\\frac{1}{K_1^\\ominus \\cdot K_2^\\ominus}\\right)^2 = \\frac{1}{(4.0\\times 9.0)^2} = \\frac{1}{1296} \\approx 7.72\\times 10^{-4}',
        formulaIds: ['ch3-k-std'],
        clueIds: ['c1']
      }
    ],
    examSummary: '对比记忆：ΔH°/ΔG° 随方程“加减乘除”；K° 随方程“乘除幂次倒数”（绝对不会出现负数！）！'
  },
  {
    id: 'prob-ch3-7',
    chapterId: 'ch3',
    sectionId: 'ch3-sec3',
    angleTag: '三段式计算',
    title: '气相反应三段式结合转化率求标准平衡常数 $K^\\ominus$',
    domain: 'engineering',
    difficulty: '进阶',
    stem: '在某恒温刚性密闭容器中充入 SO₂(g) 与 O₂(g)，使两者的初始分压均为 200 kPa，发生反应 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)。达到平衡时测得 SO₂ 的平衡转化率为 50.0%，求该温度下此反应的标准平衡常数 $K^\\ominus$（$p^\\ominus = 100$ kPa）。',
    stemSegments: [
      { text: '恒温刚性密闭容器中，SO₂ 与 O₂ ' },
      { text: '初始分压均为 200 kPa', clueId: 'c1' },
      { text: '，发生 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)。平衡时 ' },
      { text: 'SO₂ 的平衡转化率为 50.0%', clueId: 'c2' },
      { text: '，求 $K^\\ominus$（$p^\\ominus = 100$ kPa）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '初始分压均为 200 kPa',
        options: [
          '恒温恒容下气相分压正比于物质的量，可直接用分压列三段式',
          '总压不变，各分压始终不变',
          '必须知道容器体积 V 才能列三段式'
        ],
        correctIndex: 0,
        translation: '$p_{\\text{始}}(SO_2) = 200$ kPa，$p_{\\text{始}}(O_2) = 200$ kPa，$p_{\\text{始}}(SO_3) = 0$',
        explanation: '因为 pV = nRT，恒温恒容刚性容器中 $p_i$ 直接正比于 $n_i$，用分压三段式比先算 mol 更省事！'
      },
      {
        id: 'c2',
        phrase: 'SO₂ 的平衡转化率为 50.0%',
        options: [
          'Δp(SO₂) = 200×50% = 100 kPa；按 2:1:2 比例，Δp(O₂) = -50 kPa，Δp(SO₃) = +100 kPa',
          'O₂ 的变化量也是 100 kPa',
          '代入 $K^\\ominus$ 时不除以 $p^\\ominus = 100$ kPa'
        ],
        correctIndex: 0,
        translation: '平衡分压：p(SO₂)=100 kPa, p(O₂)=150 kPa, p(SO₃)=100 kPa',
        explanation: '非等计量比投料时，O₂ 的消耗分压是 SO₂ 的一半（50 kPa），故平衡 p(O₂) = 150 kPa！'
      }
    ],
    formulaDecision: {
      prompt: '由初始分压与某一反应物转化率求解平衡常数 $K^\\ominus$，应选？',
      correctFormulaId: 'ch3-conversion',
      distractors: [
        {
          formulaId: 'ch3-vanthoff',
          whyWrong: '全程恒温，不涉及不同温度间切换。'
        },
        {
          formulaId: 'ch3-dg-k',
          whyWrong: '题干未给热力学自由能，而是给分压组成计算 $K^\\ominus$。'
        }
      ],
      decisionSummary: '列“始-变-平”分压三段式求出平衡分压，再分别除以 $p^\\ominus = 100$ kPa 代入 $K^\\ominus$ 式。'
    },
    answerType: 'numeric',
    numericAnswer: 0.667,
    numericTolerance: 0.02,
    answerUnit: '（无量纲）',
    solutionSteps: [
      {
        title: '列分压三段式求各组分平衡分压',
        description: 'Δp(SO₂) = 200 × 50% = 100 kPa，按计量比 2:1:2 算得各平衡分压。',
        calculationLatex: 'p_{\\text{平}}(\\text{SO}_2)=100\\,\\text{kPa},\\; p_{\\text{平}}(\\text{O}_2)=150\\,\\text{kPa},\\; p_{\\text{平}}(\\text{SO}_3)=100\\,\\text{kPa}',
        formulaIds: ['ch3-conversion'],
        clueIds: ['c1', 'c2']
      },
      {
        title: '代入标准平衡常数表达式',
        description: '所有分压除以 $p^\\ominus = 100$ kPa 变成无量纲比值。',
        calculationLatex: 'K^\\ominus = \\frac{(100/100)^2}{(100/100)^2 \\cdot (150/100)} = \\frac{1}{1.5} \\approx 0.667',
        formulaIds: ['ch3-k-std'],
        clueIds: ['c2']
      }
    ],
    examSummary: '写完 $K^\\ominus$ 式后用“分压除以 100 kPa”检查一遍，避免出现带错指数的 0.00667！'
  },
  {
    id: 'prob-ch3-8',
    chapterId: 'ch3',
    sectionId: 'ch3-sec3',
    angleTag: '概念陷阱',
    title: '恒容 vs 恒压充入惰性气体对平衡移动的影响',
    domain: 'general',
    difficulty: '进阶',
    stem: '可逆反应 N₂O₄(g) ⇌ 2NO₂(g) 在某温度下已达化学平衡。若分别在“① 恒温恒容”和“② 恒温恒压”两种条件下向容器内充入适量惰性气体 N₂（N₂ 不参与反应），平衡分别如何移动？',
    stemSegments: [
      { text: 'N₂O₄(g) ⇌ 2NO₂(g) 已达平衡。分别在 ' },
      { text: '① 恒温恒容', clueId: 'c1' },
      { text: ' 和 ' },
      { text: '② 恒温恒压', clueId: 'c2' },
      { text: ' 条件下充入惰性气体 N₂，平衡如何移动？' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '① 恒温恒容',
        options: [
          '体积 V 不变、各反应气体物质的量不变，故各自浓度与分压均不变，J 仍等于 $K^\\ominus$，平衡不移动',
          '总压增大，相当于加压，平衡向左移动',
          '平衡向右移动'
        ],
        correctIndex: 0,
        translation: '恒容充惰气：p(N₂O₄) 与 p(NO₂) 都不变 ⟹ $J = K^\\ominus$ ⟹ 平衡不移动',
        explanation: '超级高频陷阱！虽然容器总压升高了，但反应商 J 只看各反应气体的“分压”，恒容时分压没变！'
      },
      {
        id: 'c2',
        phrase: '② 恒温恒压',
        options: [
          '为维持总压不变，容器必须膨胀（V 增大），各组分分压成比例下降（等效减压），$J < K^\\ominus$，平衡向右移动',
          '总压不变，所以平衡不移动',
          '平衡向左移动'
        ],
        correctIndex: 0,
        translation: '恒压充惰气：体积膨胀导致分压下降 ⟹ 等效减压，向气体分子数增多方向（正向）移动',
        explanation: '设体积增大为 k 倍，各分压降为 1/k，则 J = (p(NO₂)/k)² / (p(N₂O₄)/k) = $K^\\ominus / k < K^\\ominus$，因此正向移动！'
      }
    ],
    formulaDecision: {
      prompt: '用定量方式判断充入惰性气体后反应平衡移动方向，应直接比较？',
      correctFormulaId: 'ch3-conversion',
      distractors: [
        {
          formulaId: 'ch3-vanthoff',
          whyWrong: '题目是恒温过程，$K^\\ominus$ 完全不变，只看瞬间 J 与 $K^\\ominus$ 的大小关系。'
        },
        {
          formulaId: 'ch3-rate-law',
          whyWrong: '速率方程不能直接判断可逆反应净移动方向。'
        }
      ],
      decisionSummary: '判断充惰气移动铁律：不看总压，只看各反应气体的实际分压变没变，算出瞬时 J 与 $K^\\ominus$ 对比！'
    },
    answerType: 'choice',
    choices: [
      '① 不移动；② 向右（正向）移动',
      '① 向左移动；② 不移动',
      '① 不移动；② 向左移动',
      '① 向左移动；② 向右移动'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '用反应商 J 比较两态移动方向',
        description: '恒温下 $K^\\ominus$ 不变。恒容充惰气分压不变 $J=K^\\ominus$（不动）；恒压充惰气体积膨胀倍数为 k，使 $J = K^\\ominus/k < K^\\ominus$，故正向移动。',
        calculationLatex: '\\text{恒压充惰气：} J = \\frac{(p_{\\text{NO}_2}/k)^2}{p_{\\text{N}_2\\text{O}_4}/k} = \\frac{K^\\ominus}{k} < K^\\ominus \\implies \\Delta_r G_m < 0\\;(\\text{正向移动})',
        formulaIds: ['ch3-conversion', 'ch3-k-std'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '一句话速记：“恒容充惰气——分压不变不动；恒压充惰气——体积膨胀等效减压！”'
  }
];
