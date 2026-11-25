import type { Chapter, Formula, Problem } from '../../types/chemistry';

export const CH2_FORMULAS: Formula[] = [
  {
    id: 'ch2-first-law',
    chapterId: 'ch2',
    sectionId: 'ch2-sec1',
    code: '2.1',
    name: '热力学第一定律（能量守恒）',
    shortName: '热力学第一定律 ΔU',
    tier: 2,
    tierLabel: '核心定律',
    latex: '\\Delta U = Q + W',
    summary: '封闭系统内能增量等于系统从环境吸收的热量 Q 与环境对系统所做的功 W 之和（IUPAC 符号规定）。',
    conditions: [
      '封闭系统（无物质交换，允许能量交换）',
      '严格遵循国标 / IUPAC 正负号规定：系统吸热 Q > 0，放热 Q < 0；环境对系统做功（压缩）W > 0，系统对外做功（膨胀）W < 0'
    ],
    invalidWhen: [
      '与旧教材或物理工程教材“ΔU = Q - W”混淆导致功的正负号反了',
      '将其用于敞开系统却未计入物质进出带来的能量'
    ],
    unitTraps: [
      'Q 与 W 的单位必须统一（同为 J 或同为 kJ），切忌 Q 用 kJ、W 用 J 直接相加！'
    ],
    symbols: [
      { symbolLatex: '\\Delta U', meaning: '系统热力学能（内能）变', unit: 'J 或 kJ', trapNote: '状态函数，仅与始末态有关' },
      { symbolLatex: 'Q', meaning: '系统吸收的热', unit: 'J 或 kJ', trapNote: '吸热为正，放热为负' },
      { symbolLatex: 'W', meaning: '环境对系统做的功', unit: 'J 或 kJ', trapNote: '膨胀对外做功 W < 0' }
    ],
    derivation: [
      {
        title: '状态函数与途径函数的统一',
        explanation: '虽然 Q 和 W 均与过程途径有关，但能量守恒定律表明二者之和 ΔU 仅取决于始末态。',
        latex: '\\Delta U = U_2 - U_1 = Q + W'
      }
    ],
    parentFormulaIds: [],
    examTips: '审题看到“系统放热 20 kJ，对外做功 500 J”先写符号和统一单位：Q = -20.0 kJ, W = -0.50 kJ, ΔU = -20.5 kJ。'
  },
  {
    id: 'ch2-volume-work',
    chapterId: 'ch2',
    sectionId: 'ch2-sec1',
    code: '2.2',
    name: '恒外压体积功公式',
    shortName: '体积功 W',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'W = -p_{\\text{外}} \\Delta V = -p_{\\text{外}}(V_2 - V_1)',
    summary: '系统在恒定外压下发生体积变化时与环境交换的功；若无其他非体积功且恒容，则 W = 0。',
    conditions: [
      '外压 p_外 保持恒定（恒外压过程）',
      '非体积功（电功等）W′ = 0',
      '若是恒温可逆膨胀，不适用此式，需积分得 W_r = -nRT ln(V₂/V₁)'
    ],
    invalidWhen: [
      '向真空自由膨胀时 p_外 = 0，故 W = 0（不可代入系统自身压力 p！）',
      '在恒温可逆过程直接用 -p ΔV'
    ],
    unitTraps: [
      'p_外 取 kPa、ΔV 取 L 时，kPa·L = J（直接得焦耳！）；若 p 取 Pa、ΔV 取 m³，Pa·m³ = J。',
      '101.325 kPa × 1 L = 101.325 J = 0.1013 kJ（常被写成 0.1013 而误当成 101.3 kJ！）'
    ],
    symbols: [
      { symbolLatex: 'W', meaning: '体积功', unit: 'J', trapNote: '膨胀 ΔV > 0 时 W < 0' },
      { symbolLatex: 'p_{\\text{外}}', meaning: '环境外压', unit: 'kPa (配 L) 或 Pa (配 m³)', trapNote: '不能代成系统内压！' },
      { symbolLatex: '\\Delta V', meaning: '系统体积变化 V₂ - V₁', unit: 'L 或 m³' }
    ],
    derivation: [
      {
        title: '由力学功定义推导',
        explanation: '活塞截面积为 A，外压 F = p_外 · A，系统膨胀 Δl 时系统克服外力做功，故环境对系统做功取负号。',
        latex: '\\delta W = -F\\,dl = -(p_{\\text{外}} A)\\,dl = -p_{\\text{外}}\\,dV \\xrightarrow{p_{\\text{外}}\\text{恒定}} W = -p_{\\text{外}}\\Delta V'
      }
    ],
    parentFormulaIds: [],
    examTips: '反应有气体生成时常忽略固体/液体体积，直接用 ΔV ≈ Δn_g·RT/p_外，故 W ≈ -Δn_g RT。'
  },
  {
    id: 'ch2-enthalpy-qv-qp',
    chapterId: 'ch2',
    sectionId: 'ch2-sec1',
    code: '2.3',
    name: '恒容反应热 Q_V 与恒压反应热 Q_p',
    shortName: 'Q_V=ΔU 与 Q_p=ΔH',
    tier: 2,
    tierLabel: '核心定律',
    latex: 'Q_V = \\Delta U\\;(\\text{恒容},\\,W\'=0),\\qquad Q_p = \\Delta H\\;(\\text{恒压},\\,W\'=0)',
    summary: '把与途径有关的热效应 Q，在“恒容”或“恒压”且无非体积功的条件下，转化为状态函数 ΔU 或 ΔH。',
    conditions: [
      '封闭系统、只做体积功（非体积功 W′ = 0）',
      'Q_V = ΔU 要求过程体积始终恒定（弹式量热计）',
      'Q_p = ΔH 要求系统压力恒定且等于外压（p₁ = p₂ = p_外）'
    ],
    invalidWhen: [
      '电池放电过程存在电功（W′ ≠ 0），此时 Q_p ≠ ΔH',
      '反应过程中压力或体积均发生改变的任意过程'
    ],
    unitTraps: [
      'ΔU、ΔH 与反应进度有关；若写成标准摩尔量 Δ_r H_m^⊖，单位为 kJ·mol⁻¹'
    ],
    symbols: [
      { symbolLatex: 'Q_V, Q_p', meaning: '恒容反应热与恒压反应热', unit: 'kJ 或 J' },
      { symbolLatex: '\\Delta U', meaning: '热力学能变', unit: 'kJ 或 J' },
      { symbolLatex: '\\Delta H', meaning: '焓变（H = U + pV）', unit: 'kJ 或 J' }
    ],
    derivation: [
      {
        title: '恒容条件推导 Q_V = ΔU',
        explanation: '恒容时 ΔV = 0，由 [[formula:ch2-volume-work]] 得 W = 0，代入 [[formula:ch2-first-law]]。',
        latex: '\\Delta U = Q_V + 0 \\implies Q_V = \\Delta U',
        refFormulaIds: ['ch2-first-law', 'ch2-volume-work']
      },
      {
        title: '恒压条件与焓的定义推导 Q_p = ΔH',
        explanation: '恒压且 p = p_外 时 W = -p(V₂ - V₁)，代入 [[formula:ch2-first-law]] 并整理出 H = U + pV。',
        latex: 'U_2 - U_1 = Q_p - p(V_2 - V_1) \\implies Q_p = (U_2 + pV_2) - (U_1 + pV_1) = \\Delta H',
        refFormulaIds: ['ch2-first-law', 'ch2-volume-work']
      }
    ],
    parentFormulaIds: ['ch2-first-law', 'ch2-volume-work'],
    examTips: '看到“在弹式量热计（密闭刚性容器）中燃烧”立刻翻译为 Q_V = ΔU；“敞口容器（恒压）”翻译为 Q_p = ΔH！'
  },
  {
    id: 'ch2-dh-du',
    chapterId: 'ch2',
    sectionId: 'ch2-sec1',
    code: '2.4',
    name: 'Δ_r H_m^⊖ 与 Δ_r U_m^⊖ 的换算',
    shortName: 'ΔH 与 ΔU 换算',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\Delta_r H_m^\\ominus = \\Delta_r U_m^\\ominus + \\Delta\\nu_g R T',
    summary: '在等温化学反应中联系恒压反应热（ΔH）与恒容反应热（ΔU）的核心桥梁。',
    conditions: [
      '等温化学反应（T 恒定）',
      '反应涉及的气体均视为理想气体',
      '凝聚态（固体、纯液体、溶液）的体积远小于气体，计算 ΔV 时可忽略，即 Δν_g 只统计气体物质的化学计量数之差'
    ],
    invalidWhen: [
      '把固体或液体的化学计量数也算进 Δν_g（最常见低级失误！）',
      'Δ_r H_m^⊖ 用 kJ·mol⁻¹，却忘记把 Δν_g RT 除以 1000（RT 在 298 K 约为 2.48 kJ·mol⁻¹，不是 2479 kJ！）'
    ],
    unitTraps: [
      'R = 8.314 J·mol⁻¹·K⁻¹，算出 Δν_g RT 单位是 J·mol⁻¹，必须 ×10⁻³ 化为 kJ·mol⁻¹ 再与 Δ_r U_m^⊖ 相加减！'
    ],
    symbols: [
      { symbolLatex: '\\Delta_r H_m^\\ominus', meaning: '标准摩尔反应焓变', unit: 'kJ·mol⁻¹' },
      { symbolLatex: '\\Delta_r U_m^\\ominus', meaning: '标准摩尔热力学能变', unit: 'kJ·mol⁻¹' },
      { symbolLatex: '\\Delta\\nu_g', meaning: '生成物气体计量数之和减去反应物气体计量数之和', unit: '1', trapNote: '只计入气体 (g)！' },
      { symbolLatex: 'R T', meaning: '8.314 × T（298.15 K 时约 2479 J·mol⁻¹）', unit: 'J·mol⁻¹' }
    ],
    derivation: [
      {
        title: '由焓的定义展开 ΔH',
        explanation: '根据 H = U + pV，等温恒压反应中 ΔH = ΔU + Δ(pV)。',
        latex: '\\Delta_r H_m = \\Delta_r U_m + \\Delta(pV_m)',
        refFormulaIds: ['ch2-enthalpy-qv-qp']
      },
      {
        title: '忽略凝聚态体积并应用理想气体状态方程',
        explanation: '凝聚态体积可忽略，气相部分 pV = nRT，反应进度 ξ = 1 mol 时气体物质的量变化为 Δν_g。',
        latex: '\\Delta(pV_m) \\approx \\Delta\\nu_g R T \\implies \\Delta_r H_m^\\ominus = \\Delta_r U_m^\\ominus + \\Delta\\nu_g R T'
      }
    ],
    parentFormulaIds: ['ch2-enthalpy-qv-qp'],
    examTips: '注意水的状态！298 K 燃烧热表中 H₂O 常标为 (l) 液态，算 Δν_g 时不要把 H₂O(l) 算成气体！'
  },
  {
    id: 'ch2-hess',
    chapterId: 'ch2',
    sectionId: 'ch2-sec2',
    code: '2.5',
    name: '盖斯定律与标准生成焓/熵计算',
    shortName: '盖斯定律求 ΔH/ΔS',
    tier: 2,
    tierLabel: '核心定律',
    latex: '\\Delta_r H_m^\\ominus = \\sum \\nu_B \\Delta_f H_m^\\ominus(B) = \\sum_{\\text{产物}} \\nu \\Delta_f H_m^\\ominus - \\sum_{\\text{反应物}} |\\nu| \\Delta_f H_m^\\ominus',
    summary: '利用状态函数只与始末态有关的性质，通过标准生成焓或燃烧焓（或已知反应热组合）求目标反应热。',
    conditions: [
      '生成焓法：最稳定单质的 Δ_f H_m^⊖ = 0（注意：指定单质的 S_m^⊖ ≠ 0！）',
      '若是利用“标准燃烧焓 Δ_c H_m^⊖”计算，方向恰好相反：Δ_r H_m^⊖ = Σ(反应物燃烧焓) - Σ(产物燃烧焓)'
    ],
    invalidWhen: [
      '把标准摩尔熵 S_m^⊖ 当成单质也为 0（错！298 K 下任何纯净物质 S_m^⊖ > 0，只有 0 K 完美晶体 S=0）',
      '用生成焓公式去套燃烧焓数据（符号正好颠倒）'
    ],
    unitTraps: [
      '生成焓、吉布斯生成自由能通常给 kJ·mol⁻¹，而标准摩尔熵 S_m^⊖ 表通常给 J·mol⁻¹·K⁻¹（相差 1000 倍！）'
    ],
    symbols: [
      { symbolLatex: '\\Delta_f H_m^\\ominus(B)', meaning: '物质 B 的标准摩尔生成焓', unit: 'kJ·mol⁻¹' },
      { symbolLatex: '\\nu_B', meaning: '化学计量数（产物为正，反应物为负）', unit: '1' }
    ],
    derivation: [
      {
        title: '设计单质→反应物与单质→产物的虚拟途径',
        explanation: '因为焓是状态函数（[[formula:ch2-enthalpy-qv-qp]]），反应始末态相同则 ΔH 与途径无关。',
        latex: '\\text{稳定单质} \\xrightarrow{\\Delta_r H_1} \\text{反应物} \\xrightarrow{\\Delta_r H_m^\\ominus} \\text{产物} \\implies \\Delta_r H_m^\\ominus = \\Delta_r H_2 - \\Delta_r H_1',
        refFormulaIds: ['ch2-enthalpy-qv-qp']
      }
    ],
    parentFormulaIds: ['ch2-enthalpy-qv-qp'],
    examTips: '写化学反应时先顺手标注各物质聚集状态（s/l/g/aq），同一物质不同状态数据不同！'
  },
  {
    id: 'ch2-gibbs',
    chapterId: 'ch2',
    sectionId: 'ch2-sec3',
    code: '2.6',
    name: '吉布斯-亥姆霍兹公式与转折温度',
    shortName: 'ΔG° = ΔH° - TΔS°',
    tier: 2,
    tierLabel: '核心定律',
    latex: '\\Delta_r G_m^\\ominus(T) \\approx \\Delta_r H_m^\\ominus(298\\,\\text{K}) - T\\,\\Delta_r S_m^\\ominus(298\\,\\text{K}),\\qquad T_{\\text{转}} \\approx \\frac{\\Delta_r H_m^\\ominus}{\\Delta_r S_m^\\ominus}',
    summary: '恒温恒压且只做体积功时判断标准态反应自发性的核心方程，也是计算反应自发方向反转温度 T_转 的工具。',
    conditions: [
      '恒温、恒压、非体积功 W′ = 0；且各物质均处于标准态',
      '用于非 298 K 温度估算时，默认“不考虑 Δ_r H_m^⊖ 和 Δ_r S_m^⊖ 随温度的变化”',
      '标准态判据：Δ_r G_m^⊖ < 0 正向自发；> 0 逆向自发；= 0 达平衡'
    ],
    invalidWhen: [
      '题目是非标准态（给定了具体分压 p 或浓度 c），却直接用 Δ_r G_m^⊖ 的正负判断方向（必须用等温方程算 Δ_r G_m！）',
      'ΔH 与 ΔS 单位未统一（kJ 与 J 混算）'
    ],
    unitTraps: [
      '头号杀手陷阱：Δ_r H_m^⊖ 给 kJ·mol⁻¹，Δ_r S_m^⊖ 给 J·mol⁻¹·K⁻¹，计算时必须把 TΔS 乘 10⁻³ 化为 kJ（或把 ΔH 乘 1000 化为 J）！'
    ],
    symbols: [
      { symbolLatex: '\\Delta_r G_m^\\ominus', meaning: '标准摩尔反应吉布斯自由能变', unit: 'kJ·mol⁻¹' },
      { symbolLatex: '\\Delta_r H_m^\\ominus', meaning: '标准摩尔反应焓变', unit: 'kJ·mol⁻¹' },
      { symbolLatex: '\\Delta_r S_m^\\ominus', meaning: '标准摩尔反应熵变', unit: 'J·mol⁻¹·K⁻¹', trapNote: '单位常为 J，注意 ÷1000！' },
      { symbolLatex: 'T_{\\text{转}}', meaning: 'Δ_r G_m^⊖ = 0 的转变温度', unit: 'K' }
    ],
    derivation: [
      {
        title: '由吉布斯自由能定义 G = H - TS 出发',
        explanation: '等温过程中对状态函数求增量 ΔG = ΔH - TΔS；若已知 298 K 下的 ΔH° 和 ΔS°（[[formula:ch2-hess]]），近似认为它们不随 T 变即可估算任意温度 ΔG°(T)。',
        latex: '\\Delta_r G_m^\\ominus(T) = \\Delta_r H_m^\\ominus(T) - T\\Delta_r S_m^\\ominus(T) \\approx \\Delta_r H_m^\\ominus(298) - T\\Delta_r S_m^\\ominus(298)',
        refFormulaIds: ['ch2-hess']
      },
      {
        title: '令 Δ_r G_m^⊖ = 0 求自发转折温度',
        explanation: '只有当 ΔH° 与 ΔS° 同号时（同正或同负）才存在有意义的正值转折温度 T_转。',
        latex: '\\Delta_r H_m^\\ominus - T_{\\text{转}}\\Delta_r S_m^\\ominus = 0 \\implies T_{\\text{转}} \\approx \\frac{\\Delta_r H_m^\\ominus}{\\Delta_r S_m^\\ominus}'
      }
    ],
    parentFormulaIds: ['ch2-hess'],
    examTips: '四象限速判：ΔH<0, ΔS>0 全温自发；ΔH>0, ΔS<0 全温不自发；同正高温自发（T > T_转）；同负低温自发（T < T_转）。'
  },
  {
    id: 'ch2-isotherm',
    chapterId: 'ch2',
    sectionId: 'ch2-sec3',
    code: '2.7',
    name: '化学反应等温方程（非标准态判据）',
    shortName: '反应等温方程 ΔG',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\Delta_r G_m = \\Delta_r G_m^\\ominus + R T \\ln J,\\qquad J = \\prod \\left(\\frac{p_B}{p^\\ominus}\\right)^{\\nu_B} \\text{或} \\prod \\left(\\frac{c_B}{c^\\ominus}\\right)^{\\nu_B}',
    summary: '计算任意非标准态下反应真实自由能变 Δ_r G_m，是判断给定浓度/分压下反应方向的总依据。',
    conditions: [
      '恒温、恒压、只做体积功',
      '标准态压力 p^⊖ = 100 kPa（老教材 101.325 kPa 需留意题注），标准浓度 c^⊖ = 1 mol·L⁻¹',
      '反应商 J 中只代入气体分压（p/p^⊖）与溶质浓度（c/c^⊖），纯固体和纯液体活度为 1 不写入 J'
    ],
    invalidWhen: [
      '把平衡常数 K^⊖ 写进等温方程求当下真实 Δ_r G_m（当系统已平衡 J = K^⊖ 时 Δ_r G_m 恒等于 0）',
      'RT ln J 算出的是 J·mol⁻¹，却忘记除以 1000 就直接与 kJ·mol⁻¹ 的 Δ_r G_m^⊖ 相加'
    ],
    unitTraps: [
      'Δ_r G_m^⊖ 常为 kJ·mol⁻¹，R = 8.314 J·mol⁻¹·K⁻¹，故应写为 Δ_r G_m = Δ_r G_m^⊖ + 8.314×10⁻³ × T × ln J',
      '注意压力单位需与 p^⊖ = 100 kPa 一致（若题给 atm 或 Pa，先化为 kPa 再除以 100）'
    ],
    symbols: [
      { symbolLatex: '\\Delta_r G_m', meaning: '当前状态下反应吉布斯自由能变', unit: 'kJ·mol⁻¹' },
      { symbolLatex: 'J', meaning: '反应商（无量纲）', unit: '1', trapNote: '不含纯固、纯液' },
      { symbolLatex: 'R', meaning: '摩尔气体常数', unit: '8.314 J·mol⁻¹·K⁻¹' }
    ],
    derivation: [
      {
        title: '由化学势与分压/浓度关系叠加',
        explanation: '各组分化学势 μ_B = μ_B^⊖ + RT ln(a_B)，按反应计量数求和 Δ_r G_m = Σ ν_B μ_B。',
        latex: '\\Delta_r G_m = \\sum \\nu_B \\mu_B^\\ominus + RT\\sum \\nu_B \\ln a_B = \\Delta_r G_m^\\ominus + RT\\ln \\prod a_B^{\\nu_B}',
        refFormulaIds: ['ch2-gibbs']
      },
      {
        title: '引入反应商 J 得出等温方程',
        explanation: '记 J = Π a_B^{ν_B}（理想气体用 p/p^⊖，稀溶液用 c/c^⊖），即得化学反应等温方程。',
        latex: '\\Delta_r G_m = \\Delta_r G_m^\\ominus + R T \\ln J'
      }
    ],
    parentFormulaIds: ['ch2-gibbs'],
    examTips: '只要题干给了“反应物或产物的初始浓度/分压”（非 1 mol/L 或非 100 kPa），判断方向必须算 Δ_r G_m = Δ_r G_m^⊖ + RT ln J！'
  }
];

