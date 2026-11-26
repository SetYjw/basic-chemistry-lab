import type { Chapter, Formula, Problem } from '../../types/chemistry';

export const CH1_FORMULAS: Formula[] = [
  {
    id: 'ch1-molality',
    chapterId: 'ch1',
    sectionId: 'ch1-sec1',
    code: '1.1',
    name: '质量摩尔浓度定义及与 c 的换算',
    shortName: '质量摩尔浓度 b',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'b_B = \\frac{n_B}{m_A} = \\frac{1000\\,c_B}{1000\\,\\rho - c_B M_B}',
    mapLatex: 'b_B = \\frac{n_B}{m_A}',
    summary: '单位质量溶剂中所含溶质 B 的物质的量；不随温度变化，是沸点升高、凝固点降低公式的唯一指定浓度。',
    conditions: [
      '分母必须是“纯溶剂质量 $m_A$（单位 kg）”，不是溶液总质量',
      '由 $c_B$ 换算 $b_B$ 时需已知溶液密度 ρ（单位 g·cm⁻³ 或 kg·L⁻¹）',
      '仅在极稀水溶液中（ρ ≈ 1.00 g·cm⁻³, $c_B$ 很小）才可近似认为 $b_B \\approx c_B$'
    ],
    invalidWhen: [
      '把质量浓度（g·L⁻¹）或质量分数直接代入 $\\Delta T_f = K_f$ b',
      '非水稀溶液或浓溶液直接用 b ≈ c（密度不为 1 时误差极大）'
    ],
    unitTraps: [
      '$m_A$ 必须用 kg（若题给 g，需除以 1000）',
      '换算式中的 ρ 单位为 g·mL⁻¹（数值上等于 kg·L⁻¹），$M_B$ 单位为 g·mol⁻¹'
    ],
    symbols: [
      { symbolLatex: 'b_B', meaning: '溶质 B 的质量摩尔浓度', unit: 'mol·kg⁻¹' },
      { symbolLatex: 'n_B', meaning: '溶质 B 的物质的量', unit: 'mol' },
      { symbolLatex: 'm_A', meaning: '纯溶剂 A 的质量', unit: 'kg', trapNote: '易错：不是溶液质量！' },
      { symbolLatex: 'c_B', meaning: '溶质 B 的物质的量浓度', unit: 'mol·L⁻¹' },
      { symbolLatex: '\\rho', meaning: '溶液密度', unit: 'g·cm⁻³ (或 kg·L⁻¹)' }
    ],
    derivation: [
      {
        title: '由质量摩尔浓度定义出发',
        explanation: '取 1 L 溶液，其总质量为 1000ρ（单位 g），溶质质量为 $c_B \\cdot M_B$（单位 g）。',
        latex: 'm_{\\text{溶液}} = 1000\\,\\rho\\;(\\text{g}),\\quad m_B = c_B M_B\\;(\\text{g})'
      },
      {
        title: '求得纯溶剂质量 $m_A$',
        explanation: '纯溶剂质量等于溶液总质量减去溶质质量，再除以 1000 化为 kg。',
        latex: 'm_A = \\frac{1000\\,\\rho - c_B M_B}{1000}\\;(\\text{kg})'
      },
      {
        title: '代入定义式得到换算公式',
        explanation: '1 L 溶液中溶质物质的量为 $c_B$，故得严格换算关系。',
        latex: 'b_B = \\frac{c_B}{(1000\\,\\rho - c_B M_B)/1000} = \\frac{1000\\,c_B}{1000\\,\\rho - c_B M_B}'
      }
    ],
    parentFormulaIds: [],
    examTips: '看到“沸点升高/凝固点降低”却只给了质量分数 w 或 $c_B$ 和 ρ，第一步必用此式求 $b_B$！'
  },
  {
    id: 'ch1-mole-fraction',
    chapterId: 'ch1',
    sectionId: 'ch1-sec1',
    code: '1.2',
    name: '摩尔分数与稀溶液近似关系',
    shortName: '摩尔分数 $x_B$',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'x_B = \\frac{n_B}{n_A + n_B} \\approx \\frac{n_B}{n_A} = b_B M_A\\;(\\text{当 } n_B \\ll n_A)',
    mapLatex: 'x_B \\approx b_B M_A',
    summary: '拉乌尔定律与依数性推导的桥梁：在极稀溶液中，溶质摩尔分数 $x_B$ 与质量摩尔浓度 $b_B$ 成正比。',
    conditions: [
      '精确定义适用于任意浓度混合物',
      '$x_B \\approx b_B M_A$ 仅适用于极稀溶液（$n_B \\ll n_A$，一般 b < 0.1 mol·kg⁻¹）'
    ],
    invalidWhen: [
      '中等浓度或浓溶液中仍忽略分母中的 $n_B$',
      '将溶剂摩尔质量 $M_A$ 错用为 kg·mol⁻¹ 以外的单位（此处 $M_A$ 应为 kg·mol⁻¹，如水为 0.01802 kg·mol⁻¹）'
    ],
    unitTraps: [
      '在 $x_B \\approx b_B M_A$ 中，$b_B$ 为 mol·kg⁻¹，故 $M_A$ 必须用 kg·mol⁻¹（水为 0.018 kg·mol⁻¹，不是 18！）'
    ],
    symbols: [
      { symbolLatex: 'x_B', meaning: '溶质 B 的摩尔分数', unit: '1（无量纲）' },
      { symbolLatex: 'n_A, n_B', meaning: '溶剂 A 与溶质 B 的物质的量', unit: 'mol' },
      { symbolLatex: 'M_A', meaning: '溶剂 A 的摩尔质量', unit: 'kg·mol⁻¹', trapNote: '配合 $b_B$ 时用 kg·mol⁻¹' }
    ],
    derivation: [
      {
        title: '从双组分摩尔分数出发',
        explanation: '稀溶液中溶质物质的量远小于溶剂，即 $n_B \\ll n_A$。',
        latex: 'x_B = \\frac{n_B}{n_A + n_B} \\approx \\frac{n_B}{n_A}'
      },
      {
        title: '引入质量摩尔浓度 $b_B$',
        explanation: '利用 $n_A = m_A / M_A$，并结合质量摩尔浓度定义 [[formula:ch1-molality]]。',
        latex: 'x_B \\approx \\frac{n_B}{m_A / M_A} = \\left(\\frac{n_B}{m_A}\\right) M_A = b_B M_A',
        refFormulaIds: ['ch1-molality']
      }
    ],
    parentFormulaIds: [],
    examTips: '拉乌尔定律题中若直接给溶质与溶剂质量，优先用严格式 $n_B$/($n_A+n_B$)，不要偷懒近似。'
  },
  {
    id: 'ch1-raoult',
    chapterId: 'ch1',
    sectionId: 'ch1-sec2',
    code: '1.3',
    name: '拉乌尔定律（蒸气压下降）',
    shortName: '拉乌尔定律 Δp',
    tier: 2,
    tierLabel: '核心定律',
    latex: 'p = p^* x_A,\\quad \\Delta p = p^* - p = p^* x_B',
    mapLatex: '\\Delta p = p^* x_B',
    summary: '难挥发非电解质稀溶液的蒸气压下降值正比于溶质的摩尔分数，与溶质本性无关。',
    conditions: [
      '溶质必须是“难挥发”物质（不贡献气相分压）',
      '理想溶液或足够稀的溶液',
      '非电解质（若为电解质，总粒子数需乘范特霍夫因子 i）'
    ],
    invalidWhen: [
      '溶质易挥发（如乙醇-水混合液，总压是两组分蒸气压之和）',
      '将溶剂摩尔分数 $x_A$ 错代入 $\\Delta p = p^* x_B$ 中（$x_A + x_B = 1$）'
    ],
    unitTraps: [
      'Δp 与 $p^*$ 保持单位一致即可（同为 kPa、Pa 或 mmHg）'
    ],
    symbols: [
      { symbolLatex: 'p', meaning: '溶液上方溶剂的饱和蒸气压', unit: 'kPa 或 Pa' },
      { symbolLatex: 'p^*', meaning: '同温度下纯溶剂的饱和蒸气压', unit: 'kPa 或 Pa' },
      { symbolLatex: '\\Delta p', meaning: '蒸气压下降值（$p^* - p > 0$）', unit: 'kPa 或 Pa' },
      { symbolLatex: 'x_A, x_B', meaning: '溶剂、溶质的摩尔分数', unit: '1' }
    ],
    derivation: [
      {
        title: '依数性本质：溶剂摩尔分数降低',
        explanation: '表面被难挥发溶质分子占据，单位时间逸出液面的溶剂分子数减少，故平衡蒸气压 $p = p^* x_A$。',
        latex: 'p = p^* x_A'
      },
      {
        title: '利用 $x_A + x_B = 1$ 求蒸气压下降',
        explanation: '两式相减并将 $1 - x_A$ 替换为溶质摩尔分数 [[formula:ch1-mole-fraction]]。',
        latex: '\\Delta p = p^* - p^* x_A = p^*(1 - x_A) = p^* x_B',
        refFormulaIds: ['ch1-mole-fraction']
      }
    ],
    parentFormulaIds: ['ch1-mole-fraction'],
    examTips: '看到“糖水/尿素水溶液蒸气压”必查溶质是否难挥发、是否为电解质；算 p 用 $x_A$，算 Δp 用 $x_B$！'
  },
  {
    id: 'ch1-boiling',
    chapterId: 'ch1',
    sectionId: 'ch1-sec2',
    code: '1.4',
    name: '稀溶液沸点升高公式',
    shortName: '沸点升高 ΔTb',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\Delta T_b = T_b - T_b^* = K_b\\, b_B',
    mapLatex: '\\Delta T_b = K_b\\,b_B',
    summary: '由于蒸气压下降，稀溶液需要加热到更高温度才能使蒸气压达到外压，沸点升高值正比于 $b_B$。',
    conditions: [
      '难挥发非电解质稀溶液（电解质需改用 $\\Delta T_b = i K_b b_B$）',
      '浓度必须使用质量摩尔浓度 $b_B$（mol·kg⁻¹）',
      '$K_b$ 仅取决于溶剂本性（水在 101.325 kPa 下 $K_b = 0.512$ K·kg·mol⁻¹）'
    ],
    invalidWhen: [
      '溶质易挥发（如酒精溶液沸点可能反而低于纯水）',
      '直接使用 $\\Delta T_b$ 当作溶液的最终沸点 $T_b$（忘记加上纯溶剂沸点 $T_b^*$）'
    ],
    unitTraps: [
      '温差 $\\Delta T_b$ 在数值上摄氏度（°C）与开尔文（K）相等，即 $\\Delta T_b = \\Delta t_b$',
      '计算最终沸点时注意 $T_b = T_b^* + \\Delta T_b$（升高用加号！）'
    ],
    symbols: [
      { symbolLatex: '\\Delta T_b', meaning: '沸点升高值（正值）', unit: 'K 或 °C' },
      { symbolLatex: 'T_b, T_b^*', meaning: '溶液沸点与纯溶剂沸点', unit: 'K 或 °C' },
      { symbolLatex: 'K_b', meaning: '溶剂的摩尔沸点升高常数', unit: 'K·kg·mol⁻¹' },
      { symbolLatex: 'b_B', meaning: '溶质的质量摩尔浓度', unit: 'mol·kg⁻¹' }
    ],
    derivation: [
      {
        title: '由拉乌尔定律与克拉佩龙-克劳修斯方程关联',
        explanation: '稀溶液蒸气压下降 $\\Delta p = p^* x_B$ [[formula:ch1-raoult]]，在正常沸点附近 Δp 较小，$\\Delta T_b$ 与 Δp 成正比。',
        latex: '\\Delta T_b \\propto \\Delta p = p^* x_B',
        refFormulaIds: ['ch1-raoult']
      },
      {
        title: '引入稀溶液摩尔分数近似',
        explanation: '将 $x_B \\approx b_B M_A$ [[formula:ch1-mole-fraction]] 代入并把溶剂常数合并为 $K_b$。',
        latex: '\\Delta T_b = \\left(\\frac{R(T_b^*)^2 M_A}{\\Delta_{\\text{vap}}H_m}\\right) b_B = K_b\\,b_B',
        refFormulaIds: ['ch1-mole-fraction', 'ch1-molality']
      }
    ],
    parentFormulaIds: ['ch1-molality', 'ch1-raoult'],
    examTips: '沸点升高与凝固点降低相比，$K_f$ 通常远大于 $K_b$（水：$K_f=1.86 > K_b=0.512$），故测摩尔质量常用凝固点降低法！'
  },
  {
    id: 'ch1-freezing',
    chapterId: 'ch1',
    sectionId: 'ch1-sec2',
    code: '1.5',
    name: '稀溶液凝固点降低公式（测摩尔质量）',
    shortName: '凝固点降低 ΔTf',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\Delta T_f = T_f^* - T_f = K_f\\, b_B \\implies M_B = \\frac{1000\\, K_f\\, m_B}{\\Delta T_f\\, m_A}',
    mapLatex: '\\Delta T_f = K_f\\,b_B',
    summary: '溶液凝固点低于纯溶剂凝固点；实验室和考题中测定高分子/未知物摩尔质量 $M_B$ 的最高频公式。',
    conditions: [
      '难挥发稀溶液，且凝固时只能析出纯溶剂固态晶体（不形成固溶体）',
      '非电解质（若为电解质须乘范特霍夫因子 i）',
      '水：$T_f^* = 0$ °C (273.15 K), $K_f = 1.86$ K·kg·mol⁻¹'
    ],
    invalidWhen: [
      '算溶液凝固点时忘记减号（正确为 $T_f = T_f^* - \\Delta T_f$，水溶液凝固点为负值）',
      '混用 $m_A$（g 与 kg）导致 $M_B$ 差 1000 倍'
    ],
    unitTraps: [
      '展开式 $M_B = 1000 K_f m_B$ / ($\\Delta T_f m_A$) 中，$m_B$ 和 $m_A$ 必须同为克（g），算出 $M_B$ 单位才是 g·mol⁻¹！'
    ],
    symbols: [
      { symbolLatex: '\\Delta T_f', meaning: '凝固点降低值（取正值 $T_f^* - T_f$）', unit: 'K 或 °C' },
      { symbolLatex: 'K_f', meaning: '溶剂的摩尔凝固点降低常数', unit: 'K·kg·mol⁻¹' },
      { symbolLatex: 'm_B, m_A', meaning: '溶质质量与纯溶剂质量', unit: 'g（展开式中）' },
      { symbolLatex: 'M_B', meaning: '溶质摩尔质量', unit: 'g·mol⁻¹' }
    ],
    derivation: [
      {
        title: '固-液两相蒸气压相等条件',
        explanation: '固体纯溶剂蒸气压曲线与溶液蒸气压曲线交点向左下方移动，依据 [[formula:ch1-raoult]] 与 [[formula:ch1-mole-fraction]] 可得比例常数 $K_f$。',
        latex: '\\Delta T_f = K_f\\, b_B',
        refFormulaIds: ['ch1-raoult', 'ch1-mole-fraction']
      },
      {
        title: '代入质量摩尔浓度求 $M_B$',
        explanation: '将 $b_B$ = ($m_B / M_B$) / ($m_A / 1000$)（[[formula:ch1-molality]]，其中 $m_A$, $m_B$ 取 g）代入。',
        latex: '\\Delta T_f = K_f \\cdot \\frac{1000\\,m_B}{M_B\\,m_A} \\implies M_B = \\frac{1000\\,K_f\\,m_B}{\\Delta T_f\\,m_A}',
        refFormulaIds: ['ch1-molality']
      }
    ],
    parentFormulaIds: ['ch1-molality', 'ch1-raoult'],
    examTips: '比较几杯同浓度溶液凝固点高低时：先算 i·b，i·b 越大则 $\\Delta T_f$ 越大，从而实际凝固点 $T_f$ 越低！'
  },
  {
    id: 'ch1-osmotic',
    chapterId: 'ch1',
    sectionId: 'ch1-sec3',
    code: '1.6',
    name: '范特霍夫渗透压公式（非电解质）',
    shortName: '渗透压 Π = cRT',
    tier: 2,
    tierLabel: '核心定律',
    latex: '\\Pi = c_B R T = \\frac{n_B}{V} R T',
    mapLatex: '\\Pi = c_B R T',
    summary: '稀溶液渗透压与溶质物质的量浓度 $c_B$ 及热力学温度 T 成正比，用于测定生物大分子摩尔质量与医学等渗计算。',
    conditions: [
      '稀溶液，半透膜仅允许溶剂分子通过而不允许溶质通过',
      '非电解质（若是电解质必须乘以范特霍夫因子 i）',
      '浓度采用物质的量浓度 $c_B$（mol·L⁻¹ 或 mol·m⁻³），而非质量摩尔浓度 b'
    ],
    invalidWhen: [
      '把摄氏温度 t(°C) 直接代入 T（必须加 273.15 转为 K）',
      'R = 8.314 J·mol⁻¹·K⁻¹ 时，c 用 mol·L⁻¹ 却期望 Π 单位是 Pa（此时 Π 单位为 kPa！）'
    ],
    unitTraps: [
      '黄金配对 1：c 用 mol·L⁻¹，R = 8.314 kPa·L·mol⁻¹·K⁻¹ → Π 单位是 kPa',
      '黄金配对 2：c 用 mol·m⁻³，R = 8.314 J·mol⁻¹·K⁻¹ → Π 单位是 Pa'
    ],
    symbols: [
      { symbolLatex: '\\Pi', meaning: '溶液渗透压', unit: 'kPa（当 c 为 mol·L⁻¹）' },
      { symbolLatex: 'c_B', meaning: '溶质物质的量浓度', unit: 'mol·L⁻¹', trapNote: '注意是 c 不是 b！' },
      { symbolLatex: 'R', meaning: '摩尔气体常数', unit: '8.314 kPa·L·mol⁻¹·K⁻¹' },
      { symbolLatex: 'T', meaning: '热力学温度', unit: 'K (t/°C + 273.15)' }
    ],
    derivation: [
      {
        title: '半透膜两侧溶剂化学势平衡',
        explanation: '溶液侧溶剂化学势低于纯溶剂，需施加额外静水压 Π 使两侧溶剂化学势相等，由热力学推导并取稀溶液极限。',
        latex: '\\Pi V_A^* \\approx -RT\\ln x_A \\approx RT x_B \\approx RT\\frac{n_B}{n_A}'
      },
      {
        title: '用溶液体积 V 近似代替溶剂体积',
        explanation: '稀溶液中 $n_A V_A^* \\approx V$（溶液体积），从而得到形式上与理想气体状态方程相似的范特霍夫公式。',
        latex: '\\Pi V = n_B R T \\implies \\Pi = c_B R T'
      }
    ],
    parentFormulaIds: [],
    examTips: '记死单位口诀：“c 用 mol/L，R 用 8.314，算出 Π 直接是 kPa”。测蛋白质分子量首选渗透压法，因为灵敏度极高！'
  },
  {
    id: 'ch1-electrolyte-i',
    chapterId: 'ch1',
    sectionId: 'ch1-sec3',
    code: '1.7',
    name: '电解质依数性修正与渗透浓度',
    shortName: '电解质修正 i & $c_{\\text{os}}$',
    tier: 4,
    tierLabel: '近似速算',
    latex: '\\Delta T_f = i K_f b_B,\\quad \\Pi = i c_B R T = c_{\\text{os}} R T,\\quad i = 1 + (\\nu - 1)\\alpha',
    mapLatex: '\\Pi = i c_B R T = c_{\\text{os}} R T',
    summary: '强/弱电解质在水中解离产生更多粒子，所有依数性公式均需乘以范特霍夫因子 i；医学上常用渗透浓度 $c_{\\text{os}}$ 判定等渗。',
    conditions: [
      '强电解质极稀溶液可近似取 i ≈ ν（如 NaCl: ν=2, CaCl₂: ν=3, Na₂SO₄: ν=3）',
      '中等浓度强电解质存在离子氛牵制，表观 i < ν（考试未另给 i 或 α 时按完全解离 i=ν 估算）',
      '医学等渗判定标准（人体血浆）：$c_{\\text{os}}$ 在 280～320 mmol·L⁻¹ (mOsm·L⁻¹) 之间为等渗溶液'
    ],
    invalidWhen: [
      '混合溶液算等渗时忘记把各溶质的 i·c 逐项相加（$c_{\\text{os}}$,总 = Σ $i_j c_j$）',
      '把百分比质量浓度（如 0.9% NaCl 或 5% 葡萄糖）直接当作 c，未除以摩尔质量 M'
    ],
    unitTraps: [
      '质量分数换算技巧：0.9% NaCl 近似密度 ρ ≈ 1.0 g·mL⁻¹，即 9 g·L⁻¹，除以 M(NaCl)=58.5 g·mol⁻¹ 得 c ≈ 0.154 mol·L⁻¹，$c_{\\text{os}} \\approx 2\\times 154 = 308$ mmol·L⁻¹（等渗！）',
      '临床常用 mOsm·L⁻¹ 数值上等于 mmol·L⁻¹（1 Osm = 1 mol 渗透活性粒子）'
    ],
    symbols: [
      { symbolLatex: 'i', meaning: '范特霍夫因子（校正因子）', unit: '1' },
      { symbolLatex: '\\nu', meaning: '1 mol 电解质完全解离产生的离子数', unit: '1' },
      { symbolLatex: '\\alpha', meaning: '弱电解质解离度', unit: '1（0~1）' },
      { symbolLatex: 'c_{\\text{os}}', meaning: '渗透浓度（医学常称毫渗透摩尔浓度）', unit: 'mol·L⁻¹ 或 mmol·L⁻¹' }
    ],
    derivation: [
      {
        title: '统计 1 mol 电解质解离后的总粒子数',
        explanation: '设解离度为 α，1 mol 电解质解离出 να mol 离子，剩余 (1 - α) mol 未解离分子。',
        latex: 'n_{\\text{总}} = (1 - \\alpha) + \\nu\\alpha = 1 + (\\nu - 1)\\alpha = i'
      },
      {
        title: '修正渗透压与凝固点降低公式',
        explanation: '依数性只取决于粒子总数，故分别对 [[formula:ch1-osmotic]] 与 [[formula:ch1-freezing]] 乘以因子 i。',
        latex: '\\Pi = i c_B R T = c_{\\text{os}} R T,\\quad \\Delta T_f = i K_f b_B',
        refFormulaIds: ['ch1-osmotic', 'ch1-freezing']
      }
    ],
    parentFormulaIds: ['ch1-freezing', 'ch1-osmotic'],
    examTips: '临床医学考题高频：0.9% NaCl（308 mOsm/L）与 50 g·L⁻¹ (5%) 葡萄糖（278~280 mOsm/L）是经典等渗标准参考值！'
  }
];

