import { createServer } from 'vite';
import katex from 'katex';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const vite = await createServer({
  root: rootDir,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent'
});

let dataModule;
try {
  dataModule = await vite.ssrLoadModule('/src/data/index.ts');
} finally {
  await vite.close();
}

const {
  CHAPTERS,
  FORMULAS,
  FORMULAS_BY_ID,
  PROBLEMS,
  DECISION_TREES,
  COMPARISON_TABLES,
  KEYWORDS,
  CONSTANTS
} = dataModule;

const errors = [];
let latexChecked = 0;
let formulaRefsChecked = 0;

function checkFormulaId(id, context) {
  formulaRefsChecked++;
  if (!FORMULAS_BY_ID[id]) {
    errors.push(`[Missing Formula ID] "${id}" referenced in ${context}`);
  }
}

function checkLatex(expr, context, displayMode = false) {
  if (!expr || typeof expr !== 'string') return;
  latexChecked++;
  try {
    katex.renderToString(expr, {
      displayMode,
      throwOnError: true,
      strict: false
    });
  } catch (err) {
    errors.push(`[KaTeX Error] in ${context}: ${err.message} | expr="${expr}"`);
  }
}

function checkRichText(text, context) {
  if (!text || typeof text !== 'string') return;
  const formulaRegex = /\[\[formula:([^\]|]+)(?:\|[^\]]+)?\]\]/g;
  let match;
  while ((match = formulaRegex.exec(text)) !== null) {
    checkFormulaId(match[1].trim(), `${context} ([[formula:...]])`);
  }

  const blockMathRegex = /\$\$([\s\S]+?)\$\$/g;
  while ((match = blockMathRegex.exec(text)) !== null) {
    checkLatex(match[1].trim(), `${context} ($$...$$)`, true);
  }

  const withoutBlock = text.replace(/\$\$[\s\S]+?\$\$/g, '');
  const inlineMathRegex = /\$([^$]+?)\$/g;
  while ((match = inlineMathRegex.exec(withoutBlock)) !== null) {
    checkLatex(match[1].trim(), `${context} ($...$)`, false);
  }
}

// 1. Validate Formulas
const seenFormulaIds = new Set();
for (const f of FORMULAS) {
  if (seenFormulaIds.has(f.id)) {
    errors.push(`[Duplicate Formula ID] ${f.id}`);
  }
  seenFormulaIds.add(f.id);
  checkLatex(f.latex, `formula.${f.id}.latex`, true);
  if (!f.mapLatex) {
    errors.push(`[Missing mapLatex] formula.${f.id}`);
  } else {
    checkLatex(f.mapLatex, `formula.${f.id}.mapLatex`, false);
  }
  checkRichText(f.summary, `formula.${f.id}.summary`);
  checkRichText(f.examTips, `formula.${f.id}.examTips`);
  f.conditions.forEach((c, i) => checkRichText(c, `formula.${f.id}.conditions[${i}]`));
  f.invalidWhen.forEach((c, i) => checkRichText(c, `formula.${f.id}.invalidWhen[${i}]`));
  f.unitTraps.forEach((c, i) => checkRichText(c, `formula.${f.id}.unitTraps[${i}]`));
  f.symbols.forEach((s, i) => checkLatex(s.symbolLatex, `formula.${f.id}.symbols[${i}]`));
  f.parentFormulaIds.forEach((pid) => checkFormulaId(pid, `formula.${f.id}.parentFormulaIds`));
  f.derivation.forEach((d, i) => {
    checkRichText(d.explanation, `formula.${f.id}.derivation[${i}].explanation`);
    if (d.latex) checkLatex(d.latex, `formula.${f.id}.derivation[${i}].latex`, true);
    (d.refFormulaIds || []).forEach((rid) =>
      checkFormulaId(rid, `formula.${f.id}.derivation[${i}].refFormulaIds`)
    );
  });
}

// 2. Validate Chapters & Worked Examples
for (const ch of CHAPTERS) {
  const chFormulas = FORMULAS.filter((f) => f.chapterId === ch.id);
  const chProblems = PROBLEMS.filter((p) => p.chapterId === ch.id);
  if (chFormulas.length === 0) errors.push(`[Empty Chapter Formulas] ${ch.id}`);
  if (chProblems.length === 0) errors.push(`[Empty Chapter Problems] ${ch.id}`);

  for (const sec of ch.sections) {
    const secProblems = PROBLEMS.filter((p) => p.sectionId === sec.id);
    if (secProblems.length < 2) {
      errors.push(`[Insufficient Section Problems] ${sec.id} has ${secProblems.length} (< 2)`);
    }
    sec.formulaIds.forEach((fid) => checkFormulaId(fid, `chapter.${ch.id}.section.${sec.id}`));
    sec.keyPoints.forEach((kp, i) => checkRichText(kp, `section.${sec.id}.keyPoints[${i}]`));
    for (const ex of sec.examples) {
      checkRichText(ex.stem, `example.${ex.id}.stem`);
      checkRichText(ex.finalAnswer, `example.${ex.id}.finalAnswer`);
      const clueIds = new Set(ex.clues.map((c) => c.id));
      ex.steps.forEach((st, i) => {
        checkRichText(st.description, `example.${ex.id}.steps[${i}].description`);
        if (st.calculationLatex) {
          checkLatex(st.calculationLatex, `example.${ex.id}.steps[${i}].calculationLatex`, true);
        }
        st.formulaIds.forEach((fid) => checkFormulaId(fid, `example.${ex.id}.steps[${i}]`));
        (st.clueIds || []).forEach((cid) => {
          if (!clueIds.has(cid)) {
            errors.push(`[Missing Example Clue ID] ${cid} in example.${ex.id}.steps[${i}]`);
          }
        });
      });
    }
  }
}

