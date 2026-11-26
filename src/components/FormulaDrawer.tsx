import React, { useEffect } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  ChevronRight,
  Compass,
  GitBranch,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  X
} from 'lucide-react';
import { CHAPTERS_BY_ID, FORMULAS_BY_ID } from '../data';
import { useFormulaDrawer } from '../context/FormulaDrawerContext';
import { useProgress } from '../context/ProgressContext';
import { MathBlock } from './MathBlock';
import { FormulaLinkPill, RichChemText } from './RichChemText';
import { stripLatexForPlainText } from '../utils/chemText';

export const FormulaDrawer: React.FC = () => {
  const {
    stack,
    activeFormulaId,
    isOpen,
    popFormula,
    goToStackIndex,
    closeDrawer,
    jumpToSource
  } = useFormulaDrawer();
  const { progress, toggleBookmarkFormula } = useProgress();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeDrawer]);

  if (!isOpen || !activeFormulaId) return null;

  const formula = FORMULAS_BY_ID[activeFormulaId];
  if (!formula) return null;

  const chapter = CHAPTERS_BY_ID[formula.chapterId];
  const isBookmarked = progress.bookmarkedFormulaIds.includes(formula.id);
  const mistakeCount = progress.formulaMistakeCounts[formula.id] || 0;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-label={stripLatexForPlainText(`公式详情：${formula.name}`)}
        className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-slate-700/50 bg-[#0F172A] shadow-2xl"
      >
        {/* Top bar + Breadcrumb Chain */}
        <div className="border-b border-slate-800 bg-[#111A2E] px-5 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              {stack.length > 1 && (
                <button
                  type="button"
                  onClick={popFormula}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 text-xs text-slate-200 hover:border-sky-400/60 hover:text-sky-200 cursor-pointer shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>返回上一公式</span>
                </button>
              )}
              <span className="inline-flex items-center rounded-md bg-sky-500/15 px-2 py-0.5 text-xs font-medium text-sky-300 border border-sky-400/25 shrink-0">
                {chapter?.shortTitle} · {formula.code}
              </span>
              <span className="inline-flex items-center rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300 shrink-0">
                {formula.tierLabel}
              </span>
              {mistakeCount > 0 && (
                <span className="inline-flex items-center rounded-md bg-rose-500/15 border border-rose-400/30 px-2 py-0.5 text-xs text-rose-300 shrink-0">
                  误用 {mistakeCount} 次
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleBookmarkFormula(formula.id)}
                title={isBookmarked ? '取消收藏公式' : '收藏此公式'}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                    : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-500'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-300' : ''}`} />
                <span>{isBookmarked ? '已收藏' : '收藏'}</span>
              </button>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="关闭抽屉"
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Recursive Derivation Breadcrumbs */}
          {stack.length > 1 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1 text-xs text-slate-400">
              <span className="text-slate-500 mr-1">溯源链路:</span>
              {stack.map((fid, idx) => {
                const item = FORMULAS_BY_ID[fid];
                const isLast = idx === stack.length - 1;
                return (
                  <React.Fragment key={`${fid}-${idx}`}>
                    {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-600" />}
                    <button
                      type="button"
                      disabled={isLast}
                      onClick={() => goToStackIndex(idx)}
                      className={`rounded px-1.5 py-0.5 transition-colors ${
                        isLast
                          ? 'bg-sky-500/20 text-sky-200 font-medium cursor-default'
                          : 'hover:bg-slate-800 hover:text-sky-300 cursor-pointer'
                      }`}
                    >
                      {item ? (
                        <RichChemText text={`${item.code} ${item.shortName}`} disableLinks />
                      ) : (
                        fid
                      )}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {/* Title & Core Equation */}
          <div>
            <h2 className="text-xl font-bold text-slate-50 tracking-tight">
              <RichChemText text={formula.name} inDrawer />
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              <RichChemText text={formula.summary} inDrawer />
            </p>
            <div className="mt-3 rounded-xl border border-sky-400/30 bg-[#0A101D] px-4 py-4 text-center text-sky-100 shadow-inner">
              <MathBlock latex={formula.latex} displayMode />
            </div>
          </div>

          {/* Strict Conditions (Amber) */}
          <section className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300 mb-2">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>适用限定条件（用前必查）</span>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-200">
              {formula.conditions.map((cond, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                  <RichChemText text={cond} inDrawer />
                </li>
              ))}
            </ul>
          </section>

          {/* Invalid Conditions & Unit Traps (Coral Rose) */}
          <section className="rounded-xl border border-rose-500/30 bg-rose-500/8 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-rose-300 mb-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>失效警告与高频单位陷阱</span>
            </div>
            <div className="space-y-2.5 text-sm text-slate-200">
              {formula.invalidWhen.map((item, idx) => (
                <div key={`inv-${idx}`} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-0.5 rounded bg-rose-500/20 px-1.5 py-0.5 text-[11px] font-medium text-rose-300 shrink-0">
                    禁用
                  </span>
                  <RichChemText text={item} inDrawer />
                </div>
              ))}
              {formula.unitTraps.map((trap, idx) => (
                <div key={`trap-${idx}`} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-0.5 rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-medium text-amber-300 shrink-0">
                    单位坑
                  </span>
                  <RichChemText text={trap} inDrawer />
                </div>
              ))}
            </div>
          </section>

          {/* Symbols & Units Table */}
          <section>
            <h3 className="text-sm font-semibold text-slate-200 mb-2">符号、物理意义与单位规范</h3>
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#111A2E]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-slate-800 bg-slate-900/70 text-slate-400">
                  <tr>
                    <th className="px-3 py-2 font-medium">符号</th>
                    <th className="px-3 py-2 font-medium">物理意义</th>
                    <th className="px-3 py-2 font-medium">标准单位</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {formula.symbols.map((sym, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/30">
                      <td className="px-3 py-2.5 text-sky-200 whitespace-nowrap">
                        <MathBlock latex={sym.symbolLatex} />
                      </td>
                      <td className="px-3 py-2.5 text-slate-200">
                        <div><RichChemText text={sym.meaning} inDrawer /></div>
                        {sym.trapNote && (
                          <div className="mt-0.5 text-xs text-rose-300">
                            ⚠ <RichChemText text={sym.trapNote} inDrawer />
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-slate-300 tabular-nums">
                        <RichChemText text={sym.unit} inDrawer />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Step-by-step Derivation */}
          <section>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-2.5">
              <GitBranch className="h-4 w-4 text-sky-400" />
              <span>完整推导过程（可点击上游公式继续溯源）</span>
            </div>
            <div className="space-y-3">
              {formula.derivation.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-[#111A2E] p-3.5"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/20 text-[11px] tabular-nums">
                      {idx + 1}
                    </span>
                    <span><RichChemText text={step.title} inDrawer /></span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    <RichChemText text={step.explanation} inDrawer />
                  </p>
                  {step.latex && (
                    <div className="mt-2 rounded-lg bg-[#0A101D] px-3 py-2 text-sky-100 border border-slate-800/80">
                      <MathBlock latex={step.latex} displayMode />
                    </div>
                  )}
                  {step.refFormulaIds && step.refFormulaIds.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="text-xs text-slate-400">引用上游公式:</span>
                      {step.refFormulaIds.map((refId) => (
                        <FormulaLinkPill key={refId} formulaId={refId} compact inDrawer />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Exam Tips */}
          <section className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300 mb-1.5">
              <Lightbulb className="h-4 w-4 shrink-0" />
              <span>应试破题口诀</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-200">
              <RichChemText text={formula.examTips} inDrawer />
            </p>
          </section>
        </div>

        {/* Footer Action */}
        <div className="border-t border-slate-800 bg-[#111A2E] px-5 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>按 Esc 或点空白处关闭，不丢失当前进度</span>
          </div>
          <button
            type="button"
            onClick={() => jumpToSource(formula.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer shrink-0"
          >
            <Compass className="h-4 w-4" />
            <span>前往知识脉络原址</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
