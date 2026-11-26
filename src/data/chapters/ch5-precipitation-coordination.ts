import type { Chapter, Formula, Problem } from '../../types/chemistry';

export const CH5_FORMULAS: Formula[] = [
  {
    id: 'ch5-ksp-s',
    chapterId: 'ch5',
    sectionId: 'ch5-sec1',
    code: '5.1',
    name: '标准溶度积 $K_{\\text{sp}}^\\ominus$ 与溶解度 s 的换算',
    shortName: '$K_{\\text{sp}}$ 与溶解度 s',
    tier: 2,
    tierLabel: '核心定律',
    latex: 'A_mB_n(s) \\rightleftharpoons m A^{n+} + n B^{m-}:\\quad K_{sp}^\\ominus = (ms)^m(ns)^n = m^m n^n s^{m+n}',
    mapLatex: 'K_{sp}^\\ominus = m^m n^n s^{m+n}',
    summary: '定量关联难溶电解质的溶度积常数与纯水中的摩尔溶解度 s；注意只有同类型沉淀才能直接比较 $K_{\\text{sp}}$ 大小来排溶解度！',
    conditions: [
      '纯水中的溶解平衡（无外加同离子、酸效应或配位副反应）',
      '极难溶强电解质，忽略离子活度系数差异，且溶质极少不发生明显水解（否则需做副反应校正）',
      '常见类型速记：AB 型 $K_{\\text{sp}}=s^2$；AB₂/A₂B 型 $K_{\\text{sp}}=4s^3$；AB₃ 型 $K_{\\text{sp}}=27s^4$；A₂B₃ 型 $K_{\\text{sp}}=108s^5$'
    ],
    invalidWhen: [
      '拿 AB 型（如 AgCl, $K_{\\text{sp}}=1.8\\times 10^{-10}$）直接比 AB₂ 型（如 Ag₂CrO₄, $K_{\\text{sp}}=1.1\\times 10^{-12}$）的 $K_{\\text{sp}}$ 数值来比谁溶解度大（必须先各自算出 s 才知 Ag₂CrO₄ 溶解度更大！）',
      '溶液中已有同离子（如在 NaCl 溶液中溶 AgCl）仍套用 $K_{\\text{sp}} = s^2$'
    ],
    unitTraps: [
      '通式里的 s 必须是摩尔溶解度（mol·L⁻¹），若题目给“g·L⁻¹”或“g / 100g 水”，必须先除以摩尔质量 M 转为 mol·L⁻¹！'
    ],
    symbols: [
      { symbolLatex: 'K_{sp}^\\ominus', meaning: '标准溶度积常数（仅与温度有关）', unit: '1' },
      { symbolLatex: 's', meaning: '纯水中的摩尔溶解度', unit: 'mol·L⁻¹', trapNote: '注意 g/L 需先除以 M！' },
      { symbolLatex: 'm, n', meaning: '化学式中阳离子与阴离子的下标数', unit: '1' }
    ],
    derivation: [
      {
        title: '写出饱和溶液中各离子的平衡浓度',
        explanation: '1 L 纯水中溶解 s mol 的 $A_m B_n$，则生成 [$A^{n+}$] = m·s，[$B^{m-}$] = n·s。',
        latex: '[A^{n+}] = m\\,s,\\quad [B^{m-}] = n\\,s'
      },
      {
        title: '代入溶度积标准平衡常数定义',
        explanation: '固体活度为 1，根据 [[formula:ch3-k-std]] 写入平衡浓度并除以标准态 $c^\\ominus = 1$。',
        latex: 'K_{sp}^\\ominus = [A^{n+}]^m [B^{m-}]^n = (ms)^m(ns)^n = m^m n^n s^{m+n}',
        refFormulaIds: ['ch3-k-std']
      }
    ],
    parentFormulaIds: [],
    examTips: '比较不同类型沉淀溶解度大小（如 AgCl vs Ag₂CrO₄ vs Fe(OH)₃），永远算出各自的 s 再比，绝不能偷懒直接比 $K_{\\text{sp}}$！'
  },
  {
    id: 'ch5-precip-rule',
    chapterId: 'ch5',
    sectionId: 'ch5-sec1',
    code: '5.2',
    name: '溶度积规则（沉淀生成、溶解与分步沉淀）',
    shortName: '溶度积规则 J 与 $K_{\\text{sp}}$',
    tier: 2,
    tierLabel: '核心定律',
    latex: 'J = [A^{n+}]^m [B^{m-}]^n:\\quad \\begin{cases} J > K_{sp}^\\ominus & \\text{过饱和，析出沉淀} \\\\ J = K_{sp}^\\ominus & \\text{饱和平衡} \\\\ J < K_{sp}^\\ominus & \\text{未饱和，无沉淀或沉淀溶解} \\end{cases}',
    mapLatex: 'J \\;\\text{vs}\\; K_{sp}^\\ominus',
    summary: '判断混合两种溶液时是否产生沉淀、沉淀顺序（分步沉淀）以及恰好完全沉淀时临界浓度的唯一准则。',
    conditions: [
      'J 中代入的是混合后瞬间（稀释后！）各离子的真实初始浓度，而非混合前原瓶浓度',
      '判断“完全沉淀”的化学分析标准：残留在溶液中的目标离子浓度 ≤ 1.0×10⁻⁵ mol·L⁻¹'
    ],
    invalidWhen: [
      '等体积或任意体积混合两溶液时忘记把各自浓度乘以体积稀释因子（如等体积混合浓度必减半！）',
      '把“刚开始沉淀所需的沉淀剂浓度”与“完全沉淀所需的沉淀剂浓度”搞混'
    ],
    unitTraps: [
      '若题目给“向 10 mL 溶液加入 10 mL 溶液”，混合总体积为 20 mL，两种离子浓度都要先除以 2 再算 J！'
    ],
    symbols: [
      { symbolLatex: 'J', meaning: '离子积（反应商）', unit: '1', trapNote: '必须用混合稀释后的即时浓度！' },
      { symbolLatex: 'K_{sp}^\\ominus', meaning: '标准溶度积常数', unit: '1' }
    ],
    derivation: [
      {
        title: '由化学反应等温方程推广至沉淀溶解平衡',
        explanation: '沉淀过程 $A_m B_n(s) \\rightleftharpoons mA^{n+} + nB^{m-}$ 的反应商为 J，平衡常数为 [[formula:ch5-ksp-s]]，由 [[formula:ch3-conversion]] 可知当 $J > K_{\\text{sp}}^\\ominus$ 时逆向（沉淀方向）自由能变 < 0。',
        latex: '\\Delta_r G_m(\\text{溶解}) = RT\\ln\\frac{J}{K_{sp}^\\ominus} > 0\\;(J > K_{sp}^\\ominus) \\implies \\text{析出沉淀}',
        refFormulaIds: ['ch5-ksp-s', 'ch3-conversion']
      }
    ],
    parentFormulaIds: ['ch5-ksp-s'],
    examTips: '分步沉淀题目诀窍：分别求出“使 A 开始沉淀所需沉淀剂浓度”和“使 B 开始沉淀所需沉淀剂浓度”，数值更小者先沉淀！'
  },
  {
    id: 'ch5-common-ion',
    chapterId: 'ch5',
    sectionId: 'ch5-sec1',
    code: '5.3',
    name: '同离子效应下溶解度近似计算',
    shortName: '同离子效应溶解度',
    tier: 4,
    tierLabel: '近似速算',
    latex: '\\text{向含 } c_0 \\text{ 的 } B^{m-} \\text{ 溶液中加 } A_mB_n:\\quad s\' \\approx \\frac{1}{m}\\left(\\frac{K_{sp}^\\ominus}{c_0^n}\\right)^{1/m}\\;(\\text{若 } n s\' \\ll c_0)',
    mapLatex: 's\' \\approx \\frac{1}{m}(K_{sp}^\\ominus / c_0^n)^{1/m}',
    summary: '向难溶电解质溶液中加入含共同离子的强电解质，使溶解平衡逆移，溶解度大幅度降低。',
    conditions: [
      '外加共同离子浓度 $c_0$ 远大于难溶物自身溶解产生的离子浓度（即 n $s\' \\ll c_0$，一般相差百倍以上）',
      '注意高浓度盐溶液中存在微弱“盐效应”（离子强度增大略微增大溶解度），但基础计算均忽略盐效应，仅计同离子效应'
    ],
    invalidWhen: [
      '当外加浓度 $c_0$ 极稀（如 10⁻⁷ mol/L）甚至小于纯水溶解度时，不可忽略 n s′',
      '当加入的试剂能与沉淀发生强配位（如过量 Cl⁻ 与 AgCl 形成 [AgCl₂]⁻）时，溶解度不降反升！'
    ],
    unitTraps: [
      '以 AB₂ 型（如 CaF₂ 溶于 0.10 mol/L NaF）为例：[F⁻] ≈ 0.10，则 $[Ca^{2+}] = s\' = K_{\\text{sp}}$ / (0.10)²，注意平方不要漏！'
    ],
    symbols: [
      { symbolLatex: 's\'', meaning: '存在同离子时的摩尔溶解度', unit: 'mol·L⁻¹' },
      { symbolLatex: 'c_0', meaning: '外加同离子的初始浓度', unit: 'mol·L⁻¹' }
    ],
    derivation: [
      {
        title: '写出包含外加离子 $c_0$ 的溶度积平衡方程',
        explanation: '设溶解度为 s′，则 [$A^{n+}$] = m s′，[$B^{m-}$] = $c_0 + n$ s′。当 n $s\' \\ll c_0$ 时近似取 [$B^{m-}$] ≈ $c_0$。',
        latex: 'K_{sp}^\\ominus = (m s\')^m (c_0 + n s\')^n \\approx (m s\')^m c_0^n \\implies s\' \\approx \\frac{1}{m}\\left(\\frac{K_{sp}^\\ominus}{c_0^n}\\right)^{1/m}',
        refFormulaIds: ['ch5-ksp-s']
      }
    ],
    parentFormulaIds: ['ch5-ksp-s'],
    examTips: '验证近似：算出 s′ 后回头看一眼 n·s′ 是否小于 $c_0$ 的 5%，通常相差几个数量级可直接秒过！'
  },
  {
    id: 'ch5-precip-conv',
    chapterId: 'ch5',
    sectionId: 'ch5-sec2',
    code: '5.4',
    name: '沉淀转化标准平衡常数',
    shortName: '沉淀转化 K°',
    tier: 3,
    tierLabel: '推导变体',
    latex: '\\text{AgCl}(s) + \\text{I}^- \\rightleftharpoons \\text{AgI}(s) + \\text{Cl}^-:\\qquad K^\\ominus = \\frac{K_{sp}^\\ominus(\\text{原沉淀})}{K_{sp}^\\ominus(\\text{新沉淀})}',
    mapLatex: 'K^\\ominus = \\frac{K_{sp}^\\ominus(\\text{原})}{K_{sp}^\\ominus(\\text{新})}',
    summary: '定量判断一种沉淀能否转化为另一种更难溶的沉淀（如锅炉水垢 CaSO₄ 用 Na₂CO₃ 转化为 CaCO₃ 再酸溶除垢）。',
    conditions: [
      '两沉淀必须具有相同的离子电荷比（如 AB 型转 AB 型）；若类型不同（如 AB 转 A₂B），分子分母的 $K_{\\text{sp}}$ 指数不同！',
      '通常认为 $K^\\ominus \\ge 10^5$ 时沉淀可较完全地正向转化；即使 $K^\\ominus$ 略小于 1（如 CaSO₄ 转 CaCO₃？其实 $K_{\\text{sp}}(CaSO_4)=9.1\\times 10^{-6} > K_{\\text{sp}}(CaCO_3)=2.8\\times 10^{-9}$），提高转化剂浓度也可驱动！'
    ],
    invalidWhen: [
      '把新沉淀与原沉淀的 $K_{\\text{sp}}$ 放反（应是原沉淀 $K_{\\text{sp}}$ 在分子，新沉淀 $K_{\\text{sp}}$ 在分母！）',
      '忽略类型差异：例如 2AgCl(s) + S²⁻ ⇌ Ag₂S(s) + 2Cl⁻，其平衡常数 $K^\\ominus$ = [$K_{\\text{sp}}(AgCl)$]$^2 / K_{\\text{sp}}(Ag_2S)$，$K_{\\text{sp}}(AgCl)$ 要平方！'
    ],
    unitTraps: [
      '永远把反应方程式写出来再消元，绝不盲目背 $K_{\\text{sp}}1 / K_{\\text{sp}}2$！'
    ],
    symbols: [
      { symbolLatex: 'K^\\ominus', meaning: '沉淀转化反应的标准平衡常数', unit: '1' }
    ],
    derivation: [
      {
        title: '上下同乘共同金属离子浓度 [M⁺]',
        explanation: '写出平衡表达式 [Cl⁻]/[I⁻]，分子分母同乘 [Ag⁺]，即分别凑出原沉淀和目标沉淀的 [[formula:ch5-ksp-s]]。',
        latex: 'K^\\ominus = \\frac{[\\text{Cl}^-]}{[\\text{I}^-]} = \\frac{[\\text{Ag}^+][\\text{Cl}^-]}{[\\text{Ag}^+][\\text{I}^-]} = \\frac{K_{sp}^\\ominus(\\text{AgCl})}{K_{sp}^\\ominus(\\text{AgI})}',
        refFormulaIds: ['ch5-ksp-s', 'ch5-precip-rule']
      }
    ],
    parentFormulaIds: ['ch5-ksp-s', 'ch5-precip-rule'],
    examTips: '口诀：“分子是溶解（原沉淀 $K_{\\text{sp}}$），分母是沉淀（新沉淀 $K_{\\text{sp}}$）”；若计量数有 2，对应的 $K_{\\text{sp}}$ 就要平方！'
  },
  {
    id: 'ch5-kf',
    chapterId: 'ch5',
    sectionId: 'ch5-sec2',
    code: '5.5',
    name: '配合物标准稳定常数 $K_f^\\ominus$ 与累积稳定常数',
    shortName: '配位稳定常数 $K_f^\\ominus$',
    tier: 1,
    tierLabel: '基本定义',
    latex: 'M + n L \\rightleftharpoons [M L_n]:\\qquad K_f^\\ominus = \\beta_n^\\ominus = \\frac{[M L_n]}{[M][L]^n}',
    mapLatex: 'K_f^\\ominus = \\frac{[ML_n]}{[M][L]^n}',
    summary: '衡量配离子稳定程度的热力学常数（$K_f^\\ominus$ 越大配合物越稳定）；常与酸碱、沉淀平衡耦合考察。',
    conditions: [
      '游离配体 L 浓度足够过量时，金属离子几乎全部转化为配离子（即 [$ML_n$] ≈ $c_M$,总）',
      '注意不稳定常数 $K_d^\\ominus$（部分老教材用 $K_{\\text{不稳}}$）与 $K_f^\\ominus$ 互为倒数：$K_f^\\ominus \\cdot K_d^\\ominus = 1$'
    ],
    invalidWhen: [
      '把总配体浓度 $c_L$,总 直接代成游离配体 [L]，却忘了减去已经配位结合掉的 $n\\cdot c_M$！',
      '在强酸性溶液中忽略配体（如 NH₃、CN⁻、EDTA）的质子化副反应'
    ],
    unitTraps: [
      '配体数 n 是 [L] 的指数幂（如 [Ag(NH₃)₂]⁺ 中 n=2，[Cu(NH₃)₄]²⁺ 中 n=4，计算时极易漏掉 2 次方或 4 次方！）'
    ],
    symbols: [
      { symbolLatex: 'K_f^\\ominus', meaning: '标准稳定常数（形成常数）', unit: '1' },
      { symbolLatex: '[L]', meaning: '平衡时游离配体浓度', unit: 'mol·L⁻¹', trapNote: '注意扣除已配位的 $n\\cdot c_M$！' }
    ],
    derivation: [
      {
        title: '各级配位平衡逐级相乘',
        explanation: '金属离子与配体逐级配位的平衡常数 $K_1$, $K_2$, …, $K_n$ 相乘即得总累积稳定常数 $\\beta_n = K_f^\\ominus$（[[formula:ch3-k-std]] 多重平衡规则）。',
        latex: '\\beta_n^\\ominus = K_1^\\ominus K_2^\\ominus \\cdots K_n^\\ominus = K_f^\\ominus',
        refFormulaIds: ['ch3-k-std']
      }
    ],
    parentFormulaIds: [],
    examTips: '算配位平衡游离金属离子 [M] 时，若 $K_f^\\ominus$ 很大（如 ≥ 10⁶）且配体稍过量：先假设 M 全变成 $ML_n$（即 [$ML_n$] ≈ $c_M$），再用 $[L]_{\\text{平}} = c_L - n\\cdot c_M$ 反算 [M]！'
  },
  {
    id: 'ch5-coupled-eq',
    chapterId: 'ch5',
    sectionId: 'ch5-sec2',
    code: '5.6',
    name: '沉淀-配位 / 沉淀-酸碱多重平衡耦合',
    shortName: '沉淀溶解多重平衡',
    tier: 3,
    tierLabel: '推导变体',
    latex: 'K_{\\text{总}}^\\ominus = K_{sp}^\\ominus \\cdot K_f^\\ominus\\;(\\text{配位溶沉淀});\\qquad K_{\\text{总}}^\\ominus = \\frac{K_{sp}^\\ominus}{K_a^\\ominus}\\;(\\text{酸溶弱酸盐沉淀})',
    mapLatex: 'K_{\\text{总}}^\\ominus = K_{sp}^\\ominus \\cdot K_f^\\ominus',
    summary: '解决“为什么 AgCl 能溶于氨水而 AgI 不能”、“为什么 CaCO₃/FeS 能溶于强酸”的定量核心公式。',
    conditions: [
      '将“沉淀溶解反应”与“离子去向反应（配位或质子化）”两式配平相加，总平衡常数等于各分步常数乘积',
      '利用总平衡式列三段式即可直接求出氨水等试剂溶解沉淀所需的最低浓度或最大溶解量'
    ],
    invalidWhen: [
      '系数不匹配时直接把常数相乘（如用 H⁺ 溶解 FeS 生成 H₂S 需 2 个 H⁺，分母应为 $K_{a1}\\cdot K_{a2}$；溶解 Ag₂S 需注意 Ag⁺ 与 S²⁻ 的指数！）'
    ],
    unitTraps: [
      '算“1 L 某浓度氨水最多能溶解多少 mol AgCl”时，溶解 s mol AgCl 会消耗 2s mol NH₃，故平衡时 $[NH_3] = c_0 - 2$s（别忘了乘 2！）'
    ],
    symbols: [
      { symbolLatex: 'K_{\\text{总}}^\\ominus', meaning: '耦合总反应的标准平衡常数', unit: '1' }
    ],
    derivation: [
      {
        title: '以 AgCl 溶于氨水为例叠加平衡',
        explanation: '① AgCl(s) ⇌ Ag⁺ + Cl⁻（[[formula:ch5-ksp-s]]）；② Ag⁺ + 2NH₃ ⇌ [Ag(NH₃)₂]⁺（[[formula:ch5-kf]]）。两式相加得 AgCl(s) + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻。',
        latex: 'K_{\\text{总}}^\\ominus = K_{sp}^\\ominus(\\text{AgCl}) \\cdot K_f^\\ominus([\\text{Ag(NH}_3)_2]^+) = \\frac{[\\text{Ag(NH}_3)_2^+][\\text{Cl}^-]}{[\\text{NH}_3]^2}',
        refFormulaIds: ['ch5-ksp-s', 'ch5-kf']
      }
    ],
    parentFormulaIds: ['ch5-ksp-s', 'ch5-kf'],
    examTips: '千万别死背分母分子公式！考场上把目标溶解过程拆成两步已知平衡相加，每步系数翻几倍就把对应 K 取几次方，相加就乘起来，永远不错！'
  }
];

