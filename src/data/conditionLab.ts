import type { ComparisonTable, DecisionTree } from '../types/chemistry';

export const DECISION_TREES: DecisionTree[] = [
  {
    id: 'tree-ph',
    title: '水溶液 pH 选公式决策器',
    subtitle: '针对第 4 章最易混的 6 种酸碱/盐/缓冲体系，逐层排除误用近似式',
    rootNodeId: 'q1',
    nodes: {
      q1: {
        id: 'q1',
        question: '当前溶液的主要溶质属于哪一类体系？',
        helperText: '若发生酸碱中和反应（如向缓冲液加少量酸碱、滴定过程），请先写出反应后真正剩余的溶质成分再选！',
        options: [
          { label: '单一弱酸（或水解显酸性的盐如 NH₄Cl）', nextNodeId: 'q-weak-acid' },
          { label: '单一弱碱（或强碱弱酸盐如 NaAc、Na₂CO₃）', nextNodeId: 'q-weak-base' },
          { label: '两性物质（酸式盐 NaHCO₃/Na₂HPO₄ 或中性氨基酸）', nextNodeId: 'q-amphi' },
          { label: '共轭酸碱对共存（缓冲溶液，如 HAc+NaAc）', nextNodeId: 'q-buffer' },
          { label: '多元弱酸（如纯 H₂S、H₂CO₃、H₃PO₄）', nextNodeId: 'q-poly' }
        ]
      },
      'q-weak-acid': {
        id: 'q-weak-acid',
        question: '请快速验算两个边界条件：c·Ka° 是否 ≥ 20 Kw°？以及 c/Ka° 是否 ≥ 500？',
        helperText: '298 K 时 20 Kw° = 2.0×10⁻¹³。先除一除，3 秒保命！',
        options: [
          {
            label: '两项全过（c·Ka° ≥ 2×10⁻¹³ 且 c/Ka° ≥ 500）',
            conditionHint: '既可忽略水电离，又可忽略分母已解离量 x',
            result: {
              formulaId: 'ch4-weak-simple',
              rationale: '满足双重近似门槛，直接使用最简式 [H⁺] = √(c·Ka°)，相对误差小于 5%。',
              excluded: [
                { formulaId: 'ch4-weak-quad', reason: '虽同样准确，但二次求根计算繁琐，此处不必多此一举。' },
                { formulaId: 'ch4-weak-exact', reason: '三次方程无需展开。' }
              ]
            }
          },
          {
            label: '仅 c·Ka° ≥ 2×10⁻¹³ 成立，但 c/Ka° < 500',
            conditionHint: '中强酸（如 H₃PO₄/二氯乙酸）或较稀弱酸（解离度 > 5%）',
            result: {
              formulaId: 'ch4-weak-quad',
              rationale: '水的电离仍可略去，但分母中的 c - [H⁺] 不可省略！必须使用次简式一元二次求根公式。',
              excluded: [
                { formulaId: 'ch4-weak-simple', reason: 'c/Ka° < 500 时直接开根号会导致算出的 [H⁺] 严重偏大（甚至超过总浓度 c）。' }
              ]
            }
          },
          {
            label: 'c·Ka° < 2×10⁻¹³（极稀或极弱酸）',
            conditionHint: '算出的 [H⁺] 接近 10⁻⁷ mol·L⁻¹',
            result: {
              formulaId: 'ch4-weak-exact',
              rationale: '此时水的自偶电离不可忽略，必须回到精确式（或保留水项 [H⁺]² = cKa° + Kw°）求解。',
              excluded: [
                { formulaId: 'ch4-weak-simple', reason: '极稀溶液中 √(c·Ka°) 可能得出 pH > 7 的荒谬酸性溶液结果！' }
              ]
            }
          }
        ]
      },
      'q-weak-base': {
        id: 'q-weak-base',
        question: '强碱弱酸盐（如 NaAc）需要先转换为共轭碱常数 Kb° = Kw°/Ka°。转换后 c/Kb° 与 c·Kb° 满足？',
        helperText: '记住算出的是 [OH⁻]，最后要用 pH = 14 - pOH！',
        options: [
          {
            label: 'c·Kb° ≥ 2×10⁻¹³ 且 c/Kb° ≥ 500（绝大多数盐溶液符合）',
            result: {
              formulaId: 'ch4-weak-simple',
              rationale: '先由 [[formula:ch4-kw-conj]] 算出 Kb° = Kw°/Ka°，再套用弱碱最简式 [OH⁻] = √(c·Kb°)，最后用 14 - pOH 得 pH。',
              excluded: [
                { formulaId: 'ch4-buffer', reason: '单一盐溶液不含大量共轭酸，不能套用缓冲方程。' }
              ]
            }
          },
          {
            label: 'c/Kb° < 500（强水解盐如 Na₃PO₄ 或较稀溶液）',
            result: {
              formulaId: 'ch4-weak-quad',
              rationale: '将一元弱酸次简式中的 [H⁺] 换为 [OH⁻]、Ka° 换为 Kb°，解一元二次方程求 [OH⁻]。',
              excluded: [
                { formulaId: 'ch4-weak-simple', reason: '水解度超过 5%，直接开根号误差过大。' }
              ]
            }
          }
        ]
      },
      'q-amphi': {
        id: 'q-amphi',
        question: '浓度 c 是否远大于 Ka1°（c ≥ 10 Ka1°）且 c·Ka2° ≥ 20 Kw°？',
        helperText: '注意 Ka1° 和 Ka2° 是指“目标两性粒子左右相邻的两步”！如 Na₂HPO₄ 用 Ka2° 和 Ka3°！',
        options: [
          {
            label: '是（常见 0.05~0.5 mol·L⁻¹ 酸式盐均满足）',
            result: {
              formulaId: 'ch4-amphiprotic',
              rationale: '直接使用最简均值式 pH ≈ ($pKa_{\\text{左}} + pKa_{\\text{右}}$) / 2，与浓度几乎无关。',
              excluded: [
                { formulaId: 'ch4-weak-simple', reason: '两性粒子同时存在质子给予与接受，不能只按单一解离或单向水解计算。' }
              ]
            }
          },
          {
            label: '否（浓度很稀或 Ka2 极小，如极稀 NaHCO₃）',
            result: {
              formulaId: 'ch4-amphiprotic',
              rationale: '不可再消去浓度 c，请使用卡片中的中间根式：[H⁺] = √[Ka1(c·Ka2 + Kw)/(c + Ka1)]。',
              excluded: [
                { formulaId: 'ch4-buffer', reason: '非共轭酸碱等量混合缓冲液。' }
              ]
            }
          }
        ]
      },
      'q-buffer': {
        id: 'q-buffer',
        question: '两组分浓度比 c(共轭碱)/c(共轭酸) 是否在 0.1 ~ 10 之间（或刚加了少量强酸/强碱）？',
        options: [
          {
            label: '是（典型缓冲液，且总浓度不太稀）',
            result: {
              formulaId: 'ch4-buffer',
              rationale: '直接使用 Henderson-Hasselbalch 方程：pH = pKa° + lg($c_{\\text{碱}} / c_{\\text{酸}}$)。若加了强酸/碱，先算中和反应后的新物质的量再代比值！',
              excluded: [
                { formulaId: 'ch4-weak-simple', reason: '存在大量共轭碱抑制解离，不能忽略同离子直接按纯弱酸算。' }
              ]
            }
          },
          {
            label: '不是，强酸/碱过量导致某一组分被耗尽',
            result: {
              formulaId: 'ch4-weak-simple',
              rationale: '缓冲容量已被破坏！此时应看剩余过量强酸（直接算 pH），或若恰好全转为共轭酸/碱则按单一弱酸/弱碱计算。',
              excluded: [
                { formulaId: 'ch4-buffer', reason: '超出 pKa° ± 1 有效缓冲范围且一组分耗尽，H-H 方程会给出 lg(0) 或负数的无意义结果。' }
              ]
            }
          }
        ]
      },
      'q-poly': {
        id: 'q-poly',
        question: '题目求多元弱酸溶液的 pH 还是求二价酸根 [A²⁻]？是否外加强酸调控了 pH？',
        options: [
          {
            label: '纯多元弱酸溶液（求 pH 或 [A²⁻]），且 Ka1/Ka2 ≥ 100',
            result: {
              formulaId: 'ch4-polyprotic',
              rationale: '求 pH 忽略第二步，直接按一元弱酸用 Ka1° 算（记得先查 c/Ka1 ≥ 500！）；求二价酸根 [A²⁻] 直接近似等于 Ka2°。',
              excluded: [
                { formulaId: 'ch4-amphiprotic', reason: '溶质是 H₂A 而不是酸式盐 NaHA。' }
              ]
            }
          },
          {
            label: '外加强酸调控了固定 pH（如 H₂S 通入 HCl 沉淀金属硫化物）',
            result: {
              formulaId: 'ch4-polyprotic',
              rationale: '此时 [H⁺] 由外加强酸决定，不能再用 [A²⁻] ≈ Ka2°，必须使用总解离积：[A²⁻] = c(H₂A)·Ka1°·Ka2° / [H⁺]²！',
              excluded: [
                { formulaId: 'ch4-weak-simple', reason: '溶液受外加 H⁺ 强同离子效应抑制，H₂A 自身提供的 H⁺ 可忽略。' }
              ]
            }
          }
        ]
      }
    }
  },
  {
    id: 'tree-thermo',
    title: '热力学过程与 ΔU/ΔH/ΔG 选式决策器',
    subtitle: '精准翻译“弹式量热计 / 敞口容器 / 非标准态”为数学公式',
    rootNodeId: 'q1',
    nodes: {
      q1: {
        id: 'q1',
        question: '题目要求解的是哪一个热力学量或方向判据？',
        options: [
          { label: '反应热 $Q_V$、$Q_p$、内能变 ΔU 或焓变 ΔH 换算', nextNodeId: 'q-heat' },
          { label: '判断化学反应在当前条件下能否正向自发进行（或求转折温度）', nextNodeId: 'q-spont' }
        ]
      },
      'q-heat': {
        id: 'q-heat',
        question: '题干给出的是测量热效应（弹式量热计 / 恒压敞口），还是各物质的标准生成焓表？',
        options: [
          {
            label: '弹式量热计（密闭恒容）与敞口容器（恒压）热效应互转',
            result: {
              formulaId: 'ch2-dh-du',
              rationale: '先由过程定性：恒容 $Q_V = \\Delta U$，恒压 $Q_p = \\Delta H$；再套用 $\\Delta_r H_m^\\ominus = \\Delta_r U_m^\\ominus + \\Delta \\nu_g$ RT（切记只算气体计量数变化，且 RT 要化 kJ！）。',
              excluded: [
                { formulaId: 'ch2-gibbs', reason: '不涉及熵变和反应自发方向。' }
              ]
            }
          },
          {
            label: '给定了各物质的标准摩尔生成焓 $\\Delta_f H_m^\\ominus$ 表',
            result: {
              formulaId: 'ch2-hess',
              rationale: '用盖斯定律生成焓通式：产物总和减去反应物总和（稳定单质 $\\Delta_f H_m^\\ominus = 0$）。',
              excluded: [
                { formulaId: 'ch2-dh-du', reason: '这是直接算反应焓变，而非在 ΔH 与 ΔU 之间换算。' }
              ]
            }
          },
          {
            label: '已知具体吸/放热量 Q 和体积变化 ΔV（求功 W 与 ΔU）',
            result: {
              formulaId: 'ch2-first-law',
              rationale: '先用 W = -$p_{\\text{外}} \\Delta V$ 算体积功（kPa·L = J，膨胀为负），再代入 ΔU = Q + W（注意 Q 与 W 单位统一）。',
              excluded: [
                { formulaId: 'ch2-enthalpy-qv-qp', reason: '非单纯恒容或恒压且直接问 W 与 ΔU 时，回归第一定律母式最安全。' }
              ]
            }
          }
        ]
      },
      'q-spont': {
        id: 'q-spont',
        question: '题目所处的反应体系处于“标准态”还是给出了“具体的分压 p / 浓度 c”？',
        options: [
          {
            label: '标准态（或只问某温度 T 下 ΔG° / 自发转折温度 $T_{\\text{转}}$）',
            result: {
              formulaId: 'ch2-gibbs',
              rationale: '使用 $\\Delta_r G_m^\\ominus(T) \\approx \\Delta_r H_m^\\ominus - T \\Delta_r S_m^\\ominus$（ΔS° 务必除以 1000 化 kJ！），令其为 0 即得 $T_{\\text{转}} = \\Delta H^\\ominus/\\Delta S^\\ominus$。',
              excluded: [
                { formulaId: 'ch2-isotherm', reason: '标准态下反应商 J = 1，ln J = 0，无需等温修正项。' }
              ]
            }
          },
          {
            label: '非标准态（题干给出了各气体分压或溶液浓度）',
            result: {
              formulaId: 'ch2-isotherm',
              rationale: '绝不可只看 ΔG° 正负！必须先写出不含纯固纯液的反应商 J，再代入化学反应等温方程 $\\Delta_r G_m = \\Delta_r G_m^\\ominus + RT$ ln J。',
              excluded: [
                { formulaId: 'ch2-gibbs', reason: '只算 ΔG° 会错判非标准条件（如低压抽气、稀释或产物低浓度）下的真实自发方向。' }
              ]
            }
          }
        ]
      }
    }
  },
  {
    id: 'tree-hub',
    title: '跨章枢纽：ΔG°、K°、k 与 E° 关联决策器',
    subtitle: '分清动力学（k, Ea）与热力学平衡（K°, ΔG°, E°），再选对应枢纽方程',
    rootNodeId: 'q1',
    nodes: {
      q1: {
        id: 'q1',
        question: '题干核心变量涉及的是“反应快慢（速率常数 k / 半衰期 / 活化能 Ea）”，还是“反应限度（平衡常数 K° / 电动势 E° / ΔG°）”？',
        options: [
          { label: '反应快慢（k、$t_{1/2}$、Ea）', nextNodeId: 'q-kin' },
          { label: '反应限度与跨章转化（ΔG°、K°、E°）', nextNodeId: 'q-eq' }
        ]
      },
      'q-kin': {
        id: 'q-kin',
        question: '题干是否涉及“两个不同温度”下的速率常数 k₁、k₂ 或活化能 $E_a$？',
        options: [
          {
            label: '是（变温比较 k 或求活化能 $E_a$）',
            result: {
              formulaId: 'ch3-arrhenius',
              rationale: '使用阿伦尼乌斯两点式 ln(k₂/k₁) = ($E_a/R$)(1/T₁ - 1/T₂)，注意 $E_a$ 须化为 J·mol⁻¹（恒为正值）。',
              excluded: [
                { formulaId: 'ch3-vanthoff', reason: '极易混淆！范特霍夫方程求的是平衡常数 K°（代 ΔH°），不是速率常数 k！' }
              ]
            }
          },
          {
            label: '否，同一温度下涉及浓度随时间消耗（半衰期）',
            result: {
              formulaId: 'ch3-first-order',
              rationale: '若为一级反应，直接使用 $\\ln (c_0/c_t) = kt$ 与 $t_{1/2} = \\ln 2 / k$（注意 $c_t$ 是剩余浓度！）。',
              excluded: [
                { formulaId: 'ch3-arrhenius', reason: '恒温演进无需阿伦尼乌斯方程。' }
              ]
            }
          }
        ]
      },
      'q-eq': {
        id: 'q-eq',
        question: '题目已知哪两个变量之间的转化？',
        options: [
          {
            label: '已知温度改变（T₁ → T₂）及 ΔH°，求新的平衡常数 K₂°',
            result: {
              formulaId: 'ch3-vanthoff',
              rationale: '使用范特霍夫方程 ln(K₂°/K₁°) = ($\\Delta_r H_m^\\ominus/R$)(1/T₁ - 1/T₂)，特别注意放热反应 ΔH° 为负值且需化为 J·mol⁻¹。',
              excluded: [
                { formulaId: 'ch3-arrhenius', reason: '$E_a$ 无法决定平衡常数随温度的变化方向！' }
              ]
            }
          },
          {
            label: '同一温度下：由 $\\Delta_r G_m^\\ominus$ 互推 K°',
            result: {
              formulaId: 'ch3-dg-k',
              rationale: '套用热力学-平衡枢纽 $\\Delta_r G_m^\\ominus$ = -RT ln K°（298 K 时 ΔG°(kJ) = -5.708 lg K°）。',
              excluded: [
                { formulaId: 'ch2-isotherm', reason: '平衡态下 ΔG = 0，直接退化为 ΔG° 与 K° 关系。' }
              ]
            }
          },
          {
            label: '涉及原电池标准电动势 E° 与 ΔG° / K° 互推',
            result: {
              formulaId: 'ch6-electro-thermo',
              rationale: '套用总枢纽 $\\Delta_r G_m^\\ominus$ = -zFE° 及 298 K 下 lg K° = zE° / 0.0592（注意先找准配平总反应的电子转移数 z！）。',
              excluded: [
                { formulaId: 'ch6-latimer', reason: 'Latimer 图只在同元素多价态半反应间跨步使用。' }
              ]
            }
          }
        ]
      }
    }
  },
  {
    id: 'tree-colligative',
    title: '稀溶液依数性与浓度/电解质选式向导',
    subtitle: '一秒分清何时用 b、何时用 c、何时必须乘范特霍夫因子 i',
    rootNodeId: 'q1',
    nodes: {
      q1: {
        id: 'q1',
        question: '目标求解的依数性物理量是哪一个？',
        options: [
          { label: '蒸气压 p 或蒸气压下降 Δp', nextNodeId: 'q-vp' },
          { label: '沸点 $T_b$ 或凝固点 $T_f$（或以此测摩尔质量 $M_B$）', nextNodeId: 'q-tb-tf' },
          { label: '渗透压 Π 或医学等渗/高渗/低渗判定', nextNodeId: 'q-osm' }
        ]
      },
      'q-vp': {
        id: 'q-vp',
        question: '溶质是难挥发物质，还是强/弱电解质？',
        options: [
          {
            label: '难挥发非电解质（如蔗糖、尿素）',
            result: {
              formulaId: 'ch1-raoult',
              rationale: '算溶液蒸气压用 $p = p^* x_A$，算蒸气压下降用 $\\Delta p = p^* x_B$（摩尔分数尽量用 $n_B$/($n_A+n_B$) 精确值）。',
              excluded: [
                { formulaId: 'ch1-boiling', reason: '题求蒸气压而非沸点温度变化。' }
              ]
            }
          }
        ]
      },
      'q-tb-tf': {
        id: 'q-tb-tf',
        question: '溶质在溶剂中是否解离为离子（电解质）？',
        options: [
          {
            label: '非电解质（如葡萄糖、尿素、未知分子有机物）',
            result: {
              formulaId: 'ch1-freezing',
              rationale: '直接用 $\\Delta T_f = K_f b_B$（或 $\\Delta T_b = K_b b_B$）。注意 $b_B$ 必须用纯溶剂质量（kg）作分母；最终温度 $T_f = T_f^* - \\Delta T_f$，$T_b = T_b^* + \\Delta T_b$！',
              excluded: [
                { formulaId: 'ch1-osmotic', reason: '切忌把物质的量浓度 c 混作质量摩尔浓度 b（非水或较浓溶液必先用 ch1-molality 换算）。' }
              ]
            }
          },
          {
            label: '强/弱电解质（如 NaCl、CaCl₂、HAc）',
            result: {
              formulaId: 'ch1-electrolyte-i',
              rationale: '必须乘以范特霍夫因子 i：$\\Delta T_f = i K_f b_B$，极稀强电解质取 i ≈ 离子总数 ν。',
              excluded: [
                { formulaId: 'ch1-freezing', reason: '漏乘因子 i 会导致计算出的 $\\Delta T_f$ 或粒子数少掉 2~3 倍！' }
              ]
            }
          }
        ]
      },
      'q-osm': {
        id: 'q-osm',
        question: '是单组分非电解质（如大分子、葡萄糖），还是包含电解质/医学混合输液？',
        options: [
          {
            label: '非电解质（求 Π 或测蛋白质摩尔质量）',
            result: {
              formulaId: 'ch1-osmotic',
              rationale: '使用 $\\Pi = c_B$ RT，其中 $c_B$ 用 mol·L⁻¹，R = 8.314，T 化为 K，算出 Π 单位即为 kPa！',
              excluded: [
                { formulaId: 'ch1-molality', reason: '渗透压公式使用体积摩尔浓度 $c_B$，不使用 $b_B$。' }
              ]
            }
          },
          {
            label: '电解质或临床混合输液（等渗判定 280~320 mOsm·L⁻¹）',
            result: {
              formulaId: 'ch1-electrolyte-i',
              rationale: '算出各组分渗透浓度之和 $c_{\\text{os}}$,总 = Σ $i_j c_j$，再用 $\\Pi = c_{\\text{os}}$,总 RT；或对照血浆 280~320 mmol·L⁻¹ 判定等渗！',
              excluded: [
                { formulaId: 'ch1-osmotic', reason: '对电解质直接代名义浓度 c 会漏算解离出的全部渗透活性粒子。' }
              ]
            }
          }
        ]
      }
    }
  }
];

