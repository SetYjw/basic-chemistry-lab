import React, { useRef, useState } from 'react';
import {
  AlertOctagon,
  Bookmark,
  CheckCircle2,
  Download,
  Play,
  RotateCcw,
  Trash2,
  Upload
} from 'lucide-react';
import { CHAPTERS, CHAPTERS_BY_ID, FORMULAS_BY_ID, PROBLEMS } from '../data';
import { useFormulaDrawer } from '../context/FormulaDrawerContext';
import { useProgress } from '../context/ProgressContext';
import { RichChemText } from './RichChemText';

interface MistakesViewProps {
  onRetryProblem: (problemId: string, mode: 'guided' | 'exam') => void;
}

export const MistakesView: React.FC<MistakesViewProps> = ({ onRetryProblem }) => {
  const { openFormula } = useFormulaDrawer();
  const {
    progress,
    removeWrongProblem,
    clearProgress,
    exportProgressJson,
    importProgressJson
  } = useProgress();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const wrongProblems = progress.wrongProblemIds
    .map((pid) => PROBLEMS.find((p) => p.id === pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const weakFormulas = Object.entries(progress.formulaMistakeCounts)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([fid, count]) => ({ formula: FORMULAS_BY_ID[fid], count }))
    .filter((item) => Boolean(item.formula));

  const bookmarkedFormulas = progress.bookmarkedFormulaIds
    .map((fid) => FORMULAS_BY_ID[fid])
    .filter(Boolean);

  const totalAttempts = Object.keys(progress.attempts).length;
  const correctAttempts = Object.values(progress.attempts).filter((a) => a.correct).length;

  const handleExport = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `basic-chem-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('已导出学习进度与错题记录 JSON');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const res = importProgressJson(text);
      setStatusMsg(res.ok ? '已成功恢复学习进度与错题记录' : `导入失败：${res.error}`);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Summary & Backup Header */}
      <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-[28px] leading-tight text-ink">
              错题本与薄弱公式追踪
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-ink-4">
              所有练习进度、错题与误用公式计数均自动保存在当前浏览器本地存储，可随时导出备份。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-2 bg-muted px-3 py-1.5 text-xs text-ink-2 hover:border-brand cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>导出 JSON</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-2 bg-muted px-3 py-1.5 text-xs text-ink-2 hover:border-brand cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>导入恢复</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-danger/35 bg-danger/10 px-3 py-1.5 text-xs text-danger-fg hover:bg-danger/20 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>清空记录</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    clearProgress();
                    setConfirmReset(false);
                    setStatusMsg('已清空全部本地进度');
                  }}
                  className="rounded-lg bg-danger px-2.5 py-1 text-xs font-semibold text-on-solid cursor-pointer"
                >
                  确认清空
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg bg-muted px-2.5 py-1 text-xs text-ink-3 cursor-pointer"
                >
                  取消
                </button>
              </div>
            )}
          </div>
        </div>

        {statusMsg && (
          <div className="rounded-lg border border-brand/30 bg-brand/10 px-3 py-2 text-xs text-brand-fg">
            {statusMsg}
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="rounded-xl border border-line bg-sunken p-3">
            <div className="text-xs text-ink-4">已挑战题目</div>
            <div className="mt-1 text-xl font-bold text-ink tabular-nums">
              {totalAttempts} / {PROBLEMS.length}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-sunken p-3">
            <div className="text-xs text-ink-4">一次通过 / 已纠正</div>
            <div className="mt-1 text-xl font-bold text-ok-icon tabular-nums">
              {correctAttempts} 题
            </div>
          </div>
          <div className="rounded-xl border border-line bg-sunken p-3">
            <div className="text-xs text-ink-4">待攻克错题</div>
            <div className="mt-1 text-xl font-bold text-danger-icon tabular-nums">
              {wrongProblems.length} 题
            </div>
          </div>
          <div className="rounded-xl border border-line bg-sunken p-3">
            <div className="text-xs text-ink-4">收藏重点公式</div>
            <div className="mt-1 text-xl font-bold text-warn-fg tabular-nums">
              {bookmarkedFormulas.length} 条
            </div>
          </div>
        </div>

        {/* Chapter Progress Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {CHAPTERS.map((ch) => {
            const done = ch.sections.filter((s) =>
              progress.completedSectionIds.includes(s.id)
            ).length;
            const total = ch.sections.length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            return (
              <div key={ch.id} className="rounded-xl border border-line bg-sunken p-3">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-ink-2">{ch.shortTitle}</span>
                  <span className="text-ink-4 tabular-nums">
                    {done}/{total} 节 ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand-strong transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Wrong Problems */}
        <section className="lg:col-span-7 rounded-2xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-display text-base text-ink flex items-center gap-2">
            <AlertOctagon className="h-4 w-4 text-danger-icon" />
            <span>待重做错题本（{wrongProblems.length}）</span>
          </h2>

          {wrongProblems.length === 0 ? (
            <div className="rounded-xl border border-line bg-sunken p-6 text-center text-sm text-ink-4">
              <CheckCircle2 className="h-8 w-8 text-ok-icon/70 mx-auto mb-2" />
              暂无待攻克的错题！去测试中心挑战更多高难度计算题吧。
            </div>
          ) : (
            <div className="space-y-3">
              {wrongProblems.map((p) => {
                const ch = CHAPTERS_BY_ID[p.chapterId];
                return (
                  <div
                    key={p.id}
                    className="rounded-xl border border-danger/25 bg-sunken p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs text-brand-fg font-medium">
                        {ch?.shortTitle} · {p.difficulty}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeWrongProblem(p.id)}
                        className="text-xs text-ink-4 hover:text-ok-fg cursor-pointer"
                      >
                        移出错题本
                      </button>
                    </div>
                    <div className="text-sm font-semibold text-ink">
                      <RichChemText text={p.title} />
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onRetryProblem(p.id, 'guided')}
                        className="inline-flex items-center gap-1 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-on-solid hover:bg-brand-strong cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>用 3 关破题模式重练</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRetryProblem(p.id, 'exam')}
                        className="inline-flex items-center gap-1 rounded-lg border border-line-2 bg-muted px-3 py-1.5 text-xs text-ink-2 hover:border-iris cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>用应试模式重测</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Weak Formulas & Bookmarks */}
        <div className="lg:col-span-5 space-y-5">
          <section className="rounded-2xl border border-line bg-surface p-5 space-y-3">
            <h2 className="font-display text-base text-ink">薄弱公式排行（误用次数）</h2>
            {weakFormulas.length === 0 ? (
              <p className="text-xs sm:text-sm text-ink-4">
                做题时若选错干扰公式或算错对应题目，系统会自动在这里标出你的薄弱公式。
              </p>
            ) : (
              <div className="space-y-2">
                {weakFormulas.map(({ formula, count }) => (
                  <button
                    key={formula.id}
                    type="button"
                    onClick={() => openFormula(formula.id)}
                    className="w-full flex items-center justify-between rounded-xl border border-line bg-sunken px-3.5 py-2.5 text-left hover:border-brand/60 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-ink truncate">
                        {formula.code} <RichChemText text={formula.name} disableLinks />
                      </div>
                      <div className="text-[11px] text-ink-4 truncate mt-0.5">
                        {CHAPTERS_BY_ID[formula.chapterId]?.shortTitle}
                      </div>
                    </div>
                    <span className="ml-2 rounded-md bg-danger/15 border border-danger/30 px-2 py-0.5 text-xs font-semibold text-danger-fg tabular-nums shrink-0">
                      {count} 次
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-line bg-surface p-5 space-y-3">
            <h2 className="font-display text-base text-ink flex items-center gap-1.5">
              <Bookmark className="h-4 w-4 text-warn-fg" />
              <span>收藏夹公式（{bookmarkedFormulas.length}）</span>
            </h2>
            {bookmarkedFormulas.length === 0 ? (
              <p className="text-xs sm:text-sm text-ink-4">
                在公式卡片或右侧抽屉点击“收藏”，考前可在此集中速览。
              </p>
            ) : (
              <div className="space-y-2">
                {bookmarkedFormulas.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => openFormula(f.id)}
                    className="w-full flex items-center justify-between rounded-xl border border-line bg-sunken px-3.5 py-2.5 text-left hover:border-warn/60 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-warn-fg truncate">
                        {f.code} <RichChemText text={f.name} disableLinks />
                      </div>
                      <div className="text-[11px] text-ink-4 truncate mt-0.5">
                        <RichChemText text={f.summary} disableLinks />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
