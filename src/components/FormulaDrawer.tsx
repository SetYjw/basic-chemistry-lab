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
        className="animate-fade-in fixed inset-0 bg-scrim/45 backdrop-blur-[2px]"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-label={stripLatexForPlainText(`公式详情：${formula.name}`)}
        className="animate-drawer-in relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-line bg-sunken shadow-pop"
      >
        {/* Top bar + Breadcrumb Chain */}
        <div className="border-b border-line bg-surface px-5 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              {stack.length > 1 && (
                <button
                  type="button"
                  onClick={popFormula}
                  className="inline-flex items-center gap-1 rounded-md border border-line-2 bg-muted/80 px-2 py-1 text-xs text-ink-2 hover:border-brand/60 hover:text-brand-fg cursor-pointer shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>返回上一公式</span>
                </button>
              )}
              <span className="inline-flex items-center rounded-md bg-brand/15 px-2 py-0.5 text-xs font-medium text-brand-fg border border-brand/25 shrink-0">
                {chapter?.shortTitle} · {formula.code}
              </span>
              <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs text-ink-3 shrink-0">
                {formula.tierLabel}
              </span>
              {mistakeCount > 0 && (
                <span className="inline-flex items-center rounded-md bg-danger/15 border border-danger/30 px-2 py-0.5 text-xs text-danger-fg shrink-0">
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
                    ? 'border-warn/50 bg-warn/15 text-warn-fg'
                    : 'border-line-2 bg-muted/60 text-ink-3 hover:border-line-3'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-warn-icon' : ''}`} />
                <span>{isBookmarked ? '已收藏' : '收藏'}</span>
              </button>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="关闭抽屉"
                className="rounded-md p-1.5 text-ink-4 hover:bg-muted hover:text-ink cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Recursive Derivation Breadcrumbs */}
          {stack.length > 1 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1 text-xs text-ink-4">
              <span className="text-ink0 mr-1">溯源链路:</span>
              {stack.map((fid, idx) => {
                const item = FORMULAS_BY_ID[fid];
                const isLast = idx === stack.length - 1;
                return (
                  <React.Fragment key={`${fid}-${idx}`}>
                    {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-ink-5" />}
                    <button
                      type="button"
                      disabled={isLast}
                      onClick={() => goToStackIndex(idx)}
                      className={`rounded px-1.5 py-0.5 transition-colors ${
                        isLast
                          ? 'bg-brand/20 text-brand-fg font-medium cursor-default'
                          : 'hover:bg-muted hover:text-brand-fg cursor-pointer'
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
            <h2 className="font-display text-[22px] leading-snug text-ink">
              <RichChemText text={formula.name} inDrawer />
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-3">
              <RichChemText text={formula.summary} inDrawer />
            </p>
            <div className="mt-4 rounded-xl border border-brand/30 bg-surface px-4 py-5 text-center text-brand-fg shadow-card">
              <MathBlock latex={formula.latex} displayMode />
            </div>
          </div>

          {/* Strict Conditions (Amber) */}
          <section className="rounded-xl border border-warn/30 bg-warn/8 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-warn-fg mb-2">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>适用限定条件（用前必查）</span>
            </div>
            <ul className="space-y-1.5 text-sm text-ink-2">
              {formula.conditions.map((cond, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-warn-strong shrink-0" />
                  <RichChemText text={cond} inDrawer />
                </li>
              ))}
            </ul>
          </section>

          {/* Invalid Conditions & Unit Traps (Coral Rose) */}
          <section className="rounded-xl border border-danger/30 bg-danger/8 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-danger-fg mb-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>失效警告与高频单位陷阱</span>
            </div>
            <div className="space-y-2.5 text-sm text-ink-2">
              {formula.invalidWhen.map((item, idx) => (
                <div key={`inv-${idx}`} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-0.5 rounded bg-danger/20 px-1.5 py-0.5 text-[11px] font-medium text-danger-fg shrink-0">
                    禁用
                  </span>
                  <RichChemText text={item} inDrawer />
                </div>
              ))}
              {formula.unitTraps.map((trap, idx) => (
                <div key={`trap-${idx}`} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-0.5 rounded bg-warn/20 px-1.5 py-0.5 text-[11px] font-medium text-warn-fg shrink-0">
                    单位坑
                  </span>
                  <RichChemText text={trap} inDrawer />
                </div>
              ))}
            </div>
          </section>

          {/* Symbols & Units Table */}
          <section>
            <h3 className="text-sm font-semibold text-ink-2 mb-2">符号、物理意义与单位规范</h3>
            <div className="overflow-hidden rounded-xl border border-line bg-surface">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-line bg-muted/70 text-ink-4">
                  <tr>
                    <th className="px-3 py-2 font-medium">符号</th>
                    <th className="px-3 py-2 font-medium">物理意义</th>
                    <th className="px-3 py-2 font-medium">标准单位</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/80">
                  {formula.symbols.map((sym, idx) => (
                    <tr key={idx} className="hover:bg-muted/30">
                      <td className="px-3 py-2.5 text-brand-fg whitespace-nowrap">
                        <MathBlock latex={sym.symbolLatex} />
                      </td>
                      <td className="px-3 py-2.5 text-ink-2">
                        <div><RichChemText text={sym.meaning} inDrawer /></div>
                        {sym.trapNote && (
                          <div className="mt-0.5 text-xs text-danger-fg">
                            ⚠ <RichChemText text={sym.trapNote} inDrawer />
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-ink-3 tabular-nums">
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
            <div className="flex items-center gap-2 text-sm font-semibold text-ink-2 mb-2.5">
              <GitBranch className="h-4 w-4 text-brand-icon" />
              <span>完整推导过程（可点击上游公式继续溯源）</span>
            </div>
            <div className="space-y-3">
              {formula.derivation.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-line bg-surface p-3.5"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-fg">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand/20 text-[11px] tabular-nums">
                      {idx + 1}
                    </span>
                    <span><RichChemText text={step.title} inDrawer /></span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-3">
                    <RichChemText text={step.explanation} inDrawer />
                  </p>
                  {step.latex && (
                    <div className="mt-2 rounded-lg bg-well px-3 py-2 text-brand-fg border border-line/80">
                      <MathBlock latex={step.latex} displayMode />
                    </div>
                  )}
                  {step.refFormulaIds && step.refFormulaIds.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="text-xs text-ink-4">引用上游公式:</span>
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
          <section className="rounded-xl border border-ok/25 bg-ok/8 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-ok-fg mb-1.5">
              <Lightbulb className="h-4 w-4 shrink-0" />
              <span>应试破题口诀</span>
            </div>
            <p className="text-sm leading-relaxed text-ink-2">
              <RichChemText text={formula.examTips} inDrawer />
            </p>
          </section>
        </div>

        {/* Footer Action */}
        <div className="border-t border-line bg-surface px-5 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-ink-4">
            <Sparkles className="h-3.5 w-3.5 text-brand-icon" />
            <span>按 Esc 或点空白处关闭，不丢失当前进度</span>
          </div>
          <button
            type="button"
            onClick={() => jumpToSource(formula.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-xs sm:text-sm font-semibold text-on-solid hover:bg-brand-strong transition-colors cursor-pointer shrink-0"
          >
            <Compass className="h-4 w-4" />
            <span>前往知识脉络原址</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
