export function textToAsciiCodes(text: string): string { return Array.from(new TextEncoder().encode(text)).join(' '); }
export function asciiCodesToText(raw: string): string {
  const nums = (raw.match(/\d+/g) ?? []).map(Number);
  return new TextDecoder().decode(new Uint8Array(nums));
}