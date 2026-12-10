import { HttpReqSpec, renderHttpieCode } from '../../../infrastructure/developer/network-helpers';
export function generateRequestCode(method: string, url: string, headersRaw: string, body: string): string {
  const headers: Record<string, string> = {};
  for (const line of headersRaw.split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx > 0) headers[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  const spec: HttpReqSpec = { method, url, headers, body };
  return renderHttpieCode(spec);
}