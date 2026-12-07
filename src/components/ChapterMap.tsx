import React, { useMemo, useState } from 'react';
import { ArrowRight, GitFork, Layers } from 'lucide-react';
import { FORMULAS_BY_ID } from '../data';
import { useFormulaDrawer } from '../context/FormulaDrawerContext';
import type { ChapterId, Formula, FormulaTier } from '../types/chemistry';
import { MathBlock } from './MathBlock';
import { RichChemText } from './RichChemText';

interface ChapterMapProps {
  chapterId: ChapterId;
  formulas: Formula[];
}

const TIERS: { tier: FormulaTier; label: string; colorClass: string }[] = [
  { tier: 1, label: '基本定义', colorClass: 'border-line-3/70 text-ink-3 bg-muted/60' },
  { tier: 2, label: '核心定律', colorClass: 'border-brand/50 text-brand-fg bg-brand/12' },
  { tier: 3, label: '推导变体', colorClass: 'border-iris/50 text-iris-fg bg-iris/12' },
  { tier: 4, label: '近似速算', colorClass: 'border-warn/50 text-warn-fg bg-warn/12' }
];

export const ChapterMap: React.FC<ChapterMapProps> = ({ chapterId, formulas }) => {
  const { openFormula } = useFormulaDrawer();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Build ancestor + descendant highlight set for hovered node
  const relatedIds = useMemo(() => {
    if (!hoveredId) return new Set<string>();
    const set = new Set<string>([hoveredId]);

    const addParents = (fid: string) => {
      const f = FORMULAS_BY_ID[fid];
      if (!f) return;
      for (const pid of f.parentFormulaIds) {
        if (!set.has(pid)) {
          set.add(pid);
          addParents(pid);
        }
      }
    };

    const addChildren = (fid: string) => {
      for (const f of formulas) {
        if (f.parentFormulaIds.includes(fid) && !set.has(f.id)) {
          set.add(f.id);
          addChildren(f.id);
        }
      }
    };

    addParents(hoveredId);
    addChildren(hoveredId);
    return set;
  }, [hoveredId, formulas]);

  // Compute SVG layout positions across 4 tiers
  const layout = useMemo(() => {
    const colWidth = 238;
    const colGap = 42;
    const rowHeight = 120;
    const padX = 18;
    const padY = 44;

    const byTier = new Map<FormulaTier, Formula[]>();
    for (const t of TIERS) byTier.set(t.tier, []);
    for (const f of formulas) {
      byTier.get(f.tier)?.push(f);
    }

    const maxRows = Math.max(1, ...Array.from(byTier.values()).map((arr) => arr.length));
    const width = padX * 2 + TIERS.length * colWidth + (TIERS.length - 1) * colGap;
    const height = padY + maxRows * rowHeight + 24;

    const coords: Record<string, { x: number; y: number; w: number; h: number }> = {};

    TIERS.forEach((tierObj, colIdx) => {
      const items = byTier.get(tierObj.tier) || [];
      const x = padX + colIdx * (colWidth + colGap);
      // Vertically center items within column height
      const totalItemsHeight = items.length * rowHeight;
      const startY = padY + (maxRows * rowHeight - totalItemsHeight) / 2;

      items.forEach((f, rowIdx) => {
        coords[f.id] = {
          x,
          y: startY + rowIdx * rowHeight,
          w: colWidth,
          h: 100
        };
      });
    });

    const edges: { from: string; to: string; key: string }[] = [];
    for (const f of formulas) {
      for (const pid of f.parentFormulaIds) {
        if (coords[pid] && coords[f.id]) {
          edges.push({ from: pid, to: f.id, key: `${pid}->${f.id}` });
        }
      }
    }

    return { width, height, coords, edges, padX, colWidth, colGap };
  }, [formulas]);

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <GitFork className="h-4 w-4 text-brand-icon" />
          <h3 className="text-sm sm:text-base font-semibold text-ink">
            本章公式演化脉络图
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs text-ink-4">
          <Layers className="h-3.5 w-3.5 text-ink0" />
          <span>悬停节点高亮上下游推导链 · 点击任意节点打开详情抽屉</span>
        </div>
      </div>

      {/* Desktop / Tablet Interactive SVG+HTML DAG */}
      <div className="hidden md:block overflow-x-auto pb-2">
        <div
          className="relative mx-auto"
          style={{ width: `${layout.width}px`, height: `${layout.height}px` }}
        >
          {/* Tier Column Headers */}
          {TIERS.map((t, idx) => (
            <div
              key={t.tier}
              style={{
                left: `${layout.padX + idx * (layout.colWidth + layout.colGap)}px`,
                width: `${layout.colWidth}px`
              }}
              className="absolute top-0 flex items-center justify-between px-2 py-1 text-xs font-medium text-ink-4 border-b border-line/80"
            >
              <span>{t.label}</span>
              <span className="text-[11px] text-ink0">Tier {t.tier}</span>
            </div>
          ))}

          {/* SVG Connectors */}
          <svg
            width={layout.width}
            height={layout.height}
            className="pointer-events-none absolute inset-0"
          >
            <defs>
              <marker
                id={`arrow-dim-${chapterId}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" style={{ fill: 'var(--line-3)' }} />
              </marker>
              <marker
                id={`arrow-active-${chapterId}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" style={{ fill: 'var(--brand)' }} />
              </marker>
            </defs>

            {layout.edges.map(({ from, to, key }) => {
              const a = layout.coords[from];
              const b = layout.coords[to];
              if (!a || !b) return null;

              const x1 = a.x + a.w;
              const y1 = a.y + a.h / 2;
              const x2 = b.x;
              const y2 = b.y + b.h / 2;
              const dx = Math.max(24, (x2 - x1) * 0.5);
              const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

              const isActive = hoveredId !== null && relatedIds.has(from) && relatedIds.has(to);
              const isDimmed = hoveredId !== null && !isActive;

              return (
                <path
                  key={key}
                  d={d}
                  fill="none"
                  style={{ stroke: isActive ? 'var(--brand)' : 'var(--line-3)' }}
                  strokeWidth={isActive ? 2.2 : 1.4}
                  strokeOpacity={isDimmed ? 0.2 : isActive ? 0.95 : 0.6}
                  markerEnd={`url(#${isActive ? `arrow-active-${chapterId}` : `arrow-dim-${chapterId}`})`}
                />
              );
            })}
          </svg>

          {/* Formula Nodes */}
          {formulas.map((f) => {
            const box = layout.coords[f.id];
            if (!box) return null;
            const tierMeta = TIERS.find((t) => t.tier === f.tier)!;
            const isHighlighted = hoveredId === null || relatedIds.has(f.id);
            const isHovered = hoveredId === f.id;
            const crossParents = f.parentFormulaIds
              .map((pid) => FORMULAS_BY_ID[pid])
              .filter((pf) => pf && pf.chapterId !== chapterId);

            return (
              <button
                key={f.id}
                type="button"
                onClick={() => openFormula(f.id)}
                onMouseEnter={() => setHoveredId(f.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  left: `${box.x}px`,
                  top: `${box.y}px`,
                  width: `${box.w}px`,
                  height: `${box.h}px`
                }}
                className={`absolute flex flex-col justify-between rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                  isHovered
                    ? 'border-brand bg-raised shadow-pop scale-[1.02] z-10'
                    : isHighlighted
                    ? 'border-line-2/90 bg-sunken hover:border-brand/70'
                    : 'border-line/60 bg-sunken/50 opacity-35'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium border ${tierMeta.colorClass}`}>
                    {f.code}
                  </span>
                  {crossParents.length > 0 && (
                    <span className="rounded bg-warn/15 border border-warn/30 px-1.5 py-0.5 text-[10px] text-warn-fg">
                      跨章衍生
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-ink truncate">
                  <RichChemText text={f.shortName} disableLinks />
                </div>
                <div className="text-[11px] text-brand-fg/95 overflow-x-hidden whitespace-nowrap">
                  <MathBlock latex={f.mapLatex || f.latex} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Tier List */}
      <div className="md:hidden space-y-3">
        {TIERS.map((t) => {
          const items = formulas.filter((f) => f.tier === t.tier);
          if (items.length === 0) return null;
          return (
            <div key={t.tier} className="space-y-1.5">
              <div className="text-xs font-medium text-ink-4 flex items-center gap-1.5">
                <span className={`rounded px-1.5 py-0.5 border text-[10px] ${t.colorClass}`}>
                  {t.label}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {items.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => openFormula(f.id)}
                    className="flex items-center justify-between rounded-xl border border-line bg-sunken px-3 py-2.5 text-left hover:border-brand/60 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-ink">
                        {f.code} <RichChemText text={f.shortName} disableLinks />
                      </div>
                      <div className="text-[11px] text-brand-fg/90 mt-1 overflow-x-auto">
                        <MathBlock latex={f.mapLatex || f.latex} />
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-brand-icon shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