export const CH2_CHAPTER: Chapter = {
  id: 'ch2',
  number: 2,
  title: '第 2 章 化学热力学基础',
  shortTitle: '化学热力学',
  subtitle: 'Q_V/Q_p 辨析、ΔH 与 ΔU 换算、ΔG° 与反应等温方程',
  examWeight: '压轴计算与判断高发区（约 15~20 分）',
  overview:
    '热力学最容易在“符号正负、kJ 与 J 单位差异、标准态 vs 非标准态”上丢分。掌握了“途径函数 Q/W 必须指定过程，状态函数 U/H/S/G 只看始末态”这一主线，就能避免绝大多数陷阱。',
  coreIdea: '所有自发性判断归根结底是算等温恒压下的 Δ_r G_m（注意区分标准态 ΔG° 与真实态 ΔG）。',
  sections: [
    {
      id: 'ch2-sec1',
      title: '2.1 热力学第一定律与 ΔU、ΔH 的关系',
      subtitle: '恒容/恒压条件识别及 Δν_g 的精确统计',
      keyPoints: [
        '做功正负口诀：压缩为正（W>0），膨胀为负（W<0）；吸热为正（Q>0），放热为负（Q<0）。',
        '弹式量热计=恒容过程（Q_V=ΔU）；敞口恒压容器=恒压过程（Q_p=ΔH）。',
        'Δ_r H_m^⊖ = Δ_r U_m^⊖ + Δν_g RT 中的 Δν_g 绝不计入固体 (s) 和液体 (l)。'
      ],
      formulaIds: ['ch2-first-law', 'ch2-volume-work', 'ch2-enthalpy-qv-qp', 'ch2-dh-du'],
      examples: [
        {
          id: 'ch2-ex1',
          title: '例题 2.1：弹式量热计测燃烧热求标准摩尔反应焓变',
          domain: 'engineering',
          stem: '298.15 K 时，在弹式量热计中使 1.00 mol 液态苯 C₆H₆(l) 完全燃烧生成 CO₂(g) 和 H₂O(l)，测得放热 3264.6 kJ。计算该反应的 Δ_r U_m^⊖ 与 Δ_r H_m^⊖。',
          clues: [
            { id: 'c1', phrase: '弹式量热计中…放热 3264.6 kJ', translation: '恒容且放热，故 Q_V = Δ_r U_m^⊖ = -3264.6 kJ·mol⁻¹' },
            { id: 'c2', phrase: 'C₆H₆(l) 完全燃烧生成 CO₂(g) 和 H₂O(l)', translation: '配平：C₆H₆(l) + 7.5 O₂(g) → 6 CO₂(g) + 3 H₂O(l)，气体计量数变化 Δν_g = 6 - 7.5 = -1.5' }
          ],
          steps: [
            {
              title: '由弹式量热计条件读取 Δ_r U_m^⊖',
              description: '弹式量热计是刚性密闭容器（恒容），且燃烧放热 Q < 0，直接对应 Δ_r U_m^⊖。',
              calculationLatex: '\\Delta_r U_m^\\ominus = Q_V = -3264.6\\,\\text{kJ}\\cdot\\text{mol}^{-1}',
              formulaIds: ['ch2-enthalpy-qv-qp', 'ch2-first-law'],
              clueIds: ['c1']
            },
            {
              title: '计算气相化学计量数变化 Δν_g',
              description: '苯与水均为液态 (l) 不计入 Δν_g，只统计 CO₂(g) 和 O₂(g)。',
              calculationLatex: '\\Delta\\nu_g = 6 - \\frac{15}{2} = -1.5',
              formulaIds: ['ch2-dh-du'],
              clueIds: ['c2']
            },
            {
              title: '换算为 Δ_r H_m^⊖（注意单位统一为 kJ）',
              description: '将 Δν_g RT 乘 10⁻³ 化为 kJ·mol⁻¹ 后与 Δ_r U_m^⊖ 相加。',
              calculationLatex: '\\Delta_r H_m^\\ominus = -3264.6 + (-1.5)\\times 8.314 \\times 10^{-3} \\times 298.15 = -3268.3\\,\\text{kJ}\\cdot\\text{mol}^{-1}',
              formulaIds: ['ch2-dh-du'],
              clueIds: ['c1', 'c2']
            }
          ],
          finalAnswer: 'Δ_r U_m^⊖ = -3264.6 kJ·mol⁻¹，Δ_r H_m^⊖ = -3268.3 kJ·mol⁻¹'
        }
      ]
    },
    {
      id: 'ch2-sec2',
      title: '2.2 盖斯定律与热力学状态函数汇总',
      subtitle: '生成焓法与熵变正负号定性预判',
      keyPoints: [
        '稳定单质的 Δ_f H_m^⊖ = 0，Δ_f G_m^⊖ = 0，但 S_m^⊖ ≠ 0。',
        '气体分子数增多的反应（Δν_g > 0）一般 Δ_r S_m^⊖ > 0（熵增）。'
      ],
      formulaIds: ['ch2-hess'],
      examples: []
    },
    {
      id: 'ch2-sec3',
      title: '2.3 吉布斯自由能变、转折温度与反应等温方程',
      subtitle: '判断反应方向的核心逻辑链',
      keyPoints: [
        '所有标准态下的方向判定用 Δ_r G_m^⊖ = Δ_r H_m^⊖ - TΔ_r S_m^⊖；非标准态（题目给出分压/浓度）必须加 RT ln J。',
        'T_转 = ΔH°/ΔS° 仅在 ΔH° 与 ΔS° 同号时存在物理意义。'
      ],
      formulaIds: ['ch2-gibbs', 'ch2-isotherm'],
      examples: [
        {
          id: 'ch2-ex2',
          title: '例题 2.2：计算 1000 K 及非标准态下碳酸钙分解自发性',
          domain: 'general',
          stem: '已知反应 CaCO₃(s) ⇌ CaO(s) + CO₂(g) 在 298 K 时 Δ_r H_m^⊖ = 178.3 kJ·mol⁻¹，Δ_r S_m^⊖ = 160.4 J·mol⁻¹·K⁻¹。(1) 估算标准态下 CaCO₃ 开始自发分解的最低温度；(2) 若在 1000 K 时反应管中 CO₂ 分压仅为 10.0 kPa（标准压 p^⊖ = 100 kPa），判断此时反应能否正向进行。',
          clues: [
            { id: 'c1', phrase: 'Δ_r H_m^⊖ = 178.3 kJ，Δ_r S_m^⊖ = 160.4 J', translation: '单位不同！计算前先把 Δ_r S_m^⊖ 化为 0.1604 kJ·mol⁻¹·K⁻¹；二者同正，高温自发' },
            { id: 'c2', phrase: 'CaCO₃(s) ⇌ CaO(s) + CO₂(g)', translation: '固体活度为 1，故反应商 J = p(CO₂) / p^⊖' },
            { id: 'c3', phrase: '1000 K 时 CO₂ 分压为 10.0 kPa', translation: '非标准态！须算 Δ_r G_m(1000 K) = Δ_r G_m^⊖(1000 K) + RT ln(10/100)' }
          ],
          steps: [
            {
              title: '求标准态转折温度 T_转',
              description: '令 Δ_r G_m^⊖ ≈ Δ_r H_m^⊖ - T Δ_r S_m^⊖ = 0，注意把 ΔS° 除以 1000 化为 kJ。',
              calculationLatex: 'T_{\\text{转}} \\approx \\frac{178.3}{160.4 \\times 10^{-3}} = 1111.6\\,\\text{K}\\;(\\approx 838.5\\,^\\circ\\text{C})',
              formulaIds: ['ch2-gibbs'],
              clueIds: ['c1']
            },
            {
              title: '求 1000 K 时的标准自由能变 Δ_r G_m^⊖(1000 K)',
              description: '1000 K 低于转折温度，标准态下 Δ_r G_m^⊖ 应为正值（标准态不自发）。',
              calculationLatex: '\\Delta_r G_m^\\ominus(1000\\,\\text{K}) \\approx 178.3 - 1000 \\times 0.1604 = +17.9\\,\\text{kJ}\\cdot\\text{mol}^{-1}',
              formulaIds: ['ch2-gibbs'],
              clueIds: ['c1']
            },
            {
              title: '用化学反应等温方程求非标准态 Δ_r G_m',
              description: '代入 J = p(CO₂)/p^⊖ = 10.0/100 = 0.100，看 Δ_r G_m 是否翻转为负。',
              calculationLatex: '\\Delta_r G_m = 17.9 + 8.314\\times 10^{-3}\\times 1000 \\times \\ln(0.100) = 17.9 - 19.14 = -1.24\\,\\text{kJ}\\cdot\\text{mol}^{-1} < 0',
              formulaIds: ['ch2-isotherm'],
              clueIds: ['c2', 'c3']
            }
          ],
          finalAnswer: '(1) 最低温度约 1112 K；(2) Δ_r G_m = -1.24 kJ·mol⁻¹ < 0，降低 CO₂ 分压后在 1000 K 也能正向自发分解！'
        }
      ]
    }
  ]
};

