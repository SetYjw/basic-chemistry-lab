/**
 * Safe recursive-descent math expression evaluator (no eval / new Function).
 * Supports +, -, *, /, ^, parentheses, scientific notation (e.g. 1.8e-5),
 * and functions: ln(), lg(), log(), sqrt(), exp(), abs().
 */
export function evaluateMathExpression(expr: string): { ok: true; value: number } | { ok: false; error: string } {
  const cleaned = expr
    .replace(/\s+/g, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-');

  if (!cleaned) {
    return { ok: false, error: '请输入表达式' };
  }

  let pos = 0;

  const peek = () => cleaned[pos] ?? '';
  const consume = () => cleaned[pos++] ?? '';

  function parseExpression(): number {
    let val = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  }

  function parseTerm(): number {
    let val = parsePower();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const rhs = parsePower();
      if (op === '/' && rhs === 0) {
        throw new Error('除数不能为 0');
      }
      val = op === '*' ? val * rhs : val / rhs;
    }
    return val;
  }

  function parsePower(): number {
    const base = parseUnary();
    if (peek() === '^') {
      consume();
      const exp = parsePower(); // right-associative
      return Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary(): number {
    if (peek() === '+') {
      consume();
      return parseUnary();
    }
    if (peek() === '-') {
      consume();
      return -parseUnary();
    }
    return parsePrimary();
  }

  function parsePrimary(): number {
    if (peek() === '(') {
      consume();
      const val = parseExpression();
      if (consume() !== ')') {
        throw new Error('括号不匹配');
      }
      return val;
    }

    // Number literal (including scientific notation like 1.8e-5)
    if (/[0-9.]/.test(peek())) {
      const start = pos;
      while (/[0-9.]/.test(peek())) consume();
      if ((peek() === 'e' || peek() === 'E') && /[0-9+-]/.test(cleaned[pos + 1] ?? '')) {
        consume();
        if (peek() === '+' || peek() === '-') consume();
        if (!/[0-9]/.test(peek())) throw new Error('科学计数法指数不完整');
        while (/[0-9]/.test(peek())) consume();
      }
      const num = Number(cleaned.slice(start, pos));
      if (!Number.isFinite(num)) throw new Error('无效数字');
      return num;
    }

    // Identifier / function / constant
    if (/[a-zA-Z_]/.test(peek())) {
      const start = pos;
      while (/[a-zA-Z0-9_]/.test(peek())) consume();
      const name = cleaned.slice(start, pos).toLowerCase();

      if (name === 'pi') return Math.PI;
      if (name === 'e') return Math.E;

      if (peek() !== '(') {
        throw new Error(`未知标识符 "${name}"`);
      }
      consume(); // '('
      const arg = parseExpression();
      if (consume() !== ')') {
        throw new Error(`函数 ${name}() 缺少右括号`);
      }

      switch (name) {
        case 'ln':
          if (arg <= 0) throw new Error('ln() 参数必须大于 0');
          return Math.log(arg);
        case 'lg':
        case 'log':
        case 'log10':
          if (arg <= 0) throw new Error('lg() 参数必须大于 0');
          return Math.log10(arg);
        case 'sqrt':
          if (arg < 0) throw new Error('sqrt() 参数不能为负');
          return Math.sqrt(arg);
        case 'exp':
          return Math.exp(arg);
        case 'abs':
          return Math.abs(arg);
        default:
          throw new Error(`不支持的函数 "${name}"`);
      }
    }

    throw new Error(`意外字符 "${peek()}"`);
  }

  try {
    const value = parseExpression();
    if (pos < cleaned.length) {
      return { ok: false, error: `表达式末尾存在多余字符 "${cleaned.slice(pos)}"` };
    }
    if (!Number.isFinite(value)) {
      return { ok: false, error: '计算结果超出有限范围' };
    }
    return { ok: true, value };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : '表达式格式错误' };
  }
}

/**
 * Parse student numeric answers like "1.15e-7", "1.15×10^-7", or "-154.9".
 */
export function parseStudentNumber(raw: string): number | null {
  const normalized = raw
    .trim()
    .replace(/×10\^/g, 'e')
    .replace(/\*10\^/g, 'e')
    .replace(/\s+/g, '');
  if (!normalized) return null;
  const res = evaluateMathExpression(normalized);
  return res.ok ? res.value : null;
}