// 3. Validate Problems
const sectionToChapter = new Map();
for (const ch of CHAPTERS) {
  for (const sec of ch.sections) {
    sectionToChapter.set(sec.id, ch.id);
  }
}

for (const p of PROBLEMS) {
  if (!p.sectionId || sectionToChapter.get(p.sectionId) !== p.chapterId) {
    errors.push(`[Invalid Problem sectionId] problem.${p.id} has sectionId="${p.sectionId}" (chapter="${p.chapterId}")`);
  }
  if (!p.angleTag) {
    errors.push(`[Missing angleTag] problem.${p.id}`);
  }
  checkRichText(p.stem, `problem.${p.id}.stem`);
  checkRichText(p.examSummary, `problem.${p.id}.examSummary`);
  const clueIds = new Set(p.clues.map((c) => c.id));
  p.stemSegments.forEach((seg, i) => {
    if (seg.clueId && !clueIds.has(seg.clueId)) {
      errors.push(`[Missing Problem Clue ID] ${seg.clueId} in problem.${p.id}.stemSegments[${i}]`);
    }
  });
  p.clues.forEach((c, i) => {
    if (c.correctIndex < 0 || c.correctIndex >= c.options.length) {
      errors.push(`[Invalid Clue correctIndex] problem.${p.id}.clues[${i}]`);
    }
    c.options.forEach((o, j) => checkRichText(o, `problem.${p.id}.clues[${i}].options[${j}]`));
    checkRichText(c.translation, `problem.${p.id}.clues[${i}].translation`);
    checkRichText(c.explanation, `problem.${p.id}.clues[${i}].explanation`);
  });
  checkFormulaId(p.formulaDecision.correctFormulaId, `problem.${p.id}.correctFormulaId`);
  p.formulaDecision.distractors.forEach((d, i) => {
    checkFormulaId(d.formulaId, `problem.${p.id}.distractors[${i}]`);
    checkRichText(d.whyWrong, `problem.${p.id}.distractors[${i}].whyWrong`);
  });
  if (p.answerType === 'choice') {
    if (!p.choices || p.correctChoiceIndex === undefined || !p.choices[p.correctChoiceIndex]) {
      errors.push(`[Invalid Choice Answer] problem.${p.id}`);
    }
    (p.choices || []).forEach((c, i) => checkRichText(c, `problem.${p.id}.choices[${i}]`));
  } else if (typeof p.numericAnswer !== 'number' || Number.isNaN(p.numericAnswer)) {
    errors.push(`[Invalid Numeric Answer] problem.${p.id}`);
  }
  p.solutionSteps.forEach((st, i) => {
    checkRichText(st.description, `problem.${p.id}.solutionSteps[${i}]`);
    if (st.calculationLatex) {
      checkLatex(st.calculationLatex, `problem.${p.id}.solutionSteps[${i}].calculationLatex`, true);
    }
    st.formulaIds.forEach((fid) => checkFormulaId(fid, `problem.${p.id}.solutionSteps[${i}]`));
    st.clueIds.forEach((cid) => {
      if (!clueIds.has(cid)) {
        errors.push(`[Missing Step Clue ID] ${cid} in problem.${p.id}.solutionSteps[${i}]`);
      }
    });
  });
}

// 4. Validate Decision Trees & Comparison Tables
for (const tree of DECISION_TREES) {
  if (!tree.nodes[tree.rootNodeId]) {
    errors.push(`[Missing Root Node] tree.${tree.id}`);
  }
  for (const [nid, node] of Object.entries(tree.nodes)) {
    node.options.forEach((opt, i) => {
      if (opt.nextNodeId && !tree.nodes[opt.nextNodeId]) {
        errors.push(`[Missing Decision Node] ${opt.nextNodeId} in tree.${tree.id}.${nid}[${i}]`);
      }
      if (opt.result) {
        checkFormulaId(opt.result.formulaId, `tree.${tree.id}.${nid}[${i}].result`);
        checkRichText(opt.result.rationale, `tree.${tree.id}.${nid}[${i}].rationale`);
        opt.result.excluded.forEach((ex) =>
          checkFormulaId(ex.formulaId, `tree.${tree.id}.${nid}[${i}].excluded`)
        );
      }
    });
  }
}

