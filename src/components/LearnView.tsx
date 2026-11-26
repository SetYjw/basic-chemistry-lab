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
    <div className="rounded-xl border border-slate-700/70 bg-[#0D1526] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-4 w-4 text-sky-400 shrink-0" />
          <h4 className="text-sm sm:text-base font-semibold text-slate-100">{example.title}</h4>
        </div>
        <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
          {example.domain === 'medical'
            ? '医学/生命科学应用'
            : example.domain === 'engineering'
            ? '理工通用'
            : '综合经典'}
        </span>
      </div>

      {/* Stem */}
      <div className="rounded-lg border border-slate-800 bg-[#0A101D] p-3.5 text-sm leading-relaxed text-slate-200">
        <RichChemText text={example.stem} />
      </div>

      {/* Interactive Clues Strip */}
      <div>
        <div className="text-xs font-medium text-amber-300 mb-2">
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
                    ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                    : 'border-slate-700/80 bg-[#111A2E] text-slate-300 hover:border-amber-400/50'
                }`}
              >
                <span className="font-semibold text-amber-300 mr-1">线索 {idx + 1}:</span>
                <span className="text-slate-200">“<RichChemText text={clue.phrase} disableLinks />”</span>
                <span className="mx-1.5 text-slate-500">→</span>
                <span className="text-sky-200"><RichChemText text={clue.translation} disableLinks /></span>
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
                  ? 'border-amber-400/80 bg-amber-500/10 shadow-md shadow-amber-500/10'
                  : 'border-slate-800 bg-[#111A2E]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-100">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/20 text-xs text-sky-300 tabular-nums">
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
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                <RichChemText text={step.description} />
              </p>
              {step.calculationLatex && (
                <div className="mt-2 rounded-lg border border-slate-800/80 bg-[#0A101D] px-3 py-2 text-sky-100">
                  <MathBlock latex={step.calculationLatex} displayMode />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-emerald-200">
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
      <header className="rounded-2xl border border-slate-800 bg-[#111A2E] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 font-semibold text-sky-300">
                {chapter.examWeight}
              </span>
              <span className="rounded-md bg-slate-800 px-2.5 py-0.5 text-slate-300 tabular-nums">
                章节掌握：{completedCount}/{chapter.sections.length} 节
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-50 tracking-tight">
              {chapter.title}
            </h1>
            <p className="text-sm text-slate-400"><RichChemText text={chapter.subtitle} /></p>
            <p className="text-sm leading-relaxed text-slate-300 pt-1"><RichChemText text={chapter.overview} /></p>
          </div>

          <button
            type="button"
            onClick={onStartChapterPractice}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer shrink-0"
          >
            <Target className="h-4 w-4" />
            <span>去练本章真题</span>
          </button>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-sky-500/25 bg-sky-500/8 px-4 py-3 text-sm text-sky-100">
          <Lightbulb className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-sky-300">核心物理图像：</span>
            <RichChemText text={chapter.coreIdea} />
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
              className="rounded-2xl border border-slate-800 bg-[#111A2E] p-5 sm:p-6 space-y-5"
            >
              {/* Section Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-100"><RichChemText text={section.title} /></h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400"><RichChemText text={section.subtitle} /></p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onStartSectionPractice(section.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/12 px-3 py-1.5 text-xs font-medium text-sky-200 hover:bg-sky-500/22 transition-colors cursor-pointer"
                  >
                    <Target className="h-3.5 w-3.5 text-sky-400" />
                    <span>练本节多角度题</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSectionComplete(section.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isDone
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                        : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:border-slate-500'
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
              <div className="rounded-xl border border-slate-800 bg-[#0D1526] p-4 space-y-2">
                <div className="text-xs font-semibold text-slate-400">核心要点提炼</div>
                <ul className="space-y-1.5 text-sm text-slate-200">
                  {section.keyPoints.map((kp, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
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
                      className={`rounded-xl border bg-[#0D1526] p-4 sm:p-5 transition-all ${
                        isPulsing
                          ? 'formula-target-pulse border-sky-400'
                          : 'border-slate-700/70 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-sky-500/15 border border-sky-400/30 px-2 py-0.5 text-xs font-semibold text-sky-300">
                            公式 {f.code}
                          </span>
                          <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                            {f.tierLabel}
                          </span>
                          <h3 className="text-base font-bold text-slate-100"><RichChemText text={f.name} /></h3>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleBookmarkFormula(f.id)}
                            className={`rounded-md border p-1.5 transition-colors cursor-pointer ${
                              isBookmarked
                                ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                                : 'border-slate-700 bg-slate-800/60 text-slate-400 hover:text-slate-200'
                            }`}
                            title={isBookmarked ? '取消收藏' : '收藏公式'}
                          >
                            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-amber-300' : ''}`} />
                          </button>
                          <button
                            type="button"
                            onClick={() => openFormula(f.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25 transition-colors cursor-pointer"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>查看完整推导与限定条件</span>
                          </button>
                        </div>
                      </div>

                      <p className="mt-2 text-sm text-slate-300"><RichChemText text={f.summary} /></p>

                      <div className="mt-3 rounded-lg border border-slate-800 bg-[#0A101D] px-4 py-3 text-sky-100">
                        <MathBlock latex={f.latex} displayMode />
                      </div>

                      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="rounded-lg border border-amber-500/25 bg-amber-500/8 p-3">
                          <div className="flex items-center gap-1.5 font-semibold text-amber-300 mb-1">
                            <ShieldAlert className="h-3.5 w-3.5" />
                            <span>核心限定条件</span>
                          </div>
                          <ul className="space-y-1 text-slate-200">
                            {f.conditions.slice(0, 2).map((c, idx) => (
                              <li key={idx}>• <RichChemText text={c} /></li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-lg border border-rose-500/25 bg-rose-500/8 p-3">
                          <div className="flex items-center gap-1.5 font-semibold text-rose-300 mb-1">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            <span>失效/单位坑提示</span>
                          </div>
                          <ul className="space-y-1 text-slate-200">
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
