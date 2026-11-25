import type { Chapter, Formula, Problem } from '../../types/chemistry';

export const CH4_FORMULAS: Formula[] = [
  {
    id: 'ch4-kw-conj',
    chapterId: 'ch4',
    sectionId: 'ch4-sec1',
    code: '4.1',
    name: '水的离子积与共轭酸碱常数关系',
    shortName: 'Kw 与共轭 Ka·Kb',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'K_w^\\ominus = [\\text{H}^+][\\text{OH}^-] = 1.0\\times 10^{-14}\\;(298.15\\,\\text{K}),\\qquad K_a^\\ominus(\\text{HA}) \\cdot K_b^\\ominus(\\text{A}^-) = K_w^\\ominus',
    summary: '在酸碱质子理论中，同一对共轭酸碱的强度呈反比，已知酸的 Ka° 即可立即求其共轭碱（或盐水解）的 Kb°。',
    conditions: [
      '298.15 K（25 °C）稀水溶液中 K_w^⊖ = 1.0×10⁻¹⁴，pK_w^⊖ = 14.00',
      '若为多元酸共轭对，必须严格配对：如 H₂CO₃ 的 Ka1° 配 HCO₃⁻ 的 Kb2°；HCO₃⁻ 的 Ka2° 配 CO₃²⁻ 的 Kb1°！'
    ],
    invalidWhen: [
      '多元酸配错阶次（如误把 H₂PO₄⁻ 的 Ka2° 与 H₃PO₄ 去乘，实则应与 HPO₄²⁻ 配对）',
      '非 25 °C（如 37 °C 人体体温下 K_w ≈ 2.4×10⁻¹⁴，中性 pH ≈ 6.81 而不是 7.00！）'
    ],
    unitTraps: [
      '注意方括号 [H⁺] 在标准平衡式里均已省略除以标准浓度 c^⊖ = 1 mol·L⁻¹，常数无量纲'
    ],
    symbols: [
      { symbolLatex: 'K_w^\\ominus', meaning: '水的标准离子积常数', unit: '1' },
      { symbolLatex: 'K_a^\\ominus, K_b^\\ominus', meaning: '共轭酸解离常数与共轭碱解离常数', unit: '1', trapNote: '两者必须互为“差一个 H⁺”的共轭对' }
    ],
    derivation: [
      {
        title: '将 HA 解离与 A⁻ 水解（碱解离）方程式相加',
        explanation: 'HA ⇌ H⁺ + A⁻（K_a^⊖）与 A⁻ + H₂O ⇌ HA + OH⁻（K_b^⊖）两式相加恰好为水的自偶电离 H₂O ⇌ H⁺ + OH⁻（K_w^⊖）。',
        latex: '\\text{由多重平衡规则：} K_a^\\ominus \\cdot K_b^\\ominus = K_w^\\ominus \\implies \\text{p}K_a^\\ominus + \\text{p}K_b^\\ominus = \\text{p}K_w^\\ominus = 14.00',
        refFormulaIds: ['ch3-k-std']
      }
    ],
    parentFormulaIds: [],
    examTips: '看到算盐溶液（如 NaAc、Na₂CO₃、NH₄Cl）的 pH，脑子立刻把“盐水解常数 K_h”等同于“对应离子的 K_b^⊖ 或 K_a^⊖”！'
  },
  {
    id: 'ch4-weak-exact',
    chapterId: 'ch4',
    sectionId: 'ch4-sec1',
    code: '4.2',
    name: '一元弱酸质子平衡精确式',
    shortName: '一元弱酸精确式',
    tier: 2,
    tierLabel: '核心定律',
    latex: '[\\text{H}^+] = \\frac{c K_a^\\ominus}{[\\text{H}^+] + K_a^\\ominus} + \\frac{K_w^\\ominus}{[\\text{H}^+]}',
    summary: '不作任何近似处理的一元弱酸（浓度为 c）溶液中氢离子浓度精确方程，是检验一切近似式合法性的总母式。',
    conditions: [
      '适用于任意浓度、任意强弱的一元弱酸水溶液（含极稀强酸、极弱酸或浓酸）',
      '默认稀溶液活度系数 ≈ 1'
    ],
    invalidWhen: [
      '直接手算解三次方程（考试不需要硬解三次方程，而是据此判断能否省去特定项）'
    ],
    unitTraps: [
      '当计算出的 [H⁺] 接近 10⁻⁷ mol·L⁻¹ 时（如 c 极小或 Ka 极小），绝不可省略第二项水的贡献 K_w/[H⁺]！'
    ],
    symbols: [
      { symbolLatex: 'c', meaning: '弱酸分析浓度', unit: 'mol·L⁻¹' },
      { symbolLatex: 'K_a^\\ominus', meaning: '弱酸标准解离常数', unit: '1' }
    ],
    derivation: [
      {
        title: '由电荷平衡与物料平衡联立',
        explanation: '质子平衡（PBE）：[H⁺] = [A⁻] + [OH⁻]。结合物料平衡 c = [HA] + [A⁻] 与解离平衡分布分数得 [A⁻] = c K_a / ([H⁺] + K_a)。',
        latex: '[\\text{H}^+] = [\\text{A}^-] + [\\text{OH}^-] = \\frac{c K_a^\\ominus}{[\\text{H}^+] + K_a^\\ominus} + \\frac{K_w^\\ominus}{[\\text{H}^+]}',
        refFormulaIds: ['ch4-kw-conj']
      }
    ],
    parentFormulaIds: ['ch4-kw-conj'],
    examTips: '考试不会让你解三次方程，但会考你“什么时候可以略去水的电离、什么时候可以略去分母的 K_a（即略去已解离量 x）”！'
  },
  {
    id: 'ch4-weak-quad',
    chapterId: 'ch4',
    sectionId: 'ch4-sec1',
    code: '4.3',
    name: '一元弱酸次简式（一元二次方程）',
    shortName: '一元弱酸次简式',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\frac{[\\text{H}^+]^2}{c - [\\text{H}^+]} = K_a^\\ominus \\implies [\\text{H}^+] = \\frac{-K_a^\\ominus + \\sqrt{(K_a^\\ominus)^2 + 4 c K_a^\\ominus}}{2}',
    summary: '忽略了水的电离，但保留了分母中酸的已解离部分（c - [H⁺]）；专治“中强酸或较稀弱酸（c/Ka < 500）”的高频考点！',
    conditions: [
      '满足忽略水电离条件：c K_a^⊖ ≥ 20 K_w^⊖（即 25 °C 时 c K_a^⊖ ≥ 2.0×10⁻¹³）',
      '但不满足最简式条件（即 c / K_a^⊖ < 500，解离度 α > 5%，不能忽略 x）'
    ],
    invalidWhen: [
      '极稀溶液或极弱酸（c K_a^⊖ < 20 K_w^⊖，此时水的自偶电离不可忽略）',
      '求一元弱碱 [OH⁻] 时误代成 K_a^⊖（弱碱只需把公式中 [H⁺] 换为 [OH⁻]、K_a^⊖ 换为 K_b^⊖）'
    ],
    unitTraps: [
      '求根公式别忘了取正根（分子取 + 号）；弱碱算出的是 [OH⁻]，须用 14 - pOH 转为 pH！'
    ],
    symbols: [
      { symbolLatex: 'c', meaning: '弱酸或弱碱的分析浓度', unit: 'mol·L⁻¹' },
      { symbolLatex: 'K_a^\\ominus', meaning: '弱酸解离常数（弱碱则用 K_b^⊖）', unit: '1' }
    ],
    derivation: [
      {
        title: '在精确式中略去水的电离项',
        explanation: '当 c K_a^⊖ ≥ 20 K_w^⊖ 时，[OH⁻] ≪ [H⁺]，[[formula:ch4-weak-exact]] 退化为 [H⁺] ≈ [A⁻]。',
        latex: '\\frac{[\\text{H}^+]^2}{c - [\\text{H}^+]} = K_a^\\ominus \\implies [\\text{H}^+]^2 + K_a^\\ominus [\\text{H}^+] - c K_a^\\ominus = 0',
        refFormulaIds: ['ch4-weak-exact']
      }
    ],
    parentFormulaIds: ['ch4-weak-exact'],
    examTips: '看到像 H₃PO₄（Ka1=6.9×10⁻³）、H₂C₂O₄（Ka1=5.6×10⁻²）、CHCl₂COOH 或低浓度 HF（c=0.01）时，一除发现 c/Ka 远小于 500，果断上二次方程！'
  },
  {
    id: 'ch4-weak-simple',
    chapterId: 'ch4',
    sectionId: 'ch4-sec1',
    code: '4.4',
    name: '一元弱酸 / 弱碱最简近似式',
    shortName: '最简式 √(c·Ka)',
    tier: 4,
    tierLabel: '近似速算',
    latex: '[\\text{H}^+] = \\sqrt{c\\, K_a^\\ominus}\\quad(\\text{弱酸});\\qquad [\\text{OH}^-] = \\sqrt{c\\, K_b^\\ominus}\\quad(\\text{弱碱})',
    summary: '考场最常用的速算公式，但有双保险使用门槛！先判别再套用，避免“无脑开根号”踩坑。',
    conditions: [
      '门槛 ①（忽略水电离）：c K_a^⊖ ≥ 20 K_w^⊖（即 ≥ 2.0×10⁻¹³）',
      '门槛 ②（忽略已解离量，即 α ≤ 5%）：c / K_a^⊖ ≥ 500（部分教材写作 ≥ 400）'
    ],
    invalidWhen: [
      'c / K_a^⊖ < 500（必须退回次简式 [[formula:ch4-weak-quad]] 解二次方程，否则相对误差 > 5%）',
      'c K_a^⊖ < 20 K_w^⊖（比如 10⁻⁷ mol·L⁻¹ 弱酸/强酸，不可忽略水）'
    ],
    unitTraps: [
      '算弱碱或强碱弱酸盐（如 NaAc、Na₂CO₃）时，用 √(c K_b) 算出来的是 [OH⁻]，记得 pH = 14 - (-lg[OH⁻])！'
    ],
    symbols: [
      { symbolLatex: 'c', meaning: '弱酸（或弱碱、水解盐）初始浓度', unit: 'mol·L⁻¹' },
      { symbolLatex: 'K_a^\\ominus / K_b^\\ominus', meaning: '对应解离常数', unit: '1' }
    ],
    derivation: [
      {
        title: '在次简式分母中略去已解离的 [H⁺]',
        explanation: '当 c / K_a^⊖ ≥ 500 时，[H⁺]/c ≤ 5%，故 [[formula:ch4-weak-quad]] 分母 c - [H⁺] ≈ c。',
        latex: '\\frac{[\\text{H}^+]^2}{c} \\approx K_a^\\ominus \\implies [\\text{H}^+] = \\sqrt{c\\, K_a^\\ominus}',
        refFormulaIds: ['ch4-weak-quad']
      }
    ],
    parentFormulaIds: ['ch4-weak-quad'],
    examTips: '口诀：“一查 c·K ≥ 20 Kw（敢省水），二查 c/K ≥ 500（敢省 x），双过直接 √(cK)！”'
  },
  {
    id: 'ch4-polyprotic',
    chapterId: 'ch4',
    sectionId: 'ch4-sec2',
    code: '4.5',
    name: '多元弱酸分步解离近似计算',
    shortName: '多元弱酸计算',
    tier: 4,
    tierLabel: '近似速算',
    latex: '[\\text{H}^+] \\text{ 主要由第一步决定} \\;(\\text{按 } K_{a1}^\\ominus \\text{ 当一元弱酸算});\\qquad [\\text{A}^{2-}] \\approx K_{a2}^\\ominus',
    summary: '对二元或三元弱酸 H₂A，因第一步远大于第二步解离，求 pH 只看 Ka1°，而二价酸根 [A²⁻] 浓度恰好约等于 Ka2°！',
    conditions: [
      '求 pH 只看第一步的判据：K_{a1}^⊖ / K_{a2}^⊖ ≥ 100（绝大多数无机/有机多元弱酸均满足，唯独硫酸 H₂SO₄ 不适用）',
      '[A²⁻] ≈ K_{a2}^⊖ 成立前提：[H⁺] ≈ [HA⁻]（即来自第一步的 H⁺ 和 HA⁻ 远大于第二步解离）'
    ],
    invalidWhen: [
      '草酸 H₂C₂O₄（Ka1=5.6×10⁻², Ka2=5.4×10⁻⁵）：只看第一步可忽略第二步求 pH，但第一步 c/Ka1 常小于 500，要用二次方程！',
      '多元弱酸加了强酸调控 pH（如向 H₂S 通 HCl 调 pH）：此时不再满足 [H⁺] ≈ [HA⁻]，求 [S²⁻] 必须用总解离积 [S²⁻] = c(H₂S)·Ka1·Ka2 / [H⁺]²！'
    ],
    unitTraps: [
      '极高频考点：纯 H₂S 饱和溶液（0.10 mol/L）中 [S²⁻] ≈ Ka2 = 1.3×10⁻¹³；但若用 HCl 调至 pH=1，则 [S²⁻] = 0.10 × Ka1·Ka2 / 0.1²！'
    ],
    symbols: [
      { symbolLatex: 'K_{a1}^\\ominus, K_{a2}^\\ominus', meaning: '一级、二级标准解离常数', unit: '1' },
      { symbolLatex: '[\\text{A}^{2-}]', meaning: '二元酸完全解离出的酸根浓度', unit: 'mol·L⁻¹' }
    ],
    derivation: [
      {
        title: '由第二步解离平衡表达式直接消元',
        explanation: '因为 K_{a1} ≫ K_{a2}，第一步产生近乎全部的 [H⁺] 与 [HA⁻]，即 [H⁺] ≈ [HA⁻]，代入第二步解离常数式。',
        latex: 'K_{a2}^\\ominus = \\frac{[\\text{H}^+][\\text{A}^{2-}]}{[\\text{HA}^-]} \\xrightarrow{[\\text{H}^+] \\approx [\\text{HA}^-]} [\\text{A}^{2-}] \\approx K_{a2}^\\ominus',
        refFormulaIds: ['ch4-weak-simple']
      }
    ],
    parentFormulaIds: ['ch4-weak-simple'],
    examTips: '看到求纯 H₂S/H₂CO₃ 溶液中二价阴离子浓度，直接秒选 K_{a2}^⊖；看到外加酸/碱控制了 pH，立刻用累积平衡 K_{a1}·K_{a2}！'
  },
  {
    id: 'ch4-amphiprotic',
    chapterId: 'ch4',
    sectionId: 'ch4-sec2',
    code: '4.6',
    name: '两性物质（酸式盐/氨基酸）pH 近似式',
    shortName: '两性物质 pH',
    tier: 4,
    tierLabel: '近似速算',
    latex: '\\text{pH} \\approx \\frac{1}{2}\\left(\\text{p}K_{a1}^\\ominus + \\text{p}K_{a2}^\\ominus\\right)\\quad \\left(\\text{精确判据：} [\\text{H}^+] = \\sqrt{\\frac{K_{a1}^\\ominus(c K_{a2}^\\ominus + K_w^\\ominus)}{c + K_{a1}^\\ominus}}\\right)',
    summary: 'NaHCO₃、NaH₂PO₄、Na₂HPO₄ 以及电中性氨基酸等两性物质（既能给质子又能受质子）的 pH 近似与浓度无关。',
    conditions: [
      '最简平均式 pH ≈ (pKa1 + pKa2)/2 需同时满足：c ≫ K_{a1}^⊖（c ≥ 10 K_{a1}）且 c K_{a2}^⊖ ≥ 20 K_w^⊖',
      '注意配对的必须是“该两性粒子作为共轭碱时的酸常数 Ka1”与“该两性粒子自身作为酸时的 Ka2”（如 Na₂HPO₄ 对应 H₂PO₄⁻ 的 Ka2 和 HPO₄²⁻ 的 Ka3！）'
    ],
    invalidWhen: [
      'Na₂HPO₄ 误用了 H₃PO₄ 的 pKa1 和 pKa2（错！HPO₄²⁻ 的共轭酸是 H₂PO₄⁻，故要用 pKa2 和 pKa3！）',
      '极稀溶液或极弱两性物质（如极稀 NaHCO₃ 中 c·Ka2 不够大时，用中间精确根式！）'
    ],
    unitTraps: [
      '氨基酸等电点 pI = (pKa1 + pKa2)/2 与两性物质 pH 公式完全同构！'
    ],
    symbols: [
      { symbolLatex: '\\text{p}K_{a1}^\\ominus', meaning: '两性物质对应共轭酸的 pKa', unit: '1', trapNote: '即自身左邻一步的 pKa' },
      { symbolLatex: '\\text{p}K_{a2}^\\ominus', meaning: '两性物质自身进一步解离的 pKa', unit: '1' }
    ],
    derivation: [
      {
        title: '写出两性物质 HA⁻ 的质子平衡式',
        explanation: '以 H₂O 和 HA⁻ 为零水准，[H⁺] + [H₂A] = [A²⁻] + [OH⁻]，代入各平衡常数并整理出 [H⁺]²。',
        latex: '[\\text{H}^+] = \\sqrt{\\frac{K_{a1}^\\ominus(c K_{a2}^\\ominus + K_w^\\ominus)}{c + K_{a1}^\\ominus}} \\xrightarrow{c \\gg K_{a1},\\; c K_{a2} \\gg K_w} \\sqrt{K_{a1}^\\ominus K_{a2}^\\ominus}',
        refFormulaIds: ['ch4-weak-exact']
      }
    ],
    parentFormulaIds: ['ch4-weak-exact'],
    examTips: '口诀：求酸式盐 NaH₂PO₄ 看两边（Ka1, Ka2），求 Na₂HPO₄ 看两边（Ka2, Ka3）！记住写下物种序列 H₃PO₄ — H₂PO₄⁻ — HPO₄²⁻ — PO₄³⁻，选目标物种左右两侧的 pKa 取均值！'
  },
  {
    id: 'ch4-buffer',
    chapterId: 'ch4',
    sectionId: 'ch4-sec3',
    code: '4.7',
    name: 'Henderson-Hasselbalch 缓冲方程',
    shortName: '缓冲溶液 H-H 方程',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\text{pH} = \\text{p}K_a^\\ominus + \\lg\\frac{c(\\text{共轭碱})}{c(\\text{共轭酸})} = \\text{p}K_a^\\ominus + \\lg\\frac{n(\\text{共轭碱})}{n(\\text{共轭酸})}',
    summary: '计算由较大量弱酸及其共轭碱（或弱碱及其共轭酸）组成的缓冲溶液 pH，医学血液酸碱平衡核心公式。',
    conditions: [
      '共轭酸与共轭碱浓度均不能太小，一般有效缓冲比范围为 1/10 ≤ c(碱)/c(酸) ≤ 10，即有效缓冲范围：pH = pKa° ± 1',
      '当缓冲溶液适当稀释时，碱与酸浓度比值不变（n(碱)/n(酸) 不变），pH 基本不变',
      '注意若是氨水-氯化铵体系（NH₃·H₂O / NH₄⁺），可直接查 NH₄⁺ 的 pKa° = 14 - pKb°(NH₃) 代入，或先算 pOH = pKb° + lg(c(盐)/c(碱)) 再用 14 - pOH！'
    ],
    invalidWhen: [
      '把分子的“共轭碱”和分母的“共轭酸”位置写反（最常丢分处！）',
      '强酸+强碱恰好完全中和点、或缓冲组分比超出 10:1 时仍套用 H-H 方程',
      '往缓冲溶液中滴加少量强酸/强碱后忘记先算化学反应改变后的 n(酸) 和 n(碱)！'
    ],
    unitTraps: [
      '同体积混合或加少量强酸强碱时，直接用“物质的量 n（mmol）”代入比值即可，无需反复算总体积！',
      '人体血液正常 pH = 7.35~7.45，主要靠 H₂CO₃ / HCO₃⁻ 缓冲对维持（37 °C 时 pKa1 ≈ 6.1，[HCO₃⁻]/[H₂CO₃] ≈ 20:1）'
    ],
    symbols: [
      { symbolLatex: '\\text{p}K_a^\\ominus', meaning: '缓冲对中“共轭酸”的负对数解离常数', unit: '1' },
      { symbolLatex: 'c(\\text{共轭碱})', meaning: '质子受体浓度（如 Ac⁻、NH₃、HPO₄²⁻）', unit: 'mol·L⁻¹' },
      { symbolLatex: 'c(\\text{共轭酸})', meaning: '质子供体浓度（如 HAc、NH₄⁺、H₂PO₄⁻）', unit: 'mol·L⁻¹' }
    ],
    derivation: [
      {
        title: '从弱酸解离平衡常数表达式取负对数',
        explanation: '因为同离子效应相互抑制，溶液中平衡浓度近似等于初始配制浓度 c(HA) 与 c(A⁻)。',
        latex: 'K_a^\\ominus = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]} \\implies [\\text{H}^+] = K_a^\\ominus \\frac{c(\\text{HA})}{c(\\text{A}^-)}',
        refFormulaIds: ['ch4-weak-exact', 'ch4-kw-conj']
      },
      {
        title: '两边同取 -lg 即得 H-H 方程',
        explanation: '负对数把倒数翻正，得到碱在分子、酸在分母的经典形式。',
        latex: '\\text{pH} = -\\lg K_a^\\ominus - \\lg\\frac{c(\\text{HA})}{c(\\text{A}^-)} = \\text{p}K_a^\\ominus + \\lg\\frac{c(\\text{A}^-)}{c(\\text{HA})}'
      }
    ],
    parentFormulaIds: ['ch4-weak-exact', 'ch4-kw-conj'],
    examTips: '验证口诀：“碱多 pH 偏大（加号！）”。看到往缓冲液里加 HCl，立刻写反应：碱被消耗掉、酸等量增加！'
  }
];

