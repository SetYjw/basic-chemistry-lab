import type { ChemistryConstant } from '../types/chemistry';

export const CONSTANTS: ChemistryConstant[] = [
  // 基本常数
  {
    id: 'const-r',
    category: '基本常数',
    name: '摩尔气体常数 R（J / kPa·L）',
    symbolLatex: 'R',
    valueText: '8.314',
    numericValue: '8.314',
    unit: 'J·mol⁻¹·K⁻¹ (或 kPa·L·mol⁻¹·K⁻¹)',
    note: '算 $\\Delta H/\\Delta G/E_a$ 用 J；算渗透压 Π(kPa) 且 c 用 mol/L 时也直接代 8.314！'
  },
  {
    id: 'const-f',
    category: '基本常数',
    name: '法拉第常数 F',
    symbolLatex: 'F',
    valueText: '96485',
    numericValue: '96485',
    unit: 'C·mol⁻¹',
    note: '1 mol 电子所带电量'
  },
  {
    id: 'const-nernst',
    category: '基本常数',
    name: '298.15 K 能斯特常数 2.303 RT / F',
    symbolLatex: '\\frac{2.303 R T}{F}',
    valueText: '0.0592',
    numericValue: '0.0592',
    unit: 'V',
    note: '仅限于 298.15 K (25 °C) 且对数使用 lg'
  },
  {
    id: 'const-rt298',
    category: '基本常数',
    name: '298.15 K 时 2.303 RT',
    symbolLatex: '2.303 R T',
    valueText: '5.708',
    numericValue: '5.708',
    unit: 'kJ·mol⁻¹',
    note: '速算 ΔG° = -5.708 lg K°'
  },
  {
    id: 'const-kw',
    category: '基本常数',
    name: '水的离子积常数（298.15 K）',
    symbolLatex: 'K_w^\\ominus',
    valueText: '1.0×10⁻¹⁴',
    numericValue: '1e-14',
    unit: '1 (pKw = 14.00)',
    note: '37 °C 人体温度时约为 2.4×10⁻¹⁴'
  },
  {
    id: 'const-kf-h2o',
    category: '基本常数',
    name: '水的摩尔凝固点降低常数 Kf',
    symbolLatex: 'K_f(\\text{H}_2\\text{O})',
    valueText: '1.86',
    numericValue: '1.86',
    unit: 'K·kg·mol⁻¹',
    note: '纯水正常凝固点 0.00 °C (273.15 K)'
  },
  {
    id: 'const-kb-h2o',
    category: '基本常数',
    name: '水的摩尔沸点升高常数 Kb',
    symbolLatex: 'K_b(\\text{H}_2\\text{O})',
    valueText: '0.512',
    numericValue: '0.512',
    unit: 'K·kg·mol⁻¹',
    note: '纯水正常沸点 100.00 °C (373.15 K)'
  },
  // 弱酸弱碱
  {
    id: 'ka-hac',
    category: '弱酸弱碱 Ka/Kb',
    name: '醋酸 (HAc)',
    symbolLatex: 'K_a^\\ominus(\\text{HAc})',
    valueText: '1.76×10⁻⁵',
    numericValue: '1.76e-5',
    unit: '1 (pKa = 4.75~4.76)'
  },
  {
    id: 'ka-nh3',
    category: '弱酸弱碱 Ka/Kb',
    name: '氨水 (NH₃·H₂O)',
    symbolLatex: 'K_b^\\ominus(\\text{NH}_3)',
    valueText: '1.77×10⁻⁵',
    numericValue: '1.77e-5',
    unit: '1 (pKb = 4.75)'
  },
  {
    id: 'ka-h2co3',
    category: '弱酸弱碱 Ka/Kb',
    name: '碳酸 (H₂CO₃)',
    symbolLatex: 'K_{a1}^\\ominus,\\;K_{a2}^\\ominus',
    valueText: '4.3×10⁻⁷, 5.6×10⁻¹¹',
    numericValue: '4.3e-7',
    unit: '1 (pKa1=6.37, pKa2=10.25)',
    note: '37 °C 血液中溶解 CO₂+H₂CO₃ 表观 pKa1 ≈ 6.10'
  },
  {
    id: 'ka-h3po4',
    category: '弱酸弱碱 Ka/Kb',
    name: '磷酸 (H₃PO₄)',
    symbolLatex: 'K_{a1}^\\ominus,\\;K_{a2}^\\ominus,\\;K_{a3}^\\ominus',
    valueText: '6.9×10⁻³, 6.2×10⁻⁸, 4.8×10⁻¹³',
    numericValue: '6.2e-8',
    unit: '1 (pKa: 2.16, 7.21, 12.32)'
  },
  // Ksp
  {
    id: 'ksp-agcl',
    category: '难溶电解质 Ksp',
    name: '氯化银 (AgCl)',
    symbolLatex: 'K_{sp}^\\ominus(\\text{AgCl})',
    valueText: '1.8×10⁻¹⁰',
    numericValue: '1.8e-10',
    unit: '1 (298.15 K)'
  },
  {
    id: 'ksp-ag2cro4',
    category: '难溶电解质 Ksp',
    name: '铬酸银 (Ag₂CrO₄)',
    symbolLatex: 'K_{sp}^\\ominus(\\text{Ag}_2\\text{CrO}_4)',
    valueText: '1.1×10⁻¹²',
    numericValue: '1.1e-12',
    unit: '1 (A₂B 型)'
  },
  {
    id: 'ksp-agi',
    category: '难溶电解质 Ksp',
    name: '碘化银 (AgI)',
    symbolLatex: 'K_{sp}^\\ominus(\\text{AgI})',
    valueText: '8.5×10⁻¹⁷',
    numericValue: '8.5e-17',
    unit: '1'
  },
  {
    id: 'ksp-cac2o4',
    category: '难溶电解质 Ksp',
    name: '草酸钙 (CaC₂O₄)',
    symbolLatex: 'K_{sp}^\\ominus(\\text{CaC}_2\\text{O}_4)',
    valueText: '2.3×10⁻⁹',
    numericValue: '2.3e-9',
    unit: '1'
  },
  // 标准电极电势
  {
    id: 'e-mno4',
    category: '标准电极电势 E°',
    name: 'MnO₄⁻ / Mn²⁺（酸性）',
    symbolLatex: 'E^\\ominus(\\text{MnO}_4^-/\\text{Mn}^{2+})',
    valueText: '+1.51',
    numericValue: '1.51',
    unit: 'V',
    note: '半反应含 8H⁺, z = 5'
  },
  {
    id: 'e-fe32',
    category: '标准电极电势 E°',
    name: 'Fe³⁺ / Fe²⁺',
    symbolLatex: 'E^\\ominus(\\text{Fe}^{3+}/\\text{Fe}^{2+})',
    valueText: '+0.771',
    numericValue: '0.771',
    unit: 'V',
    note: 'z = 1'
  },
  {
    id: 'e-i2',
    category: '标准电极电势 E°',
    name: 'I₂ / I⁻',
    symbolLatex: 'E^\\ominus(\\text{I}_2/\\text{I}^-)',
    valueText: '+0.535',
    numericValue: '0.535',
    unit: 'V',
    note: 'z = 2'
  },
  {
    id: 'e-cu',
    category: '标准电极电势 E°',
    name: 'Cu²⁺ / Cu',
    symbolLatex: 'E^\\ominus(\\text{Cu}^{2+}/\\text{Cu})',
    valueText: '+0.342',
    numericValue: '0.342',
    unit: 'V',
    note: 'z = 2'
  },
  {
    id: 'e-zn',
    category: '标准电极电势 E°',
    name: 'Zn²⁺ / Zn',
    symbolLatex: 'E^\\ominus(\\text{Zn}^{2+}/\\text{Zn})',
    valueText: '-0.762',
    numericValue: '-0.762',
    unit: 'V',
    note: 'z = 2'
  }
];
