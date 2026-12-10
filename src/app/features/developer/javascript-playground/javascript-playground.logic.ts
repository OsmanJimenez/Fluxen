export function buildJsConsoleSandbox(code: string): string {
  const safeCode = code.replace(/<\/script>/gi, '<\\/script>');
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline';"></head><body><script>
const out = [];
const fmt = (a) => typeof a === 'object' ? JSON.stringify(a) : String(a);
console.log = (...args) => out.push(args.map(fmt).join(' '));
console.error = (...args) => out.push('[ERR] ' + args.map(fmt).join(' '));
try {
  ${safeCode}
} catch (e) { out.push('[ERR] ' + (e && e.message ? e.message : String(e))); }
parent.postMessage({ type: 'fx-js-out', lines: out }, '*');
<\/script></body></html>`;
}