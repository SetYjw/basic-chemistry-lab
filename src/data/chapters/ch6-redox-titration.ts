import type { Chapter, Formula, Problem } from '../../types/chemistry';

export const CH6_FORMULAS: Formula[] = [
  {
    id: 'ch6-emf',
    chapterId: 'ch6',
    sectionId: 'ch6-sec1',
    code: '6.1',
    name: '原电池电动势与反应自发判据',
    shortName: '电动势 E = E₊ - E₋',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'E^\\ominus = E_+^\\ominus - E_-^\\ominus\\;(\\text{标准态});\\qquad E = E_{\\text{正极(氧化剂)}} - E_{\\text{负极(还原剂)}} > 0\\;(\\text{正向自发})',
    mapLatex: 'E = E_+ - E_- > 0',
    summary: '在任意状态下，把一个氧化还原反应拆成两个电极（半反应），电势更高者作正极（得电子被还原），电势差即为电动势 E。',
    conditions: [
      '全部采用“标准还原电极电势”（即半反应均按 氧化型 + ze⁻ → 还原型 查表，绝对不可自己把表里的 E° 符号取反！）',
      '非标准态下必须先用能斯特方程算出各自的真实电极电势 E₊、E₋，再相减判断方向（E > 0 反应正向自发）'
    ],
    invalidWhen: [
      '把两个半反应的系数乘倍后，把电极电势 E 也跟着乘倍（错！电极电势 E 是强度性质，与计量数倍数无关！）',
      '在非标准态（浓度不是 1 mol/L 或 pH ≠ 0）下直接用 E° 判断方向而不算能斯特修正'
    ],
    unitTraps: [
      '电势 E 和电动势均以伏特（V）为单位，与电子转移数无关；算 ΔG° = -zFE° 时才乘以 z！'
    ],
    symbols: [
      { symbolLatex: 'E', meaning: '原电池电动势（反应向正极方向自发则 E > 0）', unit: 'V' },
      { symbolLatex: 'E_+, E_-', meaning: '正极（发生还原）与负极（发生氧化）的电极电势', unit: 'V', trapNote: '电极电势 E 是强度量，不能乘计量数！' }
    ],
    derivation: [
      {
        title: '由化学反应方向与电功关系导出',
        explanation: '原电池中电子自发从低电势（负极）流向高电势（正极），电势差 Δφ = E₊ - E₋ > 0 对应可对外做最大电功。',
        latex: 'E = \\varphi_+ - \\varphi_- = E_{\\text{被还原电对}} - E_{\\text{被氧化电对}}'
      }
    ],
    parentFormulaIds: [],
    examTips: '判别氧化还原自发方向铁律：按题目给定的方向写出“被还原电对（氧化剂）”和“被氧化电对（还原剂）”，用 E = E(氧化剂) - E(还原剂)，> 0 就自发，< 0 就不能自发！'
  },
  {
    id: 'ch6-nernst-gen',
    chapterId: 'ch6',
    sectionId: 'ch6-sec1',
    code: '6.2',
    name: '能斯特方程通用式（任意温度 T）',
    shortName: '能斯特通用式',
    tier: 2,
    tierLabel: '核心定律',
    latex: 'E = E^\\ominus + \\frac{R T}{z F}\\ln\\frac{\\prod [\\text{Ox}]^a}{\\prod [\\text{Red}]^b}',
    mapLatex: 'E = E^\\ominus + \\frac{RT}{zF}\\ln\\frac{[\\text{Ox}]^a}{[\\text{Red}]^b}',
    summary: '定量计算非标准态或任意温度 T 下的真实电极电势 E；揭示浓度、酸度（pH）、沉淀或配位对氧化还原能力的调控。',
    conditions: [
      '半反应按还原方向书写：a Ox + m H⁺ + z e⁻ ⇌ b Red + c H₂O',
      '只要有 H⁺（或 OH⁻）参与半反应，H⁺ 在氧化型一侧，必须按其计量数次幂写进分子 $[Ox]^a$ 中！（如 MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O 中 [H⁺]⁸ 在分子！）',
      '纯固体、纯液体及水不写入对数商中；气体代入分压 $p/p^\\ominus$'
    ],
    invalidWhen: [
      '非 298.15 K（例如题目给 37 °C = 310.15 K 或 50 °C）时仍套用 0.0592/z！必须回用通用式 RT/(zF)！',
      '把 ln 错算成 lg（通用式里若是 RT/(zF)，对数是自然对数 ln；换为 lg 需乘 2.303）'
    ],
    unitTraps: [
      'R = 8.314 J·mol⁻¹·K⁻¹，F = 96485 C·mol⁻¹（J/C = V），故算出的结果单位恰好是伏特（V）'
    ],
    symbols: [
      { symbolLatex: 'E', meaning: '任意状态电极电势', unit: 'V' },
      { symbolLatex: 'E^\\ominus', meaning: '标准还原电极电势', unit: 'V' },
      { symbolLatex: 'z', meaning: '半反应转移电子的物质的量', unit: '1' },
      { symbolLatex: 'F', meaning: '法拉第常数（96485 C·mol⁻¹）', unit: 'C·mol⁻¹' }
    ],
    derivation: [
      {
        title: '由化学反应等温方程与电功联系推导',
        explanation: '对半电池反应（配合标准氢电极），根据 [[formula:ch2-isotherm]] 及 $\\Delta_r G_m$ = -zFE，两边同除以 -zF。',
        latex: '-zFE = -zFE^\\ominus + RT\\ln\\frac{\\prod[\\text{Red}]^b}{\\prod[\\text{Ox}]^a} \\implies E = E^\\ominus + \\frac{RT}{zF}\\ln\\frac{\\prod[\\text{Ox}]^a}{\\prod[\\text{Red}]^b}',
        refFormulaIds: ['ch6-emf', 'ch2-isotherm']
      }
    ],
    parentFormulaIds: ['ch6-emf'],
    examTips: '遇到“298 K 以外的温度”（如体温 37 °C）立刻弃用 0.0592，启用 RT/(zF) ln(...)！注意正号前面是“氧化型在分子、还原型在分母”，别弄反！'
  },
  {
    id: 'ch6-nernst-298',
    chapterId: 'ch6',
    sectionId: 'ch6-sec1',
    code: '6.3',
    name: '298.15 K 能斯特方程简化式',
    shortName: '298K 能斯特简化式',
    tier: 4,
    tierLabel: '近似速算',
    latex: 'E = E^\\ominus + \\frac{0.0592\\,\\text{V}}{z}\\lg\\frac{\\prod [\\text{Ox}]^a}{\\prod [\\text{Red}]^b}\\quad (T = 298.15\\,\\text{K})',
    mapLatex: 'E = E^\\ominus + \\frac{0.0592}{z}\\lg\\frac{[\\text{Ox}]^a}{[\\text{Red}]^b}',
    summary: '考场计算 25 °C（298.15 K）电极电势的最常用速算公式；尤其适合结合 pH（直接转化为 -m·pH）的运算。',
    conditions: [
      '温度严格限定为 298.15 K（25 °C），此时 2.303 RT / F = 0.05916 ≈ 0.0592 V',
      '对数函数是常用对数 lg（以 10 为底），不再是自然对数 ln'
    ],
    invalidWhen: [
      '题目明确给定其他温度（如 310 K 或 373 K）时强行用 0.0592',
      '误用自然对数 ln 代入 0.0592/z（会多出 2.303 倍！）',
      '忘记把 $[H^+]^m$ 写入分子导致无法看出 pH 对氧化能力的影响'
    ],
    unitTraps: [
      '含 H⁺ 的半反应速算技巧：把 $\\lg ([H^+]^m)$ 拆成 -m·pH！例如 MnO₄⁻/Mn²⁺ 中 m=8, z=5，pH 每增大 1，电势下降 (8/5)×0.0592 ≈ 0.0947 V！'
    ],
    symbols: [
      { symbolLatex: '0.0592', meaning: '298.15 K 时 2.303 RT / F 的常数', unit: 'V', trapNote: '仅限 298.15 K！' },
      { symbolLatex: 'z', meaning: '电极半反应中得失电子数', unit: '1' }
    ],
    derivation: [
      {
        title: '将 T = 298.15 K 及 ln = 2.303 lg 代入通用式',
        explanation: '计算 [[formula:ch6-nernst-gen]] 中常系数 2.303 × 8.314 × 298.15 / 96485 ≈ 0.05916 V。',
        latex: '\\frac{2.303\\,R T}{F} = \\frac{2.303 \\times 8.314 \\times 298.15}{96485} = 0.05916\\,\\text{V} \\approx 0.0592\\,\\text{V}',
        refFormulaIds: ['ch6-nernst-gen']
      }
    ],
    parentFormulaIds: ['ch6-nernst-gen'],
    examTips: '验证常识：氧化剂浓度增大（或介质 H⁺ 增大）→ 分子变大 → E 变正 → 氧化能力增强！'
  },
  {
    id: 'ch6-electro-thermo',
    chapterId: 'ch6',
    sectionId: 'ch6-sec2',
    code: '6.4',
    name: '电化学-热力学-平衡总枢纽方程',
    shortName: 'ΔG° = -zFE° 与 K°',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\Delta_r G_m^\\ominus = -z F E^\\ominus,\\qquad \\lg K^\\ominus = \\frac{z\\, E^\\ominus}{0.0592}\\;(298.15\\,\\text{K})',
    mapLatex: '\\Delta_r G_m^\\ominus = -zFE^\\ominus',
    summary: '全书四大模块终极联网枢纽：打通“电化学 E° — 热力学 ΔG° — 化学平衡 K°”，可由电极电势直接求氧化还原/沉淀/配位反应的 K°！',
    conditions: [
      'z 必须是配平后的总反应中正负极转移的电子数最小公倍数（如 2MnO₄⁻ + 5C₂O₄²⁻ 中 z = 10！）',
      '$\\lg K^\\ominus = z E^\\ominus / 0.0592$ 仅适用于 298.15 K（其他温度用 zFE° / (2.303 RT)）'
    ],
    invalidWhen: [
      '总反应配平后电子数 z 没取对（如把正极 z₁=2, 负极 z₂=3 错代成 z=2 或 3，其实应为 z=6！）',
      '用 $\\Delta_r G_m^\\ominus$ = -zFE° 算出的单位是 J·mol⁻¹，却误当成 kJ·mol⁻¹'
    ],
    unitTraps: [
      '$\\Delta_r G_m^\\ominus$ = -z × 96485 × E° 算出单位为 J·mol⁻¹（如 z=2, E°=1.10 V → -212267 J·mol⁻¹ = -212.3 kJ·mol⁻¹）'
    ],
    symbols: [
      { symbolLatex: 'z', meaning: '配平总反应转移的电子总物质的量', unit: '1', trapNote: '必须匹配所写总反应计量数！' },
      { symbolLatex: 'F', meaning: '法拉第常数 96485', unit: 'C·mol⁻¹' },
      { symbolLatex: 'K^\\ominus', meaning: '该氧化还原总反应的标准平衡常数', unit: '1' }
    ],
    derivation: [
      {
        title: '由 ΔG° 与可逆电功关系导出',
        explanation: '等温恒压下体系可做的最大非体积功等于 $\\Delta_r G_m$，原电池电功 $W\'_{max}$ = -zFE，故 $\\Delta_r G_m^\\ominus$ = -$zFE^\\ominus$；再结合 [[formula:ch3-dg-k]] 得 $K^\\ominus$。',
        latex: '-zFE^\\ominus = -RT\\ln K^\\ominus \\implies \\lg K^\\ominus = \\frac{zFE^\\ominus}{2.303\\,RT} \\xrightarrow{298.15\\,\\text{K}} \\frac{z E^\\ominus}{0.0592}',
        refFormulaIds: ['ch6-emf', 'ch6-nernst-298', 'ch3-dg-k']
      }
    ],
    parentFormulaIds: ['ch6-emf', 'ch6-nernst-298'],
    examTips: '甚至能跨章求难溶盐 $K_{\\text{sp}}^\\ominus$ 或配合物 $K_f^\\ominus$：只要凑出“目标反应 = 正极还原 + 负极氧化”，算出 E° 就能秒出 K°！'
  },
  {
    id: 'ch6-latimer',
    chapterId: 'ch6',
    sectionId: 'ch6-sec2',
    code: '6.5',
    name: '元素电势图（Latimer 图）跨步电势与歧化判据',
    shortName: '元素电势图 E₃°',
    tier: 3,
    tierLabel: '推导变体',
    latex: 'A \\xrightarrow{E_1^\\ominus,\\,z_1} B \\xrightarrow{E_2^\\ominus,\\,z_2} C:\\qquad E_3^\\ominus(A/C) = \\frac{z_1 E_1^\\ominus + z_2 E_2^\\ominus}{z_1 + z_2}',
    mapLatex: 'E_3^\\ominus = \\frac{z_1 E_1^\\ominus + z_2 E_2^\\ominus}{z_1 + z_2}',
    summary: '利用吉布斯自由能的状态函数可加性，由相邻两步的标准电极电势求跨步电势，并快速判定中间价态能否发生歧化！',
    conditions: [
      '两步电极电势必须在同一介质（全为酸标 $E_A^\\ominus$ 或全为碱标 $E_B^\\ominus$）与同一温度下',
      '歧化判据：在元素电势图（左高价→右低价）中，若 $E_{\\text{右}}^\\ominus > E_{\\text{左}}^\\ominus$（“右大左小”），则中间物种 B 自发发生歧化（B → A + C）！'
    ],
    invalidWhen: [
      '把非强度量 ΔG° 的可加性误当成电势 E° 可以直接相加（绝对不能 E₃° = E₁° + E₂°，必须按电子数 z 加权平均！）',
      '在酸性图里混用碱性数据'
    ],
    unitTraps: [
      '记忆方式：电势 E° 不能加，但 z·E°（即 -ΔG°/F）可以加！所以 z₃ E₃° = z₁ E₁° + z₂ E₂°。'
    ],
    symbols: [
      { symbolLatex: 'z_1, z_2', meaning: 'A→B 与 B→C 的转移电子数', unit: '1' },
      { symbolLatex: 'E_1^\\ominus, E_2^\\ominus', meaning: '对应相邻电对的标准电极电势', unit: 'V' },
      { symbolLatex: 'E_3^\\ominus', meaning: '跨步电对 A/C 的标准电极电势', unit: 'V' }
    ],
    derivation: [
      {
        title: '由 ΔG° 具有加和性导出加权平均式',
        explanation: '总反应 A + (z₁+z₂)e⁻ → C 等于两步半反应之和，故 $\\Delta_r G_3^\\ominus = \\Delta_r G_1^\\ominus + \\Delta_r G_2^\\ominus$，套用 [[formula:ch6-electro-thermo]] 消去 -F。',
        latex: '-(z_1 + z_2)F E_3^\\ominus = -z_1 F E_1^\\ominus - z_2 F E_2^\\ominus \\implies E_3^\\ominus = \\frac{z_1 E_1^\\ominus + z_2 E_2^\\ominus}{z_1 + z_2}',
        refFormulaIds: ['ch6-electro-thermo']
      }
    ],
    parentFormulaIds: ['ch6-electro-thermo'],
    examTips: '判断歧化秒杀口诀：“左高（价）右低（价），中间物种看两边——右大就歧化，左大能归中！”'
  },
  {
    id: 'ch6-titration',
    chapterId: 'ch6',
    sectionId: 'ch6-sec3',
    code: '6.6',
    name: '滴定分析化学计量比与含量计算通式',
    shortName: '滴定计量与含量',
    tier: 2,
    tierLabel: '核心定律',
    latex: 'a T + b A \\to \\text{产物}:\\quad \\frac{n(T)}{a} = \\frac{n(A)}{b} \\implies \\frac{c_T V_T}{a} = \\frac{c_A V_A}{b},\\qquad w_A = \\frac{\\frac{b}{a} c_T V_T M_A \\times 10^{-3}}{m_{\\text{样}}}\\times 100\\%',
    mapLatex: '\\frac{c_T V_T}{a} = \\frac{c_A V_A}{b}',
    summary: '涵盖酸碱滴定、EDTA 配位滴定（1:1）及高锰酸钾/重铬酸钾氧化还原滴定的通用定量计算式。',
    conditions: [
      '到达化学计量点（假设终点误差可忽略，即滴定终点 ≈ 化学计量点）',
      '若样品先溶解在容量瓶（如定容至 $V_{\\text{总}} = 250$ mL），再移液管取出 $V_{\\text{分}} = 25.00$ mL 滴定，最终算原样品总含量时必须乘稀释倍数（$V_{\\text{总}} / V_{\\text{分}} = 10$）！'
    ],
    invalidWhen: [
      '强氧化还原滴定（如 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → …）忘记计量比 a:b = 2:5 而直接按 1:1 算！',
      '移液管取样 25.00 mL/250 mL 时漏乘 10 倍稀释倍数'
    ],
    unitTraps: [
      '$V_T$ 常给 mL，务必 ×10⁻³ 转为 L（或分子分母同用 mmol），这样乘以 $M_A$ (g·mol⁻¹) 才是克（g）！'
    ],
    symbols: [
      { symbolLatex: 'a, b', meaning: '滴定反应中滴定剂 T 与待测物 A 的计量数', unit: '1', trapNote: '先写配平反应再找 a:b！' },
      { symbolLatex: 'c_T, V_T', meaning: '标准滴定液浓度与消耗体积', unit: 'mol·L⁻¹ 与 mL/L' },
      { symbolLatex: 'w_A', meaning: '样品中待测组分质量分数', unit: '%' }
    ],
    derivation: [
      {
        title: '由化学反应计量关系导出物质的量比',
        explanation: '化学计量点处投入的 T 与消耗的 A 严格满足反应方程式摩尔比 a:b。',
        latex: 'n(A) = \\frac{b}{a} n(T) = \\frac{b}{a} c_T V_T\\;(V_T\\text{用 L})'
      }
    ],
    parentFormulaIds: [],
    examTips: '滴定计算“三步防错链”：① 先配平反应找准 a:b（EDTA 是 1:1，KMnO₄ 滴 H₂O₂/C₂O₄²⁻ 是 2:5，KMnO₄ 滴 Fe²⁺ 是 1:5）；② 检查有无移液稀释倍数；③ mL 别忘乘 10⁻³！'
  },
  {
    id: 'ch6-titration-ep',
    chapterId: 'ch6',
    sectionId: 'ch6-sec3',
    code: '6.7',
    name: '滴定化学计量点 pH 与指示剂选择原则',
    shortName: '计量点 pH 与指示剂',
    tier: 4,
    tierLabel: '近似速算',
    latex: '\\text{强碱滴定一元弱酸：}[\\text{OH}^-]_{\\text{sp}} = \\sqrt{c_{\\text{sp}}(\\text{A}^-)\\cdot\\frac{K_w^\\ominus}{K_a^\\ominus}};\\qquad \\text{指示剂变色点落入滴定突跃范围内}',
    mapLatex: '[\\text{OH}^-]_{\\text{sp}} = \\sqrt{c_{\\text{sp}}\\frac{K_w^\\ominus}{K_a^\\ominus}}',
    summary: '定量判断酸碱滴定终点溶液酸碱性及合理选择指示剂（酚酞 8.2–10.0 vs 甲基橙 3.1–4.4）。',
    conditions: [
      '计量点浓度 $c_{\\text{sp}}$ = ($c_{\\text{酸}} V_{\\text{酸}}$) / ($V_{\\text{酸}} + V_{\\text{碱}}$)（别忘了体积相加稀释了！）',
      '一元弱酸能被强碱直接准确滴定的可行性判据：$c_{\\text{酸}} \\cdot K_a^\\ominus \\ge 10^{-8}$（才能产生足够大的 pH 突跃）'
    ],
    invalidWhen: [
      '强碱滴定弱酸（如 NaOH 滴 HAc）计量点生成 NaAc 显碱性（pH ≈ 8.7），却选用了酸性变色的甲基橙（会产生巨大负误差！）',
      '计算计量点浓度 $c_{\\text{sp}}$ 时忘记把酸与碱体积相加（等浓度等体积中和时，盐浓度 $c_{\\text{sp}}$ 是原酸浓度的一半！）'
    ],
    unitTraps: [
      '常见误区：0.10 mol/L NaOH 滴定 0.10 mol/L HAc，计量点 NaAc 浓度是 0.050 mol/L，不是 0.10 mol/L！'
    ],
    symbols: [
      { symbolLatex: 'c_{\\text{sp}}', meaning: '化学计量点处生成盐的浓度', unit: 'mol·L⁻¹', trapNote: '必须除以 ($V_{\\text{酸}} + V_{\\text{碱}}$)！' }
    ],
    derivation: [
      {
        title: '化学计量点转化为纯弱酸盐水解问题',
        explanation: '强碱与弱酸恰好 1:1 完全反应后溶液即纯粹的 NaA 溶液，套用 [[formula:ch4-kw-conj]] 与 [[formula:ch4-weak-simple]] 计算计量点 pH。',
        latex: 'c_{\\text{sp}} = \\frac{c_0 V_0}{V_0 + V_{\\text{sp}}},\\quad [\\text{OH}^-]_{\\text{sp}} = \\sqrt{c_{\\text{sp}}\\frac{K_w^\\ominus}{K_a^\\ominus}}',
        refFormulaIds: ['ch6-titration', 'ch4-kw-conj', 'ch4-weak-simple']
      }
    ],
    parentFormulaIds: ['ch6-titration'],
    examTips: '酸碱滴定选指示剂口诀：“强碱滴弱酸，计量点偏碱，必选酚酞；强酸滴弱碱，计量点偏酸，必选甲基橙/甲基红；强酸强碱互滴，突跃宽（4.3~9.7），酚酞甲基橙皆可！”'
  }
];

