import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Compass,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle
} from 'lucide-react';
import { FORMULAS_BY_ID } from '../data';
import { useFormulaDrawer } from '../context/FormulaDrawerContext';
import { useProgress } from '../context/ProgressContext';
import type { Problem } from '../types/chemistry';
import { parseStudentNumber } from '../utils/mathEval';
import { MathBlock } from './MathBlock';
import { FormulaLinkPill, RichChemText } from './RichChemText';

interface GuidedProblemPlayerProps {
  problem: Problem;
  onNextProblem?: () => void;
}

export const GuidedProblemPlayer: React.FC<GuidedProblemPlayerProps> = ({
  problem,
  onNextProblem
}) => {
  const { openFormula } = useFormulaDrawer();
  const { recordAttempt, recordFormulaMistake } = useProgress();

  // Stage 1: Clue translation
  const [clueAnswers, setClueAnswers] = useState<Record<string, number>>({});
  const [activeClueId, setActiveClueId] = useState<string | null>(null);

  // Stage 2: Formula decision
  const [selectedFormulaId, setSelectedFormulaId] = useState<string | null>(null);
  const [wrongFormulaIds, setWrongFormulaIds] = useState<string[]>([]);

  // Stage 3: Final Answer
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [numericInput, setNumericInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [inputError, setInputError] = useState<string | null>(null);

  // Reset state when switching problem
  useEffect(() => {
    setClueAnswers({});
    setActiveClueId(problem.clues[0]?.id ?? null);
    setSelectedFormulaId(null);
    setWrongFormulaIds([]);
    setSelectedChoice(null);
    setNumericInput('');
    setSubmitted(false);
    setIsCorrect(false);
    setInputError(null);
  }, [problem]);

  const stage1Complete = useMemo(() => {
    return problem.clues.every((c) => clueAnswers[c.id] === c.correctIndex);
  }, [problem.clues, clueAnswers]);

  const stage2Complete = selectedFormulaId === problem.formulaDecision.correctFormulaId;

  // Deterministic ordering of formula choices based on problem.id hash
  const formulaOptions = useMemo(() => {
    const list = [
      { formulaId: problem.formulaDecision.correctFormulaId, isCorrect: true, whyWrong: '' },
      ...problem.formulaDecision.distractors.map((d) => ({
        formulaId: d.formulaId,
        isCorrect: false,
        whyWrong: d.whyWrong
      }))
    ];
    let seed = 0;
    for (let i = 0; i < problem.id.length; i++) seed += problem.id.charCodeAt(i);
    return [...list].sort((a, b) => {
      const ha = (a.formulaId.charCodeAt(4) + seed) % 17;
      const hb = (b.formulaId.charCodeAt(4) + seed) % 17;
      return ha - hb;
    });
  }, [problem]);

  const handleSelectClueOption = (clueId: string, optionIdx: number) => {
    setClueAnswers((prev) => ({ ...prev, [clueId]: optionIdx }));
    const clue = problem.clues.find((c) => c.id === clueId);
    if (clue && optionIdx === clue.correctIndex) {
      // Auto advance active clue to next unfinished clue
      const nextUnfinished = problem.clues.find(
        (c) => c.id !== clueId && clueAnswers[c.id] !== c.correctIndex
      );
      if (nextUnfinished) {
        setActiveClueId(nextUnfinished.id);
      }
    }
  };

  const handleSelectFormula = (fid: string) => {
    setSelectedFormulaId(fid);
    if (fid !== problem.formulaDecision.correctFormulaId) {
      if (!wrongFormulaIds.includes(fid)) {
        setWrongFormulaIds((prev) => [...prev, fid]);
        recordFormulaMistake(fid);
      }
    }
  };

  const handleSubmitFinal = (e: React.FormEvent) => {
    e.preventDefault();
    setInputError(null);

    let ok = false;
    if (problem.answerType === 'choice') {
      if (selectedChoice === null) {
        setInputError('请先选择一个选项');
        return;
      }
      ok = selectedChoice === problem.correctChoiceIndex;
    } else {
      const val = parseStudentNumber(numericInput);
      if (val === null) {
        setInputError('请输入有效数字（支持科学计数法，如 1.15e-7 或 1.15×10^-7）');
        return;
      }
      const target = problem.numericAnswer ?? 0;
      const tol = problem.numericTolerance ?? Math.abs(target) * 0.03;
      ok = Math.abs(val - target) <= tol;
    }

    setIsCorrect(ok);
    setSubmitted(true);
    recordAttempt({
      problemId: problem.id,
      correct: ok,
      mode: 'guided',
      wrongFormulaIds: ok
        ? wrongFormulaIds
        : Array.from(new Set([...wrongFormulaIds, problem.formulaDecision.correctFormulaId]))
    });
  };

  const handleReset = () => {
    setClueAnswers({});
    setActiveClueId(problem.clues[0]?.id ?? null);
    setSelectedFormulaId(null);
    setWrongFormulaIds([]);
    setSelectedChoice(null);
    setNumericInput('');
    setSubmitted(false);
    setIsCorrect(false);
    setInputError(null);
  };

  return (
    <div className="space-y-5">
      {/* Progress Stepper Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0D1526] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 border ${
              stage1Complete
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : 'border-sky-400/50 bg-sky-500/15 text-sky-200'
            }`}
          >
            <span>① 审题条件翻译</span>
            {stage1Complete && <CheckCircle2 className="h-3.5 w-3.5" />}
          </span>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 border ${
              stage2Complete
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : stage1Complete
                ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                : 'border-slate-800 bg-slate-900/60 text-slate-500'
            }`}
          >
            <span>② 限定条件选公式</span>
            {stage2Complete && <CheckCircle2 className="h-3.5 w-3.5" />}
          </span>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 border ${
              submitted && isCorrect
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : stage2Complete
                ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                : 'border-slate-800 bg-slate-900/60 text-slate-500'
            }`}
          >
            <span>③ 代入计算与溯源</span>
            {submitted && isCorrect && <CheckCircle2 className="h-3.5 w-3.5" />}
          </span>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-xs text-slate-300 hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>重做本题</span>
        </button>
      </div>

      {/* Interactive Problem Stem */}
      <div className="rounded-xl border border-slate-700/80 bg-[#0D1526] p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2 mb-2.5 text-xs">
          <span className="rounded bg-sky-500/15 border border-sky-400/30 px-2 py-0.5 text-sky-300 font-medium">
            {problem.difficulty}
          </span>
          <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
            {problem.domain === 'medical'
              ? '医学/生命科学'
              : problem.domain === 'engineering'
              ? '理工通用'
              : '综合高频'}
          </span>
          <h3 className="text-base font-bold text-slate-100"><RichChemText text={problem.title} /></h3>
        </div>

        <div className="text-sm sm:text-base leading-loose text-slate-100">
          {problem.stemSegments.map((seg, i) => {
            if (!seg.clueId) return <RichChemText key={i} text={seg.text} />;
            const clueIdx = problem.clues.findIndex((c) => c.id === seg.clueId);
            const isSolved = clueAnswers[seg.clueId] === problem.clues[clueIdx]?.correctIndex;
            const isSelected = activeClueId === seg.clueId;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setActiveClueId(seg.clueId!)}
                className={`mx-0.5 inline rounded-md border px-1.5 py-0.5 text-left transition-all cursor-pointer ${
                  isSolved
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                    : isSelected
                    ? 'border-amber-400 bg-amber-500/25 text-amber-100'
                    : 'border-amber-500/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20'
                }`}
              >
                <span className="mr-1 text-[11px] font-bold opacity-80">[{clueIdx + 1}]</span>
                <span><RichChemText text={seg.text} disableLinks /></span>
              </button>
            );
          })}
        </div>
      </div>

      {/* STAGE 1: Clue Translation */}
      <section className="rounded-xl border border-slate-800 bg-[#111A2E] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
            <Compass className="h-4 w-4" />
            <span>第 1 关：把题干关键词翻译为物理量 / 隐含条件</span>
          </div>
          <span className="text-xs text-slate-400 tabular-nums">
            已完成 {problem.clues.filter((c) => clueAnswers[c.id] === c.correctIndex).length}/
            {problem.clues.length}
          </span>
        </div>

        <div className="space-y-3">
          {problem.clues.map((clue, idx) => {
            const picked = clueAnswers[clue.id];
            const solved = picked === clue.correctIndex;
            const isFocused = activeClueId === clue.id;

            return (
              <div
                key={clue.id}
                onClick={() => setActiveClueId(clue.id)}
                className={`rounded-xl border p-3.5 transition-all ${
                  solved
                    ? 'border-emerald-500/35 bg-emerald-500/5'
                    : isFocused
                    ? 'border-amber-400/60 bg-[#0D1526]'
                    : 'border-slate-800 bg-[#0D1526]/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="text-xs sm:text-sm font-semibold text-amber-200">
                    线索 [{idx + 1}]：“<RichChemText text={clue.phrase} disableLinks />” 意味着什么？
                  </div>
                  {solved && (
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      已转化
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {clue.options.map((opt, optIdx) => {
                    const isPicked = picked === optIdx;
                    const isRightOpt = optIdx === clue.correctIndex;

                    let btnStyle =
                      'border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-sky-400/50';
                    if (isPicked && isRightOpt) {
                      btnStyle = 'border-emerald-400 bg-emerald-500/18 text-emerald-100';
                    } else if (isPicked && !isRightOpt) {
                      btnStyle = 'border-rose-400 bg-rose-500/18 text-rose-100';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectClueOption(clue.id, optIdx);
                        }}
                        className={`rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition-colors cursor-pointer ${btnStyle}`}
                      >
                        <RichChemText text={opt} />
                      </button>
                    );
                  })}
                </div>

                {picked !== undefined && (
                  <div
                    className={`mt-2.5 rounded-lg px-3 py-2 text-xs leading-relaxed ${
                      solved
                        ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/25'
                        : 'bg-rose-500/10 text-rose-200 border border-rose-500/25'
                    }`}
                  >
                    <span className="font-semibold">{solved ? '✓ 转化成功：' : '✗ 再想一步：'}</span>
                    <RichChemText text={solved ? clue.translation : clue.explanation} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* STAGE 2: Formula Selection under Conditions */}
      {stage1Complete && (
        <section className="rounded-xl border border-slate-800 bg-[#111A2E] p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-sky-300">
            <Sparkles className="h-4 w-4" />
            <span>第 2 关：核对限定条件，选出唯一合法公式</span>
          </div>
          <p className="text-sm text-slate-200"><RichChemText text={problem.formulaDecision.prompt} /></p>

          <div className="grid grid-cols-1 gap-3">
            {formulaOptions.map((opt) => {
              const f = FORMULAS_BY_ID[opt.formulaId];
              if (!f) return null;
              const isSelected = selectedFormulaId === opt.formulaId;
              const wasWrong = wrongFormulaIds.includes(opt.formulaId);

              return (
                <div
                  key={opt.formulaId}
                  className={`rounded-xl border p-3.5 transition-all ${
                    isSelected && opt.isCorrect
                      ? 'border-emerald-400 bg-emerald-500/12'
                      : isSelected || wasWrong
                      ? 'border-rose-400/70 bg-rose-500/10'
                      : 'border-slate-700/80 bg-[#0D1526] hover:border-sky-400/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectFormula(opt.formulaId)}
                      className="flex-1 text-left cursor-pointer"
                    >
                      <div className="text-sm font-semibold text-slate-100">
                        {f.code} <RichChemText text={f.name} disableLinks />
                      </div>
                      <div className="mt-1.5 text-sky-100 overflow-x-auto">
                        <MathBlock latex={f.latex} />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => openFormula(f.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-sky-300 hover:border-sky-400/60 cursor-pointer shrink-0"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      <span>查限定条件</span>
                    </button>
                  </div>

                  {(isSelected || wasWrong) && !opt.isCorrect && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                      <XCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold">违背条件：</span>
                        <RichChemText text={opt.whyWrong} />
                      </div>
                    </div>
                  )}

                  {isSelected && opt.isCorrect && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold">选式正确！</span>
                        <RichChemText text={problem.formulaDecision.decisionSummary} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* STAGE 3: Calculation & Traceable Steps */}
      {stage1Complete && stage2Complete && (
        <section className="rounded-xl border border-slate-800 bg-[#111A2E] p-4 sm:p-5 space-y-4">
          <div className="text-sm font-semibold text-emerald-300">
            第 3 关：代入计算与提交验证（右下角可随时展开科学计算器与常数表）
          </div>

          <form onSubmit={handleSubmitFinal} className="space-y-3">
            {problem.answerType === 'choice' && problem.choices ? (
              <div className="grid grid-cols-1 gap-2">
                {problem.choices.map((choice, idx) => {
                  const active = selectedChoice === idx;
                  const showRight = submitted && idx === problem.correctChoiceIndex;
                  const showWrong = submitted && active && idx !== problem.correctChoiceIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelectedChoice(idx)}
                      className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        showRight
                          ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                          : showWrong
                          ? 'border-rose-400 bg-rose-500/15 text-rose-100'
                          : active
                          ? 'border-sky-400 bg-sky-500/18 text-sky-100'
                          : 'border-slate-700 bg-[#0D1526] text-slate-200 hover:border-slate-500'
                      }`}
                    >
                      <RichChemText text={choice} />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={numericInput}
                  disabled={submitted}
                  onChange={(e) => setNumericInput(e.target.value)}
                  placeholder="输入数值结果（支持如 1.15e-7）"
                  className="w-full sm:w-72 rounded-lg border border-slate-700 bg-[#0A101D] px-3.5 py-2 text-sm text-slate-100 tabular-nums focus:border-sky-400 focus:outline-none"
                />
                {problem.answerUnit && (
                  <span className="text-sm text-slate-400"><RichChemText text={problem.answerUnit} /></span>
                )}
              </div>
            )}

            {inputError && (
              <div className="flex items-center gap-1.5 text-xs text-rose-300">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{inputError}</span>
              </div>
            )}

            {!submitted && (
              <button
                type="submit"
                className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer"
              >
                提交答案并查看步骤溯源
              </button>
            )}
          </form>

          {submitted && (
            <div className="space-y-4 pt-2 border-t border-slate-800">
              <div
                className={`rounded-xl border p-3.5 text-sm flex items-center justify-between gap-3 ${
                  isCorrect
                    ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-200'
                    : 'border-rose-500/40 bg-rose-500/12 text-rose-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  {isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-rose-400 shrink-0" />
                  )}
                  <div>
                    <span className="font-semibold">
                      {isCorrect ? '计算正确！三关全部打通。' : '数值或选项有误，已自动记入错题本。'}
                    </span>
                    {!isCorrect && problem.answerType === 'numeric' && (
                      <span className="ml-2 tabular-nums">
                        参考答案：{problem.numericAnswer}{' '}
                        {problem.answerUnit ? <RichChemText text={problem.answerUnit} /> : null}
                      </span>
                    )}
                  </div>
                </div>
                {onNextProblem && (
                  <button
                    type="button"
                    onClick={onNextProblem}
                    className="rounded-lg bg-slate-800 border border-slate-600 px-3 py-1.5 text-xs text-slate-100 hover:border-sky-400 cursor-pointer shrink-0"
                  >
                    下一题 →
                  </button>
                )}
              </div>

              {/* Full Traceable Solution Steps */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-slate-400">
                  完整演算步骤（点击蓝色公式标签可打开右侧抽屉溯源）：
                </div>
                {problem.solutionSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-800 bg-[#0D1526] p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-sm font-semibold text-slate-100">
                        {idx + 1}. <RichChemText text={step.title} />
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {step.formulaIds.map((fid) => (
                          <FormulaLinkPill key={fid} formulaId={fid} compact />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <RichChemText text={step.description} />
                    </p>
                    {step.calculationLatex && (
                      <div className="mt-2 rounded-lg bg-[#0A101D] border border-slate-800/80 px-3 py-2 text-sky-100">
                        <MathBlock latex={step.calculationLatex} displayMode />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3.5 text-xs sm:text-sm text-emerald-100 flex items-start gap-2">
                <Lightbulb className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-emerald-300">应试复盘：</span>
                  <RichChemText text={problem.examSummary} />
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
