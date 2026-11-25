import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertOctagon,
  Atom,
  BookMarked,
  BookOpen,
  FlaskConical,
  GitBranch,
  Menu,
  Target,
  X
} from 'lucide-react';
import { CHAPTERS, CHAPTERS_BY_ID, FORMULAS_BY_ID, PROBLEMS } from './data';
import { FormulaDrawerProvider } from './context/FormulaDrawerContext';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { ConditionLabView } from './components/ConditionLabView';
import { FormulaDrawer } from './components/FormulaDrawer';
import { KeywordDictionaryView } from './components/KeywordDictionaryView';
import { LabUtilityWidget } from './components/LabUtilityWidget';
import { LearnView } from './components/LearnView';
import { MistakesView } from './components/MistakesView';
import { PracticeView } from './components/PracticeView';
import type { AppView, ChapterId } from './types/chemistry';

function parseHashRoute(): { view: AppView; chapterId: ChapterId } {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('learn/')) {
    const cid = hash.slice(6) as ChapterId;
    if (CHAPTERS_BY_ID[cid]) {
      return { view: 'learn', chapterId: cid };
    }
  }
  if (hash === 'practice') return { view: 'practice', chapterId: 'ch1' };
  if (hash === 'lab') return { view: 'lab', chapterId: 'ch1' };
  if (hash === 'dictionary') return { view: 'dictionary', chapterId: 'ch1' };
  if (hash === 'mistakes') return { view: 'mistakes', chapterId: 'ch1' };
  return { view: 'learn', chapterId: 'ch1' };
}

