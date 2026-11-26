import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRightLeft,
  Calculator,
  Database,
  GripHorizontal,
  RotateCcw,
  X
} from 'lucide-react';
import { CONSTANTS } from '../data';
import { evaluateMathExpression } from '../utils/mathEval';
import { stripLatexForPlainText } from '../utils/chemText';
import { MathBlock } from './MathBlock';
import { RichChemText } from './RichChemText';

const STORAGE_RECT_KEY = 'basic-chem-lab-utility-rect-v1';

interface BoxRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

type ResizeDir = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

const MIN_WIDTH = 320;
const MIN_HEIGHT = 340;
const EDGE_PAD = 8;

function getDefaultRect(): BoxRect {
  if (typeof window === 'undefined') {
    return { x: 24, y: 24, width: 390, height: 470 };
  }
  const maxW = Math.max(MIN_WIDTH, window.innerWidth - EDGE_PAD * 2);
  const maxH = Math.max(MIN_HEIGHT, window.innerHeight - EDGE_PAD * 2);
  const width = Math.min(396, maxW);
  const height = Math.min(480, maxH);
  return {
    x: Math.max(EDGE_PAD, window.innerWidth - width - 20),
    y: Math.max(EDGE_PAD, window.innerHeight - height - 20),
    width,
    height
  };
}

function clampRect(rect: BoxRect): BoxRect {
  if (typeof window === 'undefined') return rect;
  const maxW = Math.max(MIN_WIDTH, Math.min(720, window.innerWidth - EDGE_PAD * 2));
  const maxH = Math.max(MIN_HEIGHT, window.innerHeight - EDGE_PAD * 2);
  const width = Math.min(Math.max(MIN_WIDTH, rect.width), maxW);
  const height = Math.min(Math.max(MIN_HEIGHT, rect.height), maxH);
  const x = Math.min(Math.max(EDGE_PAD, rect.x), Math.max(EDGE_PAD, window.innerWidth - width - EDGE_PAD));
  const y = Math.min(Math.max(EDGE_PAD, rect.y), Math.max(EDGE_PAD, window.innerHeight - height - EDGE_PAD));
  return { x, y, width, height };
}

function loadInitialRect(): BoxRect {
  try {
    const raw = localStorage.getItem(STORAGE_RECT_KEY);
    if (!raw) return getDefaultRect();
    const parsed = JSON.parse(raw) as Partial<BoxRect>;
    if (
      typeof parsed.x === 'number' &&
      typeof parsed.y === 'number' &&
      typeof parsed.width === 'number' &&
      typeof parsed.height === 'number'
    ) {
      return clampRect(parsed as BoxRect);
    }
  } catch {
    // ignore
  }
  return getDefaultRect();
}

