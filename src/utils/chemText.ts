/**
 * Convert a RichChemText string containing $...$, $$...$$, [[formula:ID|label]],
 * and **...** into clean plain text for HTML title/aria-label attributes and search matching.
 */
export function stripLatexForPlainText(text: string): string {
  if (!text) return '';
  return text
    .replace(/\[\[formula:([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, id, label) =>
      String(label || id).trim()
    )
    .replace(/\$\$([\s\S]+?)\$\$/g, '$1')
    .replace(/\$([^$]+?)\$/g, '$1')
    .replace(/\*\*([^*]+?)\*\*/g, '$1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\ominus/g, '°')
    .replace(/\\Pi/g, 'Π')
    .replace(/\\nu/g, 'ν')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\approx/g, '≈')
    .replace(/\\implies/g, '⇒')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\ll/g, '≪')
    .replace(/\\gg/g, '≫')
    .replace(/\\ne/g, '≠')
    .replace(/\\pm/g, '±')
    .replace(/\\rightleftharpoons/g, '⇌')
    .replace(/\\to/g, '→')
    .replace(/\\ln/g, 'ln')
    .replace(/\\lg/g, 'lg')
    .replace(/\\sqrt/g, '√')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\[,;!\s]/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