export const CH4_CHAPTER: Chapter = {
  id: 'ch4',
  number: 4,
  title: '第 4 章 酸碱解离平衡与缓冲溶液',
  shortTitle: '酸碱与缓冲',
  subtitle: 'pH 近似判据边界、盐水解、两性物质与缓冲方程',
  examWeight: '全书公式条件陷阱最密集章（约 18~22 分）',
  overview:
    '本章计算公式看起来很像，核心难点在于“先认清溶液到底属于哪一类体系（一元弱酸/强碱弱酸盐/两性盐/缓冲液），再检查近似条件（500 与 20Kw）是否成立”。',
  coreIdea: '先定性体系类型，再检近似条件，最后代公式（永远别把弱碱算出的 pOH 当 pH）！',
  sections: [
    {
      id: 'ch4-sec1',
      title: '4.1 共轭酸碱与一元弱酸/弱碱 pH 分级近似',
      subtitle: '精确式 → 次简式（二次方程）→ 最简式（√cK）的三重阶梯',
      keyPoints: [
        '查近似两把尺子：① c·K ≥ 20 Kw（决定能不能省去水）；② c/K ≥ 500（决定能不能用最简开根号）。',
        '强碱弱酸盐（如 NaAc）本质就是一元弱碱溶液，先由 Kb° = Kw° / Ka° 求出 Kb°，再算 [OH⁻]。'
      ],
      formulaIds: ['ch4-kw-conj', 'ch4-weak-exact', 'ch4-weak-quad', 'ch4-weak-simple'],
      examples: [
        {
          id: 'ch4-ex1',
          title: '例题 4.1：中等浓度中强酸 pH 计算（c/Ka < 500 陷阱演示）',
          domain: 'general',
          stem: '计算 0.050 mol·L⁻¹ 二氯乙酸（CHCl₂COOH，Ka° = 3.32×10⁻²）溶液在 298 K 时的 pH。',
          clues: [
            { id: 'c1', phrase: '0.050 mol·L⁻¹ … Ka° = 3.32×10⁻²', translation: '检算比值 c / Ka° = 0.050 / 0.0332 ≈ 1.51 ≪ 500！严禁使用最简式！' },
            { id: 'c2', phrase: 'c · Ka° = 1.66×10⁻³ ≫ 20 Kw', translation: '水的电离可忽略，直接用次简式（一元二次方程）' }
          ],
          steps: [
            {
              title: '先验算近似判据（避免直接 √(cK) 报错）',
              description: '若错误使用最简式得 √(0.050×0.0332) = 0.0407 mol/L（解离度高达 81%！），显然严重失真，必须退回次简式。',
              calculationLatex: '\\frac{c}{K_a^\\ominus} = \\frac{0.050}{3.32\\times 10^{-2}} = 1.51 < 500\\;(\\text{最简式失效！})',
              formulaIds: ['ch4-weak-simple', 'ch4-weak-quad'],
              clueIds: ['c1']
            },
            {
              title: '代入次简式一元二次方程求解 [H⁺]',
              description: '代入 [H⁺] = [-Ka° + √(Ka°² + 4 c Ka°)] / 2 求解，并换算为 pH。',
              calculationLatex: '[\\text{H}^+] = \\frac{-0.0332 + \\sqrt{0.0332^2 + 4\\times 0.050\\times 0.0332}}{2} = 0.0274\\,\\text{mol}\\cdot\\text{L}^{-1} \\implies \\text{pH} = -\\lg(0.0274) = 1.56',
              formulaIds: ['ch4-weak-quad'],
              clueIds: ['c2']
            }
          ],
          finalAnswer: '溶液 pH = 1.56（若误用最简式会得出 1.39，误差极显著）'
        }
      ]
    },
    {
      id: 'ch4-sec2',
      title: '4.2 多元弱酸与两性物质计算',
      subtitle: 'H₂A 分步解离与酸式盐/氨基酸等电点',
      keyPoints: [
        '多元弱酸一步步解离时，[H⁺] 看第一步 Ka1°，二价酸根 [A²⁻] ≈ Ka2°。',
        '两性盐（如 NaHCO₃、Na₂HPO₄）求 pH，看它“左邻右舍”的两个 pKa 取平均值。'
      ],
      formulaIds: ['ch4-polyprotic', 'ch4-amphiprotic'],
      examples: []
    },
    {
      id: 'ch4-sec3',
      title: '4.3 缓冲溶液与血液酸碱调节计算',
      subtitle: 'H-H 方程及外加酸碱后的定量计算',
      keyPoints: [
        '缓冲液配制与选对：使目标 pH 尽量落入缓冲对共轭酸的 pKa° ± 1 范围内，且总浓度越大缓冲容量越大。',
        '外加强酸/强碱的计算步骤：先写中和反应消耗量（求新 n_碱 与 n_酸），再代 H-H 方程！'
      ],
      formulaIds: ['ch4-buffer'],
      examples: [
        {
          id: 'ch4-ex2',
          title: '例题 4.2：缓冲溶液配制与外加强碱后 pH 变化（医学/通用经典）',
          domain: 'medical',
          stem: '将 50.0 mL 0.200 mol·L⁻¹ HAc（pKa° = 4.76）与 50.0 mL 0.200 mol·L⁻¹ NaAc 溶液混合。(1) 求混合后缓冲溶液的 pH；(2) 若向该 100 mL 缓冲溶液中加入 1.00 mL 1.00 mol·L⁻¹ NaOH 溶液（忽略混合体积微变），求加入后的新 pH。',
          clues: [
            { id: 'c1', phrase: '50.0 mL 0.200 mol/L HAc 与 50.0 mL 0.200 mol/L NaAc', translation: 'n(HAc) = 10.0 mmol，n(Ac⁻) = 10.0 mmol，构成 1:1 缓冲溶液' },
            { id: 'c2', phrase: '加入 1.00 mL 1.00 mol·L⁻¹ NaOH', translation: '加入强碱 n(OH⁻) = 1.00 mmol，与弱酸 HAc 定量反应生成 Ac⁻' }
          ],
          steps: [
            {
              title: '计算原缓冲溶液 pH',
              description: '用物质的量比值直接代入 Henderson-Hasselbalch 缓冲方程。',
              calculationLatex: '\\text{pH}_0 = 4.76 + \\lg\\frac{10.0}{10.0} = 4.76',
              formulaIds: ['ch4-buffer'],
              clueIds: ['c1']
            },
            {
              title: '先算强碱反应后的新组分物质的量，再求新 pH',
              description: 'OH⁻ + HAc → Ac⁻ + H₂O，故 n(HAc) 减少 1.00 mmol 变为 9.00 mmol，n(Ac⁻) 增加 1.00 mmol 变为 11.00 mmol。',
              calculationLatex: '\\text{pH} = 4.76 + \\lg\\frac{10.0 + 1.00}{10.0 - 1.00} = 4.76 + \\lg\\frac{11.0}{9.0} = 4.76 + 0.087 \\approx 4.85',
              formulaIds: ['ch4-buffer'],
              clueIds: ['c1', 'c2']
            }
          ],
          finalAnswer: '(1) 原 pH = 4.76；(2) 加碱后 pH = 4.85（仅上升 0.09 单位，若加在纯水中 pH 将飙升至 12！）'
        }
      ]
    }
  ]
};