export const CH1_CHAPTER: Chapter = {
  id: 'ch1',
  number: 1,
  title: '第 1 章 稀溶液的依数性',
  shortTitle: '稀溶液依数性',
  subtitle: '拉乌尔定律、ΔTb / ΔTf、渗透压与医学等渗判定',
  examWeight: '高频必考（选择 + 1 道大计算，约 12~15 分）',
  overview:
    '本章一切公式围绕同一物理本质展开：难挥发溶质降低了溶剂的摩尔分数（化学势）。考试失分集中于两处：① 混淆质量摩尔浓度 b 与物质的量浓度 c；② 漏乘电解质范特霍夫因子 i 或单位弄错 1000 倍。',
  coreIdea: '依数性只认“单位体积/质量溶剂中溶质粒子的总数目”，不认溶质种类。',
  sections: [
    {
      id: 'ch1-sec1',
      title: '1.1 溶液浓度的核心表示与换算',
      subtitle: '分清 b 与 c 是依数性不丢分的第一关',
      keyPoints: [
        '质量摩尔浓度 $b_B$ 的分母是“纯溶剂质量（kg）”，与温度无关；物质的量浓度 $c_B$ 的分母是“溶液体积（L）”，随温度微变。',
        '只有在极稀水溶液中（ρ ≈ 1.00 g·mL⁻¹）才有 $b_B \\approx c_B$；非水溶剂（如苯、乙酸）或浓溶液必须严格换算。'
      ],
      formulaIds: ['ch1-molality', 'ch1-mole-fraction'],
      examples: []
    },
    {
      id: 'ch1-sec2',
      title: '1.2 蒸气压下降、沸点升高与凝固点降低',
      subtitle: '拉乌尔定律及测未知物摩尔质量的经典套路',
      keyPoints: [
        '难挥发非电解质稀溶液中：$\\Delta p = p^* x_B$，$\\Delta T_b = K_b b_B$，$\\Delta T_f = K_f b_B$。',
        '求溶液“凝固点”用 $T_f = T_f^* - \\Delta T_f$，求“沸点”用 $T_b = T_b^* + \\Delta T_b$。',
        '同浓度的多种溶液比较沸点/凝固点大小时，先排 i·b 的大小：i·b 越大，Δp 越大，沸点越高，凝固点越低。'
      ],
      formulaIds: ['ch1-raoult', 'ch1-boiling', 'ch1-freezing'],
      examples: [
        {
          id: 'ch1-ex1',
          title: '例题 1.1：凝固点降低法测定未知非电解质摩尔质量',
          domain: 'engineering',
          stem: '将 1.50 g 某未知难挥发非电解质溶于 50.0 g 苯中，测得该溶液的凝固点为 4.25 °C。已知纯苯的凝固点为 5.50 °C，苯的 $K_f = 5.12$ K·kg·mol⁻¹，求该溶质的摩尔质量。',
          clues: [
            { id: 'c1', phrase: '未知难挥发非电解质', translation: '校正因子 i = 1，直接用非电解质依数性公式' },
            { id: 'c2', phrase: '1.50 g … 溶于 50.0 g 苯中', translation: '$m_B = 1.50$ g，纯溶剂 $m_A = 50.0$ g = 0.0500 kg' },
            { id: 'c3', phrase: '溶液凝固点为 4.25 °C … 纯苯 5.50 °C', translation: '$\\Delta T_f = T_f^* - T_f = 5.50 - 4.25 = 1.25$ K' }
          ],
          steps: [
            {
              title: '计算凝固点降低值 $\\Delta T_f$',
              description: '注意凝固点降低值定义为正值，即纯溶剂凝固点减去溶液凝固点。',
              calculationLatex: '\\Delta T_f = T_f^* - T_f = 5.50\\,^\\circ\\text{C} - 4.25\\,^\\circ\\text{C} = 1.25\\,\\text{K}',
              formulaIds: ['ch1-freezing'],
              clueIds: ['c3']
            },
            {
              title: '求溶液的质量摩尔浓度 $b_B$',
              description: '因溶质为非电解质且为稀溶液，由凝固点降低公式反解 $b_B$。',
              calculationLatex: 'b_B = \\frac{\\Delta T_f}{K_f} = \\frac{1.25}{5.12} = 0.2441\\,\\text{mol}\\cdot\\text{kg}^{-1}',
              formulaIds: ['ch1-freezing'],
              clueIds: ['c1', 'c3']
            },
            {
              title: '利用质量摩尔浓度定义求摩尔质量 $M_B$',
              description: '必须将苯的质量 50.0 g 化为 0.0500 kg 代入，求得溶质物质的量再求 $M_B$。',
              calculationLatex: 'n_B = b_B \\cdot m_A = 0.2441 \\times 0.0500 = 0.01221\\,\\text{mol} \\implies M_B = \\frac{1.50}{0.01221} \\approx 123\\,\\text{g}\\cdot\\text{mol}^{-1}',
              formulaIds: ['ch1-molality', 'ch1-freezing'],
              clueIds: ['c2']
            }
          ],
          finalAnswer: '该溶质的摩尔质量约为 123 g·mol⁻¹'
        }
      ]
    },
    {
      id: 'ch1-sec3',
      title: '1.3 渗透压、电解质校正与医学等渗判定',
      subtitle: '单位配对 Π(kPa)=c(mol/L)×8.314×T(K) 与渗透浓度计算',
      keyPoints: [
        '渗透压公式用物质的量浓度 c（而不是 b），T 必须化为热力学温度 K。',
        '医疗输液等渗标准：血浆正常渗透浓度约 280～320 mmol·L⁻¹ (mOsm·L⁻¹)；低渗使红细胞吸水胀破，高渗使红细胞失水皱缩。'
      ],
      formulaIds: ['ch1-osmotic', 'ch1-electrolyte-i'],
      examples: [
        {
          id: 'ch1-ex2',
          title: '例题 1.2：混合输液的渗透浓度计算与等渗判定（医学高频）',
          domain: 'medical',
          stem: '某临床复方输液含质量浓度为 4.5 g·L⁻¹ 的 NaCl（M = 58.5 g·mol⁻¹）和 25.0 g·L⁻¹ 的无水葡萄糖（C₆H₁₂O₆，M = 180 g·mol⁻¹）。已知 37 °C 人体血浆渗透浓度范围为 280～320 mOsm·L⁻¹，判断该输液是否为等渗溶液并求 37 °C 时的渗透压。',
          clues: [
            { id: 'm1', phrase: 'NaCl（4.5 g·L⁻¹）', translation: '强电解质 ν = 2 (i ≈ 2)，先化为 mol·L⁻¹ 再乘 2' },
            { id: 'm2', phrase: '无水葡萄糖（25.0 g·L⁻¹）', translation: '非电解质 i = 1，$c_{\\text{os}} = c$' },
            { id: 'm3', phrase: '37 °C', translation: 'T = 37 + 273.15 = 310.15 K' }
          ],
          steps: [
            {
              title: '分别计算各组分的渗透浓度 $c_{\\text{os}}$',
              description: 'NaCl 按完全解离（i ≈ 2）计算，葡萄糖为非电解质（i = 1），总渗透浓度为两者之和。',
              calculationLatex: 'c_{\\text{os}}(\\text{NaCl}) = 2 \\times \\frac{4.5}{58.5} = 0.1538\\,\\text{mol}\\cdot\\text{L}^{-1} = 153.8\\,\\text{mOsm}\\cdot\\text{L}^{-1}',
              formulaIds: ['ch1-electrolyte-i'],
              clueIds: ['m1']
            },
            {
              title: '累加葡萄糖贡献并判定等渗性',
              description: '计算葡萄糖的 mmol·L⁻¹ 后相加，与 280～320 mOsm·L⁻¹ 比较。',
              calculationLatex: 'c_{\\text{os}}(\\text{Glu}) = \\frac{25.0}{180} = 0.1389\\,\\text{mol}\\cdot\\text{L}^{-1} = 138.9\\,\\text{mOsm}\\cdot\\text{L}^{-1} \\implies c_{\\text{os,总}} = 292.7\\,\\text{mOsm}\\cdot\\text{L}^{-1}',
              formulaIds: ['ch1-electrolyte-i'],
              clueIds: ['m2']
            },
            {
              title: '计算 37 °C 下的总渗透压 Π',
              description: '将 $c_{\\text{os}}$,总 = 0.2927 mol·L⁻¹ 和 T = 310.15 K 代入范特霍夫公式，R 取 8.314 kPa·L·mol⁻¹·K⁻¹。',
              calculationLatex: '\\Pi = c_{\\text{os,总}} R T = 0.2927 \\times 8.314 \\times 310.15 \\approx 754.7\\,\\text{kPa}',
              formulaIds: ['ch1-osmotic', 'ch1-electrolyte-i'],
              clueIds: ['m3']
            }
          ],
          finalAnswer: '总渗透浓度为 292.7 mOsm·L⁻¹，属于等渗溶液；37 °C 时渗透压约为 755 kPa'
        }
      ]
    }
  ]
};

