import React from 'react';
import { BookOpen } from 'lucide-react';
import { FORMULAS_BY_ID } from '../data';
import { useFormulaDrawer } from '../context/FormulaDrawerContext';
import { stripLatexForPlainText } from '../utils/chemText';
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

  const displayLabel = label || `${formula.code} ${formula.shortName}`;

  return (
    <button
      type="button"
      onClick={handleClick}
      title={stripLatexForPlainText(`溯源公式 ${formula.code}：${formula.name}`)}
      className={`inline-flex items-center gap-1 rounded-md border border-sky-400/35 bg-sky-500/12 text-sky-300 hover:bg-sky-500/22 hover:border-sky-400/70 hover:text-sky-100 transition-colors cursor-pointer align-baseline ${
        compact ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-0.5 text-xs font-medium'
      }`}
    >
      <BookOpen className="w-3 h-3 shrink-0 text-sky-400" />
      <span>
        <RichChemText text={displayLabel} disableLinks />
      </span>
    </button>
  );
};

/**
 * Fallback formatter for any stray un-delimited sub/superscripts inside plain text segments.
 */
function renderPlainWithSubSup(text: string): React.ReactNode {
  const fallbackRegex = /([A-Za-z0-9ΔΠνραβγΘ⊖°′\)\]]+)([_^])(\{[^}]+\}|[A-Za-z0-9⊖°*+−\-′\u4e00-\u9fa5]+)/g;
  if (!fallbackRegex.test(text)) {
    return text;
  }
  fallbackRegex.lastIndex = 0;

  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = fallbackRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(text.slice(lastIdx, match.index));
    }
    const base = match[1];
    const op = match[2];
    let script = match[3];
    if (script.startsWith('{') && script.endsWith('}')) {
      script = script.slice(1, -1);
    }
    script = script.replace(/⊖/g, '°');
    nodes.push(
      <React.Fragment key={`fb-${k++}`}>
        {base}
        {op === '_' ? (
          <sub className="text-[0.75em] leading-none">{script}</sub>
        ) : (
          <sup className="text-[0.75em] leading-none">{script}</sup>
        )}
      </React.Fragment>
    );
    lastIdx = match.index + match[0].length;
  }

  if (lastIdx < text.length) {
    nodes.push(text.slice(lastIdx));
  }
  return nodes;
}

interface RichChemTextProps {
  text: string;
  className?: string;
  inDrawer?: boolean;
  disableLinks?: boolean;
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
  inDrawer = false,
  disableLinks = false
}) => {
  if (!text) return null;

  const tokenRegex = /(\[\[formula:[^\]|]+(?:\|[^\]]+)?\]\]|\$\$[\s\S]+?\$\$|\$[^$]+?\$|\*\*[^*]+?\*\*)/g;
  const parts = text.split(tokenRegex);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith('[[formula:') && part.endsWith(']]')) {
          const inner = part.slice(10, -2);
          const [id, customLabel] = inner.split('|');
          if (disableLinks) {
            const f = FORMULAS_BY_ID[id.trim()];
            return (
              <React.Fragment key={idx}>
                {customLabel?.trim() || (f ? `${f.code} ${f.shortName}` : id.trim())}
              </React.Fragment>
            );
          }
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
              <RichChemText text={part.slice(2, -2)} inDrawer={inDrawer} disableLinks={disableLinks} />
            </strong>
          );
        }

        return <React.Fragment key={idx}>{renderPlainWithSubSup(part)}</React.Fragment>;
      })}
    </span>
  );
};
