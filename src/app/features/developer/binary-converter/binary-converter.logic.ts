export function textToBinary(t: string): string { return Array.from(new TextEncoder().encode(t)).map((b) => b.toString(2).padStart(8, '0')).join(' '); }
export function binaryToText(bin: string): string {
  const bytes = (bin.match(/[01]{1,8}/g) ?? []).map((b) => parseInt(b, 2));
  return new TextDecoder().decode(new Uint8Array(bytes));
}