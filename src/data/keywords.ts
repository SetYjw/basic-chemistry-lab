import type { KeywordEntry } from '../types/chemistry';

export const KEYWORDS: KeywordEntry[] = [
  {
    id: 'kw-1',
    phrase: '难挥发非电解质',
    aliases: ['不挥发非电解质', '糖水/尿素/甘露醇'],
    chapterId: 'ch1',
    mathTranslation: '范特霍夫因子 i = 1，溶质分压 $p_B \\approx 0$',
    hiddenAssumptions: '溶质分子在溶液中不发生解离也不发生缔合，依数性公式不需乘校正因子。',
    trapWarning: '若溶质是 NaCl、CaCl₂ 等电解质，或易挥发的乙醇，此假设立刻失效！',
    relatedFormulaIds: ['ch1-raoult', 'ch1-freezing', 'ch1-osmotic']
  },
  {
    id: 'kw-2',
    phrase: '极稀水溶液（未给密度 ρ）',
    aliases: ['稀水溶液', 'ρ ≈ 1.00 g·mL⁻¹'],
    chapterId: 'ch1',
    mathTranslation: '质量摩尔浓度 $b_B$ ≈ 物质的量浓度 $c_B$（mol·kg⁻¹ ≈ mol·L⁻¹）',
    hiddenAssumptions: '1 L 稀水溶液质量接近 1000 g，且溶质质量远小于 1000 g。',
    trapWarning: '一旦题目给出密度 ρ（如 1.07 g·mL⁻¹）或高浓度质量分数，或为苯/乙醇非水溶剂，绝不可近似 b ≈ c！',
    relatedFormulaIds: ['ch1-molality', 'ch1-freezing']
  },
  {
    id: 'kw-3',
    phrase: '人体血浆等渗溶液（37 °C）',
    aliases: ['等渗', '高渗/低渗', 'mOsm·L⁻¹'],
    chapterId: 'ch1',
    mathTranslation: '总渗透浓度 $c_{\\text{os}}$ = Σ $i_j c_j$ ∈ [280, 320] mmol·L⁻¹ (mOsm·L⁻¹)；T = 310.15 K',
    hiddenAssumptions: '生理正常渗透压对应 37 °C 下的 280～320 mOsm·L⁻¹；低于 280 为低渗，高于 320 为高渗。',
    trapWarning: '常见如 0.9% NaCl（9 g/L）务必先除 M=58.5 再乘 i=2 得 308 mOsm·L⁻¹；混合输液须把各组分逐项相加！',
    relatedFormulaIds: ['ch1-electrolyte-i', 'ch1-osmotic']
  },
  {
    id: 'kw-4',
    phrase: '在弹式量热计中完全燃烧',
    aliases: ['刚性密闭容器', '定容容器', '恒容'],
    chapterId: 'ch2',
    mathTranslation: '$\\Delta V = 0 \\implies W = 0 \\implies Q_V = \\Delta U$（测得放热量带负号即 $\\Delta_r U_m$）',
    hiddenAssumptions: '刚性密闭意味着体积恒定且无非体积功。',
    trapWarning: '燃烧必放热（$Q_V < 0$）；求 $\\Delta_r H_m^\\ominus$ 时需再加 $\\Delta \\nu_g$ RT，且 298 K 生成水默认为液态 H₂O(l) 不计入 $\\Delta \\nu_g$！',
    relatedFormulaIds: ['ch2-enthalpy-qv-qp', 'ch2-dh-du', 'ch2-first-law']
  },
  {
    id: 'kw-5',
    phrase: '在敞口容器中恒压进行',
    aliases: ['恒压反应', '常压开放容器', '100 kPa 下'],
    chapterId: 'ch2',
    mathTranslation: '$p_1 = p_2 = p_{\\text{外}}$，无电功时 $Q_p = \\Delta H$；若产生气体 $\\Delta \\nu_g > 0$ 则 W ≈ -$\\Delta \\nu_g$ RT',
    hiddenAssumptions: '只做体积功（W′ = 0），气体视为理想气体。',
    trapWarning: '千万别以为敞口反应“没做功”——有气体生成时推开大气做了膨胀功 W < 0！',
    relatedFormulaIds: ['ch2-enthalpy-qv-qp', 'ch2-volume-work', 'ch2-dh-du']
  },
  {
    id: 'kw-6',
    phrase: '向真空自由膨胀',
    aliases: ['向真空中膨胀'],
    chapterId: 'ch2',
    mathTranslation: '$p_{\\text{外}} = 0$ ⟹ 体积功 W = 0',
    hiddenAssumptions: '因为没有对抗任何外压，系统对外不做功。',
    trapWarning: '切忌把系统自身初始压强代进 W = -p ΔV！',
    relatedFormulaIds: ['ch2-volume-work', 'ch2-first-law']
  },
  {
    id: 'kw-7',
    phrase: '不考虑 ΔH° 和 ΔS° 随温度的变化',
    aliases: ['忽略温度对 ΔH°、ΔS° 的影响'],
    chapterId: 'ch2',
    mathTranslation: '允许直接把 298 K 的 ΔH°、ΔS° 代入非 298 K 温度 T 求 $\\Delta_r G_m^\\ominus(T)$ 与 $K_2$°',
    hiddenAssumptions: '假定热容差 $\\Delta C_p \\approx 0$，使吉布斯-亥姆霍兹和范特霍夫两点式无需积分。',
    trapWarning: '即使如此，ΔS° 仍要 ÷1000 化 kJ，ΔH° 代入范特霍夫仍要 ×1000 化 J！',
    relatedFormulaIds: ['ch2-gibbs', 'ch3-vanthoff']
  },
  {
    id: 'kw-8',
    phrase: '某温度下反应开始自发进行的最低/最高温度',
    aliases: ['自发转折温度', '分解温度'],
    chapterId: 'ch2',
    mathTranslation: '令 $\\Delta_r G_m^\\ominus(T) = \\Delta_r H_m^\\ominus - T \\Delta_r S_m^\\ominus = 0 \\implies T_{\\text{转}} = \\Delta_r H_m^\\ominus / \\Delta_r S_m^\\ominus$',
    hiddenAssumptions: '默认标准态；且仅当 ΔH° 与 ΔS° 同号时存在临界转折温度。',
    trapWarning: '同正（如 CaCO₃ 分解）时 $T > T_{\\text{转}}$ 才自发（最低温度）；同负时 $T < T_{\\text{转}}$ 才自发（最高温度）！',
    relatedFormulaIds: ['ch2-gibbs']
  },
  {
    id: 'kw-9',
    phrase: '基元反应',
    aliases: ['一步完成反应'],
    chapterId: 'ch3',
    mathTranslation: '质量作用定律直接适用：速率方程幂指数 m, n 等于化学计量数',
    hiddenAssumptions: '反应经由单一过渡态直接生成产物，分子数等于级数。',
    trapWarning: '只要题干没写“基元反应”或给出了多组实验数据，绝对不准照抄化学计量数写速率方程！',
    relatedFormulaIds: ['ch3-rate-law']
  },
  {
    id: 'kw-10',
    phrase: '半衰期与初始浓度无关',
    aliases: ['一级消除动力学', '放射性衰变'],
    chapterId: 'ch3',
    mathTranslation: '必为一级反应：$t_{1/2} = \\ln 2 / k \\approx 0.693 / k$，且 $\\ln (c_0/c_t) = kt$',
    hiddenAssumptions: '速率仅与反应物浓度一次方成正比。',
    trapWarning: '看清题干是“分解/消除了 x%”（剩 1 - x%）还是“浓度降至 x%”（剩 x%）！',
    relatedFormulaIds: ['ch3-first-order']
  },
  {
    id: 'kw-11',
    phrase: '两溶液等体积混合',
    aliases: ['等体积相混'],
    chapterId: 'ch5',
    mathTranslation: '混合后总体积 $V_{\\text{总}} = 2$V，混合瞬间各溶质初始浓度均立刻减半（$c_{\\text{新}} = c_{\\text{原}} / 2$）',
    hiddenAssumptions: '稀溶液混合体积具有加和性，且先稀释后反应。',
    trapWarning: '判断沉淀生成算 J 时，或算缓冲液/配位初始浓度时，忘记浓度减半是最常见丢分点！',
    relatedFormulaIds: ['ch5-precip-rule', 'ch4-buffer', 'ch5-kf']
  },
  {
    id: 'kw-12',
    phrase: '反应物转化了 α（或剩余某分数）',
    aliases: ['平衡转化率 α'],
    chapterId: 'ch3',
    mathTranslation: '$\\Delta n(A) = n_{\\text{始}}(A)\\cdot \\alpha$；剩余 $n_{\\text{平}}(A) = n_{\\text{始}}(A)$·(1 - α)',
    hiddenAssumptions: '需通过“三段式”把其他反应物与产物的变化量按计量数比例同时算出。',
    trapWarning: '气相恒容系统中各气体分压直接正比于物质的量（Δp 正比于 Δn）。',
    relatedFormulaIds: ['ch3-conversion', 'ch3-k-std']
  },
  {
    id: 'kw-13',
    phrase: '恒温恒压下向平衡气相体系充入惰性气体',
    aliases: ['恒压加 N₂ / Ar'],
    chapterId: 'ch3',
    mathTranslation: '总体积膨胀使各反应组分分压 $p_i = x_i p_{\\text{总}}$ 成比例下降 ⟺ 等效于减小体系压力',
    hiddenAssumptions: '惰性气体不参与化学反应，但占据了分压份额。',
    trapWarning: '若是在“恒温恒容”下充入惰性气体，各反应气体浓度/分压均不变，平衡不移动！务必分清恒容还是恒压！',
    relatedFormulaIds: ['ch3-conversion', 'ch3-k-std']
  },
  {
    id: 'kw-14',
    phrase: '稀释至原体积的 N 倍（弱酸/缓冲对比）',
    aliases: ['加水稀释 10 倍'],
    chapterId: 'ch4',
    mathTranslation: '弱酸：c 变为 c/N，近似 [H⁺] 变为 1/√N，解离度增大 √N 倍；缓冲液：$c_{\\text{碱}}/c_{\\text{酸}}$ 比值不变，pH 基本不变',
    hiddenAssumptions: '在缓冲液正常缓冲范围内（不能稀释到极稀使水电离不可忽略）。',
    trapWarning: '强酸稀释 10 倍 pH 增大 1；一元弱酸稀释 10 倍 pH 约增大 0.5；无限稀释任何酸 pH 极限只能接近 7（不能越过 7）！',
    relatedFormulaIds: ['ch4-weak-simple', 'ch4-buffer']
  },
  {
    id: 'kw-15',
    phrase: '往缓冲溶液中加入少量强酸或强碱',
    aliases: ['加 HCl / NaOH 于缓冲液'],
    chapterId: 'ch4',
    mathTranslation: '先按化学计量 1:1 消耗共轭碱/酸并等量生成另一半，再把新的物质的量代回 H-H 方程',
    hiddenAssumptions: '加入量少于缓冲组分的量，使缓冲对仍有余量维持缓冲。',
    trapWarning: '切忌忘记修改分子分母中“一个加、一个减”！加 H⁺ → 碱减酸增；加 OH⁻ → 酸减碱增。',
    relatedFormulaIds: ['ch4-buffer']
  },
  {
    id: 'kw-16',
    phrase: '恰好完全反应 / 滴定至化学计量点',
    aliases: ['等物质的量中和', '化学计量点'],
    chapterId: 'ch4',
    mathTranslation: '原弱酸/碱全部转化为对应共轭盐，体积变为 $V_{\\text{酸}} + V_{\\text{碱}}$，按单一盐水解计算 pH',
    hiddenAssumptions: '既无多余滴定剂也无剩余原酸碱，不能用缓冲方程！',
    trapWarning: '等浓度等体积强碱中和弱酸时，计量点盐浓度 $c_{\\text{sp}}$ 减半（$V_{\\text{总}} = 2$V）！',
    relatedFormulaIds: ['ch6-titration-ep', 'ch4-kw-conj', 'ch4-weak-simple']
  },
  {
    id: 'kw-17',
    phrase: '半中和点（滴定进行到 50%）',
    aliases: ['中和一半', '半计量点'],
    chapterId: 'ch4',
    mathTranslation: 'n(剩余弱酸) = n(生成的共轭碱) ⟹ c(碱)/c(酸) = 1 ⟹ 此时溶液 pH = pKa°',
    hiddenAssumptions: '形成最佳 1:1 缓冲溶液（缓冲容量最大处）。',
    trapWarning: '若是用强酸滴定弱碱至半中和点，则是 pOH = pKb°，即 pH = 14 - pKb°！',
    relatedFormulaIds: ['ch4-buffer']
  },
  {
    id: 'kw-18',
    phrase: '某离子恰好沉淀完全',
    aliases: ['沉淀完全', '除尽某离子'],
    chapterId: 'ch5',
    mathTranslation: '通常规定溶液中残余被沉淀离子平衡浓度 ≤ 1.0×10⁻⁵ mol·L⁻¹',
    hiddenAssumptions: '这是分析化学与基础化学通用的“定量沉淀完全”界限标准（除非题干另有指定）。',
    trapWarning: '求完全沉淀所需 pH 或沉淀剂浓度时，直接将目标离子浓度代 1.0×10⁻⁵ mol·L⁻¹ 进 $K_{\\text{sp}}^\\ominus$ 式反算！',
    relatedFormulaIds: ['ch5-precip-rule']
  },
  {
    id: 'kw-19',
    phrase: '将 250 mL 定容液移取 25.00 mL 滴定',
    aliases: ['定容后分取滴定', '稀释倍数'],
    chapterId: 'ch6',
    mathTranslation: '总试样所含待测物物质的量 = 25.00 mL 测得量 × (250 / 25.00) = 10 倍测得量',
    hiddenAssumptions: '整个过程无损失，溶液均一。',
    trapWarning: '整道题算对最后漏乘 10 倍是滴定大题最可惜的失误！',
    relatedFormulaIds: ['ch6-titration']
  },
  {
    id: 'kw-20',
    phrase: '在生理体温 37 °C 下测电动势 / pH',
    aliases: ['37 °C', '非 25 °C 电化学'],
    chapterId: 'ch6',
    mathTranslation: 'T = 310.15 K；298 K 简化常数 0.0592 失效，必须回用能斯特通用式 RT/(zF) ln(...)；水 Kw ≈ 2.4×10⁻¹⁴',
    hiddenAssumptions: '0.0592 V 仅在 T = 298.15 K 成立。',
    trapWarning: '37 °C 下 2.303 RT/F ≈ 0.0615 V，中性水的 pH ≈ 6.81 而非 7.00！',
    relatedFormulaIds: ['ch6-nernst-gen', 'ch4-kw-conj']
  },
  {
    id: 'kw-21',
    phrase: '元素电势图中中间价态物质能否稳定存在',
    aliases: ['歧化判断', 'Latimer 图'],
    chapterId: 'ch6',
    mathTranslation: '比较目标物种左右两侧标准电势：若 $E_{\\text{右}}^\\ominus > E_{\\text{左}}^\\ominus$ 则自发歧化（不稳定）；若 $E_{\\text{右}}^\\ominus < E_{\\text{左}}^\\ominus$ 则稳定（两边能归中）',
    hiddenAssumptions: '前提是按左高价态 → 右低价态顺序排列，且同为酸性或同为碱性标度。',
    trapWarning: '求跨步电势绝不可直接平均或相加电势，必须按转移电子数 z₁, z₂ 加权平均！',
    relatedFormulaIds: ['ch6-latimer']
  },
  {
    id: 'kw-22',
    phrase: '外加过量配体形成高稳定度配离子（$K_f^\\ominus$ 很大）',
    aliases: ['掩蔽离子', '配位过量'],
    chapterId: 'ch5',
    mathTranslation: '近似认为金属离子几乎完全转化为配离子：[$ML_n$] ≈ $c_M$,总，游离配体 $[L] \\approx c_L$,总 - $n\\cdot c_M$,总',
    hiddenAssumptions: '要求 $K_f^\\ominus \\ge 10^6$ 且配体初始量严格超过 $n\\cdot c_M$。',
    trapWarning: '别忘了在求 [L] 时扣除被金属离子抓走配位的那部分 $n\\cdot c_M$！',
    relatedFormulaIds: ['ch5-kf']
  },
  {
    id: 'kw-23',
    phrase: '用强酸控制 H₂S / H₂C₂O₄ 溶液的 pH',
    aliases: ['调 pH 沉淀硫化物', '酸效应控制阴离子'],
    chapterId: 'ch4',
    mathTranslation: '不满足纯酸 [H⁺]≈[HA⁻]，不可用 [A²⁻]≈Ka2°；改用总式 [S²⁻] = c(H₂S)·Ka1°·Ka2° / [H⁺]²',
    hiddenAssumptions: '溶液 pH 完全由外加缓冲液或强酸锁定。',
    trapWarning: '饱和 H₂S 室温浓度通常题给 0.10 mol·L⁻¹；[H⁺] 在分母是平方项！',
    relatedFormulaIds: ['ch4-polyprotic', 'ch5-coupled-eq']
  },
  {
    id: 'kw-24',
    phrase: '将反应方程式系数全部乘以 2（或反向）',
    aliases: ['方程式翻倍', '逆反应'],
    chapterId: 'ch6',
    mathTranslation: '广度量 ΔH°, ΔS°, ΔG°, z 均乘 2（反向变号）；K° 变为 (K°)²（反向取倒数）；强度量 E°, pH, 密度完全不变！',
    hiddenAssumptions: '区分广度性质（依赖反应进度）与强度性质（不依赖物质数量）。',
    trapWarning: '算 ΔG° = -zFE° 时，E° 不乘 2，但电子数 z 乘了 2，所以算出的 ΔG° 自然翻倍！',
    relatedFormulaIds: ['ch6-emf', 'ch6-electro-thermo', 'ch3-k-std']
  }
];
