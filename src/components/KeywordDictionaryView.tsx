import React, { useMemo, useState } from 'react';
import { AlertTriangle, BookMarked, Search, Sparkles } from 'lucide-react';
import { CHAPTERS, CHAPTERS_BY_ID, KEYWORDS } from '../data';
import type { ChapterId } from '../types/chemistry';
import { stripLatexForPlainText } from '../utils/chemText';
import { FormulaLinkPill, RichChemText } from './RichChemText';

export const KeywordDictionaryView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KEYWORDS.filter((kw) => {
      if (chapterFilter !== 'all' && kw.chapterId !== chapterFilter) return false;
      if (!q) return true;
      return (
        stripLatexForPlainText(kw.phrase).toLowerCase().includes(q) ||
        kw.aliases.some((a) => stripLatexForPlainText(a).toLowerCase().includes(q)) ||
        stripLatexForPlainText(kw.mathTranslation).toLowerCase().includes(q) ||
        stripLatexForPlainText(kw.trapWarning).toLowerCase().includes(q)
      );
    });
  }, [query, chapterFilter]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-800 bg-[#111A2E] p-4 sm:p-5 space-y-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-50 flex items-center gap-2">
            <BookMarked className="h-6 w-6 text-amber-400" />
            <span>审题关键词词典（题干话术 → 数学条件）</span>
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            把考试最常读不懂或读漏的汉语表述，直接翻译成物理量等式、隐含前提与关联公式。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索题干话术，如：弹式量热计、等体积、半中和、等渗、稀释..."
              className="w-full rounded-xl border border-slate-700 bg-[#0A101D] pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <select
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value as ChapterId | 'all')}
            className="rounded-xl border border-slate-700 bg-[#0A101D] px-3 py-2 text-sm text-slate-200 focus:border-sky-400 focus:outline-none"
          >
            <option value="all">全部章节（{KEYWORDS.length} 条）</option>
            {CHAPTERS.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.shortTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((kw) => {
          const ch = CHAPTERS_BY_ID[kw.chapterId];
          return (
            <article
              key={kw.id}
              className="rounded-2xl border border-slate-800 bg-[#111A2E] p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-amber-200">
                      “<RichChemText text={kw.phrase} />”
                    </h2>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {kw.aliases.map((a, idx) => (
                        <span
                          key={idx}
                          className="rounded bg-slate-800/90 px-2 py-0.5 text-[11px] text-slate-400"
                        >
                          <RichChemText text={a} />
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="rounded-md bg-sky-500/15 border border-sky-400/25 px-2 py-0.5 text-xs text-sky-300 shrink-0">
                    {ch?.shortTitle}
                  </span>
                </div>

                <div className="rounded-xl border border-sky-500/25 bg-[#0D1526] p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-300 mb-1">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>翻译为数学条件</span>
                  </div>
                  <p className="text-sm font-medium text-slate-100 leading-relaxed">
                    <RichChemText text={kw.mathTranslation} />
                  </p>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    隐含假设：<RichChemText text={kw.hiddenAssumptions} />
                  </p>
                </div>

                <div className="rounded-xl border border-rose-500/25 bg-rose-500/8 p-3 text-xs leading-relaxed text-rose-200 flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <span><RichChemText text={kw.trapWarning} /></span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/80">
                <span className="text-xs text-slate-400">关联公式:</span>
                {kw.relatedFormulaIds.map((fid) => (
                  <FormulaLinkPill key={fid} formulaId={fid} compact />
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-[#111A2E] p-8 text-center text-sm text-slate-400">
          未检索到匹配的关键词话术，试试换一个简短词根（如“等渗”、“恒压”、“稀释”）。
        </div>
      )}
    </div>
  );
};
