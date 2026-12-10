export function buildSandboxHtmlDoc(html: string, css: string, js: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}<script>${js}<\/script></body></html>`;
}