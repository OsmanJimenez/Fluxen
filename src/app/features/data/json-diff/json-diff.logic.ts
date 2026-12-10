export interface JsonDiffEntry {
  readonly path: string;
  readonly kind: 'added' | 'removed' | 'changed';
  readonly before?: string;
  readonly after?: string;
}

function diffRec(a: unknown, b: unknown, path: string, out: JsonDiffEntry[]): void {
  if (Object.is(a, b)) return;
  if (
    a && b && typeof a === 'object' && typeof b === 'object' &&
    Array.isArray(a) === Array.isArray(b)
  ) {
    if (Array.isArray(a) && Array.isArray(b)) {
      const len = Math.max(a.length, b.length);
      for (let i = 0; i < len; i++) {
        const nextPath = `${path}[${i}]`;
        if (i >= a.length) out.push({ path: nextPath, kind: 'added', after: JSON.stringify(b[i]) });
        else if (i >= b.length) out.push({ path: nextPath, kind: 'removed', before: JSON.stringify(a[i]) });
        else diffRec(a[i], b[i], nextPath, out);
      }
      return;
    }
    const objA = a as Record<string, unknown>;
    const objB = b as Record<string, unknown>;
    const keys = Array.from(new Set([...Object.keys(objA), ...Object.keys(objB)])).sort();
    for (const k of keys) {
      const nextPath = path === '$' ? `$.${k}` : `${path}.${k}`;
      if (!(k in objA)) out.push({ path: nextPath, kind: 'added', after: JSON.stringify(objB[k]) });
      else if (!(k in objB)) out.push({ path: nextPath, kind: 'removed', before: JSON.stringify(objA[k]) });
      else diffRec(objA[k], objB[k], nextPath, out);
    }
    return;
  }
  out.push({ path, kind: 'changed', before: JSON.stringify(a), after: JSON.stringify(b) });
}

export function compareJsonStrings(leftRaw: string, rightRaw: string): JsonDiffEntry[] {
  const left = JSON.parse(leftRaw);
  const right = JSON.parse(rightRaw);
  const diffs: JsonDiffEntry[] = [];
  diffRec(left, right, '$', diffs);
  return diffs;
}