export const LabUtilityWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'calc' | 'unit' | 'const'>('calc');
  const [rect, setRect] = useState<BoxRect>(loadInitialRect);

  // Calculator state
  const [expr, setExpr] = useState('');
  const [lastAns, setLastAns] = useState<string>('0');
  const [calcError, setCalcError] = useState<string | null>(null);

  // Unit converter state
  const [unitType, setUnitType] = useState<'temp' | 'energy' | 'pressure'>('temp');
  const [unitInput, setUnitInput] = useState('25');

  // Constants search
  const [constQuery, setConstQuery] = useState('');

  // Interaction state for drag/resize
  const interactionRef = useRef<{
    type: 'move' | 'resize';
    dir?: ResizeDir;
    startX: number;
    startY: number;
    startRect: BoxRect;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RECT_KEY, JSON.stringify(rect));
    } catch {
      // ignore
    }
  }, [rect]);

  useEffect(() => {
    const onResize = () => {
      setRect((prev) => clampRect(prev));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const active = interactionRef.current;
      if (!active) return;

      const dx = e.clientX - active.startX;
      const dy = e.clientY - active.startY;
      const s = active.startRect;

      if (active.type === 'move') {
        setRect(
          clampRect({
            ...s,
            x: s.x + dx,
            y: s.y + dy
          })
        );
        return;
      }

      const dir = active.dir!;
      const maxW = Math.max(MIN_WIDTH, Math.min(720, window.innerWidth - EDGE_PAD * 2));
      const maxH = Math.max(MIN_HEIGHT, window.innerHeight - EDGE_PAD * 2);

      let nextX = s.x;
      let nextY = s.y;
      let nextW = s.width;
      let nextH = s.height;

      if (dir.includes('e')) {
        nextW = Math.min(Math.max(MIN_WIDTH, s.width + dx), Math.min(maxW, window.innerWidth - s.x - EDGE_PAD));
      }
      if (dir.includes('s')) {
        nextH = Math.min(Math.max(MIN_HEIGHT, s.height + dy), Math.min(maxH, window.innerHeight - s.y - EDGE_PAD));
      }
      if (dir.includes('w')) {
        const rightEdge = s.x + s.width;
        const rawW = Math.min(Math.max(MIN_WIDTH, s.width - dx), Math.min(maxW, rightEdge - EDGE_PAD));
        nextW = rawW;
        nextX = rightEdge - rawW;
      }
      if (dir.includes('n')) {
        const bottomEdge = s.y + s.height;
        const rawH = Math.min(Math.max(MIN_HEIGHT, s.height - dy), Math.min(maxH, bottomEdge - EDGE_PAD));
        nextH = rawH;
        nextY = bottomEdge - rawH;
      }

      setRect({ x: nextX, y: nextY, width: nextW, height: nextH });
    };

    const onPointerUp = () => {
      interactionRef.current = null;
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  const startMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest('button')) return;
      e.preventDefault();
      interactionRef.current = {
        type: 'move',
        startX: e.clientX,
        startY: e.clientY,
        startRect: rect
      };
    },
    [rect]
  );

  const startResize = useCallback(
    (dir: ResizeDir) => (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      interactionRef.current = {
        type: 'resize',
        dir,
        startX: e.clientX,
        startY: e.clientY,
        startRect: rect
      };
    },
    [rect]
  );

  const appendToken = (tok: string) => {
    setCalcError(null);
    setExpr((prev) => prev + tok);
  };

  const handleEval = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const res = evaluateMathExpression(expr);
    if (!res.ok) {
      setCalcError(res.error);
      return;
    }
    setCalcError(null);
    const formatted =
      Math.abs(res.value) > 0 && (Math.abs(res.value) < 1e-3 || Math.abs(res.value) >= 1e6)
        ? res.value.toExponential(4)
        : Number(res.value.toPrecision(6)).toString();
    setLastAns(formatted);
  };

  const numInput = Number(unitInput);
  const validNum = Number.isFinite(numInput) && unitInput.trim() !== '';

  const filteredConstants = CONSTANTS.filter((c) => {
    const q = constQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      stripLatexForPlainText(c.name).toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      stripLatexForPlainText(c.note || '').toLowerCase().includes(q)
    );
  });

  if (!open) {
    return (
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => {
            setRect((prev) => clampRect(prev));
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/50 bg-[#111A2E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-sky-200 shadow-xl shadow-slate-950/80 hover:bg-[#17233B] hover:border-sky-400 transition-all cursor-pointer"
        >
          <Calculator className="h-4 w-4 text-sky-400" />
          <span>化学常数 & 计算器</span>
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        left: `${rect.x}px`,
        top: `${rect.y}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`
      }}
      className="fixed z-40 flex flex-col rounded-2xl border border-slate-700 bg-[#0F172A] shadow-2xl overflow-hidden"
    >
      {/* Edge & Corner Resize Handles */}
      <div onPointerDown={startResize('n')} className="absolute top-0 left-2 right-2 h-1.5 cursor-ns-resize z-20" />
      <div onPointerDown={startResize('s')} className="absolute bottom-0 left-2 right-3 h-1.5 cursor-ns-resize z-20" />
      <div onPointerDown={startResize('w')} className="absolute top-2 bottom-2 left-0 w-1.5 cursor-ew-resize z-20" />
      <div onPointerDown={startResize('e')} className="absolute top-2 bottom-3 right-0 w-1.5 cursor-ew-resize z-20" />
      <div onPointerDown={startResize('nw')} className="absolute top-0 left-0 h-3 w-3 cursor-nwse-resize z-30" />
      <div onPointerDown={startResize('ne')} className="absolute top-0 right-0 h-3 w-3 cursor-nesw-resize z-30" />
      <div onPointerDown={startResize('sw')} className="absolute bottom-0 left-0 h-3 w-3 cursor-nesw-resize z-30" />
      <div
        onPointerDown={startResize('se')}
        title="拖动调整大小"
        className="absolute bottom-0 right-0 h-4 w-4 cursor-nwse-resize z-30 flex items-end justify-end p-0.5 text-slate-500 hover:text-sky-400"
      >
        <svg viewBox="0 0 12 12" className="h-3 w-3">
          <path d="M11 3L3 11M11 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Draggable Header */}
      <div
        onPointerDown={startMove}
        title="按住拖动工具箱位置"
        className="flex items-center justify-between border-b border-slate-800 bg-[#111A2E] px-4 py-2.5 cursor-grab active:cursor-grabbing select-none shrink-0"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
          <GripHorizontal className="h-4 w-4 text-slate-500" />
          <Calculator className="h-4 w-4" />
          <span>实验室随身工具箱</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setRect(getDefaultRect())}
            title="重置位置与大小"
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-sky-300 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="收起工具箱"
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 border-b border-slate-800 bg-[#0A101D] text-xs shrink-0">
        <button
          type="button"
          onClick={() => setTab('calc')}
          className={`py-2 flex items-center justify-center gap-1 cursor-pointer ${
            tab === 'calc'
              ? 'border-b-2 border-sky-400 text-sky-300 font-semibold bg-[#111A2E]/60'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calculator className="h-3.5 w-3.5" />
          <span>科学计算</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('unit')}
          className={`py-2 flex items-center justify-center gap-1 cursor-pointer ${
            tab === 'unit'
              ? 'border-b-2 border-sky-400 text-sky-300 font-semibold bg-[#111A2E]/60'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ArrowRightLeft className="h-3.5 w-3.5" />
          <span>单位换算</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('const')}
          className={`py-2 flex items-center justify-center gap-1 cursor-pointer ${
            tab === 'const'
              ? 'border-b-2 border-sky-400 text-sky-300 font-semibold bg-[#111A2E]/60'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Database className="h-3.5 w-3.5" />
          <span>常数速查</span>
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="p-3.5 flex-1 min-h-0 overflow-y-auto">
        {tab === 'calc' && (
          <div className="space-y-3">
            <form onSubmit={handleEval} className="space-y-2">
              <input
                type="text"
                value={expr}
                onChange={(e) => setExpr(e.target.value)}
                placeholder="如: -lg(2.74e-2) 或 8.314*298.15*ln(0.01)"
                className="w-full rounded-lg border border-slate-700 bg-[#0A101D] px-3 py-2 text-sm text-slate-100 tabular-nums focus:border-sky-400 focus:outline-none"
              />
              <div className="flex items-center justify-between rounded-lg bg-[#111A2E] border border-slate-800 px-3 py-2">
                <span className="text-xs text-slate-400">结果 Ans:</span>
                <span className="text-base font-bold text-sky-300 tabular-nums">{lastAns}</span>
              </div>
              {calcError && <div className="text-xs text-rose-300">{calcError}</div>}
            </form>

            {/* Quick Chemistry Constants */}
            <div className="space-y-1">
              <div className="text-[11px] text-slate-400">一键插入化学常数 / 函数:</div>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {[
                  { label: 'R=8.314', val: '8.314' },
                  { label: 'F=96485', val: '96485' },
                  { label: '0.0592', val: '0.0592' },
                  { label: '298.15', val: '298.15' },
                  { label: 'Kw', val: '1e-14' },
                  { label: 'Ans', val: lastAns }
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => appendToken(item.val)}
                    className="rounded border border-sky-500/30 bg-sky-500/10 px-2 py-1 text-sky-200 hover:bg-sky-500/20 cursor-pointer tabular-nums"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-4 gap-1.5 text-xs tabular-nums">
              {[
                'ln(', 'lg(', 'sqrt(', 'exp(',
                '10^(', '(', ')', '^',
                '7', '8', '9', '/',
                '4', '5', '6', '*',
                '1', '2', '3', '-',
                '0', '.', 'e-', '+'
              ].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => appendToken(key)}
                  className="rounded-lg border border-slate-800 bg-[#111A2E] py-2 text-slate-200 hover:border-sky-400/50 hover:text-white cursor-pointer"
                >
                  {key}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setExpr('');
                  setCalcError(null);
                }}
                className="col-span-2 rounded-lg border border-rose-500/30 bg-rose-500/10 py-2 text-rose-200 hover:bg-rose-500/20 cursor-pointer"
              >
                清空 (AC)
              </button>
              <button
                type="button"
                onClick={() => handleEval()}
                className="col-span-2 rounded-lg bg-sky-500 py-2 font-bold text-slate-950 hover:bg-sky-400 cursor-pointer"
              >
                计算 (=)
              </button>
            </div>
          </div>
        )}

        {tab === 'unit' && (
          <div className="space-y-3 text-xs">
            <div className="flex gap-1.5">
              {[
                { id: 'temp', label: '温度 °C ↔ K' },
                { id: 'energy', label: '能量 J ↔ kJ' },
                { id: 'pressure', label: '压强 kPa / atm' }
              ].map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUnitType(u.id as 'temp' | 'energy' | 'pressure')}
                  className={`flex-1 rounded-lg border py-1.5 cursor-pointer ${
                    unitType === u.id
                      ? 'border-sky-400 bg-sky-500/15 text-sky-200 font-semibold'
                      : 'border-slate-800 bg-[#111A2E] text-slate-400'
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>

            <input
              type="number"
              step="any"
              value={unitInput}
              onChange={(e) => setUnitInput(e.target.value)}
              placeholder="输入数值..."
              className="w-full rounded-lg border border-slate-700 bg-[#0A101D] px-3 py-2 text-sm text-slate-100 tabular-nums focus:border-sky-400 focus:outline-none"
            />

            {validNum && unitType === 'temp' && (
              <div className="space-y-2 rounded-xl border border-slate-800 bg-[#111A2E] p-3 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-slate-400">{numInput} °C → 热力学温度:</span>
                  <span className="font-semibold text-sky-300">
                    {(numInput + 273.15).toFixed(2)} K
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{numInput} K → 摄氏温度:</span>
                  <span className="font-semibold text-emerald-300">
                    {(numInput - 273.15).toFixed(2)} °C
                  </span>
                </div>
              </div>
            )}

            {validNum && unitType === 'energy' && (
              <div className="space-y-2 rounded-xl border border-slate-800 bg-[#111A2E] p-3 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-slate-400">{numInput} kJ → 焦耳:</span>
                  <span className="font-semibold text-sky-300">{numInput * 1000} J</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{numInput} J → 千焦:</span>
                  <span className="font-semibold text-emerald-300">{numInput / 1000} kJ</span>
                </div>
              </div>
            )}

            {validNum && unitType === 'pressure' && (
              <div className="space-y-2 rounded-xl border border-slate-800 bg-[#111A2E] p-3 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-slate-400">{numInput} atm → kPa:</span>
                  <span className="font-semibold text-sky-300">
                    {(numInput * 101.325).toFixed(3)} kPa
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{numInput} mmHg → kPa:</span>
                  <span className="font-semibold text-amber-300">
                    {((numInput / 760) * 101.325).toFixed(3)} kPa
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">
                    {numInput} kPa → <MathBlock latex="p/p^\ominus" /> (100 kPa):
                  </span>
                  <span className="font-semibold text-emerald-300">
                    {(numInput / 100).toFixed(4)}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'const' && (
          <div className="space-y-2.5 text-xs">
            <input
              type="text"
              value={constQuery}
              onChange={(e) => setConstQuery(e.target.value)}
              placeholder="搜索常数（如 R、HAc、AgCl、MnO4）..."
              className="w-full rounded-lg border border-slate-700 bg-[#0A101D] px-3 py-1.5 text-slate-100 focus:border-sky-400 focus:outline-none"
            />
            <div className="space-y-1.5">
              {filteredConstants.map((c) => (
                <div
                  key={c.id}
                  className="rounded-lg border border-slate-800 bg-[#111A2E] p-2.5 flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-200"><RichChemText text={c.name} /></div>
                    <div className="text-sky-200 mt-0.5">
                      <MathBlock latex={c.symbolLatex} /> ={' '}
                      <span className="font-semibold tabular-nums">{c.valueText}</span>{' '}
                      <span className="text-slate-400"><RichChemText text={c.unit} /></span>
                    </div>
                    {c.note && (
                      <div className="text-[11px] text-amber-300/90 mt-0.5">
                        <RichChemText text={c.note} />
                      </div>
                    )}
                  </div>
                  {c.numericValue && (
                    <button
                      type="button"
                      onClick={() => {
                        appendToken(c.numericValue!);
                        setTab('calc');
                      }}
                      className="rounded bg-sky-500/15 border border-sky-400/30 px-2 py-1 text-[11px] text-sky-300 hover:bg-sky-500/25 cursor-pointer shrink-0"
                    >
                      代入计算
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
