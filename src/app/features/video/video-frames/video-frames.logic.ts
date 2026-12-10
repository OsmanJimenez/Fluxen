export function parseTimestampsList(spec: string): number[] {
  const vals = spec
    .split(/[,;\s]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n) && n >= 0);
  return vals.length > 0 ? vals : [0];
}
