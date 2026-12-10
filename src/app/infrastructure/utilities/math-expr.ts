// Safe recursive-descent mathematical expression evaluator (zero eval/Function).

export type AngleMode = 'rad' | 'deg';

type Token =
  | { type: 'num'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' }
  | { type: 'comma' };

function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const s = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi');
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      let start = i;
      while (i < s.length && /[0-9.]/.test(s[i])) i++;
      if (i < s.length && (s[i] === 'e' || s[i] === 'E')) {
        i++;
        if (s[i] === '+' || s[i] === '-') i++;
        while (i < s.length && /[0-9]/.test(s[i])) i++;
      }
      const val = Number(s.slice(start, i));
      if (!Number.isFinite(val)) throw new Error(`Número inválido: ${s.slice(start, i)}`);
      tokens.push({ type: 'num', value: val });
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let start = i;
      while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) i++;
      tokens.push({ type: 'ident', value: s.slice(start, i).toLowerCase() });
      continue;
    }
    if ('+-*/^%!'.includes(ch)) { tokens.push({ type: 'op', value: ch }); i++; continue; }
    if (ch === '(') { tokens.push({ type: 'lparen' }); i++; continue; }
    if (ch === ')') { tokens.push({ type: 'rparen' }); i++; continue; }
    if (ch === ',') { tokens.push({ type: 'comma' }); i++; continue; }
    throw new Error(`Carácter no reconocido: "${ch}"`);
  }
  return tokens;
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error('El factorial requiere un entero >= 0.');
  if (n > 170) return Infinity;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function evaluateMathExpression(
  expr: string,
  angleMode: AngleMode = 'rad',
  vars: Record<string, number> = {},
): number {
  const tokens = tokenize(expr);
  if (tokens.length === 0) throw new Error('Expresión vacía.');
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];
  const toRad = (v: number) => (angleMode === 'deg' ? (v * Math.PI) / 180 : v);
  const fromRad = (v: number) => (angleMode === 'deg' ? (v * 180) / Math.PI : v);

  function parseAddSub(): number {
    let left = parseMulDiv();
    while (peek()?.type === 'op' && ((peek() as { value: string }).value === '+' || (peek() as { value: string }).value === '-')) {
      const op = (consume() as { value: string }).value;
      const right = parseMulDiv();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseMulDiv(): number {
    let left = parseUnary();
    while (peek()?.type === 'op' && ['*', '/', '%'].includes((peek() as { value: string }).value)) {
      const op = (consume() as { value: string }).value;
      const right = parseUnary();
      if (op === '*') left *= right;
      else if (op === '/') {
        if (right === 0) throw new Error('División por cero.');
        left /= right;
      } else left %= right;
    }
    return left;
  }

  function parseUnary(): number {
    if (peek()?.type === 'op' && ((peek() as { value: string }).value === '+' || (peek() as { value: string }).value === '-')) {
      const op = (consume() as { value: string }).value;
      const val = parseUnary();
      return op === '-' ? -val : val;
    }
    return parsePower();
  }

  function parsePower(): number {
    let base = parsePostfix();
    if (peek()?.type === 'op' && (peek() as { value: string }).value === '^') {
      consume();
      const exp = parseUnary();
      base = Math.pow(base, exp);
    }
    return base;
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (peek()?.type === 'op' && (peek() as { value: string }).value === '!') {
      consume();
      val = factorial(val);
    }
    return val;
  }

  function parsePrimary(): number {
    const t = peek();
    if (!t) throw new Error('Fin inesperado de la expresión.');
    if (t.type === 'num') { consume(); return t.value; }
    if (t.type === 'lparen') {
      consume();
      const v = parseAddSub();
      if (peek()?.type !== 'rparen') throw new Error('Falta paréntesis de cierre ")".');
      consume();
      return v;
    }
    if (t.type === 'ident') {
      consume();
      const name = t.value;
      if (peek()?.type === 'lparen') {
        consume();
        const args: number[] = [];
        if (peek()?.type !== 'rparen') {
          args.push(parseAddSub());
          while (peek()?.type === 'comma') {
            consume();
            args.push(parseAddSub());
          }
        }
        if (peek()?.type !== 'rparen') throw new Error(`Falta ")" en llamada a ${name}().`);
        consume();
        return callFn(name, args);
      }
      if (name === 'pi') return Math.PI;
      if (name === 'e') return Math.E;
      if (name === 'tau') return Math.PI * 2;
      if (name in vars) return vars[name];
      throw new Error(`Identificador desconocido: "${name}"`);
    }
    throw new Error('Token inesperado en la expresión.');
  }

  function callFn(name: string, args: number[]): number {
    const a = args[0];
    switch (name) {
      case 'sin': return Math.sin(toRad(a));
      case 'cos': return Math.cos(toRad(a));
      case 'tan': return Math.tan(toRad(a));
      case 'asin': return fromRad(Math.asin(a));
      case 'acos': return fromRad(Math.acos(a));
      case 'atan': return fromRad(Math.atan(a));
      case 'sinh': return Math.sinh(a);
      case 'cosh': return Math.cosh(a);
      case 'tanh': return Math.tanh(a);
      case 'sqrt': return Math.sqrt(a);
      case 'cbrt': return Math.cbrt(a);
      case 'abs': return Math.abs(a);
      case 'floor': return Math.floor(a);
      case 'ceil': return Math.ceil(a);
      case 'round': return Math.round(a);
      case 'ln': return Math.log(a);
      case 'log':
      case 'log10': return Math.log10(a);
      case 'log2': return Math.log2(a);
      case 'exp': return Math.exp(a);
      case 'pow': return Math.pow(args[0], args[1] ?? 2);
      case 'min': return Math.min(...args);
      case 'max': return Math.max(...args);
      case 'fact': return factorial(a);
      default: throw new Error(`Función desconocida: "${name}()"`);
    }
  }

  const result = parseAddSub();
  if (pos < tokens.length) throw new Error('Tokens sobrantes al final de la expresión.');
  return result;
}