export const CH5_CHAPTER: Chapter = {
  id: 'ch5',
  number: 5,
  title: '第 5 章 沉淀溶解平衡与配位平衡',
  shortTitle: '沉淀与配位',
  subtitle: '$K_{\\text{sp}}$ 与溶解度、分步沉淀、沉淀转化及多重平衡耦合',
  examWeight: '压轴综合计算常客（约 12~16 分）',
  overview:
    '本章专门考察多平衡耦合下的“逻辑拆解能力”：溶液里既有沉淀溶解，又有外加同离子、酸解或配位试剂。只要把混合稀释、计量数指数和多重平衡常数乘积守住，所有难题都能拆成简单三段式。',
  coreIdea: '一切沉淀的生成、转化与溶解，本质都是用 $K^\\ominus = \\Pi$(分步常数) 比较即时离子积或解平衡三段式。',
  sections: [
    {
      id: 'ch5-sec1',
      title: '5.1 溶度积规则、溶解度与同离子效应',
      subtitle: '警惕不同 AB 型比较陷阱与混合稀释坑',
      keyPoints: [
        '同类型（同为 AB 或同为 AB₂）可直接用 $K_{\\text{sp}}$ 比较溶解度；不同类型必须算出各自摩尔溶解度 s。',
        '两溶液混合判断是否沉淀：第一步先按总体积算各离子的混合后瞬时浓度，再求离子积 J。'
      ],
      formulaIds: ['ch5-ksp-s', 'ch5-precip-rule', 'ch5-common-ion'],
      examples: [
        {
          id: 'ch5-ex1',
          title: '例题 5.1：混合溶液沉淀判定与完全沉淀时另一离子是否共沉淀',
          domain: 'engineering',
          stem: '某溶液含 Cl⁻ 和 CrO₄²⁻ 浓度均为 0.010 mol·L⁻¹，向其中逐滴加入 AgNO₃ 溶液（忽略体积变化）。已知 $K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$，$K_{\\text{sp}}^\\ominus(Ag_2CrO_4) = 1.1\\times 10^{-12}$。求：(1) 哪一种离子先沉淀？(2) 当先沉淀的离子刚沉淀完全（残留浓度降至 1.0×10⁻⁵ mol·L⁻¹）时，第二种离子是否已经沉淀？',
          clues: [
            { id: 'c1', phrase: 'Cl⁻ 和 CrO₄²⁻ 浓度均为 0.010 mol·L⁻¹', translation: '注意二者化学式类型不同（AB vs A₂B），不可直接比 $K_{\\text{sp}}$，要各自算所需的 [Ag⁺]！' },
            { id: 'c2', phrase: '刚沉淀完全（残留浓度降至 1.0×10⁻⁵ mol·L⁻¹）', translation: 'Cl⁻ 完全沉淀时 [Cl⁻] = 1.0×10⁻⁵ mol·L⁻¹，由此算出此时所需 [Ag⁺]' }
          ],
          steps: [
            {
              title: '分别计算两种阴离子开始沉淀所需的最低 [Ag⁺]',
              description: '令离子积 $J = K_{\\text{sp}}^\\ominus$ 求临界 [Ag⁺]，注意 Ag₂CrO₄ 中 [Ag⁺] 带平方！',
              calculationLatex: '[\\text{Ag}^+]_{\\text{AgCl}} = \\frac{1.8\\times 10^{-10}}{0.010} = 1.8\\times 10^{-8}\\,\\text{mol}\\cdot\\text{L}^{-1};\\quad [\\text{Ag}^+]_{\\text{Ag}_2\\text{CrO}_4} = \\sqrt{\\frac{1.1\\times 10^{-12}}{0.010}} = 1.05\\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}',
              formulaIds: ['ch5-precip-rule'],
              clueIds: ['c1']
            },
            {
              title: '判定先后顺序及沉淀完全时是否共沉淀',
              description: 'AgCl 所需 [Ag⁺] 更小，故 Cl⁻ 先沉淀；当 [Cl⁻] 降至 1.0×10⁻⁵ 时算出对应 [Ag⁺]，与 Ag₂CrO₄ 所需临界浓度比较。',
              calculationLatex: '[\\text{Ag}^+]_{\\text{完全}} = \\frac{1.8\\times 10^{-10}}{1.0\\times 10^{-5}} = 1.8\\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1} > 1.05\\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}',
              formulaIds: ['ch5-precip-rule'],
              clueIds: ['c2']
            }
          ],
          finalAnswer: '(1) Cl⁻ 先沉淀；(2) 在 Cl⁻ 沉淀完全前一点点，Ag₂CrO₄ 已经刚刚开始析出砖红色沉淀（这正是莫尔法滴定终点指示剂原理！）'
        }
      ]
    },
    {
      id: 'ch5-sec2',
      title: '5.2 沉淀转化与沉淀-配位多重平衡',
      subtitle: '利用 $K_{\\text{总}} = K_{\\text{sp}} \\times K_f$ 计算难溶物在配位剂中的溶解量',
      keyPoints: [
        '沉淀转化方向由平衡常数 $K^\\ominus = K_{\\text{sp}}$(原) / $K_{\\text{sp}}$(新) 及反应物浓度比共同决定。',
        '沉淀在氨水或酸中的溶解计算：先写总反应方程式，求出 $K_{\\text{总}}^\\ominus$，再列平衡浓度代数关系求解。'
      ],
      formulaIds: ['ch5-precip-conv', 'ch5-kf', 'ch5-coupled-eq'],
      examples: [
        {
          id: 'ch5-ex2',
          title: '例题 5.2：计算 1.0 L 氨水最多可溶解多少摩尔 AgCl',
          domain: 'general',
          stem: '已知 298 K 时 $K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$，[Ag(NH₃)₂]⁺ 的标准稳定常数 $K_f^\\ominus = 1.1\\times 10^7$。求 1.0 L 2.0 mol·L⁻¹ 氨水中最多能溶解多少摩尔 AgCl(s)？',
          clues: [
            { id: 'c1', phrase: '氨水中溶解 AgCl(s)', translation: '总反应：AgCl(s) + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻，$K_{\\text{总}}^\\ominus = K_{\\text{sp}}^\\ominus \\cdot K_f^\\ominus$' },
            { id: 'c2', phrase: '1.0 L 2.0 mol·L⁻¹ 氨水', translation: '设溶解 s mol AgCl，消耗 2s mol NH₃，平衡 [NH₃] = 2.0 - 2s，[Ag(NH₃)₂⁺] = [Cl⁻] = s' }
          ],
          steps: [
            {
              title: '计算沉淀-配位耦合总反应平衡常数 $K_{\\text{总}}^\\ominus$',
              description: '把 AgCl 溶解与 [Ag(NH₃)₂]⁺ 配位形成两步反应相加，常数相乘。',
              calculationLatex: 'K_{\\text{总}}^\\ominus = K_{sp}^\\ominus \\cdot K_f^\\ominus = 1.8\\times 10^{-10} \\times 1.1\\times 10^7 = 1.98\\times 10^{-3}',
              formulaIds: ['ch5-coupled-eq', 'ch5-ksp-s', 'ch5-kf'],
              clueIds: ['c1']
            },
            {
              title: '列平衡表达式求解溶解度 s',
              description: '代入各物种平衡浓度，两边直接开平方求解一次方程（无需近似！）。',
              calculationLatex: '\\frac{s^2}{(2.0 - 2s)^2} = 1.98\\times 10^{-3} \\implies \\frac{s}{2.0 - 2s} = \\sqrt{1.98\\times 10^{-3}} = 0.0445 \\implies s \\approx 0.082\\,\\text{mol}',
              formulaIds: ['ch5-coupled-eq'],
              clueIds: ['c2']
            }
          ],
          finalAnswer: '1.0 L 2.0 mol·L⁻¹ 氨水中最多可溶解约 0.082 mol AgCl'
        }
      ]
    }
  ]
};

