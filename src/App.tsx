import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertOctagon,
  Atom,
  BookMarked,
  BookOpen,
  FlaskConical,
  GitBranch,
  Menu,
  Monitor,
  Moon,
  Sun,
  Target,
  X
} from 'lucide-react';
import { CHAPTERS, CHAPTERS_BY_ID, FORMULAS_BY_ID, PROBLEMS } from './data';
import { FormulaDrawerProvider } from './context/FormulaDrawerContext';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { useTheme, type ThemePref } from './context/useTheme';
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
  const { pref: themePref, setPref: setThemePref } = useTheme();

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

  const themeOptions: { id: ThemePref; label: string; icon: React.ReactNode }[] = [
    { id: 'light', label: '浅色', icon: <Sun className="h-3.5 w-3.5" aria-hidden="true" /> },
    { id: 'dark', label: '深色', icon: <Moon className="h-3.5 w-3.5" aria-hidden="true" /> },
    { id: 'system', label: '系统', icon: <Monitor className="h-3.5 w-3.5" aria-hidden="true" /> }
  ];

  const SidebarBody = (
    <div className="flex h-full flex-col justify-between gap-6 p-4">
      <div className="space-y-7">
        {/* Brand */}
        <div className="flex items-center justify-between gap-2 px-1 pt-1">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-on-solid shadow-card">
              <Atom className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-[15px] text-ink leading-tight">基础化学实验室</div>
              <div className="mt-0.5 text-[11px] text-ink-4">中南大学出版社 · 应试版</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="关闭导航菜单"
            className="lg:hidden rounded-lg p-2 text-ink-4 hover:bg-muted hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="space-y-0.5" aria-label="功能模块">
          <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-5">
            功能模块
          </div>
          {navItems.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  setView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`group relative w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-raised text-brand-fg font-semibold'
                    : 'text-ink-3 hover:bg-muted hover:text-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-full transition-colors ${
                    active ? 'bg-brand' : 'bg-transparent'
                  }`}
                />
                <span className="flex items-center gap-2.5">
                  <span className={active ? 'text-brand-icon' : 'text-ink-5 group-hover:text-ink-3'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="min-w-6 rounded-full bg-danger px-1.5 py-0.5 text-center text-[11px] font-semibold text-on-solid tabular-nums">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Chapter Quick Switcher */}
        <div className="space-y-0.5">
          <div className="px-3 pb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-5">
            <FlaskConical className="h-3 w-3" aria-hidden="true" />
            <span>核心计算章</span>
          </div>
          {CHAPTERS.map((ch) => {
            const isActive = view === 'learn' && activeChapterId === ch.id;
            const done = ch.sections.filter((s) =>
              progress.completedSectionIds.includes(s.id)
            ).length;
            const pct = ch.sections.length ? (done / ch.sections.length) * 100 : 0;
            return (
              <button
                key={ch.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  setActiveChapterId(ch.id);
                  setView('learn');
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                  isActive ? 'bg-surface shadow-card ring-1 ring-line' : 'hover:bg-muted'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-semibold tabular-nums ${
                      isActive ? 'bg-brand text-on-solid' : 'bg-muted text-ink-4'
                    }`}
                  >
                    {String(ch.number).padStart(2, '0')}
                  </span>
                  <span
                    className={`min-w-0 flex-1 truncate text-[13px] ${
                      isActive ? 'font-semibold text-ink' : 'text-ink-3'
                    }`}
                  >
                    {ch.shortTitle}
                  </span>
                  <span className="shrink-0 text-[11px] text-ink-5 tabular-nums">
                    {done}/{ch.sections.length}
                  </span>
                </span>
                <span className="mt-1.5 ml-[34px] block h-[3px] overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <span
                    className="block h-full rounded-full bg-ok transition-[width] duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        {/* Theme switcher */}
        <div
          role="radiogroup"
          aria-label="界面主题"
          className="grid grid-cols-3 gap-1 rounded-lg border border-line bg-sunken p-1"
        >
          {themeOptions.map((opt) => {
            const selected = themePref === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setThemePref(opt.id)}
                className={`inline-flex items-center justify-center gap-1 rounded-md px-1.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  selected ? 'bg-surface text-ink shadow-card ring-1 ring-line' : 'text-ink-4 hover:text-ink'
                }`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Footer Hint */}
        <div className="flex gap-2.5 rounded-lg border border-dashed border-line-2 p-3 text-[11px] leading-relaxed text-ink-4">
          <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-icon" aria-hidden="true" />
          <span>点击任意带书签图标的公式链接，可在右侧抽屉即时查看限定条件与完整推导链，不打断做题思路。</span>
        </div>
      </div>
    </div>
  );

  return (
    <FormulaDrawerProvider onNavigateToFormula={handleNavigateToFormula}>
      <div className="min-h-screen text-ink-2 flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-[272px] shrink-0 border-r border-line bg-sunken/90 backdrop-blur sticky top-0 h-screen overflow-y-auto">
          {SidebarBody}
        </aside>

        {/* Mobile Drawer Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="animate-fade-in fixed inset-0 bg-scrim/50 backdrop-blur-[2px]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-10 w-[288px] max-w-[85vw] bg-sunken border-r border-line h-full overflow-y-auto shadow-pop">
              {SidebarBody}
            </aside>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Mobile Top Bar */}
          <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line bg-surface/90 backdrop-blur px-4 py-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="打开导航菜单"
              className="-ml-2 inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-ink hover:bg-muted cursor-pointer"
            >
              <Menu className="h-5 w-5 text-brand-icon" />
              <span className="font-display">基础化学实验室</span>
            </button>
            <span className="truncate rounded-full bg-raised px-2.5 py-1 text-xs font-medium text-brand-fg">
              {view === 'learn'
                ? activeChapter.shortTitle
                : navItems.find((n) => n.id === view)?.label}
            </span>
          </header>

          <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10 py-6 lg:py-10 pb-24">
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