export const CH4_PROBLEMS: Problem[] = [
  {
    id: 'prob-ch4-1',
    chapterId: 'ch4',
    title: '弱酸稀释与近似判据切换（陷阱题）',
    domain: 'general',
    difficulty: '进阶',
    stem: '某化学实验室配制了 2.0×10⁻³ mol·L⁻¹ 的一氯乙酸（ClCH₂COOH，Ka° = 1.40×10⁻³）溶液（298 K）。若某同学直接用最简式计算得到 [H⁺]，其计算结果错在哪里？该溶液真实的 pH 应为多少？',
    stemSegments: [
      { text: '配制了 ' },
      { text: '2.0×10⁻³ mol·L⁻¹ 的一氯乙酸（Ka° = 1.40×10⁻³）', clueId: 'c1' },
      { text: '溶液（298 K）。' },
      { text: '直接用最简式错在哪里', clueId: 'c2' },
      { text: '？该溶液真实的 pH 应为多少？' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '2.0×10⁻³ mol·L⁻¹ … Ka° = 1.40×10⁻³',
        options: [
          'c / Ka° = 2.0/1.40 = 1.43 < 500，但 c·Ka° = 2.8×10⁻⁶ ≫ 20 Kw',
          'c / Ka° ≥ 500 满足，可以直接开根号',
          'c·Ka° < 20 Kw，水的电离起主导作用'
        ],
        correctIndex: 0,
        translation: '不满足 c/Ka° ≥ 500（不能忽略已解离的 x），但满足 c·Ka° ≥ 20 Kw（可忽略水）',
        explanation: '先验算两道门槛：1. c·Ka = 2.8×10⁻⁶ ≫ 2×10⁻¹³（过关）；2. c/Ka = 1.43 ≪ 500（不过关，解离度很大！）。'
      },
      {
        id: 'c2',
        phrase: '直接用最简式错在哪里',
        options: [
          '最简式忽略了分母中 c - [H⁺] 的 [H⁺]，导致算出的 [H⁺] 偏大',
          '最简式错把酸当成了碱',
          '因为没有乘 2'
        ],
        correctIndex: 0,
        translation: '省去了已解离的 [H⁺] 使分母偏大，导致结果偏高（需改用一元二次方程）',
        explanation: '实际上 √(2.0×10⁻³ × 1.40×10⁻³) = 1.67×10⁻³，已经占总浓度 2.0×10⁻³ 的 83.5%，显然不可忽略！'
      }
    ],
    formulaDecision: {
      prompt: '当 c/Ka° < 500 且 c·Ka° ≥ 20 Kw 时，应选用哪条公式求 [H⁺]？',
      correctFormulaId: 'ch4-weak-quad',
      distractors: [
        {
          formulaId: 'ch4-weak-simple',
          whyWrong: 'c/Ka° = 1.43 远低于 500 门槛，用最简式会导致极大误差。'
        },
        {
          formulaId: 'ch4-buffer',
          whyWrong: '溶液只有一元弱酸，并没有配入大量共轭碱，不是缓冲溶液。'
        }
      ],
      decisionSummary: '此时需退回一元弱酸次简式（一元二次方程）求解精确 [H⁺]。'
    },
    answerType: 'numeric',
    numericAnswer: 2.94,
    numericTolerance: 0.04,
    answerUnit: '（pH）',
    solutionSteps: [
      {
        title: '判别公式选用次简式',
        description: '验证 c/Ka° = 1.43 < 500，c·Ka° = 2.8×10⁻⁶ ≫ 20 Kw，采用次简式一元二次求根公式。',
        calculationLatex: '[\\text{H}^+] = \\frac{-K_a^\\ominus + \\sqrt{(K_a^\\ominus)^2 + 4 c K_a^\\ominus}}{2}',
        formulaIds: ['ch4-weak-quad', 'ch4-weak-simple'],
        clueIds: ['c1', 'c2']
      },
      {
        title: '代入数据求真实 [H⁺] 与 pH',
        description: '代入 c = 2.0×10⁻³, Ka° = 1.40×10⁻³ 计算正根并取负对数。',
        calculationLatex: '[\\text{H}^+] = \\frac{-1.40\\times 10^{-3} + \\sqrt{1.96\\times 10^{-6} + 1.12\\times 10^{-5}}}{2} = 1.14\\times 10^{-3}\\,\\text{mol}\\cdot\\text{L}^{-1} \\implies \\text{pH} = 2.94',
        formulaIds: ['ch4-weak-quad'],
        clueIds: ['c1']
      }
    ],
    examSummary: '做弱酸/弱碱 pH 计算前多花 3 秒除一下 c/K，能保住大题全部分数！'
  },
  {
    id: 'prob-ch4-2',
    chapterId: 'ch4',
    title: '磷酸盐缓冲对与医学血液磷酸盐缓冲计算',
    domain: 'medical',
    difficulty: '进阶',
    stem: '人体细胞内液重要缓冲对为 H₂PO₄⁻ / HPO₄²⁻。已知 298 K 时磷酸的 pKa1° = 2.16，pKa2° = 7.21，pKa3° = 12.32。若需配制 pH = 7.40 的细胞内模拟缓冲液，应选用上述哪一个 pKa°？此时溶液中 [HPO₄²⁻] / [H₂PO₄⁻] 的比值应为多少？',
    stemSegments: [
      { text: '人体细胞内液缓冲对为 ' },
      { text: 'H₂PO₄⁻ / HPO₄²⁻', clueId: 'c1' },
      { text: '。已知磷酸的 pKa1° = 2.16，pKa2° = 7.21，pKa3° = 12.32。若配制 ' },
      { text: 'pH = 7.40', clueId: 'c2' },
      { text: ' 的缓冲液，求 [HPO₄²⁻] / [H₂PO₄⁻] 的比值。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: 'H₂PO₄⁻ / HPO₄²⁻',
        options: [
          '共轭酸是 H₂PO₄⁻，共轭碱是 HPO₄²⁻，对应磷酸的第二步解离 pKa2° = 7.21',
          '共轭酸是 H₃PO₄，应选用 pKa1° = 2.16',
          '共轭碱是 HPO₄²⁻，应选用 pKa3° = 12.32'
        ],
        correctIndex: 0,
        translation: 'H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻，该共轭对对应的解离常数为 pKa2° = 7.21',
        explanation: '选 pKa 的铁律：只看缓冲对里“多一个 H⁺ 的那个共轭酸”解离出另一个物种是第几步！H₂PO₄⁻ 解离成 HPO₄²⁻ 是第二步，故用 pKa2°。'
      },
      {
        id: 'c2',
        phrase: 'pH = 7.40',
        options: [
          'pH > pKa2° (7.21)，故比值 [碱]/[酸] > 1',
          'pH > pKa2°，说明酸浓度大于碱浓度',
          '恰好 1:1 混合'
        ],
        correctIndex: 0,
        translation: 'lg([HPO₄²⁻]/[H₂PO₄⁻]) = 7.40 - 7.21 = +0.19',
        explanation: 'pH 高于 pKa° 时共轭碱占优势（比值大于 1），恰好符合生理 pH 7.40 的直觉！'
      }
    ],
    formulaDecision: {
      prompt: '已知目标 pH 与共轭酸碱对的 pKa°，求两组分浓度比应选用？',
      correctFormulaId: 'ch4-buffer',
      distractors: [
        {
          formulaId: 'ch4-amphiprotic',
          whyWrong: '这里是 H₂PO₄⁻ 与 HPO₄²⁻ 两物种按比例共存的缓冲溶液，不是单纯的某一种酸式盐溶液！'
        },
        {
          formulaId: 'ch4-polyprotic',
          whyWrong: '这不是单纯磷酸水溶液的分步解离。'
        }
      ],
      decisionSummary: '使用 Henderson-Hasselbalch 缓冲方程：lg([HPO₄²⁻]/[H₂PO₄⁻]) = pH - pKa2°。'
    },
    answerType: 'numeric',
    numericAnswer: 1.55,
    numericTolerance: 0.05,
    answerUnit: '（浓度比 [HPO₄²⁻]/[H₂PO₄⁻]）',
    solutionSteps: [
      {
        title: '锁定缓冲对对应的 pKa°',
        description: 'H₂PO₄⁻（共轭酸）解离为 HPO₄²⁻（共轭碱）对应磷酸二级解离常数 pKa2° = 7.21。',
        calculationLatex: '\\text{H}_2\\text{PO}_4^- \\rightleftharpoons \\text{H}^+ + \\text{HPO}_4^{2-},\\quad \\text{p}K_{a2}^\\ominus = 7.21',
        formulaIds: ['ch4-buffer'],
        clueIds: ['c1']
      },
      {
        title: '代入缓冲方程反求碱/酸比',
        description: '7.40 = 7.21 + lg([HPO₄²⁻]/[H₂PO₄⁻])，取反对数 10^0.19。',
        calculationLatex: '\\lg\\frac{[\\text{HPO}_4^{2-}]}{[\\text{H}_2\\text{PO}_4^-]} = 7.40 - 7.21 = 0.19 \\implies \\frac{[\\text{HPO}_4^{2-}]}{[\\text{H}_2\\text{PO}_4^-]} = 10^{0.19} \\approx 1.55',
        formulaIds: ['ch4-buffer'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '多元酸缓冲对配制口诀：“选 pKa 最靠近目标 pH 的那一对；pKa2=7.21 离生理 pH 7.40 最近，所以人体主要用 H₂PO₄⁻/HPO₄²⁻！”'
  },
  {
    id: 'prob-ch4-3',
    chapterId: 'ch4',
    title: '两性盐 Na₂HPO₄ 水溶液的 pH 估算',
    domain: 'general',
    difficulty: '基础',
    stem: '在 298 K 下，测得磷酸的三级解离常数依次为 pKa1° = 2.16，pKa2° = 7.21，pKa3° = 12.32。估算 0.10 mol·L⁻¹ Na₂HPO₄ 溶液的 pH。',
    stemSegments: [
      { text: '298 K 下磷酸的 pKa1° = 2.16，pKa2° = 7.21，pKa3° = 12.32。估算 ' },
      { text: '0.10 mol·L⁻¹ Na₂HPO₄ 溶液', clueId: 'c1' },
      { text: '的 pH。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '0.10 mol·L⁻¹ Na₂HPO₄ 溶液',
        options: [
          'HPO₄²⁻ 是两性粒子，共轭酸是 H₂PO₄⁻（对应 pKa2°），自身解离对应 pKa3°',
          'Na₂HPO₄ 是强碱弱酸盐，直接按一元弱碱取 pKb1 = 14 - 12.32',
          '是酸式盐，直接取 (pKa1° + pKa2°)/2 = 4.69'
        ],
        correctIndex: 0,
        translation: '目标物种是 HPO₄²⁻，左右相邻两步为 pKa2° (7.21) 与 pKa3° (12.32)',
        explanation: '排好队：H₃PO₄ —(Ka1)— H₂PO₄⁻ —(Ka2)— HPO₄²⁻ —(Ka3)— PO₄³⁻。HPO₄²⁻ 两边正好是 Ka2 和 Ka3！且 c=0.10 ≫ Ka2 且 c·Ka3 ≫ 20 Kw。'
      }
    ],
    formulaDecision: {
      prompt: '单一成分两性盐（如 Na₂HPO₄、NaHCO₃）水溶液的 pH 计算应选？',
      correctFormulaId: 'ch4-amphiprotic',
      distractors: [
        {
          formulaId: 'ch4-buffer',
          whyWrong: '这是纯 Na₂HPO₄ 溶液，并非混合缓冲溶液。'
        },
        {
          formulaId: 'ch4-weak-simple',
          whyWrong: 'HPO₄²⁻ 同时具有水解成 H₂PO₄⁻ 和电离成 PO₄³⁻ 的倾向，只按一元弱碱算水解会忽视另一方向平衡。'
        }
      ],
      decisionSummary: '采用两性物质公式 pH ≈ (pKa_左 + pKa_右)/2 = (pKa2° + pKa3°)/2。'
    },
    answerType: 'numeric',
    numericAnswer: 9.77,
    numericTolerance: 0.05,
    answerUnit: '（pH）',
    solutionSteps: [
      {
        title: '确认近似条件满足',
        description: 'c = 0.10 ≫ Ka2° (6.2×10⁻⁸)，且 c·Ka3° = 0.10×4.8×10⁻¹³ ≈ 4.8×10⁻¹⁴ > 20 Kw 略小（注：严格算式约为 9.7，教材通常直接取平均值近似 9.77）。',
        calculationLatex: '\\text{pH} \\approx \\frac{1}{2}(\\text{p}K_{a2}^\\ominus + \\text{p}K_{a3}^\\ominus) = \\frac{7.21 + 12.32}{2} = 9.765 \\approx 9.77',
        formulaIds: ['ch4-amphiprotic'],
        clueIds: ['c1']
      }
    ],
    examSummary: '记住两性盐判别法：写出各级物种序列，圈出当前溶质，取它左、右紧邻的两个 pKa 求平均！'
  },
  {
    id: 'prob-ch4-4',
    chapterId: 'ch4',
    title: '强碱弱酸盐（NaAc）水解 pH 计算',
    domain: 'general',
    difficulty: '基础',
    stem: '计算 298 K 时 0.10 mol·L⁻¹ 醋酸钠（NaAc）溶液的 pH。已知 HAc 的 Ka° = 1.76×10⁻⁵。',
    stemSegments: [
      { text: '计算 298 K 时 ' },
      { text: '0.10 mol·L⁻¹ 醋酸钠（NaAc）溶液', clueId: 'c1' },
      { text: '的 pH。已知 ' },
      { text: 'HAc 的 Ka° = 1.76×10⁻⁵', clueId: 'c2' },
      { text: '。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '0.10 mol·L⁻¹ 醋酸钠（NaAc）溶液',
        options: [
          'Ac⁻ 是共轭碱，发生水解显碱性，需先算出 [OH⁻] 再转为 pH',
          'NaAc 是酸，直接用 √(c·Ka°) 算 [H⁺]',
          'NaAc 是强电解质，溶液呈中性 pH = 7'
        ],
        correctIndex: 0,
        translation: 'Ac⁻ + H₂O ⇌ HAc + OH⁻，属于一元弱碱体系',
        explanation: '强碱弱酸盐溶液显碱性，直接套用 √(c·Ka°) 是把碱当酸算的常见乌龙！'
      },
      {
        id: 'c2',
        phrase: 'HAc 的 Ka° = 1.76×10⁻⁵',
        options: [
          '由共轭关系得 Kb°(Ac⁻) = Kw° / Ka° = 1.0×10⁻¹⁴ / 1.76×10⁻⁵ = 5.68×10⁻¹⁰',
          'Kb°(Ac⁻) 就等于 1.76×10⁻⁵',
          'pKb = 1.76'
        ],
        correctIndex: 0,
        translation: 'Kb°(Ac⁻) = 5.68×10⁻¹⁰；且 c/Kb° ≫ 500，c·Kb° = 5.68×10⁻¹¹ ≫ 20 Kw',
        explanation: '第一步永远是先用 Kw° / Ka° 把“共轭酸常数”转成“共轭碱常数”！'
      }
    ],
    formulaDecision: {
      prompt: '求强碱弱酸盐（一元弱碱）溶液 pH，需要先用共轭关系，再套用？',
      correctFormulaId: 'ch4-weak-simple',
      distractors: [
        {
          formulaId: 'ch4-buffer',
          whyWrong: '溶液中只有 NaAc，没有加入 HAc，不是缓冲溶液。'
        },
        {
          formulaId: 'ch4-amphiprotic',
          whyWrong: 'Ac⁻ 不能再给出质子，不是两性物质。'
        }
      ],
      decisionSummary: '先由 Ka°·Kb° = Kw° 算出 Kb°(Ac⁻)，检查满足双重门槛后用最简式 [OH⁻] = √(c·Kb°)，最后 14 - pOH 得 pH。'
    },
    answerType: 'numeric',
    numericAnswer: 8.88,
    numericTolerance: 0.05,
    answerUnit: '（pH）',
    solutionSteps: [
      {
        title: '用共轭关系求 Ac⁻ 的 Kb°（水解常数）',
        description: '利用 298 K 时 Ka°·Kb° = Kw° = 1.0×10⁻¹⁴。',
        calculationLatex: 'K_b^\\ominus(\\text{Ac}^-) = \\frac{1.0\\times 10^{-14}}{1.76\\times 10^{-5}} = 5.68\\times 10^{-10}',
        formulaIds: ['ch4-kw-conj'],
        clueIds: ['c2']
      },
      {
        title: '检查近似门槛并用最简式求 [OH⁻] 与 pH',
        description: 'c/Kb° ≈ 1.76×10⁸ ≫ 500，c·Kb° = 5.68×10⁻¹¹ ≫ 20 Kw，可用最简式。',
        calculationLatex: '[\\text{OH}^-] = \\sqrt{0.10 \\times 5.68\\times 10^{-10}} = 7.54\\times 10^{-6}\\,\\text{mol}\\cdot\\text{L}^{-1} \\implies \\text{pOH} = 5.12,\\; \\text{pH} = 14 - 5.12 = 8.88',
        formulaIds: ['ch4-weak-simple'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '做完盐溶液 pH 立刻常识自检：NaAc 呈碱性，pH 必须 > 7（8.88 合理；若不小心没用 14 减，算出 5.12 一眼看出错！）。'
  }
];
