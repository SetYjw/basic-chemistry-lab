export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5' | 'ch6';

export type FormulaTier = 1 | 2 | 3 | 4;

export interface FormulaSymbol {
  symbolLatex: string;
  meaning: string;
  unit: string;
  trapNote?: string;
}

export interface DerivationStep {
  title: string;
  explanation: string;
  latex?: string;
  refFormulaIds?: string[];
}

export interface Formula {
  id: string;
  chapterId: ChapterId;
  sectionId: string;
  code: string;
  name: string;
  shortName: string;
  tier: FormulaTier;
  tierLabel: '基本定义' | '核心定律' | '推导变体' | '近似速算';
  latex: string;
  mapLatex: string;
  summary: string;
  conditions: string[];
  invalidWhen: string[];
  unitTraps: string[];
  symbols: FormulaSymbol[];
  derivation: DerivationStep[];
  parentFormulaIds: string[];
  examTips: string;
}

export interface ExampleClue {
  id: string;
  phrase: string;
  translation: string;
}

export interface ExampleStep {
  title: string;
  description: string;
  calculationLatex?: string;
  formulaIds: string[];
  clueIds?: string[];
}

export interface WorkedExample {
  id: string;
  title: string;
  domain: 'medical' | 'engineering' | 'general';
  stem: string;
  clues: ExampleClue[];
  steps: ExampleStep[];
  finalAnswer: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  subtitle: string;
  keyPoints: string[];
  formulaIds: string[];
  examples: WorkedExample[];
}

export interface StemSegment {
  text: string;
  clueId?: string;
}

export interface ProblemClue {
  id: string;
  phrase: string;
  options: string[];
  correctIndex: number;
  translation: string;
  explanation: string;
}

export interface FormulaDistractor {
  formulaId: string;
  whyWrong: string;
}

export interface ProblemSolutionStep {
  title: string;
  description: string;
  calculationLatex?: string;
  formulaIds: string[];
  clueIds: string[];
}

export interface Problem {
  id: string;
  chapterId: ChapterId;
  sectionId: string;
  angleTag: string;
  title: string;
  domain: 'medical' | 'engineering' | 'general';
  difficulty: '基础' | '进阶' | '压轴';
  stem: string;
  stemSegments: StemSegment[];
  clues: ProblemClue[];
  formulaDecision: {
    prompt: string;
    correctFormulaId: string;
    distractors: FormulaDistractor[];
    decisionSummary: string;
  };
  answerType: 'choice' | 'numeric';
  choices?: string[];
  correctChoiceIndex?: number;
  numericAnswer?: number;
  numericTolerance?: number;
  answerUnit?: string;
  solutionSteps: ProblemSolutionStep[];
  examSummary: string;
}

export interface Chapter {
  id: ChapterId;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  examWeight: string;
  overview: string;
  coreIdea: string;
  sections: ChapterSection[];
}

export interface DecisionOption {
  label: string;
  conditionHint?: string;
  nextNodeId?: string;
  result?: {
    formulaId: string;
    rationale: string;
    excluded: {
      formulaId: string;
      reason: string;
    }[];
  };
}

export interface DecisionNode {
  id: string;
  question: string;
  helperText?: string;
  options: DecisionOption[];
}

export interface DecisionTree {
  id: string;
  title: string;
  subtitle: string;
  rootNodeId: string;
  nodes: Record<string, DecisionNode>;
}

export interface ComparisonRow {
  formulaId: string;
  name: string;
  latex: string;
  strictConditions: string;
  approximationRule: string;
  typicalTrap: string;
}

export interface ComparisonTable {
  id: string;
  title: string;
  subtitle: string;
  rows: ComparisonRow[];
}

export interface KeywordEntry {
  id: string;
  phrase: string;
  aliases: string[];
  chapterId: ChapterId;
  mathTranslation: string;
  hiddenAssumptions: string;
  trapWarning: string;
  relatedFormulaIds: string[];
}

export interface ChemistryConstant {
  id: string;
  category: '基本常数' | '弱酸弱碱 Ka/Kb' | '难溶电解质 Ksp' | '标准电极电势 E°';
  name: string;
  symbolLatex: string;
  valueText: string;
  numericValue?: string;
  unit: string;
  note?: string;
}

export type AppView = 'learn' | 'practice' | 'lab' | 'dictionary' | 'mistakes';

export interface ProblemAttempt {
  problemId: string;
  correct: boolean;
  mode: 'guided' | 'exam';
  wrongFormulaIds: string[];
  timestamp: number;
}

export interface UserProgressState {
  completedSectionIds: string[];
  bookmarkedFormulaIds: string[];
  attempts: Record<string, ProblemAttempt>;
  wrongProblemIds: string[];
  formulaMistakeCounts: Record<string, number>;
}
