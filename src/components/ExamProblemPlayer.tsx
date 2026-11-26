import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  Link2,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import type { Problem } from '../types/chemistry';
import { parseStudentNumber } from '../utils/mathEval';
import { MathBlock } from './MathBlock';
import { FormulaLinkPill, RichChemText } from './RichChemText';

interface ExamProblemPlayerProps {
  problem: Problem;
  onNextProblem?: () => void;
}

export const ExamProblemPlayer: React.FC<ExamProblemPlayerProps> = ({
  problem,
  onNextProblem
}) => {
  const { recordAttempt } = useProgress();
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [numericInput, setNumericInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [inputError, setInputError] = useState<string | null>(null);
  const [activeClueId, setActiveClueId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedChoice(null);
    setNumericInput('');
    setSubmitted(false);
    setIsCorrect(false);
    setInputError(null);
    setActiveClueId(null);
  }, [problem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInputError(null);

    let ok = false;
    if (problem.answerType === 'choice') {
      if (selectedChoice === null) {
        setInputError('请选择一个选项后交卷');
        return;
      }
      ok = selectedChoice === problem.correctChoiceIndex;
    } else {
      const val = parseStudentNumber(numericInput);
      if (val === null) {
        setInputError('请输入有效数值（支持科学计数法，如 1.15e-7）');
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
      mode: 'exam',
      wrongFormulaIds: ok ? [] : [problem.formulaDecision.correctFormulaId]
    });
  };

  const handleReset = () => {
    setSelectedChoice(null);
    setNumericInput('');
    setSubmitted(false);
    setIsCorrect(false);
    setInputError(null);
    setActiveClueId(null);
  };

  return (
    <div className="space-y-5">
      {/* Exam Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0D1526] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded bg-indigo-500/20 border border-indigo-400/35 px-2 py-0.5 font-semibold text-indigo-300">
            应试自测模式
          </span>
          <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
            {problem.difficulty}
          </span>
          <span className="text-slate-400">独立读题并作答，交卷后解锁“题干线索 ↔ 演算步骤”联动映射</span>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-xs text-slate-300 hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>重做</span>
        </button>
      </div>

      {/* Stem (plain before submit; bidirectional clue highlights after submit) */}
      <div className="rounded-xl border border-slate-700/80 bg-[#0D1526] p-4 sm:p-5">
        <h3 className="text-base font-bold text-slate-100 mb-3"><RichChemText text={problem.title} /></h3>
        <div className="text-sm sm:text-base leading-loose text-slate-100">
          {!submitted ? (
            <RichChemText text={problem.stem} />
          ) : (
            problem.stemSegments.map((seg, idx) => {
              if (!seg.clueId) return <RichChemText key={idx} text={seg.text} />;
              const clueIndex = problem.clues.findIndex((c) => c.id === seg.clueId);
              const isActive = activeClueId === seg.clueId;
              return (
                <button
                  key={idx}
                  type="button"
                  onMouseEnter={() => setActiveClueId(seg.clueId!)}
                  onMouseLeave={() => setActiveClueId(null)}
                  onClick={() => setActiveClueId(isActive ? null : seg.clueId!)}
                  className={`mx-0.5 inline rounded-md border px-1.5 py-0.5 transition-all cursor-pointer ${
                    isActive
                      ? 'border-amber-400 bg-amber-500/28 text-amber-100 shadow-sm shadow-amber-500/20'
                      : 'border-amber-500/35 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20'
                  }`}
                >
                  <span className="mr-1 text-[11px] font-bold">[{clueIndex + 1}]</span>
                  <span><RichChemText text={seg.text} disableLinks /></span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Direct Answer Box */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-800 bg-[#111A2E] p-4 sm:p-5 space-y-4"
      >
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
              placeholder="输入最终计算结果（支持如 1.15e-7）"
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
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400 transition-colors cursor-pointer"
          >
            提交答卷
          </button>
        )}
      </form>

      {/* Post-Submit Bidirectional Mapped Review */}
      {submitted && (
        <div className="space-y-4">
          <div
            className={`rounded-xl border p-4 text-sm flex flex-wrap items-center justify-between gap-3 ${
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
                  {isCorrect ? '作答正确！' : '作答有误，已记入错题本。'}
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
                className="rounded-lg bg-slate-800 border border-slate-600 px-3 py-1.5 text-xs text-slate-100 hover:border-sky-400 cursor-pointer"
              >
                下一题 →
              </button>
            )}
          </div>

          {/* Clue Translation Reference Strip */}
          <div className="rounded-xl border border-slate-800 bg-[#111A2E] p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <Link2 className="h-3.5 w-3.5" />
              <span>题干线索 ↔ 演算步骤双向映射（悬停或点击任意线索查看对应步骤）</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {problem.clues.map((clue, idx) => {
                const isActive = activeClueId === clue.id;
                return (
                  <button
                    key={clue.id}
                    type="button"
                    onMouseEnter={() => setActiveClueId(clue.id)}
                    onMouseLeave={() => setActiveClueId(null)}
                    onClick={() => setActiveClueId(isActive ? null : clue.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-left text-xs transition-all cursor-pointer ${
                      isActive
                        ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                        : 'border-slate-700 bg-[#0D1526] text-slate-300 hover:border-amber-400/50'
                    }`}
                  >
                    <span className="font-bold text-amber-300 mr-1">[{idx + 1}]</span>
                    <span className="text-slate-200"><RichChemText text={clue.translation} disableLinks /></span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Formula Selection Rationale + Steps */}
          <div className="rounded-xl border border-slate-800 bg-[#111A2E] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="font-semibold text-sky-300">核心用式决策：</span>
              <FormulaLinkPill formulaId={problem.formulaDecision.correctFormulaId} />
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              <RichChemText text={problem.formulaDecision.decisionSummary} />
            </p>

            <div className="space-y-2.5 pt-1">
              {problem.solutionSteps.map((step, idx) => {
                const isHighlighted =
                  activeClueId !== null && step.clueIds.includes(activeClueId);

                return (
                  <div
                    key={idx}
                    className={`rounded-xl border p-3.5 transition-all ${
                      isHighlighted
                        ? 'border-amber-400 bg-amber-500/12 shadow-md shadow-amber-500/10'
                        : 'border-slate-800 bg-[#0D1526]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                        <span>
                          {idx + 1}. <RichChemText text={step.title} />
                        </span>
                        {step.clueIds.map((cid) => {
                          const cIdx = problem.clues.findIndex((c) => c.id === cid);
                          return (
                            <button
                              key={cid}
                              type="button"
                              onMouseEnter={() => setActiveClueId(cid)}
                              onMouseLeave={() => setActiveClueId(null)}
                              onClick={() => setActiveClueId(activeClueId === cid ? null : cid)}
                              className="rounded bg-amber-500/15 border border-amber-400/35 px-1.5 py-0.5 text-[10px] text-amber-300 cursor-pointer"
                            >
                              线索[{cIdx + 1}]
                            </button>
                          );
                        })}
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
                );
              })}
            </div>

            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3.5 text-xs sm:text-sm text-emerald-100 flex items-start gap-2">
              <Lightbulb className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-emerald-300">应试复盘：</span>
                <RichChemText text={problem.examSummary} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