const ShellContent: React.FC = () => {
  const initial = parseHashRoute();
  const [view, setView] = useState<AppView>(initial.view);
  const [activeChapterId, setActiveChapterId] = useState<ChapterId>(initial.chapterId);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pulsingFormulaId, setPulsingFormulaId] = useState<string | null>(null);

  // Practice deep-link state
  const [practiceProps, setPracticeProps] = useState<{
    chapterFilter: ChapterId | 'all';
    sectionId?: string;
    problemId?: string;
    mode: 'guided' | 'exam';
    nonce: number;
  }>({ chapterFilter: 'all', mode: 'guided', nonce: 0 });

  const { progress } = useProgress();

  // Sync URL hash without reloading
  useEffect(() => {
    const targetHash = view === 'learn' ? `#learn/${activeChapterId}` : `#${view}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [view, activeChapterId]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setView(next.view);
      setActiveChapterId(next.chapterId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigateToFormula = useCallback((formulaId: string) => {
    const f = FORMULAS_BY_ID[formulaId];
    if (!f) return;
    setView('learn');
    setActiveChapterId(f.chapterId);
    setMobileMenuOpen(false);
    setPulsingFormulaId(formulaId);

    setTimeout(() => {
      const el = document.getElementById(`formula-card-${formulaId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);

    setTimeout(() => {
      setPulsingFormulaId((curr) => (curr === formulaId ? null : curr));
    }, 4000);
  }, []);

  const handleStartChapterPractice = (chapterId: ChapterId) => {
    const firstProb = PROBLEMS.find((p) => p.chapterId === chapterId);
    setPracticeProps((prev) => ({
      chapterFilter: chapterId,
      sectionId: undefined,
      problemId: firstProb?.id,
      mode: 'guided',
      nonce: prev.nonce + 1
    }));
    setView('practice');
  };

  const handleStartSectionPractice = (chapterId: ChapterId, sectionId: string) => {
    const firstProb = PROBLEMS.find((p) => p.sectionId === sectionId);
    setPracticeProps((prev) => ({
      chapterFilter: chapterId,
      sectionId,
      problemId: firstProb?.id,
      mode: 'guided',
      nonce: prev.nonce + 1
    }));
    setView('practice');
  };

  const handleRetryProblem = (problemId: string, mode: 'guided' | 'exam') => {
    const prob = PROBLEMS.find((p) => p.id === problemId);
    setPracticeProps((prev) => ({
      chapterFilter: 'all',
      sectionId: prob?.sectionId,
      problemId,
      mode,
      nonce: prev.nonce + 1
    }));
    setView('practice');
  };

  const activeChapter = CHAPTERS_BY_ID[activeChapterId];
  const wrongCount = progress.wrongProblemIds.length;

  const navItems: {
    id: AppView;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'learn', label: '知识脉络与精讲', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'practice', label: '破题与应试测试', icon: <Target className="h-4 w-4" /> },
    { id: 'lab', label: '公式条件实验室', icon: <GitBranch className="h-4 w-4" /> },
    { id: 'dictionary', label: '审题关键词词典', icon: <BookMarked className="h-4 w-4" /> },
    {
      id: 'mistakes',
      label: '错题本与薄弱公式',
      icon: <AlertOctagon className="h-4 w-4" />,
      badge: wrongCount > 0 ? wrongCount : undefined
    }
  ];

  const SidebarBody = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/40 text-sky-300">
              <Atom className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-100 leading-tight">基础化学实验室</div>
              <div className="text-[11px] text-slate-400">中南大学出版社 · 应试版</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden rounded p-1 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="space-y-1">
          <div className="px-2 pb-1 text-[11px] font-medium text-slate-500">功能模块</div>
          {navItems.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-500/15 text-sky-200 border border-sky-400/35'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className={active ? 'text-sky-400' : 'text-slate-400'}>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-rose-500/20 border border-rose-400/40 px-2 py-0.5 text-[11px] font-semibold text-rose-300 tabular-nums">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Chapter Quick Switcher */}
        <div className="space-y-1.5">
          <div className="px-2 pb-1 text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
            <FlaskConical className="h-3 w-3" />
            <span>核心计算章目录</span>
          </div>
          {CHAPTERS.map((ch) => {
            const isActive = view === 'learn' && activeChapterId === ch.id;
            const done = ch.sections.filter((s) =>
              progress.completedSectionIds.includes(s.id)
            ).length;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setActiveChapterId(ch.id);
                  setView('learn');
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#17233B] text-sky-200 border border-sky-400/35 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                <span className="truncate">
                  {ch.number}. {ch.shortTitle}
                </span>
                <span className="ml-2 text-[11px] text-slate-400 tabular-nums shrink-0">
                  {done}/{ch.sections.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Hint */}
      <div className="rounded-xl border border-slate-800 bg-[#0A101D] p-3 text-[11px] leading-relaxed text-slate-400">
        点击任意蓝底公式链接，均可在右侧抽屉即时查看限定条件与完整推导链，不打断当前做题思路。
      </div>
    </div>
  );

  return (
    <FormulaDrawerProvider onNavigateToFormula={handleNavigateToFormula}>
      <div className="min-h-screen bg-[#0A101D] text-slate-100 flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-[264px] shrink-0 border-r border-slate-800 bg-[#111A2E] sticky top-0 h-screen overflow-y-auto">
          {SidebarBody}
        </aside>

        {/* Mobile Drawer Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/75"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-10 w-[272px] max-w-[85vw] bg-[#111A2E] border-r border-slate-800 h-full overflow-y-auto">
              {SidebarBody}
            </aside>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Mobile Top Bar */}
          <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-slate-800 bg-[#111A2E]/95 backdrop-blur px-4 py-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="打开导航菜单"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-100 cursor-pointer"
            >
              <Menu className="h-5 w-5 text-sky-400" />
              <span>基础化学实验室</span>
            </button>
            <span className="text-xs text-sky-300 font-medium">
              {view === 'learn'
                ? activeChapter.shortTitle
                : navItems.find((n) => n.id === view)?.label}
            </span>
          </header>

          <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-6 pb-24">
            {view === 'learn' && (
              <LearnView
                chapter={activeChapter}
                pulsingFormulaId={pulsingFormulaId}
                onStartChapterPractice={() => handleStartChapterPractice(activeChapter.id)}
                onStartSectionPractice={(secId) =>
                  handleStartSectionPractice(activeChapter.id, secId)
                }
              />
            )}
            {view === 'practice' && (
              <PracticeView
                key={practiceProps.nonce}
                initialChapterFilter={practiceProps.chapterFilter}
                initialSectionId={practiceProps.sectionId}
                initialProblemId={practiceProps.problemId}
                initialMode={practiceProps.mode}
              />
            )}
            {view === 'lab' && <ConditionLabView />}
            {view === 'dictionary' && <KeywordDictionaryView />}
            {view === 'mistakes' && <MistakesView onRetryProblem={handleRetryProblem} />}
          </main>
        </div>

        {/* Global Overlays */}
        <FormulaDrawer />
        <LabUtilityWidget />
      </div>
    </FormulaDrawerProvider>
  );
};

export const App: React.FC = () => {
  return (
    <ProgressProvider>
      <ShellContent />
    </ProgressProvider>
  );
};

export default App;
