import { parseCurlCommand, renderAxiosCode, renderFetchCode, renderHttpieCode } from '../../../infrastructure/developer/network-helpers';
export type CurlTarget = 'fetch' | 'axios' | 'httpie' | 'python';
export function convertCurlCommand(cmd: string, target: CurlTarget): string {
  const req = parseCurlCommand(cmd);
  if (target === 'fetch') return renderFetchCode(req);
  if (target === 'axios') return renderAxiosCode(req);
  if (target === 'httpie') return renderHttpieCode(req);
  const hdrs = JSON.stringify(req.headers, null, 2);
  return `import requests\n\nres = requests.request(${JSON.stringify(req.method)}, ${JSON.stringify(req.url)}, headers=${hdrs}${req.body ? `, data=${JSON.stringify(req.body)}` : ''})\nprint(res.status_code, res.text)`;
}