export const CH6_CHAPTER: Chapter = {
  id: 'ch6',
  number: 6,
  title: '第 6 章 氧化还原、电极电势与滴定分析计算',
  shortTitle: '电化学与滴定',
  subtitle: '能斯特方程、E°/ΔG°/K° 枢纽、元素电势图与滴定分析',
  examWeight: '压轴大题终极考场（约 18~22 分）',
  overview:
    '本章把前面所有的热力学（ΔG°）、平衡（K°）、酸碱（pH 影响 E）和定量分析（滴定计量）融会贯通。考场最关键的是分清 298 K 简化式与通用式，算 ΔG° = -zFE° 时把配平总电子数 z 找准，并在滴定计算中守住计量比与稀释倍数。',
  coreIdea: '所有氧化还原平衡最终通过能斯特方程与 ΔG° = -zFE° 接通热力学与 K°；滴定计算核心是“配平比 + 稀释倍数”。',
  sections: [
    {
      id: 'ch6-sec1',
      title: '6.1 原电池电动势与能斯特方程',
      subtitle: '正负电势判断方向与 pH/浓度对电极电势的调控',
      keyPoints: [
        '高电势电对作氧化剂（正极得电子），低电势电对作还原剂（负极失电子）。',
        '凡有 H⁺ 参加的半反应，H⁺ 在氧化型侧（分子），溶液 pH 升高使 E 显著降低（氧化性变弱）。'
      ],
      formulaIds: ['ch6-emf', 'ch6-nernst-gen', 'ch6-nernst-298'],
      examples: [
        {
          id: 'ch6-ex1',
          title: '例题 6.1：pH 调控电极电势反转氧化还原方向（经典考题）',
          domain: 'general',
          stem: '已知 298.15 K 时，E°(AsO₄³⁻/AsO₂⁻) = +0.560 V（在酸中半反应为 H₃AsO₄ + 2H⁺ + 2e⁻ ⇌ HAsO₂ + 2H₂O），E°(I₂/I⁻) = +0.535 V。若维持溶液其余组分均处于标准态浓度（均为 1.0 mol·L⁻¹），仅调节 pH：(1) pH = 0 时反应朝哪个方向进行？(2) pH = 8.0 时，I₂ 能否将三价砷氧化为五价砷？',
          clues: [
            { id: 'c1', phrase: 'H₃AsO₄ + 2H⁺ + 2e⁻ ⇌ HAsO₂ + 2H₂O', translation: 'z = 2，有 2 个 H⁺ 参与氧化型一侧，pH 变化会大幅改变砷电对的电势！' },
            { id: 'c2', phrase: 'E°(I₂/I⁻) = +0.535 V（不随 pH 改变）', translation: 'I₂/I⁻ 半反应无 H⁺ 参加，且其余组分浓度为 1.0 mol/L，故其真实电势恒为 +0.535 V' }
          ],
          steps: [
            {
              title: '比较 pH = 0（标准态）时的反应方向',
              description: 'pH = 0 即 [H⁺] = 1.0 mol·L⁻¹，均为标准态：E(As) = +0.560 V > E(I₂) = +0.535 V。',
              calculationLatex: 'E = 0.560 - 0.535 = +0.025\\,\\text{V} > 0 \\implies \\text{H}_3\\text{AsO}_4\\text{ 氧化 }\\text{I}^-\\text{ 生成 }\\text{I}_2',
              formulaIds: ['ch6-emf'],
              clueIds: ['c1', 'c2']
            },
            {
              title: '用 298 K 能斯特方程求 pH = 8.0 时砷电对电势',
              description: '注意 z = 2，[H⁺]² 在分子，其余浓度均为 1.0，代入能斯特简化式。',
              calculationLatex: 'E(\\text{As}) = 0.560 + \\frac{0.0592}{2}\\lg(10^{-8})^2 = 0.560 - 0.0592\\times 8 = +0.0864\\,\\text{V}',
              formulaIds: ['ch6-nernst-298'],
              clueIds: ['c1']
            },
            {
              title: '比较 pH = 8.0 时的两极电势判断新方向',
              description: '此时 E(I₂/I⁻) = +0.535 V 远高于 E(As) = +0.0864 V，方向彻底反转！',
              calculationLatex: 'E = 0.535 - 0.0864 = +0.449\\,\\text{V} > 0 \\implies \\text{I}_2\\text{ 能定量氧化三价砷！}',
              formulaIds: ['ch6-emf'],
              clueIds: ['c2']
            }
          ],
          finalAnswer: '(1) pH=0 时五价砷氧化 I⁻；(2) 调至 pH=8.0 后，I₂ 反而能定量氧化三价砷（这正是碘量法测砷酸/亚砷酸的滴定基础！）'
        }
      ]
    },
    {
      id: 'ch6-sec2',
      title: '6.2 电化学与热力学、平衡的枢纽及元素电势图',
      subtitle: 'ΔG° = -zFE°、lg K° 计算与 Latimer 图歧化判断',
      keyPoints: [
        '求 K° 切记确定配平总反应中的转移电子数 z。',
        '元素电势图按化合价从左到右降低排列，只要右边的电势大于左边（$E_{\\text{右}} > E_{\\text{左}}$），中间物种就自发歧化。'
      ],
      formulaIds: ['ch6-electro-thermo', 'ch6-latimer'],
      examples: []
    },
    {
      id: 'ch6-sec3',
      title: '6.3 滴定分析化学计量计算与指示剂选择',
      subtitle: '结合临床/工业含量测定的核心定量防错规范',
      keyPoints: [
        '滴定前先明确反应化学计量数比 a:b 及是否有容量瓶定容稀释倍数。',
        '强碱滴弱酸选酚酞（碱性变色），强酸滴弱碱选甲基橙（酸性变色）。'
      ],
      formulaIds: ['ch6-titration', 'ch6-titration-ep'],
      examples: [
        {
          id: 'ch6-ex2',
          title: '例题 6.2：高锰酸钾法测定医用双氧水中 H₂O₂ 质量浓度（医学/分析高频）',
          domain: 'medical',
          stem: '准确移取某医用双氧水（H₂O₂）试样 10.00 mL，置于 250 mL 容量瓶中定容摇匀。用移液管移取 25.00 mL 稀释液至锥形瓶中，加 H₂SO₄ 酸化后，用 0.0200 mol·L⁻¹ KMnO₄ 标准溶液滴定至微红色 30 s 不褪色，消耗 KMnO₄ 体积为 22.00 mL。求原双氧水试样中 H₂O₂（M = 34.0 g·mol⁻¹）的质量浓度（g·L⁻¹）。',
          clues: [
            { id: 'c1', phrase: 'KMnO₄ 滴定酸化 H₂O₂', translation: '配平反应：2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂↑ + 8H₂O，故 n(MnO₄⁻):n(H₂O₂) = 2:5！' },
            { id: 'c2', phrase: '取 10.00 mL … 250 mL 定容 … 移取 25.00 mL', translation: '分取了总定容液的 25.00/250 = 1/10，求原 10.00 mL 试样总物质的量需乘 10 倍！' }
          ],
          steps: [
            {
              title: '计算 25.00 mL 稀释液中 H₂O₂ 的物质的量',
              description: '先算消耗的 n(KMnO₄)，再乘以计量比 5/2。',
              calculationLatex: 'n(\\text{H}_2\\text{O}_2)_{\\text{25 mL}} = \\frac{5}{2} \\times 0.0200\\,\\text{mol}\\cdot\\text{L}^{-1} \\times 22.00\\times 10^{-3}\\,\\text{L} = 1.10\\times 10^{-3}\\,\\text{mol}',
              formulaIds: ['ch6-titration'],
              clueIds: ['c1']
            },
            {
              title: '还原 10 倍稀释倍数并求原试样质量浓度',
              description: '250 mL 总定容液（即原 10.00 mL 试样）含 H₂O₂ 为 10 × 1.10×10⁻³ = 0.0110 mol，除以原样体积 0.01000 L 再乘 M。',
              calculationLatex: '\\rho(\\text{H}_2\\text{O}_2) = \\frac{10 \\times 1.10\\times 10^{-3}\\,\\text{mol} \\times 34.0\\,\\text{g}\\cdot\\text{mol}^{-1}}{10.00\\times 10^{-3}\\,\\text{L}} = 37.4\\,\\text{g}\\cdot\\text{L}^{-1}',
              formulaIds: ['ch6-titration'],
              clueIds: ['c2']
            }
          ],
          finalAnswer: '原医用双氧水中 H₂O₂ 质量浓度为 37.4 g·L⁻¹（约 3.7%）'
        }
      ]
    }
  ]
};

