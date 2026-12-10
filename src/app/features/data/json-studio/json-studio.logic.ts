export function processJsonStudio(rawJson: string, mode: 'pretty-2' | 'pretty-4' | 'minify'): {
  output: string;
  bytes: number;
  topType: string;
} {
  const parsed = JSON.parse(rawJson);
  const output = mode === 'minify' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, mode === 'pretty-4' ? 4 : 2);
  const topType = Array.isArray(parsed) ? `Array(${parsed.length})` : parsed === null ? 'null' : typeof parsed;
  return { output, bytes: new TextEncoder().encode(output).byteLength, topType };
}
