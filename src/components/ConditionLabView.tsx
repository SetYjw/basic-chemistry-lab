import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  GitBranch,
  RotateCcw,
  ShieldAlert,
  TableProperties
} from 'lucide-react';
import { COMPARISON_TABLES, DECISION_TREES, FORMULAS_BY_ID } from '../data';
import { useFormulaDrawer } from '../context/FormulaDrawerContext';
import type { DecisionOption } from '../types/chemistry';
import { MathBlock } from './MathBlock';
import { FormulaLinkPill, RichChemText } from './RichChemText';

export const ConditionLabView: React.FC = () => {
  const { openFormula } = useFormulaDrawer();
  const [tab, setTab] = useState<'wizard' | 'tables'>('wizard');
  const [selectedTreeId, setSelectedTreeId] = useState<string>(DECISION_TREES[0].id);

  // History of visited nodeIds & chosen labels
  const [history, setHistory] = useState<{ nodeId: string; chosenLabel?: string }[]>([
    { nodeId: DECISION_TREES[0].rootNodeId }
  ]);
  const [finalResult, setFinalResult] = useState<DecisionOption['result'] | null>(null);

  const activeTree = DECISION_TREES.find((t) => t.id === selectedTreeId) || DECISION_TREES[0];
  const currentStep = history[history.length - 1];
  const currentNode = activeTree.nodes[currentStep?.nodeId || activeTree.rootNodeId];

  const handleSelectTree = (treeId: string) => {
    const nextTree = DECISION_TREES.find((t) => t.id === treeId) || DECISION_TREES[0];
    setSelectedTreeId(treeId);
    setHistory([{ nodeId: nextTree.rootNodeId }]);
    setFinalResult(null);
  };

  const handleChooseOption = (option: DecisionOption) => {
    if (option.result) {
      setHistory((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { ...updated[updated.length - 1], chosenLabel: option.label };
        return updated;
      });
      setFinalResult(option.result);
    } else if (option.nextNodeId) {
      setHistory((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { ...updated[updated.length - 1], chosenLabel: option.label };
        return [...updated, { nodeId: option.nextNodeId! }];
      });
    }
  };

  const handleBack = () => {
    if (finalResult) {
      setFinalResult(null);
      setHistory((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { nodeId: updated[updated.length - 1].nodeId };
        return updated;
      });
      return;
    }
    if (history.length > 1) {
      setHistory((prev) => {
        const sliced = prev.slice(0, -1);
        sliced[sliced.length - 1] = { nodeId: sliced[sliced.length - 1].nodeId };
        return sliced;
      });
    }
  };

  const handleRestart = () => {
    setHistory([{ nodeId: activeTree.rootNodeId }]);
    setFinalResult(null);
  };

  return (
    <div className="space-y-5">
      {/* Header & Tabs */}
      <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-[28px] leading-tight text-ink">公式条件实验室</h1>
          <p className="mt-1 text-xs sm:text-sm text-ink-4">
            彻底攻克“公式长得像但前提完全不同”：用条件决策树定位唯一合法公式，或用对比矩阵横向扫雷。
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-line-2 bg-well p-1">
          <button
            type="button"
            onClick={() => setTab('wizard')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium cursor-pointer ${
              tab === 'wizard'
                ? 'bg-brand text-on-solid font-semibold'
                : 'text-ink-3 hover:text-ink'
            }`}
          >
            <GitBranch className="h-4 w-4" />
            <span>选公式条件决策器</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('tables')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium cursor-pointer ${
              tab === 'tables'
                ? 'bg-warn text-on-solid font-semibold'
                : 'text-ink-3 hover:text-ink'
            }`}
          >
            <TableProperties className="h-4 w-4" />
            <span>易混公式横向对比表</span>
          </button>
        </div>
      </div>

      {tab === 'wizard' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Scenario Selector */}
          <div className="lg:col-span-4 space-y-2.5">
            {DECISION_TREES.map((tree) => {
              const active = tree.id === selectedTreeId;
              return (
                <button
                  key={tree.id}
                  type="button"
                  onClick={() => handleSelectTree(tree.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-brand bg-raised'
                      : 'border-line bg-surface hover:border-line-3'
                  }`}
                >
                  <div className="text-sm font-semibold text-ink"><RichChemText text={tree.title} /></div>
                  <div className="mt-1 text-xs text-ink-4 leading-relaxed"><RichChemText text={tree.subtitle} /></div>
                </button>
              );
            })}
          </div>

          {/* Interactive Decision Wizard */}
          <div className="lg:col-span-8 rounded-2xl border border-line bg-surface p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <div>
                <h2 className="font-display text-base sm:text-lg text-ink"><RichChemText text={activeTree.title} /></h2>
                <p className="text-xs text-ink-4 mt-0.5"><RichChemText text={activeTree.subtitle} /></p>
              </div>
              <div className="flex items-center gap-2">
                {(history.length > 1 || finalResult) && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1 rounded-lg border border-line-2 bg-muted px-2.5 py-1 text-xs text-ink-2 hover:border-brand cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>上一步</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1 rounded-lg border border-line-2 bg-muted px-2.5 py-1 text-xs text-ink-2 hover:border-brand cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>重置</span>
                </button>
              </div>
            </div>

            {/* Condition Trail */}
            {history.some((h) => h.chosenLabel) && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-ink-4">已勾选条件:</span>
                {history
                  .filter((h) => h.chosenLabel)
                  .map((h, i) => (
                    <span
                      key={i}
                      className="rounded-md border border-warn/35 bg-warn/12 px-2 py-0.5 text-warn-fg"
                    >
                      <RichChemText text={h.chosenLabel!} disableLinks />
                    </span>
                  ))}
              </div>
            )}

            {/* Question or Final Recommended Formula */}
            {!finalResult && currentNode ? (
              <div className="space-y-3">
                <div className="rounded-xl border border-brand/25 bg-sunken p-4">
                  <div className="text-sm sm:text-base font-semibold text-brand-fg">
                    <RichChemText text={currentNode.question} />
                  </div>
                  {currentNode.helperText && (
                    <p className="mt-1.5 text-xs text-warn-fg/90">
                      💡 提示：<RichChemText text={currentNode.helperText} />
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {currentNode.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChooseOption(opt)}
                      className="rounded-xl border border-line-2/80 bg-sunken px-4 py-3 text-left hover:border-brand hover:bg-raised transition-all cursor-pointer"
                    >
                      <div className="text-sm font-medium text-ink"><RichChemText text={opt.label} disableLinks /></div>
                      {opt.conditionHint && (
                        <div className="mt-1 text-xs text-ink-4"><RichChemText text={opt.conditionHint} disableLinks /></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ) : finalResult ? (
              (() => {
                const formula = FORMULAS_BY_ID[finalResult.formulaId];
                return (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-ok/40 bg-ok/10 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-ok-fg">
                          <CheckCircle2 className="h-5 w-5" />
                          <span>
                            锁定唯一适用公式：
                            {formula ? (
                              <RichChemText text={`${formula.code} ${formula.name}`} disableLinks />
                            ) : (
                              finalResult.formulaId
                            )}
                          </span>
                        </div>
                        {formula && (
                          <button
                            type="button"
                            onClick={() => openFormula(formula.id)}
                            className="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-on-solid hover:bg-brand-strong cursor-pointer"
                          >
                            打开公式推导与单位详情 →
                          </button>
                        )}
                      </div>

                      {formula && (
                        <div className="rounded-lg bg-well border border-line px-4 py-3 text-brand-fg">
                          <MathBlock latex={formula.latex} displayMode />
                        </div>
                      )}

                      <p className="text-sm text-ink-2 leading-relaxed">
                        <RichChemText text={finalResult.rationale} />
                      </p>
                    </div>

                    {finalResult.excluded.length > 0 && (
                      <div className="rounded-xl border border-danger/30 bg-danger/8 p-4 space-y-2.5">
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-danger-fg">
                          <AlertTriangle className="h-4 w-4" />
                          <span>已为你排除以下易混淆公式：</span>
                        </div>
                        <div className="space-y-2">
                          {finalResult.excluded.map((ex) => (
                            <div
                              key={ex.formulaId}
                              className="flex flex-wrap items-start gap-2 text-xs sm:text-sm text-ink-2"
                            >
                              <FormulaLinkPill formulaId={ex.formulaId} compact />
                              <span className="text-ink-3">— <RichChemText text={ex.reason} /></span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()
            ) : null}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {COMPARISON_TABLES.map((table) => (
            <section
              key={table.id}
              className="rounded-2xl border border-line bg-surface p-4 sm:p-5 space-y-3"
            >
              <div>
                <h2 className="font-display text-base sm:text-lg text-ink"><RichChemText text={table.title} /></h2>
                <p className="text-xs sm:text-sm text-ink-4 mt-0.5"><RichChemText text={table.subtitle} /></p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[760px] text-left text-xs sm:text-sm">
                  <thead className="bg-sunken text-ink-4 border-b border-line">
                    <tr>
                      <th className="px-3.5 py-2.5 font-medium w-48">公式名称</th>
                      <th className="px-3.5 py-2.5 font-medium">数学形式</th>
                      <th className="px-3.5 py-2.5 font-medium text-warn-fg">
                        <span className="inline-flex items-center gap-1">
                          <ShieldAlert className="h-3.5 w-3.5" />
                          <span>严格前提条件</span>
                        </span>
                      </th>
                      <th className="px-3.5 py-2.5 font-medium text-brand-fg">近似规律</th>
                      <th className="px-3.5 py-2.5 font-medium text-danger-fg">高频失分陷阱</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/80 bg-well/60">
                    {table.rows.map((row) => (
                      <tr key={row.formulaId} className="hover:bg-muted/30 align-top">
                        <td className="px-3.5 py-3">
                          <div className="font-semibold text-ink mb-1.5"><RichChemText text={row.name} /></div>
                          <FormulaLinkPill formulaId={row.formulaId} compact />
                        </td>
                        <td className="px-3.5 py-3 text-brand-fg">
                          <MathBlock latex={row.latex} />
                        </td>
                        <td className="px-3.5 py-3 text-warn-fg/90 leading-relaxed">
                          <RichChemText text={row.strictConditions} />
                        </td>
                        <td className="px-3.5 py-3 text-ink-3 leading-relaxed">
                          <RichChemText text={row.approximationRule} />
                        </td>
                        <td className="px-3.5 py-3 text-danger-fg/90 leading-relaxed">
                          <RichChemText text={row.typicalTrap} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
