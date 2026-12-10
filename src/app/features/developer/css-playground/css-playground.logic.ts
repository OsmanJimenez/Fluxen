export function buildCssPreviewDoc(html: string, css: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;padding:16px;margin:0;}${css}</style></head><body>${html}</body></html>`;
}