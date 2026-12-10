export interface LineDiffRow {
  readonly line: number;
  readonly kind: 'same' | 'added' | 'removed' | 'changed';
  readonly left: string;
  readonly right: string;
}

export function diffTextByLines(leftText: string, rightText: string): LineDiffRow[] {
  const a = leftText.replace(/\r\n?/g, '\n').split('\n');
  const b = rightText.replace(/\r\n?/g, '\n').split('\n');
  const len = Math.max(a.length, b.length);
  const rows: LineDiffRow[] = [];
  for (let i = 0; i < len; i++) {
    const l = a[i];
    const r = b[i];
    if (l === r) rows.push({ line: i + 1, kind: 'same', left: l ?? '', right: r ?? '' });
    else if (l === undefined) rows.push({ line: i + 1, kind: 'added', left: '', right: r });
    else if (r === undefined) rows.push({ line: i + 1, kind: 'removed', left: l, right: '' });
    else rows.push({ line: i + 1, kind: 'changed', left: l, right: r });
  }
  return rows;
}
