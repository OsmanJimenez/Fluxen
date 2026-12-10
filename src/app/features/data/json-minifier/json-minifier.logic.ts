export function minifyJsonString(rawJson: string): {
  output: string;
  originalBytes: number;
  minifiedBytes: number;
  savedPercent: number;
} {
  const parsed = JSON.parse(rawJson);
  const output = JSON.stringify(parsed);
  const originalBytes = new TextEncoder().encode(rawJson).byteLength;
  const minifiedBytes = new TextEncoder().encode(output).byteLength;
  const savedPercent = originalBytes > 0 ? Math.round(((originalBytes - minifiedBytes) / originalBytes) * 1000) / 10 : 0;
  return { output, originalBytes, minifiedBytes, savedPercent };
}