export const CH1_PROBLEMS: Problem[] = [
  {
    id: 'prob-ch1-1',
    chapterId: 'ch1',
    sectionId: 'ch1-sec2',
    angleTag: '对比排序',
    title: '凝固点高低排序与电解质效应',
    domain: 'general',
    difficulty: '基础',
    stem: '相同温度下，下列四杯稀水溶液的质量摩尔浓度均为 0.010 mol·kg⁻¹，其中凝固点最低的是哪一杯？① 葡萄糖 ② NaCl ③ CaCl₂ ④ HAc（醋酸）',
    stemSegments: [
      { text: '相同温度下，下列四杯稀水溶液的' },
      { text: '质量摩尔浓度均为 0.010 mol·kg⁻¹', clueId: 'c1' },
      { text: '，其中' },
      { text: '凝固点最低', clueId: 'c2' },
      { text: '的是哪一杯？① 葡萄糖 ② NaCl ③ CaCl₂ ④ HAc（醋酸）' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '质量摩尔浓度均为 0.010 mol·kg⁻¹',
        options: [
          '各溶液 b 相同，只需比较范特霍夫因子 i 大小',
          '各溶液浓度相同，所以凝固点完全相同',
          '质量摩尔浓度等于体积摩尔浓度，直接比密度'
        ],
        correctIndex: 0,
        translation: '$b_B$ 相等，依数性变化量正比于 $i\\cdot b_B$，故只需比较粒子总数因子 i',
        explanation: '四者名义浓度 b 相同，但电解质解离产生的实际微粒倍数 i 不同：葡萄糖 i=1，HAc 部分解离 1<i<2，NaCl i≈2，CaCl₂ i≈3。'
      },
      {
        id: 'c2',
        phrase: '凝固点最低',
        options: [
          '即 $\\Delta T_f$ 最大，需要 $i\\cdot b_B$ 最大',
          '即 $\\Delta T_f$ 最小，需要 $i\\cdot b_B$ 最小',
          '即溶液沸点最低，需要 $\\Delta T_b$ 最小'
        ],
        correctIndex: 0,
        translation: '由 $T_f = T_f^* - \\Delta T_f$ 可知，$T_f$ 最低 ⟺ $\\Delta T_f$ 最大 ⟺ $i\\cdot b_B$ 最大',
        explanation: '容易把“凝固点最低”误以为“$\\Delta T_f$ 最小”，实际上纯水凝固点为 0 °C，下降越多，实际温度越负（越低）。'
      }
    ],
    formulaDecision: {
      prompt: '比较含强/弱电解质稀溶液的凝固点时，应选用哪条公式？',
      correctFormulaId: 'ch1-electrolyte-i',
      distractors: [
        {
          formulaId: 'ch1-freezing',
          whyWrong: '基础式 $\\Delta T_f = K_f b_B$ 仅适用于非电解质，无法区分 NaCl、CaCl₂ 与 HAc 的解离差异。'
        },
        {
          formulaId: 'ch1-osmotic',
          whyWrong: '题目问的是凝固点高低而非渗透压。'
        }
      ],
      decisionSummary: '含电解质时必须使用带范特霍夫因子 i 的修正公式 $\\Delta T_f = i K_f b_B$。'
    },
    answerType: 'choice',
    choices: ['① 葡萄糖', '② NaCl', '③ CaCl₂', '④ HAc（醋酸）'],
    correctChoiceIndex: 2,
    solutionSteps: [
      {
        title: '确定各溶质的范特霍夫因子 i',
        description: '葡萄糖为非电解质（i=1）；HAc 为弱电解质（1<i<2）；NaCl 为 1-1 型强电解质（i≈2）；CaCl₂ 解离为 Ca²⁺ + 2Cl⁻（i≈3）。',
        calculationLatex: 'i(\\text{CaCl}_2) \\approx 3 > i(\\text{NaCl}) \\approx 2 > i(\\text{HAc}) > i(\\text{Glu}) = 1',
        formulaIds: ['ch1-electrolyte-i'],
        clueIds: ['c1']
      },
      {
        title: '由 $\\Delta T_f$ 比较实际凝固点 $T_f$',
        description: '因为 b 相等且均为稀溶液，i 越大则 $\\Delta T_f = i K_f$ b 越大，从而 $T_f = 0 - \\Delta T_f$ 越低。',
        calculationLatex: 'T_f(\\text{CaCl}_2) \\approx -3\\times 1.86\\times 0.010 = -0.0558\\,^\\circ\\text{C}\\;(\\text{最低})',
        formulaIds: ['ch1-freezing', 'ch1-electrolyte-i'],
        clueIds: ['c2']
      }
    ],
    examSummary: '电解质依数性排序口诀：沸点升高看“最正（i·b 最大）”，凝固点最低也看“i·b 最大”，但数值最负！'
  },
  {
    id: 'prob-ch1-2',
    chapterId: 'ch1',
    sectionId: 'ch1-sec3',
    angleTag: '临床换算',
    title: '医用甘露醇注射液渗透压与等渗倍率计算',
    domain: 'medical',
    difficulty: '进阶',
    stem: '临床用于降低颅内压的 20% 甘露醇注射液（密度 ρ ≈ 1.07 g·mL⁻¹，即 100 mL 溶液含甘露醇 20.0 g，甘露醇为非电解质，M = 182 g·mol⁻¹）。求该溶液在 37 °C 时的渗透压（kPa）。（提示：本题给定的是质量分数 20% 与密度，注意体积换算！）',
    stemSegments: [
      { text: '临床用于降低颅内压的' },
      { text: '20% 甘露醇注射液（密度 ρ ≈ 1.07 g·mL⁻¹）', clueId: 'c1' },
      { text: '，甘露醇为' },
      { text: '非电解质（M = 182 g·mol⁻¹）', clueId: 'c2' },
      { text: '。求该溶液在 ' },
      { text: '37 °C', clueId: 'c3' },
      { text: ' 时的渗透压（kPa）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '20% 甘露醇注射液（密度 ρ ≈ 1.07 g·mL⁻¹）',
        options: [
          '由 1000 mL 溶液质量 1070 g 乘 20% 得溶质质量 214 g·L⁻¹，再除以 M 求 c',
          '直接用 200 g·L⁻¹ 除以 M 求 c，忽略密度 ρ',
          '质量分数 20% 就是 c = 0.20 mol·L⁻¹'
        ],
        correctIndex: 0,
        translation: 'c = (1000 × ρ × w) / M = (1000 × 1.07 × 0.20) / 182 = 1.176 mol·L⁻¹',
        explanation: '高浓度注射液密度显著大于 1，质量分数 w%（w/w）必须乘以 1000ρ 才能转为每升溶液含溶质克数！'
      },
      {
        id: 'c2',
        phrase: '非电解质（M = 182 g·mol⁻¹）',
        options: [
          'i = 1，直接用 Π = cRT',
          'i = 2，需要乘 2',
          '须使用凝固点常数 $K_f$ 计算'
        ],
        correctIndex: 0,
        translation: '甘露醇不解离，i = 1',
        explanation: '多元醇类（甘露醇、葡萄糖）在水中以分子形式存在，属于非电解质。'
      },
      {
        id: 'c3',
        phrase: '37 °C',
        options: [
          '转化为热力学温度 T = 37 + 273.15 = 310.15 K',
          '直接将 37 代入 T',
          '转化为 T = 298.15 K'
        ],
        correctIndex: 0,
        translation: 'T = 310.15 K',
        explanation: '渗透压公式 Π = cRT 中的 T 必须是热力学温度 K。'
      }
    ],
    formulaDecision: {
      prompt: '已知溶质物质的量浓度 c（mol·L⁻¹）与温度 T，求渗透压 Π 应选哪个公式？',
      correctFormulaId: 'ch1-osmotic',
      distractors: [
        {
          formulaId: 'ch1-molality',
          whyWrong: 'ch1-molality 仅求质量摩尔浓度 b，不是直接求渗透压的定律；且渗透压公式需要 c 而非 b。'
        },
        {
          formulaId: 'ch1-raoult',
          whyWrong: '拉乌尔定律求的是蒸气压下降，题干未给出纯水蒸气压，要求的是渗透压。'
        }
      ],
      decisionSummary: '非电解质渗透压直接使用 Π = cRT，且 c 取 mol·L⁻¹、R = 8.314 时输出单位恰好为 kPa。'
    },
    answerType: 'numeric',
    numericAnswer: 3032,
    numericTolerance: 35,
    answerUnit: 'kPa',
    solutionSteps: [
      {
        title: '将质量分数 w 换算为物质的量浓度 c',
        description: '取 1 L 溶液，总质量为 1000 × 1.07 = 1070 g，含甘露醇 1070 × 20% = 214 g。',
        calculationLatex: 'c = \\frac{1000\\,\\rho\\,w}{M} = \\frac{1000 \\times 1.07 \\times 0.20}{182} = 1.1758\\,\\text{mol}\\cdot\\text{L}^{-1}',
        formulaIds: ['ch1-osmotic'],
        clueIds: ['c1', 'c2']
      },
      {
        title: '代入范特霍夫渗透压公式计算 Π',
        description: '取 T = 37 + 273.15 = 310.15 K，R = 8.314 kPa·L·mol⁻¹·K⁻¹。',
        calculationLatex: '\\Pi = c R T = 1.1758 \\times 8.314 \\times 310.15 \\approx 3032\\,\\text{kPa}',
        formulaIds: ['ch1-osmotic'],
        clueIds: ['c2', 'c3']
      }
    ],
    examSummary: '20% 甘露醇渗透浓度约 1176 mOsm·L⁻¹（接近血浆 4 倍高渗），临床正因如此才能将组织水分抽回血管以降低颅内压！'
  },
  {
    id: 'prob-ch1-3',
    chapterId: 'ch1',
    sectionId: 'ch1-sec2',
    angleTag: '概念陷阱',
    title: '非稀溶液体积浓度与蒸气压计算陷阱',
    domain: 'engineering',
    difficulty: '进阶',
    stem: '在 25 °C 时，将 34.2 g 蔗糖（C₁₂H₂₂O₁₁，M = 342 g·mol⁻¹）溶于 180 g 水中（$M(\\text{H}_2\\text{O}) = 18.0\\;\\text{g}\\cdot\\text{mol}^{-1}$）。已知 25 °C 时纯水的饱和蒸气压 $p^* = 3.17$ kPa，求该蔗糖溶液的饱和蒸气压 p（kPa）。',
    stemSegments: [
      { text: '在 25 °C 时，将 ' },
      { text: '34.2 g 蔗糖（M = 342 g·mol⁻¹）溶于 180 g 水中', clueId: 'c1' },
      { text: '。已知 25 °C 时纯水的饱和蒸气压 ' },
      { text: '$p^* = 3.17$ kPa', clueId: 'c2' },
      { text: '，求该蔗糖溶液的' },
      { text: '饱和蒸气压 p', clueId: 'c3' },
      { text: '（kPa）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '34.2 g 蔗糖（M = 342 g·mol⁻¹）溶于 180 g 水中',
        options: [
          '$n_B = 0.100$ mol，$n_A = 10.0$ mol，故溶剂摩尔分数 $x_A = 10.0$ / (10.0 + 0.100)',
          '溶质摩尔分数 $x_B = 34.2$ / (34.2 + 180)',
          '直接认为 $n_A = 180$ mol'
        ],
        correctIndex: 0,
        translation: '$n_B = 0.100$ mol，$n_A = 10.0$ mol，$x_A = 10.0/10.1 = 0.9901$',
        explanation: '摩尔分数必须用物质的量（mol）之比，绝不能用质量比；已知精准质量时应保留分母 $n_A + n_B$。'
      },
      {
        id: 'c2',
        phrase: '$p^* = 3.17$ kPa',
        options: [
          '纯溶剂水的饱和蒸气压 $p^*$',
          '溶液的蒸气压下降值 Δp',
          '标准大气压 $p^\\ominus$'
        ],
        correctIndex: 0,
        translation: '$p^* = 3.17$ kPa',
        explanation: '$p^*$ 表示同温度下纯溶剂饱和蒸气压。'
      },
      {
        id: 'c3',
        phrase: '饱和蒸气压 p',
        options: [
          '求的是溶液蒸气压 $p = p^* x_A$，而不是 $\\Delta p = p^* x_B$',
          '直接用 $\\Delta p = p^* x_B$ 作答即可',
          '用沸点升高常数 $K_b$ 计算'
        ],
        correctIndex: 0,
        translation: '目标量是 $p = p^* x_A$（不是 Δp）',
        explanation: '审题高频大坑：题目问“溶液的蒸气压 p”时算出来应略小于 3.17 kPa；问“蒸气压下降 Δp”才是约 0.0314 kPa！'
      }
    ],
    formulaDecision: {
      prompt: '求解难挥发非电解质溶液的饱和蒸气压，应选哪个公式？',
      correctFormulaId: 'ch1-raoult',
      distractors: [
        {
          formulaId: 'ch1-boiling',
          whyWrong: '题干未涉及温度变化和 $K_b$，求的是蒸气压。'
        },
        {
          formulaId: 'ch1-molality',
          whyWrong: '拉乌尔定律直接使用摩尔分数 $x_A$，不必先换算 $b_B$。'
        }
      ],
      decisionSummary: '直接由物质的量求出溶剂摩尔分数 $x_A$，代入拉乌尔定律 $p = p^* x_A$。'
    },
    answerType: 'numeric',
    numericAnswer: 3.14,
    numericTolerance: 0.02,
    answerUnit: 'kPa',
    solutionSteps: [
      {
        title: '计算溶质与溶剂的物质的量及 $x_A$',
        description: '分别除以各自摩尔质量得到物质的量，计算溶剂水的摩尔分数 $x_A$。',
        calculationLatex: 'n_B = \\frac{34.2}{342} = 0.100\\,\\text{mol},\\quad n_A = \\frac{180}{18.0} = 10.0\\,\\text{mol} \\implies x_A = \\frac{10.0}{10.0 + 0.100} = 0.9901',
        formulaIds: ['ch1-mole-fraction'],
        clueIds: ['c1']
      },
      {
        title: '代入拉乌尔定律求溶液蒸气压 p',
        description: '注意题目要求的是溶液饱和蒸气压 p，使用 $p = p^* x_A$。',
        calculationLatex: 'p = p^* x_A = 3.17 \\times 0.9901 \\approx 3.14\\,\\text{kPa}',
        formulaIds: ['ch1-raoult'],
        clueIds: ['c2', 'c3']
      }
    ],
    examSummary: '做拉乌尔定律题末尾必检查一步：问的是“溶液蒸气压 p”还是“蒸气压下降 Δp”？'
  },
  {
    id: 'prob-ch1-4',
    chapterId: 'ch1',
    sectionId: 'ch1-sec1',
    angleTag: '正向换算',
    title: '由物质的量浓度 c 与密度 ρ 严格换算质量摩尔浓度 b',
    domain: 'engineering',
    difficulty: '基础',
    stem: '某葡萄糖（C₆H₁₂O₆，M = 180.0 g·mol⁻¹）水溶液的物质的量浓度为 c = 0.578 mol·L⁻¹，测得其密度 ρ = 1.040 g·cm⁻³。计算该溶液的质量摩尔浓度 b（mol·kg⁻¹）。',
    stemSegments: [
      { text: '某葡萄糖（M = 180.0 g·mol⁻¹）水溶液的' },
      { text: '物质的量浓度 c = 0.578 mol·L⁻¹', clueId: 'c1' },
      { text: '，测得其' },
      { text: '密度 ρ = 1.040 g·cm⁻³', clueId: 'c2' },
      { text: '。计算该溶液的质量摩尔浓度 b（mol·kg⁻¹）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '物质的量浓度 c = 0.578 mol·L⁻¹',
        options: [
          '取 1 L 溶液含溶质 0.578 mol，溶质质量为 0.578 × 180.0 = 104.04 g',
          '因为是水溶液，直接近似认为 b = c = 0.578 mol·kg⁻¹',
          '1 L 溶液纯水质量就是 1000 g'
        ],
        correctIndex: 0,
        translation: '$n_B = 0.578$ mol，$m_B = 104.04$ g，不能简单用 b ≈ c 近似',
        explanation: '题目给了精确密度 1.040 g·cm⁻³ 且溶质质量占比超过 10%，若偷懒取 b ≈ c 会产生近 7% 的误差！'
      },
      {
        id: 'c2',
        phrase: '密度 ρ = 1.040 g·cm⁻³',
        options: [
          '1 L 溶液总质量为 1040 g，纯溶剂水质量 $m_A$ = (1040 - 104.04) / 1000 = 0.9360 kg',
          '直接用 0.578 / 1.040 求 b',
          '纯水质量等于 1040 g'
        ],
        correctIndex: 0,
        translation: '$m_A$ = (1000$\\rho - c_B M_B$)/1000 = 0.9360 kg',
        explanation: '核心是扣除溶质自身质量后，再把克化为千克作分母！'
      }
    ],
    formulaDecision: {
      prompt: '已知 $c_B$、ρ 和溶质摩尔质量 $M_B$，严格求 $b_B$ 应选？',
      correctFormulaId: 'ch1-molality',
      distractors: [
        {
          formulaId: 'ch1-mole-fraction',
          whyWrong: '摩尔分数近似式是从 $b_B$ 推 $x_B$，不能直接由 $c_B$ 和 ρ 求出 $b_B$。'
        },
        {
          formulaId: 'ch1-osmotic',
          whyWrong: '渗透压公式使用的是 $c_B$，不涉及质量摩尔浓度换算。'
        }
      ],
      decisionSummary: '代入严格换算公式 $b_B = 1000 c_B$ / ($1000 \\rho - c_B M_B$)。'
    },
    answerType: 'numeric',
    numericAnswer: 0.618,
    numericTolerance: 0.015,
    answerUnit: 'mol·kg⁻¹',
    solutionSteps: [
      {
        title: '代入质量摩尔浓度严格换算公式',
        description: '取 1 L 溶液，总质量 1040 g，扣除溶质 0.578 × 180.0 = 104.04 g 得纯水 935.96 g (0.9360 kg)。',
        calculationLatex: 'b_B = \\frac{1000\\times 0.578}{1000\\times 1.040 - 0.578\\times 180.0} = \\frac{578}{935.96} \\approx 0.618\\,\\text{mol}\\cdot\\text{kg}^{-1}',
        formulaIds: ['ch1-molality'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '只要题干给了溶液密度 ρ，就在暗示你“不能近似 b ≈ c”，必须用 1000ρ - c·M 扣掉溶质质量！'
  },
  {
    id: 'prob-ch1-5',
    chapterId: 'ch1',
    sectionId: 'ch1-sec1',
    angleTag: '概念辨析',
    title: '极稀溶液 $x_B \\approx b_B M_A$ 的溶剂单位陷阱',
    domain: 'general',
    difficulty: '基础',
    stem: '已知某极稀尿素水溶液的质量摩尔浓度为 $b_B = 0.200$ mol·kg⁻¹，水的摩尔质量按 18.02 g·mol⁻¹ 计。利用稀溶液近似关系估算该溶液中尿素的摩尔分数 $x_B$。',
    stemSegments: [
      { text: '已知某极稀尿素水溶液的' },
      { text: '$b_B = 0.200$ mol·kg⁻¹', clueId: 'c1' },
      { text: '，' },
      { text: '水的摩尔质量按 18.02 g·mol⁻¹ 计', clueId: 'c2' },
      { text: '。利用稀溶液近似关系估算该溶液中尿素的摩尔分数 $x_B$。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '$b_B = 0.200$ mol·kg⁻¹',
        options: [
          '表示 1 kg 纯水中含 0.200 mol 尿素，属于极稀溶液（$n_B \\ll n_A$）',
          '表示 1 L 溶液中含 0.200 mol 尿素',
          '需要知道尿素摩尔质量 60 g·mol⁻¹ 才能算 $x_B$'
        ],
        correctIndex: 0,
        translation: '1 kg 水中含 0.200 mol 溶质，只需再求 1 kg 水的物质的量即可',
        explanation: '既然已知 $b_B$，无需尿素自身摩尔质量也能立刻求摩尔分数！'
      },
      {
        id: 'c2',
        phrase: '水的摩尔质量按 18.02 g·mol⁻¹ 计',
        options: [
          '代入 $x_B \\approx b_B M_A$ 时，$M_A$ 必须化为 0.01802 kg·mol⁻¹（不是 18.02！）',
          '直接用 0.200 × 18.02 = 3.60',
          '直接用 0.200 / 18.02 = 0.0111'
        ],
        correctIndex: 0,
        translation: '$M_A = 0.01802$ kg·mol⁻¹，故 $x_B \\approx 0.200 \\times 0.01802 = 0.00360$',
        explanation: '如果错把 18.02 代进去会算出摩尔分数大于 1（3.60），一眼就能看出单位错了 1000 倍！'
      }
    ],
    formulaDecision: {
      prompt: '已知极稀溶液的质量摩尔浓度 $b_B$，快速估算溶质摩尔分数 $x_B$ 应选？',
      correctFormulaId: 'ch1-mole-fraction',
      distractors: [
        {
          formulaId: 'ch1-molality',
          whyWrong: 'ch1-molality 用于 c 与 b 换算，不输出摩尔分数 $x_B$。'
        },
        {
          formulaId: 'ch1-raoult',
          whyWrong: '未涉及蒸气压变化，只是浓度表示互转。'
        }
      ],
      decisionSummary: '使用稀溶液近似式 $x_B \\approx b_B M_A$，并把溶剂摩尔质量 $M_A$ 统一为 kg·mol⁻¹。'
    },
    answerType: 'choice',
    choices: ['0.00360', '0.0111', '0.360', '3.60'],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '统一单位并套用稀溶液近似式',
        description: '因 $b_B$ 单位为 mol·kg⁻¹，$M_A$ 必须用 0.01802 kg·mol⁻¹ 才能消去 kg 与 mol。',
        calculationLatex: 'x_B \\approx b_B M_A = 0.200\\,\\text{mol}\\cdot\\text{kg}^{-1} \\times 0.01802\\,\\text{kg}\\cdot\\text{mol}^{-1} = 0.00360',
        formulaIds: ['ch1-mole-fraction'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '摩尔分数永远在 0 到 1 之间！考场算出 $x_B > 1$ 百分之百是忘记把溶剂的 g·mol⁻¹ 除以 1000！'
  },
  {
    id: 'prob-ch1-6',
    chapterId: 'ch1',
    sectionId: 'ch1-sec2',
    angleTag: '逆向反求',
    title: '沸点升高法反求未知非电解质摩尔质量',
    domain: 'engineering',
    difficulty: '基础',
    stem: '将 2.40 g 某难挥发非电解质有机物溶于 100.0 g 四氯化碳（CCl₄）中，测得溶液沸点比纯 CCl₄ 升高了 0.604 °C。已知 CCl₄ 的 $K_b = 5.03$ K·kg·mol⁻¹，求该有机物的摩尔质量 $M_B$（g·mol⁻¹）。',
    stemSegments: [
      { text: '将 ' },
      { text: '2.40 g 某难挥发非电解质有机物溶于 100.0 g CCl₄ 中', clueId: 'c1' },
      { text: '，测得' },
      { text: '溶液沸点比纯 CCl₄ 升高了 0.604 °C', clueId: 'c2' },
      { text: '。已知 $K_b = 5.03$ K·kg·mol⁻¹，求 $M_B$（g·mol⁻¹）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '2.40 g 某难挥发非电解质有机物溶于 100.0 g CCl₄ 中',
        options: [
          'i = 1；溶质 $m_B = 2.40$ g，纯溶剂 $m_A = 100.0$ g = 0.1000 kg',
          '非水溶剂 CCl₄ 不能用沸点升高公式',
          '$m_A$ 取溶液总质量 102.4 g'
        ],
        correctIndex: 0,
        translation: 'i = 1，$m_B = 2.40$ g，$m_A = 0.1000$ kg',
        explanation: '拉乌尔定律与沸点升高通式适用于任何稀溶液溶剂，只是 $K_b$ 换为 CCl₄ 的常数 5.03。'
      },
      {
        id: 'c2',
        phrase: '溶液沸点比纯 CCl₄ 升高了 0.604 °C',
        options: [
          '题干直接给出了温差 $\\Delta T_b = 0.604$ K（不需再加 273.15！）',
          '须化为 $\\Delta T_b = 0.604 + 273.15 = 273.75$ K',
          '这是溶液最终沸点 $T_b$'
        ],
        correctIndex: 0,
        translation: '$\\Delta T_b = 0.604$ K',
        explanation: '超级常见低级失误：把温差 $\\Delta T_b$（升高了 0.604 °C）再加 273.15！只有单个温度 T 才加 273.15，温差 ΔT 摄氏与开尔文完全相等！'
      }
    ],
    formulaDecision: {
      prompt: '已知沸点升高值 $\\Delta T_b$ 与溶剂 $K_b$ 反推溶质摩尔质量，应选？',
      correctFormulaId: 'ch1-boiling',
      distractors: [
        {
          formulaId: 'ch1-freezing',
          whyWrong: '题目测的是沸点升高 $\\Delta T_b$ 与 $K_b$，不是凝固点降低。'
        },
        {
          formulaId: 'ch1-osmotic',
          whyWrong: '未涉及半透膜渗透压。'
        }
      ],
      decisionSummary: '由 $\\Delta T_b = K_b b_B$ 先求质量摩尔浓度 $b_B$，再由 $n_B = b_B m_A(kg)$ 反求 $M_B = m_B / n_B$。'
    },
    answerType: 'numeric',
    numericAnswer: 200,
    numericTolerance: 3,
    answerUnit: 'g·mol⁻¹',
    solutionSteps: [
      {
        title: '由沸点升高值求解 $b_B$',
        description: '非电解质 i=1，且温差 $\\Delta T_b = 0.604$ K。',
        calculationLatex: 'b_B = \\frac{\\Delta T_b}{K_b} = \\frac{0.604}{5.03} = 0.1201\\,\\text{mol}\\cdot\\text{kg}^{-1}',
        formulaIds: ['ch1-boiling'],
        clueIds: ['c2']
      },
      {
        title: '换算溶剂质量为 kg 并求 $M_B$',
        description: '$m_A = 0.1000$ kg，溶质物质的量 $n_B = b_B \\cdot m_A$，进而求得 $M_B$。',
        calculationLatex: 'n_B = 0.1201 \\times 0.1000 = 0.01201\\,\\text{mol} \\implies M_B = \\frac{2.40}{0.01201} \\approx 200\\,\\text{g}\\cdot\\text{mol}^{-1}',
        formulaIds: ['ch1-molality', 'ch1-boiling'],
        clueIds: ['c1']
      }
    ],
    examSummary: '记住铁律：温差 ΔT（“升高了/降低了 X °C”）永远不加 273.15！'
  },
  {
    id: 'prob-ch1-7',
    chapterId: 'ch1',
    sectionId: 'ch1-sec3',
    angleTag: '医学应用',
    title: '混合输液渗透浓度叠加与高/低/等渗临床判定',
    domain: 'medical',
    difficulty: '基础',
    stem: '某实验配制了一杯混合溶液，每升含 NaCl（M = 58.5 g·mol⁻¹）5.85 g 与无水葡萄糖（M = 180 g·mol⁻¹）36.0 g。按强电解质完全解离估算其总渗透浓度 $c_{\\text{os}}$（mOsm·L⁻¹），并判断将其注入人体血液后红细胞会出现什么现象？（人体血浆等渗范围为 280～320 mOsm·L⁻¹）',
    stemSegments: [
      { text: '每升溶液含 ' },
      { text: 'NaCl（M = 58.5 g·mol⁻¹）5.85 g', clueId: 'c1' },
      { text: ' 与 ' },
      { text: '无水葡萄糖（M = 180 g·mol⁻¹）36.0 g', clueId: 'c2' },
      { text: '。判断其总渗透浓度及对红细胞的影响。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: 'NaCl（M = 58.5 g·mol⁻¹）5.85 g',
        options: [
          'c(NaCl) = 0.100 mol·L⁻¹ = 100 mmol·L⁻¹，因 NaCl 解离 i ≈ 2，贡献 $c_{\\text{os}} = 200$ mOsm·L⁻¹',
          '直接取 100 mOsm·L⁻¹，不乘 2',
          '把 5.85 g 直接当作 5.85 mOsm·L⁻¹'
        ],
        correctIndex: 0,
        translation: '$c_{\\text{os}}(NaCl) = 2 \\times 100 = 200$ mOsm·L⁻¹',
        explanation: '1 mol NaCl 解离出 1 mol Na⁺ 和 1 mol Cl⁻，故渗透浓度等于体积摩尔浓度的 2 倍。'
      },
      {
        id: 'c2',
        phrase: '无水葡萄糖（M = 180 g·mol⁻¹）36.0 g',
        options: [
          '非电解质 i = 1，c(Glu) = 36.0/180 = 0.200 mol·L⁻¹ = 200 mOsm·L⁻¹，累加得总 $c_{\\text{os}} = 400$ mOsm·L⁻¹',
          '与 NaCl 分开看，各自都不超过 320，所以总溶液为低渗',
          '葡萄糖也会解离成 2 个粒子'
        ],
        correctIndex: 0,
        translation: '$c_{\\text{os}}(Glu) = 200$ mOsm·L⁻¹，总 $c_{\\text{os}} = 200 + 200 = 400$ mOsm·L⁻¹ > 320（高渗）',
        explanation: '依数性只看总粒子数，混合溶液必须把各组分的渗透浓度相加！400 > 320 为高渗溶液，红细胞会因渗透失水而皱缩。'
      }
    ],
    formulaDecision: {
      prompt: '判定含电解质与非电解质的临床混合输液等渗性，应使用？',
      correctFormulaId: 'ch1-electrolyte-i',
      distractors: [
        {
          formulaId: 'ch1-osmotic',
          whyWrong: 'Π = cRT 未考虑强电解质 NaCl 的解离修正因子 i=2 及渗透浓度叠加判据。'
        },
        {
          formulaId: 'ch1-raoult',
          whyWrong: '医学等渗判定直接看渗透浓度 $c_{\\text{os}}$（mOsm·L⁻¹），不走拉乌尔定律。'
        }
      ],
      decisionSummary: '分别计算各组分的 i·c（mmol·L⁻¹）并累加，对照血浆正常值 280～320 mOsm·L⁻¹ 判定。'
    },
    answerType: 'choice',
    choices: [
      '400 mOsm·L⁻¹，高渗溶液，红细胞失水皱缩',
      '300 mOsm·L⁻¹，等渗溶液，红细胞形态正常',
      '200 mOsm·L⁻¹，低渗溶液，红细胞吸水胀破',
      '400 mOsm·L⁻¹，高渗溶液，红细胞吸水胀破'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '逐项计算并叠加总渗透浓度 $c_{\\text{os}}$',
        description: 'NaCl 按 i=2 算，葡萄糖按 i=1 算，总浓度为两者之和。',
        calculationLatex: 'c_{\\text{os,总}} = 2\\times\\frac{5.85}{58.5}\\times 1000 + 1\\times\\frac{36.0}{180}\\times 1000 = 200 + 200 = 400\\,\\text{mOsm}\\cdot\\text{L}^{-1}',
        formulaIds: ['ch1-electrolyte-i'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '记忆生理口诀：“高渗失水皱缩，低渗吸水胀破，等渗 280～320 保平安！”'
  },
  {
    id: 'prob-ch1-8',
    chapterId: 'ch1',
    sectionId: 'ch1-sec3',
    angleTag: '逆向反求',
    title: '渗透压法测定生物大分子蛋白质的摩尔质量',
    domain: 'medical',
    difficulty: '进阶',
    stem: '称取 1.00 g 某纯净血红蛋白溶于水配成 100.0 mL 稀溶液，在 25.0 °C（298.15 K）时测得该溶液的渗透压 Π = 0.364 kPa。估算该血红蛋白的摩尔质量 M（g·mol⁻¹）。',
    stemSegments: [
      { text: '称取 ' },
      { text: '1.00 g 某纯净血红蛋白溶于水配成 100.0 mL 稀溶液', clueId: 'c1' },
      { text: '，在 ' },
      { text: '25.0 °C（298.15 K）时测得 Π = 0.364 kPa', clueId: 'c2' },
      { text: '。估算该血红蛋白的摩尔质量 M（g·mol⁻¹）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '1.00 g 某纯净血红蛋白溶于水配成 100.0 mL 稀溶液',
        options: [
          '质量浓度 $\\rho_B = 1.00$ g / 0.1000 L = 10.0 g·L⁻¹，蛋白质大分子按非电解质 i = 1 处理',
          '质量浓度就是 1.00 g·L⁻¹',
          '需要除以 100.0 g 水求质量摩尔浓度 b'
        ],
        correctIndex: 0,
        translation: 'V = 0.1000 L，$m_B = 1.00$ g（即 $\\rho_B = 10.0$ g·L⁻¹），i = 1',
        explanation: '注意体积是 100.0 mL = 0.1000 L，务必先算每升溶液中的质量 10.0 g·L⁻¹！'
      },
      {
        id: 'c2',
        phrase: '25.0 °C（298.15 K）时测得 Π = 0.364 kPa',
        options: [
          'Π 为 kPa 时直接配 R = 8.314 kPa·L·mol⁻¹·K⁻¹，求出 c 单位直接为 mol·L⁻¹',
          '必须把 0.364 kPa 乘 1000 化为 364 Pa 再配 R = 8.314 求 mol·L⁻¹',
          '温度直接代入 25.0'
        ],
        correctIndex: 0,
        translation: 'c = Π / (RT) = 0.364 / (8.314 × 298.15) = 1.468×10⁻⁴ mol·L⁻¹',
        explanation: '黄金配对：kPa 配 L 与 8.314 完美抵消！如果把 kPa 换成了 Pa 却还除以 L，结果会错 1000 倍！'
      }
    ],
    formulaDecision: {
      prompt: '已知大分子溶液的 Π、V、T 和溶质质量 $m_B$，反求摩尔质量 M 应选？',
      correctFormulaId: 'ch1-osmotic',
      distractors: [
        {
          formulaId: 'ch1-freezing',
          whyWrong: '大分子浓度仅 10⁻⁴ mol/L，凝固点降低值不到 0.0003 °C 根本测不准，题干给出的是渗透压 Π。'
        },
        {
          formulaId: 'ch1-electrolyte-i',
          whyWrong: '纯净中性大分子非电解质按 i=1 计。'
        }
      ],
      decisionSummary: '由 Π = ($m_B$ / (M·V)) RT 直接变形得 $M = m_B$ R T / (Π V)。'
    },
    answerType: 'numeric',
    numericAnswer: 68100,
    numericTolerance: 1000,
    answerUnit: 'g·mol⁻¹',
    solutionSteps: [
      {
        title: '由渗透压公式求浓度 c 与摩尔质量 M',
        description: 'V = 0.1000 L，Π = 0.364 kPa，R = 8.314 kPa·L·mol⁻¹·K⁻¹，T = 298.15 K。',
        calculationLatex: 'M = \\frac{m_B R T}{\\Pi V} = \\frac{1.00 \\times 8.314 \\times 298.15}{0.364 \\times 0.1000} \\approx 6.81\\times 10^4\\,\\text{g}\\cdot\\text{mol}^{-1}',
        formulaIds: ['ch1-osmotic'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '蛋白质分子量通常在数万 g·mol⁻¹（如血红蛋白约 6.8 万），若算出来只有几十说明 kPa 和 Pa 单位又弄混了 1000 倍！'
  }
];