for (const tbl of COMPARISON_TABLES) {
  tbl.rows.forEach((r, i) => {
    checkFormulaId(r.formulaId, `comparisonTable.${tbl.id}.rows[${i}]`);
    checkLatex(r.latex, `comparisonTable.${tbl.id}.rows[${i}].latex`, true);
  });
}

// 5. Validate Keywords & Constants
for (const kw of KEYWORDS) {
  checkRichText(kw.mathTranslation, `keyword.${kw.id}.mathTranslation`);
  kw.relatedFormulaIds.forEach((fid) => checkFormulaId(fid, `keyword.${kw.id}`));
}
for (const c of CONSTANTS) {
  checkLatex(c.symbolLatex, `constant.${c.id}.symbolLatex`);
}

// 6. Recursive audit of ALL strings across the entire dataset (balanced $, KaTeX, and zero raw _ / ^ outside math)
const RAW_LATEX_PROPS = new Set(['latex', 'mapLatex', 'symbolLatex', 'calculationLatex']);
const RAW_SKIP_PROPS = new Set([
  'id',
  'chapterId',
  'sectionId',
  'formulaIds',
  'parentFormulaIds',
  'refFormulaIds',
  'correctFormulaId',
  'formulaId',
  'relatedFormulaIds',
  'rootNodeId',
  'nextNodeId',
  'clueId',
  'clueIds',
  'domain',
  'difficulty',
  'answerType',
  'tierLabel',
  'category',
  'code',
  'angleTag'
]);

function auditAllStrings(val, pathStr, propName) {
  if (typeof val === 'string') {
    if (RAW_LATEX_PROPS.has(propName)) {
      checkLatex(val, `${pathStr} (recursive)`, propName === 'latex' || propName === 'calculationLatex');
      return;
    }
    if (RAW_SKIP_PROPS.has(propName)) return;

    // Balanced $ check outside $$...$$
    const withoutBlock = val.replace(/\$\$[\s\S]+?\$\$/g, '');
    const dollarCount = (withoutBlock.match(/\$/g) || []).length;
    if (dollarCount % 2 !== 0) {
      errors.push(`[Unbalanced $] in ${pathStr}: "${val.slice(0, 120)}"`);
    }

    // Check inline/block math and formula links
    checkRichText(val, `${pathStr} (recursive)`);

    // Check for accidental ^\ominus C (deg C mistakenly turned into standard state)
    if (/\^\\ominus\s*C\b/.test(val)) {
      errors.push(`[DegC Mangled as Standard State] in ${pathStr}: "${val.slice(0, 120)}"`);
    }

    // Check for split or malformed inline math delimiters (empty $$, $ followed by decimal or unicode super/subscript)
    if (/\$\s*\$|\$\.[0-9]|\$[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺₀-₉]/.test(val)) {
      errors.push(`[Malformed Inline Math Delimiter] in ${pathStr}: "${val.slice(0, 140)}"`);
    }

    // Check for unrendered _ or ^ in prose outside $...$, $$...$$, and [[formula:...]]
    const stripped = val
      .replace(/\$\$[\s\S]+?\$\$/g, '')
      .replace(/\$[^$]+?\$/g, '')
      .replace(/\[\[formula:[^\]]+\]\]/g, '');
    if (/[_^]/.test(stripped)) {
      errors.push(`[Unrendered Inline Math (_/^)] in ${pathStr}: "${val.slice(0, 140)}"`);
    }
    return;
  }

  if (Array.isArray(val)) {
    for (let i = 0; i < val.length; i++) {
      auditAllStrings(val[i], `${pathStr}[${i}]`, propName);
    }
    return;
  }

  if (val && typeof val === 'object') {
    for (const [k, v] of Object.entries(val)) {
      auditAllStrings(v, `${pathStr}.${k}`, k);
    }
  }
}

auditAllStrings(
  { CHAPTERS, FORMULAS, PROBLEMS, DECISION_TREES, COMPARISON_TABLES, KEYWORDS, CONSTANTS },
  'data',
  ''
);

if (errors.length > 0) {
  console.error(`Validation FAILED with ${errors.length} error(s):\n`);
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log(
  `Validation PASSED: ${CHAPTERS.length} chapters, ${FORMULAS.length} formulas, ${PROBLEMS.length} problems, ${DECISION_TREES.length} decision trees, ${COMPARISON_TABLES.length} comparison tables, ${KEYWORDS.length} keywords, ${CONSTANTS.length} constants.`
);
console.log(`Checked ${formulaRefsChecked} formula cross-references and ${latexChecked} KaTeX expressions with 0 errors.`);