export const CH5_PROBLEMS: Problem[] = [
  {
    id: 'prob-ch5-1',
    chapterId: 'ch5',
    sectionId: 'ch5-sec1',
    angleTag: '溶解度排序',
    title: '不同 AB 型难溶盐的溶解度与 $K_{\\text{sp}}$ 对比陷阱',
    domain: 'general',
    difficulty: '基础',
    stem: '298 K 时，下列三种银盐的标准溶度积分别为：① AgCl（$K_{\\text{sp}}^\\ominus = 1.8\\times 10^{-10}$），② Ag₂CrO₄（$K_{\\text{sp}}^\\ominus = 1.1\\times 10^{-12}$），③ AgI（$K_{\\text{sp}}^\\ominus = 8.5\\times 10^{-17}$）。在纯水中，三者摩尔溶解度 s 由大到小的正确顺序是？',
    stemSegments: [
      { text: '298 K 时，三种银盐的 $K_{\\text{sp}}^\\ominus$ 分别为：① ' },
      { text: 'AgCl (1.8×10⁻¹⁰)', clueId: 'c1' },
      { text: '，② ' },
      { text: 'Ag₂CrO₄ (1.1×10⁻¹²)', clueId: 'c2' },
      { text: '，③ AgI (8.5×10⁻¹⁷)。在纯水中三者摩尔溶解度 s 由大到小的顺序是？' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: 'AgCl (1.8×10⁻¹⁰)',
        options: [
          'AB 型，$s = \\sqrt{K_{\\text{sp}}^\\ominus} \\approx 1.34\\times 10^{-5}$ mol·L⁻¹',
          '因为 10⁻¹⁰ 最大，所以 AgCl 溶解度必为最大',
          'A₂B 型，$s = (K_{\\text{sp}}^\\ominus/4)^{(1/3)}$'
        ],
        correctIndex: 0,
        translation: 's(AgCl) = √(1.8×10⁻¹⁰) = 1.34×10⁻⁵ mol·L⁻¹',
        explanation: 'AgCl 与 AgI 同为 AB 型，可直接比 $K_{\\text{sp}}$ 得 s(AgCl) > s(AgI)；但与 Ag₂CrO₄ 比较必须分别算出 s！'
      },
      {
        id: 'c2',
        phrase: 'Ag₂CrO₄ (1.1×10⁻¹²)',
        options: [
          'A₂B 型，$K_{\\text{sp}}^\\ominus = 4s^3$，故 $s = (1.1\\times 10^{-12}/4)^{(1/3)} \\approx 6.5\\times 10^{-5}$ mol·L⁻¹',
          's = √(1.1×10⁻¹²) ≈ 1.05×10⁻⁶ mol·L⁻¹',
          '因 10⁻¹² < 10⁻¹⁰，所以比 AgCl 难溶'
        ],
        correctIndex: 0,
        translation: 's(Ag₂CrO₄) = 6.5×10⁻⁵ mol·L⁻¹ > s(AgCl)',
        explanation: '因为指数是 1/3 次方，10⁻¹² 开立方得 10⁻⁴ 量级，反而比 10⁻¹⁰ 开平方（10⁻⁵ 量级）大将近 5 倍！'
      }
    ],
    formulaDecision: {
      prompt: '比较不同离子组成比例（AB 型与 A₂B 型）难溶物的溶解度大小，应采用哪条公式？',
      correctFormulaId: 'ch5-ksp-s',
      distractors: [
        {
          formulaId: 'ch5-precip-rule',
          whyWrong: '这里是求纯水中的平衡溶解度 s，而不是判断混合瞬间是否沉淀。'
        },
        {
          formulaId: 'ch5-common-ion',
          whyWrong: '题目明确指“在纯水中”，不存在外加同离子。'
        }
      ],
      decisionSummary: '由通式 $K_{\\text{sp}}^\\ominus = m^m n^n s^{(m+n)}$ 分别求 s(Ag₂CrO₄)、s(AgCl) 与 s(AgI) 后再排序。'
    },
    answerType: 'choice',
    choices: [
      'Ag₂CrO₄ > AgCl > AgI',
      'AgCl > Ag₂CrO₄ > AgI',
      'AgI > Ag₂CrO₄ > AgCl',
      'AgCl > AgI > Ag₂CrO₄'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '套用 $K_{\\text{sp}}$ 与 s 换算公式分别计算',
        description: 'AgCl 与 AgI 为 1:1 型（$K_{\\text{sp}}=s^2$），Ag₂CrO₄ 为 2:1 型（$K_{\\text{sp}}=4s^3$）。',
        calculationLatex: 's(\\text{Ag}_2\\text{CrO}_4)=6.5\\times 10^{-5} > s(\\text{AgCl})=1.34\\times 10^{-5} > s(\\text{AgI})=9.2\\times 10^{-9}\\;(\\text{mol}\\cdot\\text{L}^{-1})',
        formulaIds: ['ch5-ksp-s'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '考试选择题秒杀坑：$K_{\\text{sp}}(Ag_2CrO_4)$ 虽比 $K_{\\text{sp}}(AgCl)$ 小两个数量级，但溶解度却反而更大！'
  },
  {
    id: 'prob-ch5-2',
    chapterId: 'ch5',
    sectionId: 'ch5-sec1',
    angleTag: '同离子效应',
    title: '同离子效应对草酸钙结石溶解度的抑制（医学+计算）',
    domain: 'medical',
    difficulty: '进阶',
    stem: '肾结石主要成分草酸钙（CaC₂O₄）在 298 K 时 $K_{\\text{sp}}^\\ominus = 2.3\\times 10^{-9}$。计算 CaC₂O₄ 在 0.020 mol·L⁻¹ Na₂C₂O₄ 溶液中的摩尔溶解度 s′（mol·L⁻¹）。（用科学计数法或小数作答，如 1.15e-7）',
    stemSegments: [
      { text: 'CaC₂O₄ 在 298 K 时 ' },
      { text: '$K_{\\text{sp}}^\\ominus = 2.3\\times 10^{-9}$', clueId: 'c1' },
      { text: '。计算 CaC₂O₄ 在 ' },
      { text: '0.020 mol·L⁻¹ Na₂C₂O₄ 溶液', clueId: 'c2' },
      { text: '中的摩尔溶解度 s′（mol·L⁻¹）。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '$K_{\\text{sp}}^\\ominus = 2.3\\times 10^{-9}$',
        options: [
          '纯水中溶解度 s = √(2.3×10⁻⁹) ≈ 4.8×10⁻⁵ mol·L⁻¹',
          '纯水中溶解度 s = 2.3×10⁻⁹ mol·L⁻¹',
          '属于 AB₂ 型，$K_{\\text{sp}} = 4s^3$'
        ],
        correctIndex: 0,
        translation: 'CaC₂O₄ 解离为 Ca²⁺ + C₂O₄²⁻（AB 型），纯水溶解度约 4.8×10⁻⁵ mol·L⁻¹',
        explanation: '草酸根 C₂O₄²⁻ 是整体二价阴离子，故 CaC₂O₄ 是 1:1 型电解质！'
      },
      {
        id: 'c2',
        phrase: '0.020 mol·L⁻¹ Na₂C₂O₄ 溶液',
        options: [
          '提供共同离子 C₂O₄²⁻，且 0.020 ≫ s′，可近似认为 [C₂O₄²⁻] ≈ 0.020 mol·L⁻¹',
          '提供共同离子 Na⁺，不影响 CaC₂O₄ 溶解度',
          '会与 CaC₂O₄ 形成配合物使溶解度增大'
        ],
        correctIndex: 0,
        translation: 'c₀(C₂O₄²⁻) = 0.020 mol·L⁻¹，满足同离子近似条件',
        explanation: 'Na₂C₂O₄ 完全电离出 0.020 mol/L 的 C₂O₄²⁻，远大于草酸钙自身溶解产生的几微摩尔。'
      }
    ],
    formulaDecision: {
      prompt: '已知难溶物 $K_{\\text{sp}}^\\ominus$ 与外加共同离子浓度 c₀，求抑制后的溶解度 s′ 应选用？',
      correctFormulaId: 'ch5-common-ion',
      distractors: [
        {
          formulaId: 'ch5-ksp-s',
          whyWrong: '纯水换算式 $K_{\\text{sp}} = s^2$ 未计入外加的 0.020 mol·L⁻¹ C₂O₄²⁻ 离子。'
        },
        {
          formulaId: 'ch5-coupled-eq',
          whyWrong: '这里没有酸溶或配位反应发生，只是单纯同离子抑制溶解。'
        }
      ],
      decisionSummary: '使用同离子效应近似式：$s\' = [Ca^{2+}] \\approx K_{\\text{sp}}^\\ominus / c_0(C_2O_4^{2-})$。'
    },
    answerType: 'numeric',
    numericAnswer: 1.15e-7,
    numericTolerance: 0.15e-7,
    answerUnit: 'mol·L⁻¹',
    solutionSteps: [
      {
        title: '代入同离子近似计算公式',
        description: '设溶解度为 s′，[Ca²⁺] = s′，[C₂O₄²⁻] = 0.020 + s′ ≈ 0.020。',
        calculationLatex: 's\' \\approx \\frac{K_{sp}^\\ominus}{c_0} = \\frac{2.3\\times 10^{-9}}{0.020} = 1.15\\times 10^{-7}\\,\\text{mol}\\cdot\\text{L}^{-1}',
        formulaIds: ['ch5-common-ion', 'ch5-ksp-s'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '对比纯水溶解度 4.8×10⁻⁵ 与同离子下的 1.15×10⁻⁷，可见同离子效应将溶解度压低了 400 多倍（同时验证了 s′ ≪ 0.020 近似极准确）！'
  },
  {
    id: 'prob-ch5-3',
    chapterId: 'ch5',
    sectionId: 'ch5-sec2',
    angleTag: '配位掩蔽',
    title: '配位平衡中游离金属离子浓度与沉淀竞争判定',
    domain: 'engineering',
    difficulty: '压轴',
    stem: '向含 0.010 mol·L⁻¹ Ag⁺ 的溶液中加入等体积的 2.02 mol·L⁻¹ 氨水（忽略体积变化以外的其他变化），形成 [Ag(NH₃)₂]⁺（$K_f^\\ominus = 1.1\\times 10^7$）。(1) 求混合达到配位平衡后溶液中游离 [Ag⁺]；(2) 若再向此平衡液中加入微量 NaCl 使平衡时 [Cl⁻] = 0.010 mol·L⁻¹，会析出 AgCl 沉淀吗？（$K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$）',
    stemSegments: [
      { text: '将 ' },
      { text: '0.010 mol·L⁻¹ Ag⁺ 与等体积的 2.02 mol·L⁻¹ 氨水混合', clueId: 'c1' },
      { text: '，形成 [Ag(NH₃)₂]⁺（' },
      { text: '$K_f^\\ominus = 1.1\\times 10^7$', clueId: 'c2' },
      { text: '）。再使平衡时 ' },
      { text: '[Cl⁻] = 0.010 mol·L⁻¹', clueId: 'c3' },
      { text: '，判断游离 [Ag⁺] 及是否析出 AgCl 沉淀。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '0.010 mol·L⁻¹ Ag⁺ 与等体积的 2.02 mol·L⁻¹ 氨水混合',
        options: [
          '等体积混合浓度均减半：$c(Ag^+)_{\\text{始}} = 0.0050$ mol·L⁻¹，$c(NH_3)_{\\text{始}} = 1.01$ mol·L⁻¹；配位消耗 2×0.0050 = 0.010，故平衡 [NH₃] ≈ 1.00 mol·L⁻¹',
          '直接用 c(Ag⁺) = 0.010，c(NH₃) = 2.02 计算',
          '忽略配位消耗，平衡 [NH₃] = 2.02'
        ],
        correctIndex: 0,
        translation: '混合稀释减半后 c(Ag⁺)=0.0050，c(NH₃)=1.01；形成配合物消耗 0.010 后，$[NH_3]_{\\text{平}} \\approx 1.00$ mol·L⁻¹',
        explanation: '超级连环坑！第一关等体积混合必须浓度减半；第二关 1 个 Ag⁺ 抓走 2 个 NH₃！'
      },
      {
        id: 'c2',
        phrase: '$K_f^\\ominus = 1.1\\times 10^7$',
        options: [
          '$K_f^\\ominus$ 很大，几乎全部 Ag⁺ 变为配离子，故 [Ag(NH₃)₂⁺] ≈ 0.0050 mol·L⁻¹，反算游离 [Ag⁺]',
          '[Ag⁺] 几乎不配位，仍为 0.0050 mol·L⁻¹',
          '用配位数 1 次方代入 [NH₃]'
        ],
        correctIndex: 0,
        translation: '$[\\text{Ag}^+] = [\\text{Ag(NH}_3)_2^+] / (K_f^\\ominus \\cdot [\\text{NH}_3]^2) = 0.0050 / (1.1\\times 10^7 \\times 1.00^2)$',
        explanation: '注意 [NH₃] 是平方项！幸好这里减去配位消耗后刚好凑整成 1.00。'
      },
      {
        id: 'c3',
        phrase: '[Cl⁻] = 0.010 mol·L⁻¹',
        options: [
          '用此时游离 [Ag⁺] 与 [Cl⁻] 相乘求离子积 J，与 $K_{\\text{sp}}^\\ominus(AgCl)$ 比较',
          '用混合初始 [Ag⁺] = 0.0050 乘以 0.010',
          '直接用 $K_f^\\ominus$ 和 $K_{\\text{sp}}^\\ominus$ 比大小'
        ],
        correctIndex: 0,
        translation: '$J = [Ag^+]_{\\text{游离}} \\cdot [Cl^-]$ = (4.55×10⁻¹⁰) × 0.010 = 4.55×10⁻¹² < 1.8×10⁻¹⁰',
        explanation: '沉淀是否生成只认溶液里“真正游离的 Ag⁺”！因为游离 Ag⁺ 已被氨水降到 10⁻¹⁰ 级，$J < K_{\\text{sp}}$，不会沉淀！'
      }
    ],
    formulaDecision: {
      prompt: '先求配位平衡下极微量游离 [Ag⁺]，再判定是否产生沉淀，需要依次调用？',
      correctFormulaId: 'ch5-kf',
      distractors: [
        {
          formulaId: 'ch5-precip-conv',
          whyWrong: '溶液中原先并没有沉淀，不存在两种固体沉淀之间的转化。'
        },
        {
          formulaId: 'ch5-common-ion',
          whyWrong: 'NH₃ 是与 Ag⁺ 形成配合物而非同离子。'
        }
      ],
      decisionSummary: '先由配位稳定常数 $K_f^\\ominus$ 求出游离 [Ag⁺]，再代入溶度积规则 J = [Ag⁺][Cl⁻] 比较 $K_{\\text{sp}}^\\ominus$。'
    },
    answerType: 'choice',
    choices: [
      '[Ag⁺] ≈ 4.5×10⁻¹⁰ mol·L⁻¹，$J < K_{\\text{sp}}^\\ominus$，无 AgCl 沉淀析出',
      '[Ag⁺] ≈ 4.5×10⁻¹⁰ mol·L⁻¹，$J > K_{\\text{sp}}^\\ominus$，析出 AgCl 沉淀',
      '[Ag⁺] ≈ 9.1×10⁻¹⁰ mol·L⁻¹，$J > K_{\\text{sp}}^\\ominus$，析出 AgCl 沉淀',
      '[Ag⁺] ≈ 5.0×10⁻³ mol·L⁻¹，析出大量 AgCl 沉淀'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '混合稀释并求配位平衡浓度',
        description: '等体积混合减半后 c(Ag⁺)=0.0050, c(NH₃)=1.01；因 $K_f^\\ominus=1.1\\times 10^7$ 极大，假设完全配位，[Ag(NH₃)₂⁺] ≈ 0.0050，[NH₃] = 1.01 - 2×0.0050 = 1.00 mol·L⁻¹。',
        calculationLatex: '[\\text{Ag}^+] = \\frac{[\\text{Ag(NH}_3)_2^+]}{K_f^\\ominus [\\text{NH}_3]^2} = \\frac{0.0050}{1.1\\times 10^7 \\times 1.00^2} = 4.55\\times 10^{-10}\\,\\text{mol}\\cdot\\text{L}^{-1}',
        formulaIds: ['ch5-kf'],
        clueIds: ['c1', 'c2']
      },
      {
        title: '用游离 [Ag⁺] 检算溶度积规则 J',
        description: '计算此时 AgCl 的离子积 J 并对比 $K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$。',
        calculationLatex: 'J = [\\text{Ag}^+][\\text{Cl}^-] = (4.55\\times 10^{-10}) \\times 0.010 = 4.55\\times 10^{-12} < K_{sp}^\\ominus(\\text{AgCl})\\;(\\text{无沉淀})',
        formulaIds: ['ch5-precip-rule'],
        clueIds: ['c3']
      }
    ],
    examSummary: '配位掩蔽核心思想：加入足够强的配体把游离金属离子压低到 $J < K_{\\text{sp}}^\\ominus$，就能阻止干扰离子沉淀！'
  },
  {
    id: 'prob-ch5-4',
    chapterId: 'ch5',
    sectionId: 'ch5-sec1',
    angleTag: '混合稀释判据',
    title: '等体积混合稀释后溶度积规则 J 与分步沉淀临界判断',
    domain: 'general',
    difficulty: '进阶',
    stem: '298 K 时，将 20.0 mL 2.0×10⁻⁵ mol·L⁻¹ 的 AgNO₃ 溶液与 20.0 mL 2.0×10⁻⁵ mol·L⁻¹ 的 NaCl 溶液等体积混合。已知 $K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$，计算混合瞬间的离子积 J，并判断是否有 AgCl 沉淀析出？',
    stemSegments: [
      { text: '将 20.0 mL 2.0×10⁻⁵ mol·L⁻¹ AgNO₃ 与 20.0 mL 2.0×10⁻⁵ mol·L⁻¹ NaCl ' },
      { text: '等体积混合', clueId: 'c1' },
      { text: '。已知 ' },
      { text: '$K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$', clueId: 'c2' },
      { text: '，判断混合瞬间的离子积 J 及是否析出沉淀？' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: '等体积混合',
        options: [
          '总体积加倍为 40.0 mL，故两种离子瞬间初始浓度各自减半：c(Ag⁺) = 1.0×10⁻⁵，c(Cl⁻) = 1.0×10⁻⁵ mol·L⁻¹',
          '直接用混合前浓度 2.0×10⁻⁵ 相乘得 J = 4.0×10⁻¹⁰',
          '混合后两种离子相加变成 4.0×10⁻⁵'
        ],
        correctIndex: 0,
        translation: '等体积稀释减半：$c(Ag^+)_{\\text{混}} = c(Cl^-)_{\\text{混}} = 1.0\\times 10^{-5}$ mol·L⁻¹',
        explanation: '超级陷阱！若忘记等体积稀释减半，会算出 J = 4.0×10⁻¹⁰ > 1.8×10⁻¹⁰（错判为有沉淀）；减半后其实是 1.0×10⁻¹⁰ < 1.8×10⁻¹⁰（无沉淀）！'
      },
      {
        id: 'c2',
        phrase: '$K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$',
        options: [
          '比较 J = [Ag⁺][Cl⁻] = 1.0×10⁻¹⁰ 与 $K_{\\text{sp}}^\\ominus = 1.8\\times 10^{-10}$，$J < K_{\\text{sp}}^\\ominus$ 故无沉淀析出',
          '$J > K_{\\text{sp}}^\\ominus$ 故有少量白色沉淀',
          '恰好达到饱和平衡'
        ],
        correctIndex: 0,
        translation: '$J = 1.0\\times 10^{-10} < K_{\\text{sp}}^\\ominus$ ⟹ 未饱和，不产生沉淀',
        explanation: '仅仅因为稀释效应，结论直接从“有沉淀”翻转为“无沉淀”！'
      }
    ],
    formulaDecision: {
      prompt: '两溶液混合瞬间判断是否生成沉淀，应使用哪条法则？',
      correctFormulaId: 'ch5-precip-rule',
      distractors: [
        {
          formulaId: 'ch5-ksp-s',
          whyWrong: '溶液并不处于纯水溶解饱和状态，必须计算混合瞬间离子积 J 并对比 $K_{\\text{sp}}^\\ominus$。'
        },
        {
          formulaId: 'ch5-common-ion',
          whyWrong: '两溶液是分别提供构晶离子 Ag⁺ 和 Cl⁻，不是已有沉淀再加同离子。'
        }
      ],
      decisionSummary: '先按总体积算出稀释后的 [Ag⁺] 与 [Cl⁻]，再求离子积 J 并对比 $K_{\\text{sp}}^\\ominus$。'
    },
    answerType: 'choice',
    choices: [
      '$J = 1.0\\times 10^{-10} < K_{\\text{sp}}^\\ominus$，无 AgCl 沉淀析出',
      '$J = 4.0\\times 10^{-10} > K_{\\text{sp}}^\\ominus$，有 AgCl 沉淀析出',
      '$J = 1.0\\times 10^{-5} > K_{\\text{sp}}^\\ominus$，有大量沉淀析出',
      '$J = 1.8\\times 10^{-10} = K_{\\text{sp}}^\\ominus$，恰好饱和'
    ],
    correctChoiceIndex: 0,
    solutionSteps: [
      {
        title: '先算混合稀释后的瞬间浓度再求 J',
        description: '总体积变为 40.0 mL，各离子浓度减半为 1.0×10⁻⁵ mol·L⁻¹。',
        calculationLatex: 'J = [\\text{Ag}^+][\\text{Cl}^-] = (1.0\\times 10^{-5})(1.0\\times 10^{-5}) = 1.0\\times 10^{-10} < 1.8\\times 10^{-10}\\;(\\text{无沉淀})',
        formulaIds: ['ch5-precip-rule'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '记住经典“2.0×10⁻⁵ 等体积陷阱”：很多考题故意把混合前乘积设在 $K_{\\text{sp}}^\\ominus$ 略上方，一旦稀释减半乘积除以 4 就跌到 $K_{\\text{sp}}^\\ominus$ 下方！'
  },
  {
    id: 'prob-ch5-5',
    chapterId: 'ch5',
    sectionId: 'ch5-sec2',
    angleTag: '沉淀转化',
    title: '锅炉水垢 CaSO₄ 用碳酸钠转化为 CaCO₃ 的平衡常数计算',
    domain: 'engineering',
    difficulty: '基础',
    stem: '工业除垢常利用反应 CaSO₄(s) + CO₃²⁻(aq) ⇌ CaCO₃(s) + SO₄²⁻(aq) 将难酸溶的硫酸钙转化为易酸溶的碳酸钙。已知 298 K 时 $K_{\\text{sp}}^\\ominus(CaSO_4) = 9.1\\times 10^{-6}$，$K_{\\text{sp}}^\\ominus(CaCO_3) = 2.8\\times 10^{-9}$，计算该沉淀转化反应的标准平衡常数 $K^\\ominus$。',
    stemSegments: [
      { text: '利用反应 ' },
      { text: 'CaSO₄(s) + CO₃²⁻(aq) ⇌ CaCO₃(s) + SO₄²⁻(aq)', clueId: 'c1' },
      { text: ' 除垢。已知 ' },
      { text: '$K_{\\text{sp}}^\\ominus(CaSO_4) = 9.1\\times 10^{-6}$，$K_{\\text{sp}}^\\ominus(CaCO_3) = 2.8\\times 10^{-9}$', clueId: 'c2' },
      { text: '，计算平衡常数 $K^\\ominus$。' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: 'CaSO₄(s) + CO₃²⁻(aq) ⇌ CaCO₃(s) + SO₄²⁻(aq)',
        options: [
          '$K^\\ominus = [SO_4^{2-}]/[CO_3^{2-}]$，上下同乘 [Ca²⁺] 化为 $K_{\\text{sp}}^\\ominus(CaSO_4) / K_{\\text{sp}}^\\ominus(CaCO_3)$',
          '$K^\\ominus = K_{\\text{sp}}^\\ominus(CaCO_3) / K_{\\text{sp}}^\\ominus(CaSO_4)$',
          '$K^\\ominus = K_{\\text{sp}}^\\ominus(CaSO_4) \\times K_{\\text{sp}}^\\ominus(CaCO_3)$'
        ],
        correctIndex: 0,
        translation: '原沉淀（被溶解的 CaSO₄）在分子，新沉淀（生成的 CaCO₃）在分母',
        explanation: '不靠死记硬背，把 [SO₄²⁻]/[CO₃²⁻] 分子分母同乘 [Ca²⁺] 立马看清谁在分子谁在分母！'
      },
      {
        id: 'c2',
        phrase: '$K_{\\text{sp}}^\\ominus(CaSO_4) = 9.1\\times 10^{-6}$，$K_{\\text{sp}}^\\ominus(CaCO_3) = 2.8\\times 10^{-9}$',
        options: [
          '二者均为 AB 型，直接相除得 $K^\\ominus = 3250$（转化方向大有利）',
          '需要分别开平方后再相除',
          '因为 $K^\\ominus < 10^5$，反应完全不能进行'
        ],
        correctIndex: 0,
        translation: '$K^\\ominus = 9.1\\times 10^{-6} / 2.8\\times 10^{-9} = 3.25\\times 10^3$',
        explanation: '当 $K^\\ominus \\approx 3250$ 时，只要维持足量饱和 Na₂CO₃ 溶液（使 [CO₃²⁻] 足够大），就可将水垢彻底转化为 CaCO₃，随后用稀盐酸溶解！'
      }
    ],
    formulaDecision: {
      prompt: '求一种难溶盐转化为另一种难溶盐的平衡常数 $K^\\ominus$，应选？',
      correctFormulaId: 'ch5-precip-conv',
      distractors: [
        {
          formulaId: 'ch5-coupled-eq',
          whyWrong: '这里不涉及配位或酸溶，而是沉淀与沉淀之间的转化。'
        },
        {
          formulaId: 'ch5-ksp-s',
          whyWrong: '单独的 $K_{\\text{sp}}^\\ominus$ 只描述纯水溶解，不直接给出转化常数。'
        }
      ],
      decisionSummary: '使用沉淀转化平衡常数公式 $K^\\ominus = K_{\\text{sp}}^\\ominus$(原沉淀) / $K_{\\text{sp}}^\\ominus$(新沉淀)。'
    },
    answerType: 'numeric',
    numericAnswer: 3250,
    numericTolerance: 50,
    answerUnit: '（无量纲）',
    solutionSteps: [
      {
        title: '推导并计算沉淀转化平衡常数 $K^\\ominus$',
        description: '分子分母同乘 [Ca²⁺]，得到 $K_{\\text{sp}}^\\ominus(CaSO_4)$ 与 $K_{\\text{sp}}^\\ominus(CaCO_3)$ 之比。',
        calculationLatex: 'K^\\ominus = \\frac{[\\text{SO}_4^{2-}]}{[\\text{CO}_3^{2-}]} = \\frac{K_{sp}^\\ominus(\\text{CaSO}_4)}{K_{sp}^\\ominus(\\text{CaCO}_3)} = \\frac{9.1\\times 10^{-6}}{2.8\\times 10^{-9}} = 3.25\\times 10^3',
        formulaIds: ['ch5-precip-conv'],
        clueIds: ['c1', 'c2']
      }
    ],
    examSummary: '直观检验：溶解度大的沉淀（CaSO₄）自发转化为溶解度更小的沉淀（CaCO₃），因此平衡常数一定 > 1！'
  },
  {
    id: 'prob-ch5-6',
    chapterId: 'ch5',
    sectionId: 'ch5-sec2',
    angleTag: '多重平衡耦合',
    title: '氨水溶解 AgCl 沉淀的多重平衡耦合定量计算',
    domain: 'general',
    difficulty: '压轴',
    stem: '298 K 时，$K_{\\text{sp}}^\\ominus(AgCl) = 1.8\\times 10^{-10}$，[Ag(NH₃)₂]⁺ 的 $K_f^\\ominus = 1.1\\times 10^7$。求反应 AgCl(s) + 2NH₃(aq) ⇌ [Ag(NH₃)₂]⁺ + Cl⁻ 的总平衡常数 $K_{\\text{总}}^\\ominus$，并计算 1.0 L 1.00 mol·L⁻¹ 氨水最多能溶解多少摩尔 AgCl(s)？',
    stemSegments: [
      { text: '反应 ' },
      { text: 'AgCl(s) + 2NH₃(aq) ⇌ [Ag(NH₃)₂]⁺ + Cl⁻', clueId: 'c1' },
      { text: ' 中，求 $K_{\\text{总}}^\\ominus$ 及 ' },
      { text: '1.0 L 1.00 mol·L⁻¹ 氨水', clueId: 'c2' },
      { text: ' 最多能溶解多少 mol AgCl(s)？' }
    ],
    clues: [
      {
        id: 'c1',
        phrase: 'AgCl(s) + 2NH₃(aq) ⇌ [Ag(NH₃)₂]⁺ + Cl⁻',
        options: [
          '由沉淀溶解与配位生成两步相加，$K_{\\text{总}}^\\ominus = K_{\\text{sp}}^\\ominus(AgCl) \\cdot K_f^\\ominus = 1.8\\times 10^{-10} \\times 1.1\\times 10^7 = 1.98\\times 10^{-3}$',
          '$K_{\\text{总}}^\\ominus = K_{\\text{sp}}^\\ominus / K_f^\\ominus$',
          '需要把 $K_f^\\ominus$ 平方'
        ],
        correctIndex: 0,
        translation: '$K_{\\text{总}}^\\ominus = 1.98\\times 10^{-3}$ = [Ag(NH₃)₂⁺][Cl⁻] / [NH₃]²',
        explanation: '两步平衡系数恰好为 1:1 相加，直接把两个平衡常数相乘即可！'
      },
      {
        id: 'c2',
        phrase: '1.0 L 1.00 mol·L⁻¹ 氨水',
        options: [
          '设溶解 s mol AgCl，消耗 2s mol NH₃，平衡 [NH₃] = 1.00 - 2s，故 s² / (1.00 - 2s)² = 1.98×10⁻³',
          '平衡 [NH₃] = 1.00 - s（漏乘系数 2！）',
          '直接用 [NH₃] = 1.00 忽略消耗'
        ],
        correctIndex: 0,
        translation: '两边直接开平方：s / (1.00 - 2s) = √(1.98×10⁻³) = 0.0445',
        explanation: '注意两个关键：1 mol AgCl 消耗 2 mol NH₃（别漏掉 2s！）；而且两侧都是平方，直接开方变成一次方程秒解！'
      }
    ],
    formulaDecision: {
      prompt: '计算难溶盐在配位剂氨水中的总溶解量，应使用？',
      correctFormulaId: 'ch5-coupled-eq',
      distractors: [
        {
          formulaId: 'ch5-common-ion',
          whyWrong: 'NH₃ 是通过配位反应溶解 AgCl，而不是同离子抑制。'
        },
        {
          formulaId: 'ch5-precip-conv',
          whyWrong: '未生成新的固体沉淀。'
        }
      ],
      decisionSummary: '联立 $K_{\\text{总}}^\\ominus = K_{\\text{sp}}^\\ominus \\cdot K_f^\\ominus$，写出含 1.00 - 2s 的耦合平衡方程并直接开方求解。'
    },
    answerType: 'numeric',
    numericAnswer: 0.0409,
    numericTolerance: 0.002,
    answerUnit: 'mol',
    solutionSteps: [
      {
        title: '求总反应平衡常数 $K_{\\text{总}}^\\ominus$',
        description: '将沉淀溶解平衡与配离子稳定常数直接相乘。',
        calculationLatex: 'K_{\\text{总}}^\\ominus = K_{sp}^\\ominus \\cdot K_f^\\ominus = 1.8\\times 10^{-10} \\times 1.1\\times 10^7 = 1.98\\times 10^{-3}',
        formulaIds: ['ch5-coupled-eq', 'ch5-ksp-s', 'ch5-kf'],
        clueIds: ['c1']
      },
      {
        title: '列平衡方程开平方求解 s',
        description: '设 1.0 L 中溶解 s mol AgCl，[NH₃] = 1.00 - 2s，[Ag(NH₃)₂⁺] = [Cl⁻] = s。',
        calculationLatex: '\\frac{s^2}{(1.00 - 2s)^2} = 1.98\\times 10^{-3} \\implies \\frac{s}{1.00 - 2s} = 0.0445 \\implies s = \\frac{0.0445}{1 + 2\\times 0.0445} \\approx 0.0409\\,\\text{mol}',
        formulaIds: ['ch5-coupled-eq'],
        clueIds: ['c2']
      }
    ],
    examSummary: '遇到分母和分子都是二次方（如 AgCl 溶于氨水），永远先两边同时开平方，瞬间避开解一元二次方程！'
  }
];
