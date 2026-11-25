import React from 'react';
import { BookOpen } from 'lucide-react';
import { FORMULAS_BY_ID } from '../data';
import { useFormulaDrawer } from '../context/FormulaDrawerContext';
import { MathBlock } from './MathBlock';

interface FormulaLinkPillProps {
  formulaId: string;
  label?: string;
  compact?: boolean;
  inDrawer?: boolean;
}

export const FormulaLinkPill: React.FC<FormulaLinkPillProps> = ({
  formulaId,
  label,
  compact = false,
  inDrawer = false
}) => {
  const { openFormula, pushFormula } = useFormulaDrawer();
  const formula = FORMULAS_BY_ID[formulaId];

  if (!formula) {
    return <span className="text-rose-400 text-xs">[未知公式: {formulaId}]</span>;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inDrawer) {
      pushFormula(formulaId);
    } else {
      openFormula(formulaId);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title={`溯源公式 ${formula.code}：${formula.name}`}
      className={`inline-flex items-center gap-1 rounded-md border border-sky-400/35 bg-sky-500/12 text-sky-300 hover:bg-sky-500/22 hover:border-sky-400/70 hover:text-sky-100 transition-colors cursor-pointer align-baseline ${
        compact ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-0.5 text-xs font-medium'
      }`}
    >
      <BookOpen className="w-3 h-3 shrink-0 text-sky-400" />
      <span>{label || `${formula.code} ${formula.shortName}`}</span>
    </button>
  );
};

interface RichChemTextProps {
  text: string;
  className?: string;
  inDrawer?: boolean;
}

/**
 * Supports:
 * - [[formula:ID]] or [[formula:ID|Custom Label]]
 * - $$...$$ display math
 * - $...$ inline math
 * - **...** bold emphasis
 */
export const RichChemText: React.FC<RichChemTextProps> = ({
  text,
  className = '',
  inDrawer = false
}) => {
  const tokenRegex = /(\[\[formula:[^\]|]+(?:\|[^\]]+)?\]\]|\$\$[\s\S]+?\$\$|\$[^$]+?\$|\*\*[^*]+?\*\*)/g;
  const parts = text.split(tokenRegex);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith('[[formula:') && part.endsWith(']]')) {
          const inner = part.slice(10, -2);
          const [id, customLabel] = inner.split('|');
          return (
            <span key={idx} className="mx-0.5 inline-block">
              <FormulaLinkPill formulaId={id.trim()} label={customLabel?.trim()} inDrawer={inDrawer} />
            </span>
          );
        }

        if (part.startsWith('$$') && part.endsWith('$$')) {
          const latex = part.slice(2, -2).trim();
          return <MathBlock key={idx} latex={latex} displayMode className="block my-2" />;
        }

        if (part.startsWith('$') && part.endsWith('$')) {
          const latex = part.slice(1, -1).trim();
          return <MathBlock key={idx} latex={latex} className="mx-0.5 text-sky-100" />;
        }

        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold text-slate-100">
              {part.slice(2, -2)}
            </strong>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