export const CH2_PROBLEMS: Problem[] = [
  {
    id: 'prob-ch2-1',
    chapterId: 'ch2',
    title: '高温自发转折温度计算与单位陷阱',
    domain: 'engineering',
    difficulty: '基础',
    stem: '反应 2Fe₂O₃(s) + 3C(s) = 4Fe(s) + 3CO₂(g) 在 298 K 时 Δ_r H_m^⊖ = +467.9 kJ·mol⁻¹，Δ_r S_m^⊖ = +560.3 J·mol⁻¹·K⁻¹。假设 ΔH° 和 ΔS° 不随温度变化，标准态下该反应能正向自发进行的最低温度约为多少 K？',
    stemSegments: [
      { text: '反应 2Fe₂O₃(s) + 3C(s) = 4Fe(s) + 3CO₂(g) 在 298 K 时 ' },
      { text: 'Δ_r H_m^⊖ = +467.9 kJ·mol⁻¹，Δ_r S_m^⊖ = +560.3 J·mol⁻¹·K⁻¹', clueId: 'c1' },
      { text: '。' },
      { text: '假设 ΔH° 和 ΔS° 不随温度变化', clueId: 'c2' },
      { text: '，标准态下该反应能正向自发进行的最低温度约为多少 K？' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: 'Δ_r H_m^⊖ = +467.9 kJ·mol⁻¹，Δ_r S_m^⊖ = +560.3 J·mol⁻¹·K⁻¹',
        options: [
          '单位分别为 kJ 与 J，需统一后计算，且二者同正说明 T > T_转 时自发',
          '直接用 467.9 / 560.3 ≈ 0.835 K',
          'ΔH > 0 说明任何温度都不能自发'
        ],
        correctIndex: 0,
        translation: 'ΔH° = 467900 J·mol⁻¹，ΔS° = 560.3 J·mol⁻¹·K⁻¹，高温自发',
        explanation: '最经典陷阱就是忘记 kJ 与 J 的 1000 倍转换；另 ΔH>0, ΔS>0 在高温下 -TΔS 占优从而自发。'
      },
      {
        id: 'c2',
        phrase: '假设 ΔH° 和 ΔS° 不随温度变化',
        options: [
          '可直接用 298 K 数据代入 Δ_r G_m^⊖(T) ≈ Δ_r H_m^⊖ - TΔ_r S_m^⊖',
          '说明反应一定处于恒容绝热状态',
          '必须使用反应等温方程加入 RT ln J'
        ],
        correctIndex: 0,
        translation: '允许用 298 K 数值近似求解 T_转 = ΔH° / ΔS°',
        explanation: '这是考试常见免责条件，允许直接套用吉布斯-亥姆霍兹近似公式。'
      }
    ],
    formulaDecision: {
      prompt: '在标准态下求反应方向发生改变的最低温度，应选用哪个公式？',
      correctFormulaId: 'ch2-gibbs',
      distractors: [
        {
          formulaId: 'ch2-isotherm',
          whyWrong: '题目明确指“标准态下”（J = 1，ln J = 0），不需要非标准修正项 RT ln J。'
        },
        {
          formulaId: 'ch2-dh-du',
          whyWrong: 'ch2-dh-du 用于 ΔH 与 ΔU 换算，与自发温度无关。'
        }
      ],
      decisionSummary: '标准态温度判据直接使用 Δ_r G_m^⊖ = Δ_r H_m^⊖ - TΔ_r S_m^⊖，令其等于 0 得 T_转。'
    },
    answerType: 'numeric',
    numericAnswer: 835,
    numericTolerance: 5,
    answerUnit: 'K',
    solutionSteps: [
      {
        title: '统一单位并建立临界不等式',
        description: '使反应正向自发需满足 Δ_r G_m^⊖ < 0，即 T > ΔH° / ΔS°。',
        calculationLatex: 'T > \\frac{\\Delta_r H_m^\\ominus}{\\Delta_r S_m^\\ominus} = \\frac{467.9 \\times 10^3\\,\\text{J}\\cdot\\text{mol}^{-1}}{560.3\\,\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}} \\approx 835.1\\,\\text{K}',
        formulaIds: ['ch2-gibbs'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '看到题问“最低/最高温度”且给了 ΔH° 和 ΔS°，先检查单位（kJ vs J），再算出 ΔH°/ΔS°！'
  },
  {
    id: 'prob-ch2-2',
    chapterId: 'ch2',
    title: '热力学第一定律与气体反应 ΔH / ΔU 换算',
    domain: 'general',
    difficulty: '进阶',
    stem: '在 298 K、100 kPa 恒压敞口容器中发生反应：Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)，测得每消耗 1.00 mol Zn 放出热量 152.4 kJ。求该反应在 298 K 时的体积功 W 及内能变 Δ_r U_m^⊖（kJ·mol⁻¹）。',
    stemSegments: [
      { text: '在 ' },
      { text: '298 K、100 kPa 恒压敞口容器', clueId: 'c1' },
      { text: '中发生反应：Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)，测得每消耗 1.00 mol Zn ' },
      { text: '放出热量 152.4 kJ', clueId: 'c2' },
      { text: '。求该反应在 298 K 时的' },
      { text: '内能变 Δ_r U_m^⊖', clueId: 'c3' },
      { text: '（kJ·mol⁻¹）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '298 K、100 kPa 恒压敞口容器',
        options: [
          '恒压且无非体积功，故 Q_p = Δ_r H_m^⊖，且气体变化 Δν_g = +1',
          '恒容过程，故 W = 0，Q_V = ΔU',
          '绝热过程，故 Q = 0'
        ],
        correctIndex: 0,
        translation: 'Q_p = ΔH，体积功由生成的 1 mol H₂(g) 克服外压做功产生',
        explanation: '“敞口容器”即外压恒为大气压，生成气体会推动空气膨胀对外做功（W < 0）。'
      },
      {
        id: 'c2',
        phrase: '放出热量 152.4 kJ',
        options: [
          '放热取负号：Δ_r H_m^⊖ = Q_p = -152.4 kJ·mol⁻¹',
          '放热取正号：Δ_r H_m^⊖ = +152.4 kJ·mol⁻¹',
          '该热量就是 ΔU = -152.4 kJ·mol⁻¹'
        ],
        correctIndex: 0,
        translation: 'Δ_r H_m^⊖ = -152.4 kJ·mol⁻¹',
        explanation: '系统向环境放热 Q < 0，且恒压下 Q_p = ΔH。'
      },
      {
        id: 'c3',
        phrase: '内能变 Δ_r U_m^⊖',
        options: [
          '可用 Δ_r U_m^⊖ = Δ_r H_m^⊖ - Δν_g RT（其中 Δν_g = 1）求解',
          '直接等于 -152.4 kJ·mol⁻¹',
          '等于 ΔH + Δν_g RT'
        ],
        correctIndex: 0,
        translation: 'ΔU = ΔH - Δν_g RT = -152.4 - (+1)×2.478 = -154.9 kJ·mol⁻¹',
        explanation: '注意方向：ΔH = ΔU + Δν_g RT，反解 ΔU 时要减去 Δν_g RT！'
      }
    ],
    formulaDecision: {
      prompt: '已知恒压反应热 ΔH 与温度 T，换算为热力学能变 ΔU 的公式是？',
      correctFormulaId: 'ch2-dh-du',
      distractors: [
        {
          formulaId: 'ch2-gibbs',
          whyWrong: '题目求 ΔU 而非 ΔG，且未涉及熵变 ΔS。'
        },
        {
          formulaId: 'ch2-hess',
          whyWrong: '题干未给各物质的生成焓，而是直接给了恒压反应热，应利用 ΔH 与 ΔU 的关系式。'
        }
      ],
      decisionSummary: '先由恒压敞口条件定 Q_p = ΔH = -152.4 kJ·mol⁻¹，再用 Δ_r H_m^⊖ = Δ_r U_m^⊖ + Δν_g RT 反求 ΔU。'
    },
    answerType: 'numeric',
    numericAnswer: -154.9,
    numericTolerance: 0.3,
    answerUnit: 'kJ·mol⁻¹',
    solutionSteps: [
      {
        title: '由恒压放热确定 Δ_r H_m^⊖ 与体积功 W',
        description: '敞口恒压下 Q_p = Δ_r H_m^⊖ = -152.4 kJ·mol⁻¹；生成 1 mol H₂(g)，系统膨胀对外做功 W = -pΔV ≈ -Δν_g RT = -2.48 kJ·mol⁻¹。',
        calculationLatex: 'W \\approx -\\Delta\\nu_g R T = -1 \\times 8.314\\times 10^{-3} \\times 298 = -2.48\\,\\text{kJ}\\cdot\\text{mol}^{-1}',
        formulaIds: ['ch2-enthalpy-qv-qp', 'ch2-volume-work'],
        clueIds: ['c1', 'c2']
      },
      {
        title: '代入公式求 Δ_r U_m^⊖',
        description: '既可用热力学第一定律 ΔU = Q + W，也可用 ΔH 与 ΔU 换算式，结果完全一致！',
        calculationLatex: '\\Delta_r U_m^\\ominus = \\Delta_r H_m^\\ominus - \\Delta\\nu_g R T = -152.4 - 2.48 = -154.9\\,\\text{kJ}\\cdot\\text{mol}^{-1}',
        formulaIds: ['ch2-dh-du', 'ch2-first-law'],
        clueIds: ['c3']
      }
    ],
    examSummary: '从结果看物理图像很清晰：反应放出 152.4 kJ 热量外，还额外耗费了 2.48 kJ 用来推开大气做功，所以总内能下降得更多（-154.9 kJ）！'
  },
  {
    id: 'prob-ch2-3',
    chapterId: 'ch2',
    title: '非标准态反应方向判定（等温方程应用）',
    domain: 'medical',
    difficulty: '进阶',
    stem: '298.15 K 下，某生物化学偶联反应简化模型 A(aq) + B(aq) ⇌ C(aq) 的标准吉布斯自由能变 Δ_r G_m^⊖ = +5.70 kJ·mol⁻¹。若细胞内维持初始浓度 c(A) = 0.50 mol·L⁻¹，c(B) = 0.20 mol·L⁻¹，c(C) = 0.0010 mol·L⁻¹，计算此时 Δ_r G_m（kJ·mol⁻¹）并判断反应方向。',
    stemSegments: [
      { text: '298.15 K 下，反应 A(aq) + B(aq) ⇌ C(aq) 的 ' },
      { text: 'Δ_r G_m^⊖ = +5.70 kJ·mol⁻¹', clueId: 'c1' },
      { text: '。若细胞内维持' },
      { text: 'c(A) = 0.50 mol·L⁻¹，c(B) = 0.20 mol·L⁻¹，c(C) = 0.0010 mol·L⁻¹', clueId: 'c2' },
      { text: '，计算此时 Δ_r G_m（kJ·mol⁻¹）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: 'Δ_r G_m^⊖ = +5.70 kJ·mol⁻¹',
        options: [
          '仅表示标准态（全为 1 mol·L⁻¹）下不能正向自发，不代表当前浓度下不能正向进行',
          '因为 ΔG° > 0，所以任何浓度下反应都不能正向进行',
          '说明反应速率极慢'
        ],
        correctIndex: 0,
        translation: '标准态自由能变为 +5.70 kJ·mol⁻¹，必须看非标准态 Δ_r G_m',
        explanation: '生化反应中很多“热力学不利（ΔG° > 0）”的步骤，正是靠细胞不断消耗产物 C（使 J ≪ 1）拉动其正向进行的！'
      },
      {
        id: 'c2',
        phrase: 'c(A) = 0.50 mol·L⁻¹，c(B) = 0.20 mol·L⁻¹，c(C) = 0.0010 mol·L⁻¹',
        options: [
          '反应商 J = c(C) / [c(A)·c(B)] = 0.0010 / (0.50 × 0.20) = 0.010',
          '反应商 J = [c(A)·c(B)] / c(C) = 100',
          '因为都是 aq，全部当纯液体忽略，J = 1'
        ],
        correctIndex: 0,
        translation: 'J = 0.010（分子为产物，分母为反应物，各除以 c^⊖=1）',
        explanation: '溶液溶质 (aq) 必须写入反应商 J！产物在分子，反应物在分母。'
      }
    ],
    formulaDecision: {
      prompt: '已知 Δ_r G_m^⊖ 和各物质实际浓度，求真实自由能变 Δ_r G_m 应选？',
      correctFormulaId: 'ch2-isotherm',
      distractors: [
        {
          formulaId: 'ch2-gibbs',
          whyWrong: 'ch2-gibbs 只能算出标准态 Δ_r G_m^⊖，无法反映具体浓度对方向的影响。'
        },
        {
          formulaId: 'ch2-first-law',
          whyWrong: '第一定律无法单独判断化学反应进行的方向。'
        }
      ],
      decisionSummary: '使用化学反应等温方程 Δ_r G_m = Δ_r G_m^⊖ + RT ln J，注意把 RT ln J 化为 kJ·mol⁻¹。'
    },
    answerType: 'numeric',
    numericAnswer: -5.72,
    numericTolerance: 0.15,
    answerUnit: 'kJ·mol⁻¹',
    solutionSteps: [
      {
        title: '计算反应商 J',
        description: '各溶质浓度除以标准浓度 c^⊖ = 1 mol·L⁻¹ 构成无量纲反应商 J。',
        calculationLatex: 'J = \\frac{c(\\text{C})/c^\\ominus}{[c(\\text{A})/c^\\ominus][c(\\text{B})/c^\\ominus]} = \\frac{0.0010}{0.50 \\times 0.20} = 0.010',
        formulaIds: ['ch2-isotherm'],
        clueIds: ['c2']
      },
      {
        title: '代入等温方程求解 Δ_r G_m',
        description: '注意 R = 8.314×10⁻³ kJ·mol⁻¹·K⁻¹，T = 298.15 K。',
        calculationLatex: '\\Delta_r G_m = 5.70 + 8.314\\times 10^{-3}\\times 298.15 \\times \\ln(0.010) = 5.70 - 11.42 = -5.72\\,\\text{kJ}\\cdot\\text{mol}^{-1}',
        formulaIds: ['ch2-isotherm'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: 'Δ_r G_m = -5.72 kJ·mol⁻¹ < 0，原本标准态不自发的反应，因产物浓度低（J = 0.01）成功拉动正向自发进行！'
  }
];