export const COMPARISON_TABLES: ComparisonTable[] = [
  {
    id: 'cmp-arrhenius-vanthoff',
    title: '超级易混双胞胎：阿伦尼乌斯方程 vs 范特霍夫方程',
    subtitle: '长相几乎一模一样，但一个管动力学快慢（k），一个管热力学平衡限度（K°）',
    rows: [
      {
        formulaId: 'ch3-arrhenius',
        name: '阿伦尼乌斯方程（动力学）',
        latex: '\\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
        strictConditions: 'A 与 $E_a$ 在所考察温区不随 T 变；无新催化剂改变机理。',
        approximationRule: '$E_a$ 恒为正值（> 0），因此升温必定使所有反应 k 增大。',
        typicalTrap: '$E_a$ 常给 kJ·mol⁻¹，必须 ×1000 化为 J·mol⁻¹；误把速率常数 k 当成平衡常数 K°。'
      },
      {
        formulaId: 'ch3-vanthoff',
        name: '范特霍夫方程（化学平衡）',
        latex: '\\ln\\frac{K_2^\\ominus}{K_1^\\ominus} = \\frac{\\Delta_r H_m^\\ominus}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
        strictConditions: '$\\Delta_r H_m^\\ominus$ 与 $\\Delta_r S_m^\\ominus$ 在所考察温区近似不变。',
        approximationRule: '$\\Delta_r H_m^\\ominus$ 可正可负：吸热升温 K° 增大，放热升温 K° 减小！',
        typicalTrap: '放热反应忘带负号；或把 ΔH°(kJ) 忘了乘 1000 化为 J·mol⁻¹。'
      }
    ]
  },
  {
    id: 'cmp-dg',
    title: '标准态 ΔG° vs 非标准态 ΔG vs 枢纽等式',
    subtitle: '什么时候能直接用 ΔG° 判断方向？什么时候必须加上 RT ln J？',
    rows: [
      {
        formulaId: 'ch2-gibbs',
        name: '吉布斯-亥姆霍兹标准式',
        latex: '\\Delta_r G_m^\\ominus = \\Delta_r H_m^\\ominus - T\\Delta_r S_m^\\ominus',
        strictConditions: '仅限标准态（p=100 kPa, c=1 mol·L⁻¹）下的自发性及转折温度估算。',
        approximationRule: '常用 298 K 的 ΔH°、ΔS° 近似估算任意温度 T。',
        typicalTrap: 'ΔS° 单位是 J·mol⁻¹·K⁻¹，直接减去不除以 1000 必错！'
      },
      {
        formulaId: 'ch2-isotherm',
        name: '化学反应等温方程',
        latex: '\\Delta_r G_m = \\Delta_r G_m^\\ominus + R T \\ln J',
        strictConditions: '只要题目给出“任意实际分压/浓度”，判断真实自发方向必用此式。',
        approximationRule: '纯固体和纯液体活度为 1，不写进反应商 J 中。',
        typicalTrap: '在非标准态下直接看 ΔG° 的正负号来武断反应方向。'
      },
      {
        formulaId: 'ch3-dg-k',
        name: '热力学-平衡平衡态关系',
        latex: '\\Delta_r G_m^\\ominus = -R T \\ln K^\\ominus',
        strictConditions: '反应已达平衡（$\\Delta_r G_m = 0$, J = K°），联系该温度标准态 ΔG° 与 K°。',
        approximationRule: '298.15 K 时 2.303 RT = 5.708 kJ·mol⁻¹。',
        typicalTrap: 'ΔG°(kJ) 忘乘 1000 导致算出的 K° 数量级完全错误。'
      }
    ]
  },
  {
    id: 'cmp-weak-acid',
    title: '一元弱酸 pH 计算的三大公式层级',
    subtitle: '“看门槛选式”——每丢弃一项都必须经过不等式检验',
    rows: [
      {
        formulaId: 'ch4-weak-exact',
        name: '质子平衡精确式',
        latex: '[\\text{H}^+] = \\frac{c K_a^\\ominus}{[\\text{H}^+] + K_a^\\ominus} + \\frac{K_w^\\ominus}{[\\text{H}^+]}',
        strictConditions: '无任何浓度/强弱限制，一切一元弱酸水溶液均严格成立。',
        approximationRule: '当 c·Ka° < 20 Kw°（极稀极弱酸）时不可省水电离。',
        typicalTrap: '直接对 10⁻⁷ mol·L⁻¹ 弱酸套最简式，算出 pH > 7 违背常识。'
      },
      {
        formulaId: 'ch4-weak-quad',
        name: '次简式（一元二次方程）',
        latex: '[\\text{H}^+] = \\frac{-K_a^\\ominus + \\sqrt{(K_a^\\ominus)^2 + 4 c K_a^\\ominus}}{2}',
        strictConditions: 'c·Ka° ≥ 20 Kw°（敢省水），但 c/Ka° < 500（不敢省分母已解离量）。',
        approximationRule: '相对误差与精确式几乎一致，适用于中强酸与稀弱酸。',
        typicalTrap: '求根公式分子正负号写错；求弱碱时忘记算出的是 [OH⁻]。'
      },
      {
        formulaId: 'ch4-weak-simple',
        name: '最简近似式',
        latex: '[\\text{H}^+] = \\sqrt{c\\, K_a^\\ominus}',
        strictConditions: '必须双过门槛：c·Ka° ≥ 20 Kw° 且 c/Ka° ≥ 500（解离度 α ≤ 5%）。',
        approximationRule: '误差 ≤ 5% 内，考场计算速度最快。',
        typicalTrap: '不验算 c/Ka° ≥ 500 直接无脑开根号（例如 0.01 M H₃PO₄/HF 必错）。'
      }
    ]
  },
  {
    id: 'cmp-nernst',
    title: '能斯特方程 通用式 vs 298.15 K 简化式',
    subtitle: '切忌把温度不是 25 °C 的题直接套 0.0592，或把 ln 与 lg 弄混',
    rows: [
      {
        formulaId: 'ch6-nernst-gen',
        name: '能斯特通用式（任意 T）',
        latex: 'E = E^\\ominus + \\frac{R T}{z F}\\ln\\frac{\\prod[\\text{Ox}]^a}{\\prod[\\text{Red}]^b}',
        strictConditions: '适用于一切温度 T（K），如 37 °C 人体体温或工业高温电化学。',
        approximationRule: '对数为自然对数 ln；R = 8.314, F = 96485。',
        typicalTrap: '310.15 K 体温题仍套 0.0592；或用 lg 却忘了乘 2.303。'
      },
      {
        formulaId: 'ch6-nernst-298',
        name: '298.15 K 简化式',
        latex: 'E = E^\\ominus + \\frac{0.0592}{z}\\lg\\frac{\\prod[\\text{Ox}]^a}{\\prod[\\text{Red}]^b}',
        strictConditions: '温度严格等于 298.15 K（25 °C）。',
        approximationRule: '对数已变为常用对数 lg，极方便处理 pH（-lg[H⁺]）项。',
        typicalTrap: '忘记配平半反应中 H⁺ 的次方数（如 MnO₄⁻ 中 [H⁺]⁸ 在分子）。'
      }
    ]
  }
];
