import { CH1_CHAPTER, CH1_FORMULAS, CH1_PROBLEMS } from './chapters/ch1-solutions';
import { CH2_CHAPTER, CH2_FORMULAS, CH2_PROBLEMS } from './chapters/ch2-thermodynamics';
import { CH3_CHAPTER, CH3_FORMULAS, CH3_PROBLEMS } from './chapters/ch3-kinetics-equilibrium';
import { CH4_CHAPTER, CH4_FORMULAS, CH4_PROBLEMS } from './chapters/ch4-acid-base';
import { CH5_CHAPTER, CH5_FORMULAS, CH5_PROBLEMS } from './chapters/ch5-precipitation-coordination';
import { CH6_CHAPTER, CH6_FORMULAS, CH6_PROBLEMS } from './chapters/ch6-redox-titration';
import { COMPARISON_TABLES, DECISION_TREES } from './conditionLab';
import { CONSTANTS } from './constants';
import { KEYWORDS } from './keywords';
import type { Chapter, ChapterId, Formula, Problem } from '../types/chemistry';

export const CHAPTERS: Chapter[] = [
  CH1_CHAPTER,
  CH2_CHAPTER,
  CH3_CHAPTER,
  CH4_CHAPTER,
  CH5_CHAPTER,
  CH6_CHAPTER
];

export const CHAPTERS_BY_ID: Record<ChapterId, Chapter> = {
  ch1: CH1_CHAPTER,
  ch2: CH2_CHAPTER,
  ch3: CH3_CHAPTER,
  ch4: CH4_CHAPTER,
  ch5: CH5_CHAPTER,
  ch6: CH6_CHAPTER
};

export const FORMULAS: Formula[] = [
  ...CH1_FORMULAS,
  ...CH2_FORMULAS,
  ...CH3_FORMULAS,
  ...CH4_FORMULAS,
  ...CH5_FORMULAS,
  ...CH6_FORMULAS
];

export const FORMULAS_BY_ID: Record<string, Formula> = Object.fromEntries(
  FORMULAS.map((formula) => [formula.id, formula])
);

export const PROBLEMS: Problem[] = [
  ...CH1_PROBLEMS,
  ...CH2_PROBLEMS,
  ...CH3_PROBLEMS,
  ...CH4_PROBLEMS,
  ...CH5_PROBLEMS,
  ...CH6_PROBLEMS
];

export { COMPARISON_TABLES, CONSTANTS, DECISION_TREES, KEYWORDS };