export const CH6_PROBLEMS: Problem[] = [
  {
    id: 'prob-ch6-1',
    chapterId: 'ch6',
    sectionId: 'ch6-sec1',
    angleTag: 'pH 调控电势',
    title: '非标准态能斯特计算与 pH 对 MnO₄⁻ 电极电势的影响',
    domain: 'general',
    difficulty: '进阶',
    stem: '在 298.15 K 时，已知 E°(MnO₄⁻/Mn²⁺) = +1.51 V。若溶液中 [MnO₄⁻] = 0.10 mol·L⁻¹，[Mn²⁺] = 0.10 mol·L⁻¹，但溶液 pH = 4.00，求此时该电对的电极电势 E（V）。',
    stemSegments: [
      { text: '在 ' },
      { text: '298.15 K', clueId: 'c1' },
      { text: ' 时，已知 E°(MnO₄⁻/Mn²⁺) = +1.51 V。若溶液中 ' },
      { text: '[MnO₄⁻] = 0.10 mol·L⁻¹，[Mn²⁺] = 0.10 mol·L⁻¹', clueId: 'c2' },
      { text: '，但溶液 ' },
      { text: 'pH = 4.00', clueId: 'c3' },
      { text: '，求此时该电对的电极电势 E（V）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '298.15 K',
        options: [
          '满足 298.15 K 条件，可使用 0.0592/z 简化能斯特方程',
          '必须使用通用式，不可用 0.0592',
          '表示标准状态'
        ],
        correctIndex: 0,
        translation: 'T = 298.15 K ⟹ 可使用 0.0592/z 简化式',
        explanation: '仅当明确为 298.15 K（25 °C）时，2.303 RT/F = 0.0592 V 成立。'
      },
      {
        id: 'c2',
        phrase: '[MnO₄⁻] = 0.10 mol·L⁻¹，[Mn²⁺] = 0.10 mol·L⁻¹',
        options: [
          '半反应为 MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O（z = 5），且 [MnO₄⁻]/[Mn²⁺] = 1',
          '转移电子数 z = 2',
          '0.10 与 0.10 不相等不能约分'
        ],
        correctIndex: 0,
        translation: 'z = 5，分子 [MnO₄⁻] 与分母 [Mn²⁺] 均为 0.10，比值为 1',
        explanation: '关键在于把酸性条件下 MnO₄⁻ → Mn²⁺ 的半反应配平对：Mn 从 +7 降到 +2 得 5e⁻，需 8 个 H⁺ 结合 4 个氧生成 4H₂O！'
      },
      {
        id: 'c3',
        phrase: 'pH = 4.00',
        options: [
          '[H⁺] = 10⁻⁴ mol·L⁻¹，因 8H⁺ 在氧化型分子侧，对数项含 (10⁻⁴)⁸ = 10⁻³²',
          'H⁺ 在分母上，写为 1/(10⁻⁴)⁸',
          'pH 不影响电极电势'
        ],
        correctIndex: 0,
        translation: '[H⁺] = 10⁻⁴，lg([H⁺]⁸) = 8 × (-4) = -32',
        explanation: 'pH 增大（变偏中性），H⁺ 浓度骤降，高锰酸钾氧化能力急剧下降（从 1.51 V 跌到 1.13 V）。'
      }
    ],
    formulaDecision: {
      prompt: '求 298.15 K 非标准态且受 pH 影响的电极电势 E，应选？',
      correctFormulaId: 'ch6-nernst-298',
      distractors: [
        {
          formulaId: 'ch6-emf',
          whyWrong: 'E = E₊ - E₋ 求的是电池电动势，这里只问单个电极电对在 pH=4 时的电极电势。'
        },
        {
          formulaId: 'ch6-latimer',
          whyWrong: '元素电势图用于计算标准态跨步电势，不处理非标准 pH。'
        }
      ],
      decisionSummary: '写出配平半反应 MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O，代入 298 K 能斯特简化式（注意 [H⁺] 的 8 次方！）。'
    },
    answerType: 'numeric',
    numericAnswer: 1.13,
    numericTolerance: 0.02,
    answerUnit: 'V',
    solutionSteps: [
      {
        title: '写出配平半反应及能斯特表达式',
        description: 'MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O，z = 5，8 个 H⁺ 在分子端。',
        calculationLatex: 'E = E^\\ominus + \\frac{0.0592}{5}\\lg\\frac{[\\text{MnO}_4^-][\\text{H}^+]^8}{[\\text{Mn}^{2+}]}',
        formulaIds: ['ch6-nernst-298'],
        clueIds: ['c1', 'c2']
      },
      {
        title: '代入各浓度计算结果',
        description: '[MnO₄⁻]/[Mn²⁺] = 1，[H⁺] = 10⁻⁴ mol·L⁻¹。',
        calculationLatex: 'E = 1.51 + \\frac{0.0592}{5}\\lg(10^{-4})^8 = 1.51 - \\frac{0.0592\\times 32}{5} = 1.51 - 0.379 = +1.13\\,\\text{V}',
        formulaIds: ['ch6-nernst-298'],
        clueIds: ['c3']
      }
    ],
    examSummary: '记住经典实验现象的物理本质：酸性 KMnO₄ 氧化 Cl⁻（E°=1.36 V）能反应，就是因为酸度高；调到 pH=4 时 E 跌到 1.13 V 就氧化不动 Cl⁻ 了！'
  },
  {
    id: 'prob-ch6-2',
    chapterId: 'ch6',
    sectionId: 'ch6-sec2',
    angleTag: 'Latimer 图跨步',
    title: '元素电势图跨步计算与歧化稳定性判断',
    domain: 'general',
    difficulty: '基础',
    stem: '已知酸性溶液中锰元素部分 Latimer 图如下：MnO₄⁻ —(+0.56 V)→ MnO₄²⁻ —(+2.26 V)→ MnO₂ —(+0.95 V)→ Mn³⁺ —(+1.51 V)→ Mn²⁺。计算跨步电对 MnO₄⁻ / MnO₂ 的标准电极电势 E°（V），并判断酸性条件下 MnO₄²⁻ 能否稳定存在？',
    stemSegments: [
      { text: '酸性 Latimer 图：' },
      { text: 'MnO₄⁻ —(+0.56 V)→ MnO₄²⁻ —(+2.26 V)→ MnO₂', clueId: 'c1' },
      { text: '。计算跨步电对 MnO₄⁻ / MnO₂ 的 E°（V），并判断酸性条件下 ' },
      { text: 'MnO₄²⁻ 能否稳定存在', clueId: 'c2' },
      { text: '。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: 'MnO₄⁻ —(+0.56 V)→ MnO₄²⁻ —(+2.26 V)→ MnO₂',
        options: [
          'Mn(+7) → Mn(+6) 得 z₁ = 1 e⁻，Mn(+6) → Mn(+4) 得 z₂ = 2 e⁻，共 z = 3 e⁻',
          '直接把两步电势求算术平均 (0.56 + 2.26)/2 = 1.41 V',
          '直接相加 0.56 + 2.26 = 2.82 V'
        ],
        correctIndex: 0,
        translation: 'z₁ = 1 (E₁°=0.56 V)，z₂ = 2 (E₂°=2.26 V)，须用电子数加权平均',
        explanation: '超级高频错误就是直接求算术平均或直接相加！电势不是广度性质，必须乘以各自的电子数 z 再除以总电子数！'
      },
      {
        id: 'c2',
        phrase: 'MnO₄²⁻ 能否稳定存在',
        options: [
          '$E_{\\text{右}}^\\ominus$ (+2.26 V) > $E_{\\text{左}}^\\ominus$ (+0.56 V)，右大左小，MnO₄²⁻ 自发歧化，不能稳定存在',
          '$E_{\\text{右}}^\\ominus > E_{\\text{左}}^\\ominus$，所以非常稳定',
          '需查温度才能判断'
        ],
        correctIndex: 0,
        translation: '$E_{\\text{右}}^\\ominus$ = +2.26 $V > E_{\\text{左}}^\\ominus$ = +0.56 V ⟹ 剧烈歧化为 MnO₄⁻ 和 MnO₂',
        explanation: '这正是中学/大学实验“锰酸钾（墨绿色）加酸立刻歧化出高锰酸钾（紫红）和二氧化锰（褐黑沉淀）”的热力学解释！'
      }
    ],
    formulaDecision: {
      prompt: '根据相邻物种的标准电极电势求跨步电对的 E°，应使用？',
      correctFormulaId: 'ch6-latimer',
      distractors: [
        {
          formulaId: 'ch6-nernst-298',
          whyWrong: '各电对均处于酸性标准态，不需要浓度的对数修正。'
        },
        {
          formulaId: 'ch6-emf',
          whyWrong: '$E_+ - E_-$ 求的是完整电池反应电动势（相减），而跨步是把两个同方向还原半反应合并，需要按 z 加权平均。'
        }
      ],
      decisionSummary: '使用元素电势图加权公式 E₃° = (z₁E₁° + z₂E₂°) / (z₁ + z₂)，再用“右大左小就歧化”判断中间态。'
    },
    answerType: 'numeric',
    numericAnswer: 1.69,
    numericTolerance: 0.02,
    answerUnit: 'V（跨步 E°(MnO₄⁻/MnO₂)）',
    solutionSteps: [
      {
        title: '确定各步化合价变化及转移电子数',
        description: 'MnO₄⁻(+7) → MnO₄²⁻(+6) 为 z₁=1；MnO₄²⁻(+6) → MnO₂(+4) 为 z₂=2；总跃迁 z₁+z₂=3。',
        calculationLatex: 'E^\\ominus(\\text{MnO}_4^-/\\text{MnO}_2) = \\frac{1\\times 0.56 + 2\\times 2.26}{1 + 2} = \\frac{5.08}{3} \\approx +1.69\\,\\text{V}',
        formulaIds: ['ch6-latimer'],
        clueIds: ['c1']
      },
      {
        title: '判定中间价态 MnO₄²⁻ 的歧化倾向',
        description: '比较 MnO₄²⁻ 左右电对：$E_{\\text{右}}^\\ominus(+2.26 V) > E_{\\text{左}}^\\ominus(+0.56 V)$，电动势 E = 2.26 - 0.56 = +1.70 V > 0，故在酸性中彻底歧化。',
        calculationLatex: '3\\,\\text{MnO}_4^{2-} + 4\\,\\text{H}^+ \\longrightarrow 2\\,\\text{MnO}_4^- + \\text{MnO}_2\\downarrow + 2\\,\\text{H}_2\\text{O}',
        formulaIds: ['ch6-latimer', 'ch6-emf'],
        clueIds: ['c2']
      }
    ],
    examSummary: '一图两用：求跨步先找 z₁、z₂ 做加权；判歧化直接盯紧目标物种“右大左小”！'
  },
  {
    id: 'prob-ch6-3',
    chapterId: 'ch6',
    sectionId: 'ch6-sec2',
    angleTag: '电动势求 K°',
    title: '由电动势 E° 跨章求解反应标准平衡常数 K°',
    domain: 'engineering',
    difficulty: '进阶',
    stem: '298.15 K 时，已知 E°(Fe³⁺/Fe²⁺) = +0.771 V，E°(I₂/I⁻) = +0.535 V。写出反应 2Fe³⁺ + 2I⁻ ⇌ 2Fe²⁺ + I₂ 的标准电动势 E°，并计算该反应在 298.15 K 下的标准平衡常数 $K^\\ominus$。（注：按科学计数法或约数选择）',
    stemSegments: [
      { text: '298.15 K 时，已知 E°(Fe³⁺/Fe²⁺) = +0.771 V，E°(I₂/I⁻) = +0.535 V。反应 ' },
      { text: '2Fe³⁺ + 2I⁻ ⇌ 2Fe²⁺ + I₂', clueId: 'c1' },
      { text: ' 在 ' },
      { text: '298.15 K', clueId: 'c2' },
      { text: ' 下的标准平衡常数 $K^\\ominus$ 约为多少？' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '2Fe³⁺ + 2I⁻ ⇌ 2Fe²⁺ + I₂',
        options: [
          '正极 Fe³⁺/Fe²⁺，负极 I₂/I⁻，整个配平反应转移电子数 z = 2，E° = 0.771 - 0.535 = +0.236 V',
          'z = 1，因为 Fe³⁺ 只得到 1 个电子',
          '因为反应系数乘了 2，所以 E° 要乘 2 变成 1.542 - 1.070 = +0.472 V'
        ],
        correctIndex: 0,
        translation: 'E° = +0.236 V（不可乘 2！），配平总反应转移电子数 z = 2',
        explanation: '超级经典双坑：① E° 是强度量，系数翻倍它也不变；② 算 K° 或 ΔG° 时，z 必须匹配题目写出的总方程式（2Fe³⁺ 得 2e⁻，z = 2）！'
      },
      {
        id: 'c2',
        phrase: '298.15 K',
        options: [
          '298.15 K 可用便捷式 $\\lg K^\\ominus = z$ E° / 0.0592',
          '必须除以 8.314',
          '必须算 K = E° / 0.0592'
        ],
        correctIndex: 0,
        translation: '$\\lg K^\\ominus$ = (2 × 0.236) / 0.0592 = 7.973',
        explanation: '若错用 z=1 会算成 $K^\\ominus = 10^{3.99}$（相差一万倍！）。'
      }
    ],
    formulaDecision: {
      prompt: '由两个半反应标准电极电势求配平总反应的平衡常数 $K^\\ominus$，应选？',
      correctFormulaId: 'ch6-electro-thermo',
      distractors: [
        {
          formulaId: 'ch6-nernst-298',
          whyWrong: '能斯特方程算的是某个非标准电极的电势 E，而题目求的是整个反应的标准平衡常数 $K^\\ominus$。'
        },
        {
          formulaId: 'ch6-latimer',
          whyWrong: '这是两个不同元素（Fe 和 I）之间的反应，不是同一元素的 Latimer 图跨步。'
        }
      ],
      decisionSummary: '先由 E° = E₊° - E₋° 求标准电动势，再代入 298 K 枢纽公式 $\\lg K^\\ominus = zE^\\ominus / 0.0592$（注意配平方程式的 z=2）。'
    },
    answerType: 'choice',
    choices: [
      '$K^\\ominus \\approx 9.4\\times 10^7$（$\\lg K^\\ominus \\approx 7.97$）',
      '$K^\\ominus \\approx 9.7\\times 10^3$（$\\lg K^\\ominus \\approx 3.99$）',
      '$K^\\ominus \\approx 8.8\\times 10^{15}$（$\\lg K^\\ominus \\approx 15.95$）',
      '$K^\\ominus \\approx 1.1\\times 10^{-8}$（$\\lg K^\\ominus$ ≈ -7.97）'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '计算标准电动势 E° 与确认总电子数 z',
        description: 'Fe³⁺/Fe²⁺ 为正极，I₂/I⁻ 为负极；无论系数写 2 倍还是 1 倍，E° 均不变，但对上述方程式 z = 2。',
        calculationLatex: 'E^\\ominus = 0.771 - 0.535 = +0.236\\,\\text{V},\\quad z = 2',
        formulaIds: ['ch6-emf'],
        clueIds: ['c1']
      },
      {
        title: '计算标准平衡常数 $K^\\ominus$',
        description: '代入 298.15 K 电化学-平衡枢纽公式求 $\\lg K^\\ominus$ 与 $K^\\ominus$。',
        calculationLatex: '\\lg K^\\ominus = \\frac{z E^\\ominus}{0.0592} = \\frac{2 \\times 0.236}{0.0592} = 7.973 \\implies K^\\ominus = 10^{7.973} \\approx 9.4\\times 10^7',
        formulaIds: ['ch6-electro-thermo'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '算 K° 必检查：$K^\\ominus$ 的大小取决于方程式怎么配平（z 乘 2 则 lg K° 乘 2，即 K° 平方），而 E° 永远不随系数改变！'
  },
  {
    id: 'prob-ch6-4',
    chapterId: 'ch6',
    sectionId: 'ch6-sec3',
    angleTag: 'EDTA 配位滴定',
    title: 'EDTA 配位滴定水质硬度的综合稀释与计量计算',
    domain: 'medical',
    difficulty: '基础',
    stem: '取某饮用水水样 100.0 mL，调节 pH = 10（NH₃-NH₄Cl 缓冲溶液），以铬黑 T 为指示剂，用 0.0100 mol·L⁻¹ EDTA 标准溶液滴定 Ca²⁺、Mg²⁺ 总量，消耗 EDTA 15.00 mL。若以 CaCO₃（M = 100.1 g·mol⁻¹）的 mg·L⁻¹ 表示该水样的总硬度，计算其硬度值。',
    stemSegments: [
      { text: '取某饮用水水样 ' },
      { text: '100.0 mL', clueId: 'c1' },
      { text: '，在 pH = 10 下用 ' },
      { text: '0.0100 mol·L⁻¹ EDTA 标准溶液滴定，消耗 15.00 mL', clueId: 'c2' },
      { text: '。以 ' },
      { text: 'CaCO₃（M = 100.1 g·mol⁻¹）的 mg·L⁻¹', clueId: 'c3' },
      { text: ' 表示，计算总硬度。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '100.0 mL',
        options: [
          '原水样体积 $V_{\\text{样}} = 0.1000$ L，无需额外分取倍数，最后除以 0.1000 L 即可得每升含量',
          '必须除以 1.000 L（漏掉除以 0.1 L 导致结果少 10 倍）',
          '需要乘 1000'
        ],
        correctIndex: 0,
        translation: '$V_{\\text{样}} = 0.1000$ L',
        explanation: '注意看清单位是“mg·L⁻¹”，水样只有 100.0 mL (0.1000 L)，所以要除以 0.1000 L！'
      },
      {
        id: 'c2',
        phrase: '0.0100 mol·L⁻¹ EDTA 标准溶液滴定，消耗 15.00 mL',
        options: [
          'EDTA 与所有金属离子（Ca²⁺、Mg²⁺）均按 1:1 配位，故 n(Ca²⁺+Mg²⁺) = 0.0100 × 15.00×10⁻³ = 1.50×10⁻⁴ mol',
          'Mg²⁺ 需乘 2，Ca²⁺ 需乘 1',
          '直接用 15.00 乘以 0.0100 算成 mol'
        ],
        correctIndex: 0,
        translation: 'EDTA (Y⁴⁻) 永远与金属离子 1:1 螯合！$n_M = 0.150$ mmol',
        explanation: 'EDTA 最大的考试福利就是不论金属离子几价（+2/+3/+4），与 EDTA 的计量比一律为 1:1！'
      },
      {
        id: 'c3',
        phrase: 'CaCO₃（M = 100.1 g·mol⁻¹）的 mg·L⁻¹',
        options: [
          '把折合的 CaCO₃ 质量化为 mg（1 mol = 100.1 g = 1.001×10⁵ mg），再除以 0.1000 L',
          '直接得出 g·L⁻¹ 忘了乘 1000 化为 mg',
          '除以 Ca 的原子量 40.08 而非 CaCO₃ 的 100.1'
        ],
        correctIndex: 0,
        translation: '质量(mg) = 0.150 mmol × 100.1 mg·mmol⁻¹ = 15.015 mg；硬度 = 15.015 / 0.1000 = 150 mg·L⁻¹',
        explanation: '小技巧：mmol × (g·mol⁻¹) 直接就等于 mg！省去两次 10⁻³ 换算！'
      }
    ],
    formulaDecision: {
      prompt: '求解 EDTA 滴定水中钙镁离子总硬度，应选哪个公式？',
      correctFormulaId: 'ch6-titration',
      distractors: [
        {
          formulaId: 'ch5-kf',
          whyWrong: '这里到达计量点做含量计算，不是求溶液中游离金属离子浓度。'
        },
        {
          formulaId: 'ch6-titration-ep',
          whyWrong: '题干未让求计量点 pM 突跃，而是求待测水样总硬度含量。'
        }
      ],
      decisionSummary: '依据 EDTA 1:1 化学计量比，算出 0.1000 L 水样中 CaCO₃ 折合毫克数，再除以体积 0.1000 L。'
    },
    answerType: 'numeric',
    numericAnswer: 150.2,
    numericTolerance: 1.0,
    answerUnit: 'mg·L⁻¹ (以 CaCO₃ 计)',
    solutionSteps: [
      {
        title: '由 EDTA 1:1 计量比计算待测离子总毫摩尔数',
        description: 'EDTA 与 Ca²⁺、Mg²⁺ 均呈 1:1 反应，$n_{\\text{总}} = 0.0100$ mol·L⁻¹ × 15.00 mL = 0.150 mmol。',
        calculationLatex: 'n(\\text{Ca}^{2+}+\\text{Mg}^{2+}) = 0.0100 \\times 15.00 = 0.150\\,\\text{mmol}',
        formulaIds: ['ch6-titration'],
        clueIds: ['c2']
      },
      {
        title: '换算为每升水样含 CaCO₃ 的毫克数',
        description: 'mmol 乘以摩尔质量直接得 mg，除以水样体积 0.1000 L。',
        calculationLatex: '\\text{总硬度} = \\frac{0.150\\,\\text{mmol} \\times 100.1\\,\\text{mg}\\cdot\\text{mmol}^{-1}}{0.1000\\,\\text{L}} = 150.2\\,\\text{mg}\\cdot\\text{L}^{-1}',
        formulaIds: ['ch6-titration'],
        clueIds: ['c1', 'c3']
      }
    ],
    examSummary: '滴定计算黄金捷径：c(mol/L) × V(mL) = n(mmol)，而 n(mmol) × M(g/mol) = m(mg)，一步到位零单位失误！'
  },
  {
    id: 'prob-ch6-5',
    chapterId: 'ch6',
    sectionId: 'ch6-sec1',
    angleTag: '非 298 K 温度陷阱',
    title: '37 °C 人体生理温度下氢电极电势计算（能斯特通用式）',
    domain: 'medical',
    difficulty: '进阶',
    stem: '在 37.0 °C（310.15 K）人体生理温度及 p(H₂) = 100 kPa 标准氢压下，测得动脉血液 pH = 7.40（即 [H⁺] = 10⁻⁷·⁴⁰ mol·L⁻¹）。计算此时氢电极 2H⁺ + 2e⁻ ⇌ H₂(g)（E° = 0.000 V）的真实电极电势 E（V）。',
    stemSegments: [
      { text: '在 ' },
      { text: '37.0 °C（310.15 K）', clueId: 'c1' },
      { text: ' 及 p(H₂) = 100 kPa 下，测得血液 ' },
      { text: 'pH = 7.40', clueId: 'c2' },
      { text: '。计算氢电极（E° = 0 V）此时的真实电极电势 E（V）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '37.0 °C（310.15 K）',
        options: [
          '温度不是 298.15 K，严禁直接套用 0.0592 V，必须回用通用式 RT/(zF) ln(...)',
          '体温与室温差不多，直接用 0.0592/z',
          '温度系数可以忽略'
        ],
        correctIndex: 0,
        translation: 'T = 310.15 K ⟹ 2.303 RT / F = 0.06154 V（不是 0.0592 V！）',
        explanation: '37 °C 下 2.303 RT/F ≈ 0.0615 V，若用 0.0592 会带来近 17 mV 的偏差！'
      },
      {
        id: 'c2',
        phrase: 'pH = 7.40',
        options: [
          '半反应 2H⁺ + 2e⁻ ⇌ H₂(g) 中 z = 2，[H⁺]² 在分子，故 E = 0 + (RT/2F) ln([H⁺]² / 1) = -(2.303 RT/F) × pH',
          'z = 2，所以还要再除以 2：-(2.303 RT / 2F) × pH',
          'H⁺ 在分母上，算出正电势'
        ],
        correctIndex: 0,
        translation: 'ln([H⁺]²) 中的 2 次方与分母上的 z = 2 恰好约掉！E = -0.06154 × 7.40',
        explanation: '注意检查：$p(H_2)/p^\\ominus = 100/100 = 1$，[H⁺] 平方项的 2 提出来刚好和 z=2 消去！'
      }
    ],
    formulaDecision: {
      prompt: '在 37 °C（非 298.15 K）下计算电极电势，必须选用？',
      correctFormulaId: 'ch6-nernst-gen',
      distractors: [
        {
          formulaId: 'ch6-nernst-298',
          whyWrong: '0.0592 V 仅在 T = 298.15 K 成立，310.15 K 时已失效。'
        },
        {
          formulaId: 'ch6-electro-thermo',
          whyWrong: '此处求单个电极电势 E，不求反应 ΔG° 或 K°。'
        }
      ],
      decisionSummary: '回归能斯特通用式 E = E° + (RT/(zF)) $\\ln ([Ox]^a / [Red]^b)$，代入 T = 310.15 K。'
    },
    answerType: 'numeric',
    numericAnswer: -0.455,
    numericTolerance: 0.008,
    answerUnit: 'V',
    solutionSteps: [
      {
        title: '代入 T = 310.15 K 到能斯特通用式',
        description: 'z = 2，[H⁺]² 在分子且 2 与 z=2 约分，化为自然对数 ln(10⁻⁷·⁴⁰) = -7.40 × 2.3026。',
        calculationLatex: 'E = 0 + \\frac{8.314 \\times 310.15}{2 \\times 96485} \\ln\\frac{(10^{-7.40})^2}{1.0} = -\\frac{2.303\\times 8.314\\times 310.15}{96485}\\times 7.40 = -0.06154\\times 7.40 \\approx -0.455\\,\\text{V}',
        formulaIds: ['ch6-nernst-gen'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '看到“37 °C / 50 °C / 100 °C”做电化学计算题，第一时间把 0.0592 划掉换上 RT/(zF)！'
  },
  {
    id: 'prob-ch6-6',
    chapterId: 'ch6',
    sectionId: 'ch6-sec1',
    angleTag: '沉淀耦合改变电势',
    title: '生成难溶盐沉淀对电极电势 E(Ag⁺/Ag) 的影响',
    domain: 'general',
    difficulty: '进阶',
    stem: '298.15 K 时，已知 E°(Ag⁺/Ag) = +0.799 V，$K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$。若向银电极半电池中加入过量 Cl⁻ 生成 AgCl 沉淀，并使平衡时 [Cl⁻] = 1.0 mol·L⁻¹，求此时该银电极的电极电势 E（即标准电对 AgCl/Ag 的 E°）（V）。',
    stemSegments: [
      { text: '298.15 K 时，E°(Ag⁺/Ag) = +0.799 V，' },
      { text: '$K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$', clueId: 'c1' },
      { text: '。向半电池加入过量 Cl⁻ 使' },
      { text: '平衡时 [Cl⁻] = 1.0 mol·L⁻¹', clueId: 'c2' },
      { text: '，求此时银电极电势 E（V）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '$K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$',
        options: [
          '沉淀生成大幅拉低溶液中游离 $[Ag^+] = K_{\\text{sp}}^\\ominus / [Cl^-]$，进而拉低氧化型电势 E',
          '沉淀生成会使 E 变得更正',
          '$K_{\\text{sp}}^\\ominus$ 不可与能斯特方程联立'
        ],
        correctIndex: 0,
        translation: '沉淀把氧化型离子 Ag⁺ 锁进固体，[Ag⁺] 骤降导致电势大幅降低',
        explanation: '规则定性先记住：生成沉淀降低氧化型浓度 → E 降低（还原型更容易被氧化！）；配位降低氧化型也是同样规律！'
      },
      {
        id: 'c2',
        phrase: '平衡时 [Cl⁻] = 1.0 mol·L⁻¹',
        options: [
          '游离 [Ag⁺] = 1.8×10⁻¹⁰ / 1.0 = 1.8×10⁻¹⁰ mol·L⁻¹，代入 Ag⁺ + e⁻ ⇌ Ag (z=1) 能斯特式',
          '电子转移数 z = 2',
          '固体 Ag 也写入对数分母'
        ],
        correctIndex: 0,
        translation: '[Ag⁺] = 1.8×10⁻¹⁰ mol·L⁻¹，z = 1',
        explanation: '固体 Ag 活度为 1，Ag⁺ + e⁻ ⇌ Ag 中 z = 1，直接代入 0.0592 lg(1.8×10⁻¹⁰)。'
      }
    ],
    formulaDecision: {
      prompt: '已知沉淀平衡下的 [Ag⁺]，计算 298.15 K 下的真实电极电势 E 应选？',
      correctFormulaId: 'ch6-nernst-298',
      distractors: [
        {
          formulaId: 'ch6-latimer',
          whyWrong: '这不是同元素多价态 Latimer 图跨步计算。'
        },
        {
          formulaId: 'ch6-titration',
          whyWrong: '这是半电池电势受沉淀影响的计算，非滴定定量分析。'
        }
      ],
      decisionSummary: '先由溶度积求游离 $[Ag^+] = K_{\\text{sp}}^\\ominus / [Cl^-]$，再代入 298 K 能斯特简化式求解 E。'
    },
    answerType: 'numeric',
    numericAnswer: 0.222,
    numericTolerance: 0.01,
    answerUnit: 'V',
    solutionSteps: [
      {
        title: '由溶度积求游离银离子浓度 [Ag⁺]',
        description: '存在 AgCl 沉淀且 [Cl⁻] = 1.0 mol·L⁻¹ 时，$[Ag^+] = K_{\\text{sp}}^\\ominus(AgCl) / [Cl^-]$。',
        calculationLatex: '[\\text{Ag}^+] = \\frac{1.8\\times 10^{-10}}{1.0} = 1.8\\times 10^{-10}\\,\\text{mol}\\cdot\\text{L}^{-1}',
        formulaIds: ['ch5-ksp-s'],
        clueIds: ['c1', 'c2']
      },
      {
        title: '代入 298 K 能斯特简化式求 E',
        description: 'z = 1，纯固体 Ag 活度为 1，求得电极电势从 +0.799 V 暴跌至 +0.222 V。',
        calculationLatex: 'E = 0.799 + \\frac{0.0592}{1}\\lg(1.8\\times 10^{-10}) = 0.799 + 0.0592\\times(-9.745) = +0.222\\,\\text{V}',
        formulaIds: ['ch6-nernst-298'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '+0.222 V 正是电化学和医学实验最常用的“银-氯化银参比电极”的标准电极电势来源！'
  },
  {
    id: 'prob-ch6-7',
    chapterId: 'ch6',
    sectionId: 'ch6-sec2',
    angleTag: '热力学枢纽计算',
    title: '由标准电极电势求反应标准吉布斯自由能变 $\\Delta_r G_m^\\ominus$（kJ·mol⁻¹）',
    domain: 'general',
    difficulty: '基础',
    stem: '298.15 K 时，已知 E°(Fe³⁺/Fe²⁺) = +0.771 V，E°(Cu²⁺/Cu) = +0.342 V。计算反应 2Fe³⁺(aq) + Cu(s) ⇌ 2Fe²⁺(aq) + Cu²⁺(aq) 的标准摩尔吉布斯自由能变 $\\Delta_r G_m^\\ominus$（kJ·mol⁻¹）。',
    stemSegments: [
      { text: '298.15 K 时，E°(Fe³⁺/Fe²⁺)=+0.771 V，E°(Cu²⁺/Cu)=+0.342 V。计算反应 ' },
      { text: '2Fe³⁺(aq) + Cu(s) ⇌ 2Fe²⁺(aq) + Cu²⁺(aq)', clueId: 'c1' },
      { text: ' 的 ' },
      { text: '$\\Delta_r G_m^\\ominus$（kJ·mol⁻¹）', clueId: 'c2' },
      { text: '。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '2Fe³⁺(aq) + Cu(s) ⇌ 2Fe²⁺(aq) + Cu²⁺(aq)',
        options: [
          '正极 Fe³⁺/Fe²⁺ (+0.771 V)，负极 Cu²⁺/Cu (+0.342 V)，E° = +0.429 V；且配平反应总转移电子数 z = 2',
          '因为 Fe³⁺ 系数是 2，所以把 +0.771 V 乘以 2 再相减',
          '转移电子数 z = 1'
        ],
        correctIndex: 0,
        translation: 'E° = 0.771 - 0.342 = +0.429 V（不乘 2），总反应转移电子数 z = 2',
        explanation: '电势 E° 与方程式系数无关，但算 $\\Delta_r G_m^\\ominus$ 时必须用总反应实际转移电子数 z = 2（1 个 Cu 失去 2e⁻）！'
      },
      {
        id: 'c2',
        phrase: '$\\Delta_r G_m^\\ominus$（kJ·mol⁻¹）',
        options: [
          '公式 -zFE° 算出的单位是 J·mol⁻¹，必须除以 1000 化为 kJ·mol⁻¹，且注意负号！',
          '直接得出 -82784 kJ·mol⁻¹',
          '忘记负号算出正值'
        ],
        correctIndex: 0,
        translation: '$\\Delta_r G_m^\\ominus$ = -2 × 96485 × 0.429 / 1000 = -82.8 kJ·mol⁻¹',
        explanation: '自发电池反应（E° > 0）的 $\\Delta_r G_m^\\ominus$ 必定为负（< 0），而且量级通常在几十到几百 kJ·mol⁻¹！'
      }
    ],
    formulaDecision: {
      prompt: '将电池标准电动势 E° 直接换算为 $\\Delta_r G_m^\\ominus$，应选？',
      correctFormulaId: 'ch6-electro-thermo',
      distractors: [
        {
          formulaId: 'ch6-nernst-298',
          whyWrong: '各组分处于标准态且题目要求 $\\Delta_r G_m^\\ominus$。'
        },
        {
          formulaId: 'ch2-gibbs',
          whyWrong: '题干未给出 ΔH° 与 ΔS° 数据。'
        }
      ],
      decisionSummary: '先求 E° = E₊° - E₋° = +0.429 V，再代入 $\\Delta_r G_m^\\ominus$ = -zFE°（z = 2）并由 J 化 kJ。'
    },
    answerType: 'numeric',
    numericAnswer: -82.8,
    numericTolerance: 0.5,
    answerUnit: 'kJ·mol⁻¹',
    solutionSteps: [
      {
        title: '求电池标准电动势 E° 与转移电子数 z',
        description: 'Fe³⁺ 被还原作正极，Cu 被氧化作负极；1 mol Cu 失 2 mol 电子，故 z = 2。',
        calculationLatex: 'E^\\ominus = 0.771 - 0.342 = +0.429\\,\\text{V},\\quad z = 2',
        formulaIds: ['ch6-emf'],
        clueIds: ['c1']
      },
      {
        title: '计算 $\\Delta_r G_m^\\ominus$ 并换算为 kJ·mol⁻¹',
        description: '代入 F = 96485 C·mol⁻¹，注意 J·mol⁻¹ 除以 1000 化为 kJ·mol⁻¹。',
        calculationLatex: '\\Delta_r G_m^\\ominus = -z F E^\\ominus = -2 \\times 96485 \\times 0.429 \\times 10^{-3} \\approx -82.8\\,\\text{kJ}\\cdot\\text{mol}^{-1}',
        formulaIds: ['ch6-electro-thermo'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '做题自检：工业印制电路板用 FeCl₃ 腐蚀铜箔正是这个反应（E°=+0.429 V, ΔG°=-82.8 kJ/mol < 0 自发进行）！'
  },
  {
    id: 'prob-ch6-8',
    chapterId: 'ch6',
    sectionId: 'ch6-sec3',
    angleTag: '稀释与计量比',
    title: 'KMnO₄ 氧化还原滴定定容分取 10 倍稀释与质量分数计算',
    domain: 'engineering',
    difficulty: '进阶',
    stem: '称取草酸钠（Na₂C₂O₄，M = 134.0 g·mol⁻¹）试样 2.000 g，溶解后在 250 mL 容量瓶中定容摇匀。用移液管移取 25.00 mL 溶液于锥形瓶，加稀硫酸酸化并加热至 75 °C，用 0.0200 mol·L⁻¹ KMnO₄ 标准溶液滴定至微红色，消耗 20.00 mL。求该试样中 Na₂C₂O₄ 的质量分数 w（%）。',
    stemSegments: [
      { text: '称取 Na₂C₂O₄（M=134.0 g·mol⁻¹）' },
      { text: '试样 2.000 g，定容至 250 mL 后移取 25.00 mL', clueId: 'c1' },
      { text: '，用 ' },
      { text: '0.0200 mol·L⁻¹ KMnO₄ 滴定消耗 20.00 mL', clueId: 'c2' },
      { text: '。求质量分数 w（%）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '试样 2.000 g，定容至 250 mL 后移取 25.00 mL',
        options: [
          '仅滴定了总试样的 1/10（25.00/250），算出 25.00 mL 中量后必须乘以 10 才等于 2.000 g 试样总量',
          '不需乘以 10 倍，直接除以 2.000 g',
          '应该除以 10'
        ],
        correctIndex: 0,
        translation: '稀释分取倍数 $V_{\\text{总}} / V_{\\text{分}} = 250 / 25.00 = 10$',
        explanation: '只取了 1/10 出来滴定，算全样质量分数前一定要乘回 10 倍！'
      },
      {
        id: 'c2',
        phrase: '0.0200 mol·L⁻¹ KMnO₄ 滴定消耗 20.00 mL',
        options: [
          '配平反应 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂↑ + 8H₂O，故 n(C₂O₄²⁻) = (5/2) × n(MnO₄⁻)',
          'KMnO₄ 与草酸按 1:1 反应',
          '按 2:1 反应，乘以 1/2'
        ],
        correctIndex: 0,
        translation: '计量比 n(MnO₄⁻) : n(C₂O₄²⁻) = 2 : 5（即乘以 5/2 = 2.5）',
        explanation: '1 个 MnO₄⁻ 得 5e⁻，1 个 C₂O₄²⁻ 失 2e⁻，由得失电子守恒必有 2 MnO₄⁻ ~ 5 C₂O₄²⁻！'
      }
    ],
    formulaDecision: {
      prompt: '已知滴定剂体积与定容分取比例求样品质量分数，应选？',
      correctFormulaId: 'ch6-titration',
      distractors: [
        {
          formulaId: 'ch6-titration-ep',
          whyWrong: '本题求含量百分比，不涉及终点 pH 突跃或指示剂选择。'
        },
        {
          formulaId: 'ch6-electro-thermo',
          whyWrong: '属于滴定计量计算，不求 K°。'
        }
      ],
      decisionSummary: '依次守住两关：① 电子守恒定比 a:b = 2:5；② 定容分取乘 10 倍稀释因子。'
    },
    answerType: 'numeric',
    numericAnswer: 67.0,
    numericTolerance: 0.8,
    answerUnit: '%',
    solutionSteps: [
      {
        title: '计算 25.00 mL 试液中的 Na₂C₂O₄ 物质的量',
        description: '由 2MnO₄⁻ ~ 5C₂O₄²⁻ 计量比，注意 20.00 mL 化为 0.02000 L。',
        calculationLatex: 'n(\\text{Na}_2\\text{C}_2\\text{O}_4)_{\\text{25 mL}} = \\frac{5}{2} \\times 0.0200 \\times 20.00\\times 10^{-3} = 1.00\\times 10^{-3}\\,\\text{mol}',
        formulaIds: ['ch6-titration'],
        clueIds: ['c2']
      },
      {
        title: '还原 10 倍稀释倍数并求质量分数 w',
        description: '乘以 10 得总物质的量 0.0100 mol，乘以 M=134.0 得质量 1.340 g，再除以试样总重 2.000 g。',
        calculationLatex: 'w = \\frac{10 \\times 1.00\\times 10^{-3} \\times 134.0}{2.000}\\times 100\\% = 67.0\\%',
        formulaIds: ['ch6-titration'],
        clueIds: ['c1']
      }
    ],
    examSummary: '草酸钠滴定防错口诀：“2 高锰酸钾配 5 草酸，容量瓶 250 取 25 别忘乘 10！”'
  },
  {
    id: 'prob-ch6-9',
    chapterId: 'ch6',
    sectionId: 'ch6-sec3',
    angleTag: '计量点与指示剂',
    title: '强碱滴定弱酸化学计量点 pH 计算与指示剂选择',
    domain: 'general',
    difficulty: '进阶',
    stem: '用 0.100 mol·L⁻¹ NaOH 标准溶液滴定 20.00 mL 0.100 mol·L⁻¹ HAc（Ka° = 1.76×10⁻⁵）溶液至化学计量点（298.15 K）。计算化学计量点处溶液的 pH，并指出应选用哪种酸碱指示剂（酚酞变色范围 8.2～10.0；甲基橙变色范围 3.1～4.4）？',
    stemSegments: [
      { text: '用 0.100 mol·L⁻¹ NaOH 滴定 ' },
      { text: '20.00 mL 0.100 mol·L⁻¹ HAc（Ka° = 1.76×10⁻⁵）至化学计量点', clueId: 'c1' },
      { text: '。计算计量点 pH 并选择' },
      { text: '指示剂（酚酞 vs 甲基橙）', clueId: 'c2' },
      { text: '。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '20.00 mL 0.100 mol·L⁻¹ HAc（Ka° = 1.76×10⁻⁵）至化学计量点',
        options: [
          '恰好消耗 20.00 mL NaOH，总体积变为 40.00 mL，故生成的 NaAc 浓度减半：$c_{\\text{sp}} = 0.0500$ mol·L⁻¹',
          '生成的 NaAc 浓度仍等于 0.100 mol·L⁻¹',
          '化学计量点时溶液恰好呈中性 pH = 7.00'
        ],
        correctIndex: 0,
        translation: '$V_{\\text{总}} = 40.00\\;\\text{mL} \\implies c_{\\text{sp}}(\\text{Ac}^-) = 0.0500\\;\\text{mol}\\cdot\\text{L}^{-1}$，按强碱弱酸盐水解计算',
        explanation: '计量点最常丢分就是忘记“酸与碱体积相加，盐浓度减半”！'
      },
      {
        id: 'c2',
        phrase: '指示剂（酚酞 vs 甲基橙）',
        options: [
          '计量点显碱性（pH ≈ 8.73），落入酚酞变色范围（8.2～10.0）突跃中，必须选酚酞',
          '强酸弱碱或强碱弱酸都可以用甲基橙',
          '化学计量点 pH 一定用石蕊'
        ],
        correctIndex: 0,
        translation: '$pH_{\\text{sp}} = 8.73$（碱性）⟹ 必选酚酞；若误选甲基橙会在 pH≈4 时提前变色导致严重负误差',
        explanation: '指示剂变色范围必须落在滴定突跃范围内（最好覆盖计量点）。'
      }
    ],
    formulaDecision: {
      prompt: '确定酸碱滴定化学计量点 pH 及指示剂选择，应选用？',
      correctFormulaId: 'ch6-titration-ep',
      distractors: [
        {
          formulaId: 'ch4-buffer',
          whyWrong: '化学计量点处 HAc 已被完全中和，只剩下单一盐 NaAc，不再是缓冲溶液！'
        },
        {
          formulaId: 'ch6-titration',
          whyWrong: 'ch6-titration 只算出消耗体积，不能求出溶液的 pH 和指示剂选择。'
        }
      ],
      decisionSummary: '先算稀释后的 $c_{\\text{sp}} = 0.0500$ mol·L⁻¹，再用盐水解 $[OH^-] = \\sqrt{c_{\\text{sp}} \\cdot K_{w}^\\ominus/K_{a}^\\ominus}$ 得 pH=8.73，匹配酚酞。'
    },
    answerType: 'choice',
    choices: [
      '计量点 pH ≈ 8.73，应选用酚酞指示剂',
      '计量点 pH ≈ 8.88，应选用甲基橙指示剂',
      '计量点 pH = 7.00，酚酞和甲基橙均可',
      '计量点 pH ≈ 5.27，应选用甲基橙指示剂'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '计算计量点盐浓度 $c_{\\text{sp}}$ 与 Kb°(Ac⁻)',
        description: 'V(NaOH) = 20.00 mL，总体积 40.00 mL 使浓度减半；Kb° = 1.0×10⁻¹⁴ / 1.76×10⁻⁵ = 5.68×10⁻¹⁰。',
        calculationLatex: 'c_{\\text{sp}} = \\frac{0.100\\times 20.00}{20.00 + 20.00} = 0.0500\\,\\text{mol}\\cdot\\text{L}^{-1}',
        formulaIds: ['ch6-titration-ep', 'ch4-kw-conj'],
        clueIds: ['c1']
      },
      {
        title: '计算计量点 pH 并选定指示剂',
        description: '求 [OH⁻] 后转为 pH，对照酚酞变色区 8.2～10.0。',
        calculationLatex: '[\\text{OH}^-]_{\\text{sp}} = \\sqrt{0.0500\\times 5.68\\times 10^{-10}} = 5.33\\times 10^{-6} \\implies \\text{pH} = 14 - 5.27 = 8.73\\;(\\text{选酚酞})',
        formulaIds: ['ch6-titration-ep', 'ch4-weak-simple'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '对比：0.10 M 纯 NaAc 的 pH 是 8.88，而 0.10 M NaOH 滴 0.10 M HAc 计量点因稀释减半变成 0.050 M NaAc，pH 是 8.73！'
  }
];
