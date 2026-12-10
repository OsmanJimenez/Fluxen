import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export interface HttpResponseReport {
  readonly status: number;
  readonly statusText: string;
  readonly durationMs: number;
  readonly headers: Readonly<Record<string, string>>;
  readonly body: string;
  readonly curlSnippet: string;
  readonly fetchSnippet: string;
}

export async function runHttpRequest(params: Readonly<Record<string, unknown>>, signal?: AbortSignal): Promise<HttpResponseReport> {
  const url = String(params['url'] ?? '').trim();
  if (!url || !/^https?:\/\//i.test(url)) {
    throw new Error('Ingresa una URL HTTP o HTTPS válida.');
  }
  const method = String(params['method'] ?? 'GET').toUpperCase();
  const headersRaw = String(params['headers'] ?? '').trim();
  const body = String(params['body'] ?? '');
  const headers: Record<string, string> = {};
  if (headersRaw) {
    for (const line of headersRaw.split(/\r?\n/)) {
      const idx = line.indexOf(':');
      if (idx > 0) headers[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
    }
  }

  const start = performance.now();
  const res = await fetch(url, {
    method,
    headers,
    body: ['GET', 'HEAD'].includes(method) || !body ? undefined : body,
    credentials: 'omit',
    signal,
  });
  const durationMs = Math.round(performance.now() - start);
  const resBody = await res.text();
  const resHeaders: Record<string, string> = {};
  res.headers.forEach((v, k) => (resHeaders[k] = v));

  const headerArgs = Object.entries(headers)
    .map(([k, v]) => `-H '${k}: ${v}'`)
    .join(' ');
  const curlSnippet = `curl -X ${method} ${headerArgs} '${url}'${!['GET', 'HEAD'].includes(method) && body ? ` -d '${body}'` : ''}`.replace(/\s+/g, ' ');
  const fetchSnippet = `const res = await fetch('${url}', {\n  method: '${method}',\n  headers: ${JSON.stringify(headers, null, 2)}${!['GET', 'HEAD'].includes(method) && body ? `,\n  body: ${JSON.stringify(body)}` : ''}\n});\nconst text = await res.text();`;

  return {
    status: res.status,
    statusText: res.statusText,
    durationMs,
    headers: resHeaders,
    body: resBody,
    curlSnippet,
    fetchSnippet,
  };
}

export class HttpClientEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(_operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    context.onProgress({ mode: 'indeterminate', stage: 'Enviando solicitud HTTP externa iniciada por el usuario...' });
    const report = await runHttpRequest(context.params, context.signal);
    return {
      outputs: [
        {
          blob: new Blob([report.body], { type: 'text/plain;charset=utf-8' }),
          fileName: 'http-response.txt',
          mimeType: 'text/plain',
        },
      ],
      summary: { Estado: report.status, TiempoMs: report.durationMs },
      warnings: ['Esta solicitud fue enviada directamente desde tu navegador respetando las políticas CORS del servidor destino.'],
      report,
    };
  }
}
