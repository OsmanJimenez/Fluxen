export interface DiffLine { kind: 'same' | 'add' | 'del'; text: string; }
export function computeLineDiff(a: string, b: string): DiffLine[] {
  const la = a.split(/\r?\n/); const lb = b.split(/\r?\n/);
  const m = la.length; const n = lb.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = la[i] === lb[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: DiffLine[] = []; let i = 0, j = 0;
  while (i < m && j < n) {
    if (la[i] === lb[j]) { out.push({ kind: 'same', text: la[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ kind: 'del', text: la[i++] }); }
    else { out.push({ kind: 'add', text: lb[j++] }); }
  }
  while (i < m) out.push({ kind: 'del', text: la[i++] });
  while (j < n) out.push({ kind: 'add', text: lb[j++] });
  return out;
}