export function textToOctal(t: string): string { return Array.from(new TextEncoder().encode(t)).map((b) => b.toString(8).padStart(3, '0')).join(' '); }
export function octalToText(oct: string): string {
  const bytes = (oct.match(/[0-7]+/g) ?? []).map((o) => parseInt(o, 8));
  return new TextDecoder().decode(new Uint8Array(bytes));
}