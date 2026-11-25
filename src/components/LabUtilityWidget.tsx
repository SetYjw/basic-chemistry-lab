import React, { useState } from 'react';
import { ArrowRightLeft, Calculator, Database, X } from 'lucide-react';
import { CONSTANTS } from '../data';
import { evaluateMathExpression } from '../utils/mathEval';
import { MathBlock } from './MathBlock';

export const LabUtilityWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'calc' | 'unit' | 'const'>('calc');

  // Calculator state
  const [expr, setExpr] = useState('');
  const [lastAns, setLastAns] = useState<string>('0');
  const [calcError, setCalcError] = useState<string | null>(null);

  // Unit converter state
  const [unitType, setUnitType] = useState<'temp' | 'energy' | 'pressure'>('temp');
  const [unitInput, setUnitInput] = useState('25');

  // Constants search
  const [constQuery, setConstQuery] = useState('');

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
      c.name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      (c.note || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/50 bg-[#111A2E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-sky-200 shadow-xl shadow-slate-950/80 hover:bg-[#17233B] hover:border-sky-400 transition-all cursor-pointer"
        >
          <Calculator className="h-4 w-4 text-sky-400" />
          <span>化学常数 & 计算器</span>
        </button>
      ) : (
        <div className="w-[340px] sm:w-[390px] rounded-2xl border border-slate-700 bg-[#0F172A] shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 bg-[#111A2E] px-4 py-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-300">
              <Calculator className="h-4 w-4" />
              <span>实验室随身工具箱</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="收起工具箱"
              className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-3 border-b border-slate-800 bg-[#0A101D] text-xs">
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

          {/* Body */}
          <div className="p-3.5 max-h-[400px] overflow-y-auto">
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
                      <span className="text-slate-400">{numInput} kPa → p/p^⊖ (100 kPa):</span>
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
                        <div className="font-semibold text-slate-200">{c.name}</div>
                        <div className="text-sky-200 mt-0.5">
                          <MathBlock latex={c.symbolLatex} /> ={' '}
                          <span className="font-semibold tabular-nums">{c.valueText}</span>{' '}
                          <span className="text-slate-400">{c.unit}</span>
                        </div>
                        {c.note && <div className="text-[11px] text-amber-300/90 mt-0.5">{c.note}</div>}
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
      )}
    </div>
  );
};
