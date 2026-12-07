import React, { useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  FlaskConical,
  Lightbulb,
  ShieldAlert,
  Target
} from 'lucide-react';
import { FORMULAS_BY_ID } from '../data';
import { useFormulaDrawer } from '../context/FormulaDrawerContext';
import { useProgress } from '../context/ProgressContext';
import type { Chapter, WorkedExample } from '../types/chemistry';
import { ChapterMap } from './ChapterMap';
import { MathBlock } from './MathBlock';
import { FormulaLinkPill, RichChemText } from './RichChemText';

interface LearnViewProps {
  chapter: Chapter;
  pulsingFormulaId: string | null;
  onStartChapterPractice: () => void;
  onStartSectionPractice: (sectionId: string) => void;
}

const ExampleCard: React.FC<{ example: WorkedExample }> = ({ example }) => {
  const [activeClueId, setActiveClueId] = useState<string | null>(null);

  return (
    <div className="rounded-xl border border-line-2/70 bg-sunken p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-4 w-4 text-brand-icon shrink-0" />
          <h4 className="text-sm sm:text-base font-semibold text-ink">{example.title}</h4>
        </div>
        <span className="rounded-md bg-muted px-2 py-0.5 text-xs text-ink-3">
          {example.domain === 'medical'
            ? '医学/生命科学应用'
            : example.domain === 'engineering'
            ? '理工通用'
            : '综合经典'}
        </span>
      </div>

      {/* Stem */}
      <div className="rounded-lg border border-line bg-well p-3.5 text-sm leading-relaxed text-ink-2">
        <RichChemText text={example.stem} />
      </div>

      {/* Interactive Clues Strip */}
      <div>
        <div className="text-xs font-medium text-warn-fg mb-2">
          审题条件转化（点击或悬停线索，高亮下方对应演算步骤）：
        </div>
        <div className="flex flex-wrap gap-2">
          {example.clues.map((clue, idx) => {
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
                    ? 'border-warn bg-warn/20 text-warn-fg'
                    : 'border-line-2/80 bg-surface text-ink-3 hover:border-warn/50'
                }`}
              >
                <span className="font-semibold text-warn-fg mr-1">线索 {idx + 1}:</span>
                <span className="text-ink-2">“<RichChemText text={clue.phrase} disableLinks />”</span>
                <span className="mx-1.5 text-ink0">→</span>
                <span className="text-brand-fg"><RichChemText text={clue.translation} disableLinks /></span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Solution Steps with Formula Hyperlinks */}
      <div className="space-y-2.5">
        {example.steps.map((step, idx) => {
          const isHighlighted =
            activeClueId !== null && step.clueIds?.includes(activeClueId);
          return (
            <div
              key={idx}
              className={`rounded-xl border p-3.5 transition-all ${
                isHighlighted
                  ? 'border-warn/80 bg-warn/10 shadow-md shadow-warn/10'
                  : 'border-line bg-surface'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand/20 text-xs text-brand-fg tabular-nums">
                    {idx + 1}
                  </span>
                  <span><RichChemText text={step.title} /></span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {step.formulaIds.map((fid) => (
                    <FormulaLinkPill key={fid} formulaId={fid} compact />
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-ink-3">
                <RichChemText text={step.description} />
              </p>
              {step.calculationLatex && (
                <div className="mt-2 rounded-lg border border-line/80 bg-well px-3 py-2 text-brand-fg">
                  <MathBlock latex={step.calculationLatex} displayMode />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-ok/30 bg-ok/10 px-3.5 py-2.5 text-sm text-ok-fg">
        <span className="font-semibold">结论：</span>
        <RichChemText text={example.finalAnswer} />
      </div>
    </div>
  );
};

export const LearnView: React.FC<LearnViewProps> = ({
  chapter,
  pulsingFormulaId,
  onStartChapterPractice,
  onStartSectionPractice
}) => {
  const { openFormula } = useFormulaDrawer();
  const { progress, toggleSectionComplete, toggleBookmarkFormula } = useProgress();

  const chapterFormulas = chapter.sections.flatMap((sec) =>
    sec.formulaIds.map((fid) => FORMULAS_BY_ID[fid]).filter(Boolean)
  );

  const completedCount = chapter.sections.filter((s) =>
    progress.completedSectionIds.includes(s.id)
  ).length;

  return (
    <div className="space-y-6">
      {/* Chapter Header Banner */}
      <header className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-brand" />
        <div className="p-6 sm:p-8 sm:pl-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex min-w-0 flex-1 gap-5 sm:gap-7">
              <div
                aria-hidden="true"
                className="hidden sm:block font-display text-[72px] leading-[0.85] text-brand/20 tabular-nums select-none"
              >
                {String(chapter.number).padStart(2, '0')}
              </div>
              <div className="min-w-0 max-w-3xl space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-warn/12 px-2.5 py-0.5 font-medium text-warn-fg">
                    {chapter.examWeight}
                  </span>
                </div>
                <h1 className="font-display text-[28px] sm:text-[34px] leading-tight text-ink">
                  {chapter.title}
                </h1>
                <p className="text-sm text-ink-4"><RichChemText text={chapter.subtitle} /></p>
                <p className="text-[15px] leading-7 text-ink-3"><RichChemText text={chapter.overview} /></p>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
              <button
                type="button"
                onClick={onStartChapterPractice}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-on-solid shadow-card hover:bg-brand-strong transition-colors cursor-pointer"
              >
                <Target className="h-4 w-4" aria-hidden="true" />
                <span>去练本章真题</span>
              </button>
              <div className="w-full sm:w-44 lg:w-full">
                <div className="flex items-center justify-between text-[11px] text-ink-4 tabular-nums">
                  <span>章节掌握</span>
                  <span>{completedCount}/{chapter.sections.length} 节</span>
                </div>
                <div
                  className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted"
                  role="progressbar"
                  aria-label="章节掌握进度"
                  aria-valuemin={0}
                  aria-valuemax={chapter.sections.length}
                  aria-valuenow={completedCount}
                >
                  <div
                    className="h-full rounded-full bg-ok transition-[width] duration-500"
                    style={{ width: `${(completedCount / Math.max(1, chapter.sections.length)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl bg-raised px-4 py-3.5 text-sm leading-relaxed text-ink-2">
            <Lightbulb className="h-4 w-4 text-brand-icon shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-semibold text-brand-fg">核心物理图像　</span>
              <RichChemText text={chapter.coreIdea} />
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Chapter Formula DAG */}
      <ChapterMap chapterId={chapter.id} formulas={chapterFormulas} />

      {/* Sections */}
      <div className="space-y-6">
        {chapter.sections.map((section) => {
          const isDone = progress.completedSectionIds.includes(section.id);

          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-20 rounded-2xl border border-line bg-surface p-5 sm:p-8 space-y-6 shadow-card"
            >
              {/* Section Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                <div>
                  <h2 className="font-display text-xl sm:text-[22px] leading-snug text-ink"><RichChemText text={section.title} /></h2>
                  <p className="mt-1 text-xs sm:text-sm text-ink-4"><RichChemText text={section.subtitle} /></p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onStartSectionPractice(section.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand/40 bg-brand/12 px-3 py-1.5 text-xs font-medium text-brand-fg hover:bg-brand/22 transition-colors cursor-pointer"
                  >
                    <Target className="h-3.5 w-3.5 text-brand-icon" />
                    <span>练本节多角度题</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSectionComplete(section.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isDone
                        ? 'border-ok/50 bg-ok/15 text-ok-fg'
                        : 'border-line-2 bg-muted/70 text-ink-3 hover:border-line-3'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>本节已掌握</span>
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4" />
                        <span>标记已掌握</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Key Points */}
              <div className="rounded-xl border-l-2 border-brand/50 bg-sunken py-4 pl-5 pr-4 space-y-2.5">
                <div className="text-[11px] font-semibold tracking-[0.14em] text-ink-5">核心要点提炼</div>
                <ul className="space-y-2 text-sm text-ink-2">
                  {section.keyPoints.map((kp, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-strong shrink-0" />
                      <RichChemText text={kp} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Original Formula Cards */}
              <div className="grid grid-cols-1 gap-4">
                {section.formulaIds.map((fid) => {
                  const f = FORMULAS_BY_ID[fid];
                  if (!f) return null;
                  const isPulsing = pulsingFormulaId === f.id;
                  const isBookmarked = progress.bookmarkedFormulaIds.includes(f.id);

                  return (
                    <article
                      key={f.id}
                      id={`formula-card-${f.id}`}
                      className={`scroll-mt-24 rounded-xl border bg-sunken p-4 sm:p-5 transition-colors ${
                        isPulsing
                          ? 'formula-target-pulse border-brand'
                          : 'border-line hover:border-line-3'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-brand px-2 py-0.5 font-mono text-xs font-semibold text-on-solid tabular-nums">
                            {f.code}
                          </span>
                          <span className="rounded-md bg-muted px-2 py-0.5 text-xs text-ink-3">
                            {f.tierLabel}
                          </span>
                          <h3 className="font-display text-[17px] text-ink"><RichChemText text={f.name} /></h3>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleBookmarkFormula(f.id)}
                            className={`rounded-md border p-1.5 transition-colors cursor-pointer ${
                              isBookmarked
                                ? 'border-warn/50 bg-warn/15 text-warn-fg'
                                : 'border-line-2 bg-muted/60 text-ink-4 hover:text-ink-2'
                            }`}
                            title={isBookmarked ? '取消收藏' : '收藏公式'}
                            aria-label={isBookmarked ? '取消收藏公式' : '收藏公式'}
                            aria-pressed={isBookmarked}
                          >
                            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-warn-icon' : ''}`} />
                          </button>
                          <button
                            type="button"
                            onClick={() => openFormula(f.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-brand/40 bg-brand/15 px-3 py-1.5 text-xs font-semibold text-brand-fg hover:bg-brand/25 transition-colors cursor-pointer"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>查看完整推导与限定条件</span>
                          </button>
                        </div>
                      </div>

                      <p className="mt-2 text-sm text-ink-3"><RichChemText text={f.summary} /></p>

                      <div className="mt-3 rounded-lg border border-line bg-well px-4 py-3 text-brand-fg">
                        <MathBlock latex={f.latex} displayMode />
                      </div>

                      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px] leading-relaxed">
                        <div className="rounded-lg border border-warn/25 bg-warn/8 p-3">
                          <div className="flex items-center gap-1.5 font-semibold text-warn-fg mb-1">
                            <ShieldAlert className="h-3.5 w-3.5" />
                            <span>核心限定条件</span>
                          </div>
                          <ul className="space-y-1 text-ink-2">
                            {f.conditions.slice(0, 2).map((c, idx) => (
                              <li key={idx}>• <RichChemText text={c} /></li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-lg border border-danger/25 bg-danger/8 p-3">
                          <div className="flex items-center gap-1.5 font-semibold text-danger-fg mb-1">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            <span>失效/单位坑提示</span>
                          </div>
                          <ul className="space-y-1 text-ink-2">
                            {f.invalidWhen.slice(0, 1).map((inv, idx) => (
                              <li key={idx}>• <RichChemText text={inv} /></li>
                            ))}
                            {f.unitTraps.slice(0, 1).map((tr, idx) => (
                              <li key={idx}>• <RichChemText text={tr} /></li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Worked Examples */}
              {section.examples.length > 0 && (
                <div className="space-y-4 pt-2">
                  {section.examples.map((ex) => (
                    <ExampleCard key={ex.id} example={ex} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
