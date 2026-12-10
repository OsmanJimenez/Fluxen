const PAIRS: ReadonlyArray<[number, string]> = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
export function toRoman(n: number): string {
  let v = Math.floor(n);
  if (v < 1 || v > 3999) return 'Fuera de rango (1–3999)';
  let out = '';
  for (const [val, sym] of PAIRS) { while (v >= val) { out += sym; v -= val; } }
  return out;
}
export function fromRoman(raw: string): number | null {
  const s = raw.trim().toUpperCase();
  if (!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s) || !s) return null;
  const map: Record<string, number> = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = map[s[i]]; const next = map[s[i + 1]] ?? 0;
    total += cur < next ? -cur : cur;
  }
  return total;
}