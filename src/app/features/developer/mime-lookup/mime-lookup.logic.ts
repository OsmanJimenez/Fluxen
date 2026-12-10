export const MIME_TABLE = [
  { ext: 'json', mime: 'application/json' }, { ext: 'pdf', mime: 'application/pdf' }, { ext: 'zip', mime: 'application/zip' },
  { ext: 'png', mime: 'image/png' }, { ext: 'jpg', mime: 'image/jpeg' }, { ext: 'webp', mime: 'image/webp' },
  { ext: 'svg', mime: 'image/svg+xml' }, { ext: 'gif', mime: 'image/gif' }, { ext: 'avif', mime: 'image/avif' },
  { ext: 'mp4', mime: 'video/mp4' }, { ext: 'webm', mime: 'video/webm' }, { ext: 'mp3', mime: 'audio/mpeg' },
  { ext: 'wav', mime: 'audio/wav' }, { ext: 'csv', mime: 'text/csv' }, { ext: 'html', mime: 'text/html' },
  { ext: 'css', mime: 'text/css' }, { ext: 'js', mime: 'text/javascript' }, { ext: 'wasm', mime: 'application/wasm' },
  { ext: 'xml', mime: 'application/xml' }, { ext: 'txt', mime: 'text/plain' }, { ext: 'docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
] as const;
export function lookupMime(q: string) {
  const s = q.trim().toLowerCase().replace(/^\./, '');
  return s ? MIME_TABLE.filter((m) => m.ext.includes(s) || m.mime.includes(s)) : [...MIME_TABLE];
}