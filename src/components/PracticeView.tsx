import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FolderOpen,
  GraduationCap,
  Puzzle,
  Search,
  XCircle
} from 'lucide-react';
import { CHAPTERS, PROBLEMS } from '../data';
import { useProgress } from '../context/ProgressContext';
import type { ChapterId } from '../types/chemistry';
import { stripLatexForPlainText } from '../utils/chemText';
import { ExamProblemPlayer } from './ExamProblemPlayer';
import { GuidedProblemPlayer } from './GuidedProblemPlayer';
import { RichChemText } from './RichChemText';

interface PracticeViewProps {
  initialChapterFilter?: ChapterId | 'all';
  initialSectionId?: string;
  initialProblemId?: string;
  initialMode?: 'guided' | 'exam';
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  initialChapterFilter = 'all',
  initialSectionId,
  initialProblemId,
  initialMode = 'guided'
}) => {
  const { progress } = useProgress();
  const [domainFilter, setDomainFilter] = useState<'all' | 'medical' | 'engineering' | 'general'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unsolved' | 'wrong'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState<'guided' | 'exam'>(initialMode);

  // Determine initial selected problem
  const defaultProblem = useMemo(() => {
    if (initialProblemId) {
      const found = PROBLEMS.find((p) => p.id === initialProblemId);
      if (found) return found;
    }
    if (initialSectionId) {
      const found = PROBLEMS.find((p) => p.sectionId === initialSectionId);
      if (found) return found;
    }
    if (initialChapterFilter !== 'all') {
      const found = PROBLEMS.find((p) => p.chapterId === initialChapterFilter);
      if (found) return found;
    }
    return PROBLEMS[0];
  }, [initialProblemId, initialSectionId, initialChapterFilter]);

  const [selectedId, setSelectedId] = useState<string>(defaultProblem?.id || '');

  // Expand state for chapters and sections
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(() => {
    if (initialChapterFilter !== 'all') {
      return { [initialChapterFilter]: true };
    }
    if (defaultProblem) {
      return { [defaultProblem.chapterId]: true };
    }
    return { ch1: true };
  });

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    if (initialSectionId) {
      map[initialSectionId] = true;
    } else if (initialChapterFilter !== 'all') {
      const ch = CHAPTERS.find((c) => c.id === initialChapterFilter);
      ch?.sections.forEach((s) => {
        map[s.id] = true;
      });
    } else if (defaultProblem) {
      map[defaultProblem.sectionId] = true;
    }
    return map;
  });

  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROBLEMS.filter((p) => {
      if (domainFilter !== 'all' && p.domain !== domainFilter) return false;
      const attempt = progress.attempts[p.id];
      if (statusFilter === 'unsolved' && attempt?.correct) return false;
      if (statusFilter === 'wrong' && !progress.wrongProblemIds.includes(p.id)) return false;
      if (q) {
        const hit =
          stripLatexForPlainText(p.title).toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.angleTag.toLowerCase().includes(q) ||
          stripLatexForPlainText(p.stem).toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [domainFilter, statusFilter, searchQuery, progress.attempts, progress.wrongProblemIds]);

  const activeProblem =
    filteredProblems.find((p) => p.id === selectedId) || filteredProblems[0] || null;

  const isFiltering =
    domainFilter !== 'all' || statusFilter !== 'all' || searchQuery.trim().length > 0;

  const toggleChapter = (cid: string) => {
    setExpandedChapters((prev) => ({ ...prev, [cid]: !prev[cid] }));
  };

  const toggleSection = (sid: string) => {
    setExpandedSections((prev) => ({ ...prev, [sid]: !prev[sid] }));
  };

  const handleExpandAll = () => {
    const allCh: Record<string, boolean> = {};
    const allSec: Record<string, boolean> = {};
    for (const ch of CHAPTERS) {
      allCh[ch.id] = true;
      for (const s of ch.sections) allSec[s.id] = true;
    }
    setExpandedChapters(allCh);
    setExpandedSections(allSec);
  };

  const handleFocusActive = () => {
    if (!activeProblem) return;
    setExpandedChapters({ [activeProblem.chapterId]: true });
    setExpandedSections({ [activeProblem.sectionId]: true });
  };

  const handleSelectProblem = (problemId: string, chapterId: ChapterId, sectionId: string) => {
    setSelectedId(problemId);
    setExpandedChapters((prev) => ({ ...prev, [chapterId]: true }));
    setExpandedSections((prev) => ({ ...prev, [sectionId]: true }));
  };

  const handleNextProblem = () => {
    if (!activeProblem || filteredProblems.length <= 1) return;
    const idx = filteredProblems.findIndex((p) => p.id === activeProblem.id);
    const next = filteredProblems[(idx + 1) % filteredProblems.length];
    if (next) {
      handleSelectProblem(next.id, next.chapterId, next.sectionId);
    }
  };

  const solvedTotal = PROBLEMS.filter((p) => progress.attempts[p.id]?.correct).length;

  return (
    <div className="space-y-5">
      {/* Top Mode & Filters Bar */}
      <div className="rounded-2xl border border-slate-800 bg-[#111A2E] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-50">
              分节题库目录与应试测试中心
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              按教材「章 → 小节」目录编排，每小节配备多角度真题（正向换算 / 逆向反求 / 概念陷阱 / 临床与工程应用），共 {PROBLEMS.length} 题（已掌握 {solvedTotal}/{PROBLEMS.length}）。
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

        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 text-xs">
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜题目标题、考向标签（如 陷阱/等渗）..."
              className="w-full rounded-lg border border-slate-700 bg-[#0A101D] pl-8 pr-2.5 py-1.5 text-slate-200 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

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

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'unsolved' | 'wrong')}
            className="rounded-lg border border-slate-700 bg-[#0A101D] px-2.5 py-1.5 text-slate-200 focus:border-sky-400 focus:outline-none"
          >
            <option value="all">全部题目状态</option>
            <option value="unsolved">仅看未通过</option>
            <option value="wrong">仅看错题</option>
          </select>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleExpandAll}
              className="rounded-lg border border-slate-700 bg-[#0A101D] px-2.5 py-1.5 text-slate-300 hover:border-sky-400/60 hover:text-sky-200 cursor-pointer"
            >
              全部展开
            </button>
            <button
              type="button"
              onClick={handleFocusActive}
              className="rounded-lg border border-slate-700 bg-[#0A101D] px-2.5 py-1.5 text-slate-300 hover:border-sky-400/60 hover:text-sky-200 cursor-pointer"
            >
              仅展当前
            </button>
          </div>
        </div>
      </div>

      {/* Layout: Collapsible Chapter -> Section Directory Tree + Active Player */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Directory Tree Panel */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-800 bg-[#111A2E] p-3 space-y-2 max-h-[680px] overflow-y-auto">
          <div className="flex items-center justify-between px-2 py-1 text-xs text-slate-400 border-b border-slate-800/80">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
              <FolderOpen className="h-3.5 w-3.5 text-sky-400" />
              <span>题库目录树</span>
            </span>
            <span className="tabular-nums">匹配 {filteredProblems.length} 题</span>
          </div>

          {CHAPTERS.map((ch) => {
            const chProblems = filteredProblems.filter((p) => p.chapterId === ch.id);
            if (chProblems.length === 0) return null;

            const chDone = chProblems.filter((p) => progress.attempts[p.id]?.correct).length;
            const isChOpen = isFiltering || Boolean(expandedChapters[ch.id]);

            return (
              <div key={ch.id} className="rounded-xl border border-slate-800/90 bg-[#0D1526] overflow-hidden">
                {/* Chapter Node */}
                <button
                  type="button"
                  onClick={() => toggleChapter(ch.id)}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-slate-800/50 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1.5 min-w-0">
                    {isChOpen ? (
                      <ChevronDown className="h-4 w-4 text-sky-400 shrink-0" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-slate-500 shrink-0" />
                    )}
                    <span className="text-xs font-bold text-slate-100 truncate">
                      {ch.title}
                    </span>
                  </span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300 tabular-nums shrink-0">
                    {chDone}/{chProblems.length}
                  </span>
                </button>

                {/* Sections inside Chapter */}
                {isChOpen && (
                  <div className="border-t border-slate-800/80 px-2 py-1.5 space-y-1.5">
                    {ch.sections.map((sec) => {
                      const secProblems = chProblems.filter((p) => p.sectionId === sec.id);
                      if (secProblems.length === 0) return null;
                      const secDone = secProblems.filter((p) => progress.attempts[p.id]?.correct).length;
                      const isSecOpen = isFiltering || Boolean(expandedSections[sec.id]);

                      return (
                        <div key={sec.id} className="rounded-lg bg-[#0A101D]/70 border border-slate-800/60">
                          <button
                            type="button"
                            onClick={() => toggleSection(sec.id)}
                            className="w-full flex items-center justify-between gap-2 px-2.5 py-2 text-left hover:bg-slate-800/40 cursor-pointer"
                          >
                            <span className="flex items-center gap-1.5 min-w-0">
                              {isSecOpen ? (
                                <ChevronDown className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                              ) : (
                                <ChevronRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                              )}
                              <span className="text-[11px] font-semibold text-slate-200 truncate">
                                <RichChemText text={sec.title} disableLinks />
                              </span>
                            </span>
                            <span className="text-[10px] text-slate-400 tabular-nums shrink-0">
                              {secDone}/{secProblems.length}
                            </span>
                          </button>

                          {/* Problem Leaves */}
                          {isSecOpen && (
                            <div className="border-t border-slate-800/60 p-1.5 space-y-1">
                              {secProblems.map((p) => {
                                const isSelected = activeProblem?.id === p.id;
                                const attempt = progress.attempts[p.id];

                                return (
                                  <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => handleSelectProblem(p.id, ch.id, sec.id)}
                                    className={`w-full rounded-lg border px-2.5 py-2 text-left transition-all cursor-pointer ${
                                      isSelected
                                        ? 'border-sky-400 bg-[#17233B] shadow-sm shadow-sky-500/10'
                                        : 'border-transparent hover:border-slate-700 hover:bg-slate-900/60'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-1.5">
                                      <div className="flex items-center gap-1.5 min-w-0">
                                        <span className="rounded bg-sky-500/15 border border-sky-400/30 px-1.5 py-0.5 text-[10px] font-medium text-sky-300 shrink-0">
                                          {p.angleTag}
                                        </span>
                                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400 shrink-0">
                                          {p.difficulty}
                                        </span>
                                      </div>
                                      {attempt && (
                                        attempt.correct ? (
                                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                                        ) : (
                                          <XCircle className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                                        )
                                      )}
                                    </div>
                                    <div className="mt-1 text-xs font-medium text-slate-100 line-clamp-2 leading-snug">
                                      <RichChemText text={p.title} disableLinks />
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {filteredProblems.length === 0 && (
            <div className="p-6 text-center text-xs text-slate-400">
              当前筛选条件下暂无匹配题目，请清空搜索或切换状态筛选。
            </div>
          )}
        </aside>

        {/* Active Problem Player */}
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
          ) : (
            <div className="rounded-2xl border border-slate-800 bg-[#111A2E] p-8 text-center text-sm text-slate-400">
              请在左侧目录树中选择一道题目开始练习。
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
