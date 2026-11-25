import React, { useMemo, useState } from 'react';
import { CheckCircle2, Filter, GraduationCap, Puzzle, XCircle } from 'lucide-react';
import { CHAPTERS, CHAPTERS_BY_ID, PROBLEMS } from '../data';
import { useProgress } from '../context/ProgressContext';
import type { ChapterId } from '../types/chemistry';
import { ExamProblemPlayer } from './ExamProblemPlayer';
import { GuidedProblemPlayer } from './GuidedProblemPlayer';

interface PracticeViewProps {
  initialChapterFilter?: ChapterId | 'all';
  initialProblemId?: string;
  initialMode?: 'guided' | 'exam';
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  initialChapterFilter = 'all',
  initialProblemId,
  initialMode = 'guided'
}) => {
  const { progress } = useProgress();
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>(initialChapterFilter);
  const [domainFilter, setDomainFilter] = useState<'all' | 'medical' | 'engineering' | 'general'>('all');
  const [mode, setMode] = useState<'guided' | 'exam'>(initialMode);
  const [selectedId, setSelectedId] = useState<string>(initialProblemId || PROBLEMS[0]?.id || '');

  const filteredProblems = useMemo(() => {
    return PROBLEMS.filter((p) => {
      if (chapterFilter !== 'all' && p.chapterId !== chapterFilter) return false;
      if (domainFilter !== 'all' && p.domain !== domainFilter) return false;
      return true;
    });
  }, [chapterFilter, domainFilter]);

  const activeProblem =
    filteredProblems.find((p) => p.id === selectedId) || filteredProblems[0] || null;

  const handleNextProblem = () => {
    if (!activeProblem || filteredProblems.length <= 1) return;
    const idx = filteredProblems.findIndex((p) => p.id === activeProblem.id);
    const next = filteredProblems[(idx + 1) % filteredProblems.length];
    if (next) setSelectedId(next.id);
  };

  return (
    <div className="space-y-5">
      {/* Top Mode & Filters Bar */}
      <div className="rounded-2xl border border-slate-800 bg-[#111A2E] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-50">
              破题转化与应试测试中心
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              先用「破题转化训练」练就审题翻译与判别限定条件的肌肉记忆，再切「应试自测模式」模拟考场实战。
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="inline-flex rounded-xl border border-slate-700 bg-[#0A101D] p-1">
            <button
              type="button"
              onClick={() => setMode('guided')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                mode === 'guided'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Puzzle className="h-4 w-4" />
              <span>破题转化训练（3关）</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('exam')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                mode === 'exam'
                  ? 'bg-indigo-500 text-white font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              <span>应试自测模式</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/80 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400 mr-1">
            <Filter className="h-3.5 w-3.5" />
            <span>筛选:</span>
          </div>
          <select
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value as ChapterId | 'all')}
            className="rounded-lg border border-slate-700 bg-[#0A101D] px-2.5 py-1.5 text-slate-200 focus:border-sky-400 focus:outline-none"
          >
            <option value="all">全部 6 章（{PROBLEMS.length} 题）</option>
            {CHAPTERS.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.shortTitle}
              </option>
            ))}
          </select>

          <select
            value={domainFilter}
            onChange={(e) =>
              setDomainFilter(e.target.value as 'all' | 'medical' | 'engineering' | 'general')
            }
            className="rounded-lg border border-slate-700 bg-[#0A101D] px-2.5 py-1.5 text-slate-200 focus:border-sky-400 focus:outline-none"
          >
            <option value="all">全部专业倾向</option>
            <option value="medical">医学 / 生命科学向</option>
            <option value="engineering">工科 / 理工通用向</option>
            <option value="general">综合经典题</option>
          </select>

          <span className="ml-auto text-slate-400 tabular-nums">
            共 {filteredProblems.length} 道题
          </span>
        </div>
      </div>

      {/* Layout: Problem Selector Rail + Active Player */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 space-y-2 max-h-[540px] overflow-y-auto pr-1">
          {filteredProblems.map((p, idx) => {
            const isSelected = activeProblem?.id === p.id;
            const attempt = progress.attempts[p.id];
            const ch = CHAPTERS_BY_ID[p.chapterId];

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`w-full rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-sky-400 bg-[#17233B] shadow-md shadow-sky-500/10'
                    : 'border-slate-800 bg-[#111A2E] hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-sky-300 font-medium">
                    #{idx + 1} · {ch?.shortTitle}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
                      {p.difficulty}
                    </span>
                    {attempt && (
                      attempt.correct ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-rose-400" />
                      )
                    )}
                  </div>
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-100 line-clamp-1">
                  {p.title}
                </div>
              </button>
            );
          })}
          {filteredProblems.length === 0 && (
            <div className="rounded-xl border border-slate-800 bg-[#111A2E] p-6 text-center text-sm text-slate-400">
              当前筛选条件下暂无题目，请切换筛选。
            </div>
          )}
        </div>

        <div className="lg:col-span-8">
          {activeProblem ? (
            mode === 'guided' ? (
              <GuidedProblemPlayer
                problem={activeProblem}
                onNextProblem={handleNextProblem}
              />
            ) : (
              <ExamProblemPlayer
                problem={activeProblem}
                onNextProblem={handleNextProblem}
              />
            )
          ) : null}
        </div>
      </div>
    </div>
  );
};
