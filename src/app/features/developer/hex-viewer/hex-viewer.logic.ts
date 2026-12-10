export function formatHexDump(bytes: Uint8Array, maxBytes = 2048): string {
  const slice = bytes.subarray(0, maxBytes);
  const lines: string[] = [];
  for (let off = 0; off < slice.length; off += 16) {
    const chunk = slice.subarray(off, off + 16);
    const hex = Array.from(chunk).map((b) => b.toString(16).padStart(2, '0')).join(' ').padEnd(47, ' ');
    const ascii = Array.from(chunk).map((b) => (b >= 32 && b <= 126 ? String.fromCharCode(b) : '.')).join('');
    lines.push(`${off.toString(16).padStart(8, '0')}  ${hex}  |${ascii}|`);
  }
  return lines.join('\n');
}