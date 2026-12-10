export function sanitizeHtmlForPrint(rawHtml: string): string {
  return rawHtml
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

export function buildPrintableHtmlDocument(rawHtml: string, title = 'Documento Fluxen'): string {
  const safeBody = sanitizeHtmlForPrint(rawHtml);
  const safeTitle = title.replace(/[<>&"]/g, '');
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>${safeTitle}</title>
<style>
  body { font-family: system-ui, -apple-system, Segoe UI, sans-serif; color: #0f172a; max-width: 800px; margin: 2rem auto; padding: 0 1.25rem; line-height: 1.6; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #cbd5e1; padding: 0.45rem 0.6rem; text-align: left; }
</style>
</head>
<body>${safeBody}</body>
</html>`;
}
