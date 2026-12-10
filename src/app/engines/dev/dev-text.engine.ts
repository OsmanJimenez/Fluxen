import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export interface DevTextOutput {
  readonly text: string;
  readonly htmlPreview?: string;
  readonly stats?: Readonly<Record<string, string | number>>;
  readonly items?: readonly Readonly<Record<string, string | number>>[];
  readonly warnings?: readonly string[];
  readonly mimeType?: string;
  readonly fileName?: string;
}

const MORSE_MAP: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....',
  I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.',
  Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--',
  '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', '/': '-..-.', '-': '-....-', '(': '-.--.', ')': '-.--.-',
};
const MORSE_REV: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_MAP).map(([k, v]) => [v, k])
);

const HTTP_STATUSES: readonly { code: number; name: string; desc: string }[] = [
  { code: 100, name: 'Continue', desc: 'El servidor recibió los encabezados y el cliente puede enviar el cuerpo.' },
  { code: 101, name: 'Switching Protocols', desc: 'El servidor acepta cambiar de protocolo (ej. WebSocket).' },
  { code: 200, name: 'OK', desc: 'Solicitud procesada correctamente.' },
  { code: 201, name: 'Created', desc: 'Recurso creado correctamente.' },
  { code: 202, name: 'Accepted', desc: 'Solicitud aceptada para procesamiento asíncrono.' },
  { code: 204, name: 'No Content', desc: 'Procesada con éxito sin cuerpo de respuesta.' },
  { code: 206, name: 'Partial Content', desc: 'Respuesta parcial por encabezado Range.' },
  { code: 301, name: 'Moved Permanently', desc: 'Recurso movido permanentemente a una nueva URL.' },
  { code: 302, name: 'Found', desc: 'Redirección temporal.' },
  { code: 304, name: 'Not Modified', desc: 'El recurso en caché sigue vigente.' },
  { code: 307, name: 'Temporary Redirect', desc: 'Redirección temporal conservando el método HTTP.' },
  { code: 308, name: 'Permanent Redirect', desc: 'Redirección permanente conservando el método HTTP.' },
  { code: 400, name: 'Bad Request', desc: 'Sintaxis o parámetros de solicitud inválidos.' },
  { code: 401, name: 'Unauthorized', desc: 'Requiere autenticación válida.' },
  { code: 403, name: 'Forbidden', desc: 'El servidor deniega el acceso al recurso.' },
  { code: 404, name: 'Not Found', desc: 'Recurso no encontrado.' },
  { code: 405, name: 'Method Not Allowed', desc: 'Método HTTP no permitido en este endpoint.' },
  { code: 408, name: 'Request Timeout', desc: 'Tiempo de espera de solicitud agotado.' },
  { code: 409, name: 'Conflict', desc: 'Conflicto con el estado actual del recurso.' },
  { code: 410, name: 'Gone', desc: 'Recurso eliminado permanentemente.' },
  { code: 413, name: 'Payload Too Large', desc: 'Cuerpo de solicitud excede el límite permitido.' },
  { code: 415, name: 'Unsupported Media Type', desc: 'Tipo MIME no soportado.' },
  { code: 418, name: "I'm a teapot", desc: 'RFC 2324 — Código humorístico de tetera.' },
  { code: 422, name: 'Unprocessable Content', desc: 'Entidad sintácticamente válida pero con errores semánticos.' },
  { code: 429, name: 'Too Many Requests', desc: 'Límite de tasa (rate limit) excedido.' },
  { code: 500, name: 'Internal Server Error', desc: 'Error inesperado en el servidor.' },
  { code: 502, name: 'Bad Gateway', desc: 'Respuesta inválida desde un servidor upstream.' },
  { code: 503, name: 'Service Unavailable', desc: 'Servicio temporalmente sobrecargado o en mantenimiento.' },
  { code: 504, name: 'Gateway Timeout', desc: 'El servidor upstream no respondió a tiempo.' },
];

const MIME_TABLE: readonly { ext: string; mime: string; desc: string }[] = [
  { ext: 'html', mime: 'text/html', desc: 'Documento HTML' },
  { ext: 'css', mime: 'text/css', desc: 'Hoja de estilos CSS' },
  { ext: 'js', mime: 'text/javascript', desc: 'JavaScript' },
  { ext: 'mjs', mime: 'text/javascript', desc: 'Módulo ES JavaScript' },
  { ext: 'json', mime: 'application/json', desc: 'Datos JSON' },
  { ext: 'xml', mime: 'application/xml', desc: 'Documento XML' },
  { ext: 'yaml', mime: 'application/yaml', desc: 'Archivo YAML' },
  { ext: 'csv', mime: 'text/csv', desc: 'Valores separados por comas' },
  { ext: 'txt', mime: 'text/plain', desc: 'Texto plano' },
  { ext: 'md', mime: 'text/markdown', desc: 'Documento Markdown' },
  { ext: 'pdf', mime: 'application/pdf', desc: 'Documento PDF' },
  { ext: 'zip', mime: 'application/zip', desc: 'Archivo comprimido ZIP' },
  { ext: 'gz', mime: 'application/gzip', desc: 'Archivo comprimido GZIP' },
  { ext: 'png', mime: 'image/png', desc: 'Imagen PNG' },
  { ext: 'jpg', mime: 'image/jpeg', desc: 'Imagen JPEG' },
  { ext: 'webp', mime: 'image/webp', desc: 'Imagen WebP' },
  { ext: 'avif', mime: 'image/avif', desc: 'Imagen AVIF' },
  { ext: 'svg', mime: 'image/svg+xml', desc: 'Gráfico vectorial SVG' },
  { ext: 'gif', mime: 'image/gif', desc: 'Imagen GIF' },
  { ext: 'ico', mime: 'image/x-icon', desc: 'Icono ICO' },
  { ext: 'mp3', mime: 'audio/mpeg', desc: 'Audio MP3' },
  { ext: 'wav', mime: 'audio/wav', desc: 'Audio WAV' },
  { ext: 'ogg', mime: 'audio/ogg', desc: 'Audio OGG' },
  { ext: 'mp4', mime: 'video/mp4', desc: 'Video MP4' },
  { ext: 'webm', mime: 'video/webm', desc: 'Video WebM' },
  { ext: 'woff2', mime: 'font/woff2', desc: 'Fuente WOFF2' },
  { ext: 'wasm', mime: 'application/wasm', desc: 'Módulo WebAssembly' },
  { ext: 'docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', desc: 'Word DOCX' },
  { ext: 'xlsx', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', desc: 'Excel XLSX' },
  { ext: 'pptx', mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', desc: 'PowerPoint PPTX' },
];

const REGEX_LIBRARY: readonly { name: string; pattern: string; flags: string; example: string }[] = [
  { name: 'Correo electrónico', pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$', flags: 'i', example: 'hola@fluxen.dev' },
  { name: 'URL HTTP/HTTPS', pattern: 'https?:\\/\\/[\\w.-]+(?:\\.[\\w\\.-]+)+[\\w\\-._~:/?#[\\]@!$&\'()*+,;=.]+', flags: 'gi', example: 'https://osmanjimenez.github.io/Fluxen/' },
  { name: 'IPv4', pattern: '^(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)$', flags: '', example: '192.168.1.1' },
  { name: 'UUID v4', pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$', flags: 'i', example: '550e8400-e29b-41d4-a716-446655440000' },
  { name: 'Fecha ISO (YYYY-MM-DD)', pattern: '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$', flags: '', example: '2026-12-10' },
  { name: 'Color Hexadecimal', pattern: '^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$', flags: '', example: '#2563eb' },
  { name: 'Slug URL', pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$', flags: '', example: 'fluxen-universal-toolkit' },
  { name: 'SemVer', pattern: '^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-([0-9A-Za-z-]+(?:\\.[0-9A-Za-z-]+)*))?(?:\\+([0-9A-Za-z-]+(?:\\.[0-9A-Za-z-]+)*))?$', flags: '', example: '1.2.3-beta.1' },
  { name: 'Teléfono Internacional', pattern: '^\\+?[1-9]\\d{1,14}$', flags: '', example: '+573001234567' },
  { name: 'Contraseña Fuerte (8+ chars)', pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z\\d]).{8,}$', flags: '', example: 'Flux3n!2026' },
];

const TRACKING_PARAMS = new Set([
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'fbclid', 'gclid', 'dclid', 'msclkid', 'twclid', 'igshid', 'mc_cid', 'mc_eid',
  'ref', 'ref_src', 'si', 'spm', 'yclid', '_hsenc', '_hsmi', 'mkt_tok',
]);

const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation',
  'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis',
  'aute', 'irure', 'in', 'reprehenderit', 'voluptate', 'velit', 'esse', 'cillum',
  'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non',
  'proident', 'sunt', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est',
];

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function unescapeHtml(str: string): string {
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&amp;/g, '&');
}

function splitWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_\-./\\]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function sortObjectKeys(val: unknown): unknown {
  if (Array.isArray(val)) return val.map(sortObjectKeys);
  if (val && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(val as Record<string, unknown>).sort()) {
      out[k] = sortObjectKeys((val as Record<string, unknown>)[k]);
    }
    return out;
  }
  return val;
}

function flattenObject(obj: unknown, prefix = '', sep = '.', out: Record<string, unknown> = {}): Record<string, unknown> {
  if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
    const entries = Object.entries(obj as Record<string, unknown>);
    if (entries.length === 0 && prefix) {
      out[prefix] = {};
    }
    for (const [k, v] of entries) {
      const next = prefix ? `${prefix}${sep}${k}` : k;
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        flattenObject(v, next, sep, out);
      } else {
        out[next] = v;
      }
    }
  } else if (prefix) {
    out[prefix] = obj;
  }
  return out;
}

function unflattenObject(obj: Record<string, unknown>, sep = '.'): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [flatKey, val] of Object.entries(obj)) {
    const parts = flatKey.split(sep);
    let curr: Record<string, unknown> = result;
    for (let i = 0; i < parts.length - 1; i++) {
      const p = parts[i];
      if (!curr[p] || typeof curr[p] !== 'object') {
        curr[p] = {};
      }
      curr = curr[p] as Record<string, unknown>;
    }
    curr[parts[parts.length - 1]] = val;
  }
  return result;
}

function jsonToTypeScript(value: unknown, rootName = 'Root'): string {
  const interfaces: string[] = [];
  const seen = new Set<string>();

  function inferType(v: unknown, name: string): string {
    if (v === null) return 'null';
    if (Array.isArray(v)) {
      if (v.length === 0) return 'unknown[]';
      const elemTypes = [...new Set(v.map((item) => inferType(item, `${name}Item`)))];
      return elemTypes.length === 1 ? `${elemTypes[0]}[]` : `(${elemTypes.join(' | ')})[]`;
    }
    if (typeof v === 'object') {
      const safeName = name.replace(/[^a-zA-Z0-9]/g, '').replace(/^(\d)/, '_$1') || 'Item';
      const typeName = safeName.charAt(0).toUpperCase() + safeName.slice(1);
      if (!seen.has(typeName)) {
        seen.add(typeName);
        const lines = Object.entries(v as Record<string, unknown>).map(([k, val]) => {
          const propKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
          return `  ${propKey}: ${inferType(val, k)};`;
        });
        interfaces.push(`export interface ${typeName} {\n${lines.join('\n')}\n}`);
      }
      return typeName;
    }
    return typeof v;
  }

  const rootType = inferType(value, rootName);
  if (interfaces.length === 0) {
    return `export type ${rootName} = ${rootType};`;
  }
  return interfaces.reverse().join('\n\n');
}

function jsonToSchema(value: unknown): Record<string, unknown> {
  if (value === null) return { type: 'null' };
  if (Array.isArray(value)) {
    return {
      type: 'array',
      items: value.length > 0 ? jsonToSchema(value[0]) : {},
    };
  }
  if (typeof value === 'object') {
    const props: Record<string, unknown> = {};
    const required: string[] = [];
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      props[k] = jsonToSchema(v);
      if (v !== null && v !== undefined) required.push(k);
    }
    return { type: 'object', properties: props, required };
  }
  if (typeof value === 'number') {
    return { type: Number.isInteger(value) ? 'integer' : 'number' };
  }
  return { type: typeof value };
}

function evaluateJsonPath(data: unknown, expr: string): unknown[] {
  const clean = expr.trim().replace(/^\$\.?/, '');
  if (!clean) return [data];
  const segments = clean.split('.').filter(Boolean);
  let current: unknown[] = [data];
  for (const seg of segments) {
    const next: unknown[] = [];
    const arrMatch = seg.match(/^([^\[]*)\[(\*|\d+)\]$/);
    for (const item of current) {
      if (arrMatch) {
        const key = arrMatch[1];
        const idx = arrMatch[2];
        const target = key ? (item && typeof item === 'object' ? (item as Record<string, unknown>)[key] : undefined) : item;
        if (Array.isArray(target)) {
          if (idx === '*') next.push(...target);
          else if (Number(idx) < target.length) next.push(target[Number(idx)]);
        }
      } else if (seg === '*') {
        if (Array.isArray(item)) next.push(...item);
        else if (item && typeof item === 'object') next.push(...Object.values(item as Record<string, unknown>));
      } else if (item && typeof item === 'object' && seg in (item as Record<string, unknown>)) {
        next.push((item as Record<string, unknown>)[seg]);
      }
    }
    current = next;
  }
  return current;
}

function toYaml(val: unknown, indent = 0): string {
  const pad = '  '.repeat(indent);
  if (val === null || val === undefined) return 'null';
  if (typeof val === 'boolean' || typeof val === 'number') return String(val);
  if (typeof val === 'string') {
    return /[:#\n"'{}[\],&*?|<>!%@`]/.test(val) || val === '' ? JSON.stringify(val) : val;
  }
  if (Array.isArray(val)) {
    if (val.length === 0) return '[]';
    return val
      .map((item) => {
        const rendered = toYaml(item, indent + 1);
        return typeof item === 'object' && item !== null
          ? `${pad}-\n${rendered}`
          : `${pad}- ${rendered}`;
      })
      .join('\n');
  }
  const entries = Object.entries(val as Record<string, unknown>);
  if (entries.length === 0) return '{}';
  return entries
    .map(([k, v]) => {
      if (v && typeof v === 'object' && ((Array.isArray(v) && v.length > 0) || (!Array.isArray(v) && Object.keys(v).length > 0))) {
        return `${pad}${k}:\n${toYaml(v, indent + 1)}`;
      }
      return `${pad}${k}: ${toYaml(v, indent + 1)}`;
    })
    .join('\n');
}

function parseSimpleYaml(yaml: string): unknown {
  const trimmed = yaml.trim();
  if (!trimmed) return {};
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return JSON.parse(trimmed);
  }
  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith('#'));
  const root: Record<string, unknown> = {};
  const stack: { indent: number; obj: Record<string, unknown> }[] = [{ indent: -1, obj: root }];

  for (const line of lines) {
    const indent = line.search(/\S/);
    const content = line.trim();
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
      stack.pop();
    }
    const parent = stack[stack.length - 1].obj;
    const colon = content.indexOf(':');
    if (colon === -1) continue;
    const key = content.slice(0, colon).trim().replace(/^["']|["']$/g, '');
    const rawVal = content.slice(colon + 1).trim();
    if (!rawVal) {
      const child: Record<string, unknown> = {};
      parent[key] = child;
      stack.push({ indent, obj: child });
    } else if (rawVal === 'true' || rawVal === 'false') {
      parent[key] = rawVal === 'true';
    } else if (rawVal === 'null' || rawVal === '~') {
      parent[key] = null;
    } else if (/^-?\d+(\.\d+)?$/.test(rawVal)) {
      parent[key] = Number(rawVal);
    } else {
      parent[key] = rawVal.replace(/^["']|["']$/g, '');
    }
  }
  return root;
}

function formatSql(sql: string): string {
  const keywords = [
    'SELECT', 'FROM', 'WHERE', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'JOIN',
    'ON', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'INSERT INTO', 'VALUES',
    'UPDATE', 'SET', 'DELETE FROM', 'CREATE TABLE', 'AND', 'OR', 'UNION ALL', 'UNION',
  ];
  let out = sql.replace(/\s+/g, ' ').trim();
  for (const kw of keywords) {
    const re = new RegExp(`\\b${kw.replace(' ', '\\s+')}\\b`, 'gi');
    const prefix = kw === 'AND' || kw === 'OR' ? '\n  ' : '\n';
    out = out.replace(re, `${prefix}${kw}`);
  }
  return out.trim();
}

function formatXml(xml: string): string {
  const cleaned = xml.replace(/>\s+</g, '><').trim();
  const tokens = cleaned.replace(/(>)(<)(\/*)/g, '$1\n$2$3').split('\n');
  let indent = 0;
  return tokens
    .map((node) => {
      if (/^<\/\w/.test(node)) indent = Math.max(0, indent - 1);
      const line = '  '.repeat(indent) + node;
      if (/^<\w[^>]*[^/]>$/.test(node) && !/^<\w[^>]*>.*<\/\w+>$/.test(node)) {
        indent++;
      }
      return line;
    })
    .join('\n');
}

function computeLineDiff(left: string, right: string): { text: string; added: number; removed: number; unchanged: number } {
  const a = left.split(/\r?\n/);
  const b = right.split(/\r?\n/);
  const out: string[] = [];
  let added = 0;
  let removed = 0;
  let unchanged = 0;
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i++) {
    const la = a[i];
    const lb = b[i];
    if (la === lb) {
      if (la !== undefined) {
        out.push(`  ${la}`);
        unchanged++;
      }
    } else {
      if (la !== undefined) {
        out.push(`- ${la}`);
        removed++;
      }
      if (lb !== undefined) {
        out.push(`+ ${lb}`);
        added++;
      }
    }
  }
  return { text: out.join('\n'), added, removed, unchanged };
}

function markdownToHtml(md: string): string {
  const lines = md.split(/\r?\n/);
  const html: string[] = [];
  let inCode = false;
  let inList = false;

  const inline = (s: string) =>
    escapeHtml(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/~~([^~]+)~~/g, '<del>$1</del>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      html.push(inCode ? '</code></pre>' : '<pre><code>');
      inCode = !inCode;
      continue;
    }
    if (inCode) {
      html.push(escapeHtml(line));
      continue;
    }
    const hMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (hMatch) {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      const lvl = hMatch[1].length;
      html.push(`<h${lvl}>${inline(hMatch[2])}</h${lvl}>`);
    } else if (/^[-*+]\s+/.test(line.trim())) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${inline(line.trim().replace(/^[-*+]\s+/, ''))}</li>`);
    } else if (/^>\s+/.test(line.trim())) {
      html.push(`<blockquote>${inline(line.trim().replace(/^>\s+/, ''))}</blockquote>`);
    } else if (/^(-{3,}|\*{3,})$/.test(line.trim())) {
      html.push('<hr />');
    } else if (line.trim() === '') {
      if (inList) {
        html.push('</ul>');
        inList = false;
      }
    } else {
      html.push(`<p>${inline(line)}</p>`);
    }
  }
  if (inList) html.push('</ul>');
  if (inCode) html.push('</code></pre>');
  return html.join('\n');
}

function htmlToMarkdown(html: string): string {
  return html
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '# $1\n\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '## $1\n\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '### $1\n\n')
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
    .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**')
    .replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, '*$1*')
    .replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, '*$1*')
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`')
    .replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function base32Encode(str: string): string {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const bytes = new TextEncoder().encode(str);
  let bits = 0;
  let value = 0;
  let output = '';
  for (const b of bytes) {
    value = (value << 8) | b;
    bits += 8;
    while (bits >= 5) {
      output += alphabet[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += alphabet[(value << (5 - bits)) & 31];
  }
  while (output.length % 8 !== 0) output += '=';
  return output;
}

function toFancyUnicode(text: string, style: string): string {
  const mapChar = (ch: string, upperStart: number, lowerStart: number): string => {
    const c = ch.charCodeAt(0);
    if (c >= 65 && c <= 90) return String.fromCodePoint(upperStart + (c - 65));
    if (c >= 97 && c <= 122) return String.fromCodePoint(lowerStart + (c - 97));
    return ch;
  };
  switch (style) {
    case 'bold':
      return [...text].map((c) => mapChar(c, 0x1d400, 0x1d41a)).join('');
    case 'italic':
      return [...text].map((c) => (c === 'h' ? 'ℎ' : mapChar(c, 0x1d434, 0x1d44e))).join('');
    case 'cursive':
      return [...text].map((c) => mapChar(c, 0x1d4d0, 0x1d4ea)).join('');
    case 'strikethrough':
      return [...text].map((c) => `${c}\u0336`).join('');
    case 'bubble':
      return [...text].map((c) => mapChar(c, 0x24b6, 0x24d0)).join('');
    case 'small-caps': {
      const sc = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ';
      return [...text]
        .map((c) => {
          const idx = c.toLowerCase().charCodeAt(0) - 97;
          return idx >= 0 && idx < 26 ? sc[idx] : c;
        })
        .join('');
    }
    case 'upside-down': {
      const normal = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,?!';
      const flipped = 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz∀qƆpƎℲפHIſʞ˥WNOԀQɹS┴∩ΛMX⅄Z0ƖᄅƐㄣϛ9ㄥ86˙\'¿¡';
      return [...text]
        .reverse()
        .map((c) => {
          const i = normal.indexOf(c);
          return i >= 0 ? flipped[i] : c;
        })
        .join('');
    }
    case 'fancy-to-plain':
      return text.normalize('NFKD').replace(/[\u0300-\u036f\u0336]/g, '');
    default:
      return [...text].map((c) => mapChar(c, 0x1d5a0, 0x1d5ba)).join('');
  }
}

function explainCron(expr: string): string {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) {
    throw new Error('Una expresión Cron estándar requiere exactamente 5 campos: minuto hora día-mes mes día-semana.');
  }
  const [min, hr, dom, mon, dow] = parts;
  const desc = [
    `Minuto: ${min === '*' ? 'cada minuto' : min}`,
    `Hora: ${hr === '*' ? 'cada hora' : hr}`,
    `Día del mes: ${dom === '*' ? 'todos los días' : dom}`,
    `Mes: ${mon === '*' ? 'todos los meses' : mon}`,
    `Día de la semana: ${dow === '*' ? 'cualquier día' : dow}`,
  ];
  return `Expresión válida (${parts.join(' ')})\n\n${desc.join('\n')}`;
}

export function runDevTextOperation(
  operationId: string,
  input: string,
  params: Readonly<Record<string, unknown>> = {}
): DevTextOutput {
  const text = input ?? '';
  const secondary = String(params['secondaryInput'] ?? '');
  const indent = Number(params['indent'] ?? 2);

  switch (operationId) {
    // --- JSON ---
    case 'json-formatter':
    case 'json-studio':
    case 'json-viewer': {
      const parsed = JSON.parse(text);
      const formatted = JSON.stringify(parsed, null, indent);
      const keys = typeof parsed === 'object' && parsed !== null ? Object.keys(parsed).length : 0;
      return { text: formatted, stats: { Claves: keys, Caracteres: formatted.length }, mimeType: 'application/json', fileName: 'formatted.json' };
    }
    case 'json-minifier': {
      const parsed = JSON.parse(text);
      const minified = JSON.stringify(parsed);
      return { text: minified, stats: { Original: text.length, Minificado: minified.length }, mimeType: 'application/json', fileName: 'minified.json' };
    }
    case 'json-validator': {
      const parsed = JSON.parse(text);
      const type = Array.isArray(parsed) ? `Array (${parsed.length} elementos)` : typeof parsed;
      return { text: `JSON válido.\nTipo raíz: ${type}\n\n${JSON.stringify(parsed, null, 2)}`, stats: { Estado: 'Válido', Tipo: type } };
    }
    case 'json-sort-keys': {
      const parsed = sortObjectKeys(JSON.parse(text));
      return { text: JSON.stringify(parsed, null, indent), mimeType: 'application/json', fileName: 'sorted.json' };
    }
    case 'json-flatten': {
      const sep = String(params['separator'] ?? '.');
      const flat = flattenObject(JSON.parse(text), '', sep);
      return { text: JSON.stringify(flat, null, indent), mimeType: 'application/json', fileName: 'flattened.json' };
    }
    case 'json-unflatten': {
      const sep = String(params['separator'] ?? '.');
      const unflat = unflattenObject(JSON.parse(text) as Record<string, unknown>, sep);
      return { text: JSON.stringify(unflat, null, indent), mimeType: 'application/json', fileName: 'unflattened.json' };
    }
    case 'json-escape':
      return { text: JSON.stringify(text) };
    case 'json-unescape':
      return { text: String(JSON.parse(text.startsWith('"') ? text : `"${text}"`)) };
    case 'json-to-typescript': {
      const rootName = String(params['rootName'] ?? 'RootModel');
      return { text: jsonToTypeScript(JSON.parse(text), rootName), mimeType: 'text/plain', fileName: `${rootName}.ts` };
    }
    case 'json-schema': {
      const schema = { $schema: 'https://json-schema.org/draft/2020-12/schema', ...jsonToSchema(JSON.parse(text)) };
      return { text: JSON.stringify(schema, null, 2), mimeType: 'application/json', fileName: 'schema.json' };
    }
    case 'json-path': {
      const expr = String(params['expression'] ?? '$');
      const matches = evaluateJsonPath(JSON.parse(text), expr);
      return { text: JSON.stringify(matches, null, 2), stats: { Coincidencias: matches.length } };
    }
    case 'json-to-sql': {
      const table = String(params['tableName'] ?? 'records').replace(/[^a-zA-Z0-9_]/g, '');
      const parsed = JSON.parse(text);
      const rows = Array.isArray(parsed) ? parsed : [parsed];
      const stmts = rows.map((row: Record<string, unknown>) => {
        const cols = Object.keys(row);
        const vals = cols.map((c) => {
          const v = row[c];
          if (v === null || v === undefined) return 'NULL';
          if (typeof v === 'number' || typeof v === 'boolean') return String(v);
          return `'${String(v).replace(/'/g, "''")}'`;
        });
        return `INSERT INTO ${table} (${cols.join(', ')}) VALUES (${vals.join(', ')});`;
      });
      return { text: stmts.join('\n'), stats: { Sentencias: stmts.length }, mimeType: 'text/sql', fileName: `${table}.sql` };
    }
    case 'yaml-json': {
      const mode = String(params['direction'] ?? 'auto');
      const isJson = mode === 'json-to-yaml' || (mode === 'auto' && (text.trim().startsWith('{') || text.trim().startsWith('[')));
      if (isJson) {
        return { text: toYaml(JSON.parse(text)), mimeType: 'text/yaml', fileName: 'output.yaml' };
      }
      return { text: JSON.stringify(parseSimpleYaml(text), null, 2), mimeType: 'application/json', fileName: 'output.json' };
    }
    case 'yaml-formatter':
      return { text: toYaml(parseSimpleYaml(text)), mimeType: 'text/yaml', fileName: 'formatted.yaml' };

    // --- CODE FORMATTERS / VALIDATORS ---
    case 'sql-formatter':
      return { text: formatSql(text), mimeType: 'text/sql', fileName: 'formatted.sql' };
    case 'sql-minifier':
      return { text: text.replace(/--.*$/gm, '').replace(/\s+/g, ' ').trim(), mimeType: 'text/sql' };
    case 'xml-formatter':
    case 'xml-validator': {
      const formatted = formatXml(text);
      const opens = (text.match(/<([a-zA-Z][\w:-]*)(?:\s[^>]*)?>/g) ?? []).filter((t) => !t.endsWith('/>')).length;
      const closes = (text.match(/<\/[a-zA-Z][\w:-]*>/g) ?? []).length;
      const valid = opens === closes;
      return {
        text: operationId === 'xml-validator' ? `${valid ? 'XML bien formado (etiquetas balanceadas).' : `Advertencia: ${opens} etiquetas abiertas vs ${closes} cerradas.`}\n\n${formatted}` : formatted,
        stats: { EtiquetasAbiertas: opens, EtiquetasCerradas: closes },
        mimeType: 'application/xml',
        fileName: 'formatted.xml',
      };
    }

    // --- DIFF ---
    case 'diff-checker':
    case 'text-diff':
    case 'json-diff':
    case 'markdown-diff': {
      const l = operationId === 'json-diff' ? JSON.stringify(sortObjectKeys(JSON.parse(text || '{}')), null, 2) : text;
      const r = operationId === 'json-diff' ? JSON.stringify(sortObjectKeys(JSON.parse(secondary || '{}')), null, 2) : secondary;
      const diff = computeLineDiff(l, r);
      return { text: diff.text, stats: { Añadidas: diff.added, Eliminadas: diff.removed, Iguales: diff.unchanged } };
    }

    // --- REGEX ---
    case 'regex-tester':
    case 'regex-match-extractor': {
      const pattern = String(params['pattern'] ?? '\\w+');
      const flags = String(params['flags'] ?? 'g');
      if (text.length > 200000) throw new Error('Entrada demasiado grande para evaluación interactiva de regex (máx. 200 KB).');
      const safeFlags = flags.includes('g') ? flags : `${flags}g`;
      const re = new RegExp(pattern, safeFlags);
      const matches = [...text.matchAll(re)].slice(0, 500);
      const lines = matches.map((m, i) => `#${i + 1} [pos ${m.index}]: ${m[0]}${m.length > 1 ? ` | grupos: ${m.slice(1).join(', ')}` : ''}`);
      return {
        text: matches.length ? lines.join('\n') : 'Sin coincidencias.',
        stats: { Coincidencias: matches.length },
      };
    }
    case 'regex-escape':
      return { text: text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') };
    case 'regex-splitter': {
      const pattern = String(params['pattern'] ?? '[,;\\s]+');
      const parts = text.split(new RegExp(pattern, 'g')).filter((p) => p !== '');
      return { text: parts.join('\n'), stats: { Segmentos: parts.length } };
    }
    case 'regex-library': {
      const q = text.trim().toLowerCase();
      const filtered = REGEX_LIBRARY.filter(
        (r) => !q || r.name.toLowerCase().includes(q) || r.pattern.toLowerCase().includes(q)
      );
      return {
        text: filtered.map((r) => `• ${r.name}\n  Patrón: /${r.pattern}/${r.flags}\n  Ejemplo: ${r.example}`).join('\n\n'),
        stats: { Patrones: filtered.length },
      };
    }

    // --- ENCODERS / DECODERS ---
    case 'base64': {
      const bytes = new TextEncoder().encode(text);
      let bin = '';
      bytes.forEach((b) => (bin += String.fromCharCode(b)));
      return { text: btoa(bin) };
    }
    case 'base64-decode': {
      const bin = atob(text.trim());
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return { text: new TextDecoder().decode(bytes) };
    }
    case 'base32-encoder':
      return { text: base32Encode(text) };
    case 'url-encoder':
      return { text: encodeURIComponent(text) };
    case 'url-decoder':
      return { text: decodeURIComponent(text) };
    case 'html-entities':
      return { text: escapeHtml(text) };
    case 'html-decode':
      return { text: unescapeHtml(text) };
    case 'hex-encoder':
      return { text: Array.from(new TextEncoder().encode(text)).map((b) => b.toString(16).padStart(2, '0')).join(' ') };
    case 'hex-decoder': {
      const clean = text.replace(/[^0-9a-fA-F]/g, '');
      const bytes = new Uint8Array(Math.floor(clean.length / 2));
      for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
      return { text: new TextDecoder().decode(bytes) };
    }
    case 'binary-converter': {
      if (/^[01\s]+$/.test(text.trim()) && text.trim().length >= 8) {
        const bytes = text.trim().split(/\s+/).map((b) => parseInt(b, 2));
        return { text: new TextDecoder().decode(new Uint8Array(bytes)) };
      }
      return { text: Array.from(new TextEncoder().encode(text)).map((b) => b.toString(2).padStart(8, '0')).join(' ') };
    }
    case 'ascii-converter':
      return { text: [...text].map((c) => `${c} -> ${c.charCodeAt(0)} (0x${c.charCodeAt(0).toString(16).toUpperCase()})`).join('\n') };
    case 'octal-converter':
      return { text: Array.from(new TextEncoder().encode(text)).map((b) => b.toString(8).padStart(3, '0')).join(' ') };
    case 'unicode-converter':
    case 'code-point-converter':
      return {
        text: [...text]
          .map((c) => {
            const cp = c.codePointAt(0)!;
            return `${c}  U+${cp.toString(16).toUpperCase().padStart(4, '0')}  \\u{${cp.toString(16)}}`;
          })
          .join('\n'),
      };
    case 'unicode-inspector': {
      const chars = [...text];
      const invisible = chars.filter((c) => /[\u200B-\u200F\uFEFF\u00A0\u2028\u2029\u00AD]/.test(c)).length;
      const lines = chars.slice(0, 200).map((c, idx) => {
        const cp = c.codePointAt(0)!;
        const hex = `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`;
        const utf8 = Array.from(new TextEncoder().encode(c)).map((b) => b.toString(16).padStart(2, '0')).join(' ');
        return `#${idx + 1} "${c === '\n' ? '\\n' : c === '\t' ? '\\t' : c}"  ${hex}  UTF-8:[${utf8}]`;
      });
      return { text: lines.join('\n'), stats: { Caracteres: chars.length, Invisibles: invisible } };
    }
    case 'rot13':
      return {
        text: text.replace(/[a-zA-Z]/g, (c) => {
          const base = c <= 'Z' ? 65 : 97;
          return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
        }),
      };
    case 'morse-code': {
      if (/^[.\-\s/]+$/.test(text.trim())) {
        return {
          text: text
            .trim()
            .split(/\s*\/\s*/)
            .map((word) => word.split(/\s+/).map((code) => MORSE_REV[code] ?? '').join(''))
            .join(' '),
        };
      }
      return {
        text: text
          .toUpperCase()
          .split(/\s+/)
          .map((w) => [...w].map((c) => MORSE_MAP[c] ?? '').filter(Boolean).join(' '))
          .join(' / '),
      };
    }

    // --- DEV UTILITIES ---
    case 'uuid-generator': {
      const count = Math.min(100, Math.max(1, Number(params['count'] ?? 5)));
      const list = Array.from({ length: count }, () => crypto.randomUUID());
      return { text: list.join('\n'), stats: { Generados: count } };
    }
    case 'nanoid-generator': {
      const count = Math.min(100, Math.max(1, Number(params['count'] ?? 5)));
      const len = Math.min(64, Math.max(6, Number(params['length'] ?? 21)));
      const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-';
      const list = Array.from({ length: count }, () => {
        const bytes = new Uint8Array(len);
        crypto.getRandomValues(bytes);
        return Array.from(bytes, (b) => alphabet[b & 63]).join('');
      });
      return { text: list.join('\n'), stats: { Generados: count, Longitud: len } };
    }
    case 'timestamp-converter':
    case 'unix-timestamp': {
      const trimmed = text.trim();
      const date = !trimmed
        ? new Date()
        : /^\d{10,13}$/.test(trimmed)
          ? new Date(trimmed.length === 10 ? Number(trimmed) * 1000 : Number(trimmed))
          : new Date(trimmed);
      if (Number.isNaN(date.getTime())) throw new Error('Fecha o timestamp Unix inválido.');
      return {
        text: [
          `Unix (segundos): ${Math.floor(date.getTime() / 1000)}`,
          `Unix (milisegundos): ${date.getTime()}`,
          `ISO 8601 (UTC): ${date.toISOString()}`,
          `UTC: ${date.toUTCString()}`,
          `Local: ${date.toLocaleString('es-ES')}`,
        ].join('\n'),
      };
    }
    case 'cron-helper':
      return { text: explainCron(text || '0 9 * * 1-5') };
    case 'http-status': {
      const q = text.trim().toLowerCase();
      const matches = HTTP_STATUSES.filter(
        (s) => !q || String(s.code).includes(q) || s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)
      );
      return {
        text: matches.map((s) => `${s.code} ${s.name} — ${s.desc}`).join('\n'),
        stats: { Códigos: matches.length },
      };
    }
    case 'mime-lookup': {
      const q = text.trim().toLowerCase().replace(/^\./, '');
      const matches = MIME_TABLE.filter(
        (m) => !q || m.ext.includes(q) || m.mime.includes(q) || m.desc.toLowerCase().includes(q)
      );
      return {
        text: matches.map((m) => `.${m.ext.padEnd(6)} -> ${m.mime} (${m.desc})`).join('\n'),
        stats: { Resultados: matches.length },
      };
    }
    case 'url-cleaner':
    case 'utm-cleaner': {
      const u = new URL(text.trim());
      let removed = 0;
      for (const k of [...u.searchParams.keys()]) {
        if (TRACKING_PARAMS.has(k.toLowerCase()) || k.toLowerCase().startsWith('utm_')) {
          u.searchParams.delete(k);
          removed++;
        }
      }
      return { text: u.toString(), stats: { RastreadoresEliminados: removed } };
    }
    case 'url-parser': {
      const u = new URL(text.trim());
      const paramsList = [...u.searchParams.entries()].map(([k, v]) => `  ${k} = ${v}`);
      return {
        text: [
          `Protocolo: ${u.protocol}`,
          `Host: ${u.hostname}`,
          `Puerto: ${u.port || '(por defecto)'}`,
          `Ruta: ${u.pathname}`,
          `Hash: ${u.hash || '(ninguno)'}`,
          `Parámetros (${paramsList.length}):`,
          ...(paramsList.length ? paramsList : ['  (ninguno)']),
        ].join('\n'),
      };
    }
    case 'query-string-builder': {
      const lines = text.split(/\r?\n/).filter((l) => l.includes('='));
      const sp = new URLSearchParams();
      for (const line of lines) {
        const idx = line.indexOf('=');
        sp.append(line.slice(0, idx).trim(), line.slice(idx + 1).trim());
      }
      return { text: `?${sp.toString()}`, stats: { Parámetros: lines.length } };
    }
    case 'user-agent':
    case 'browser-info': {
      const ua = text.trim() || (typeof navigator !== 'undefined' ? navigator.userAgent : 'Node/Vitest');
      const info = [
        `User-Agent: ${ua}`,
        `Plataforma: ${typeof navigator !== 'undefined' ? navigator.platform : 'N/A'}`,
        `Idioma: ${typeof navigator !== 'undefined' ? navigator.language : 'N/A'}`,
        `Núcleos CPU: ${typeof navigator !== 'undefined' ? navigator.hardwareConcurrency ?? 'N/A' : 'N/A'}`,
        `En línea: ${typeof navigator !== 'undefined' ? (navigator.onLine ? 'Sí' : 'No') : 'N/A'}`,
        `Pantalla: ${typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight} (DPR ${window.devicePixelRatio})` : 'N/A'}`,
      ];
      return { text: info.join('\n') };
    }
    case 'keyboard-tester':
      return {
        text: text
          ? `Última entrada capturada: "${text}"\nCódigos: ${[...text].map((c) => c.charCodeAt(0)).join(', ')}`
          : 'Escribe en el cuadro de entrada para inspeccionar teclas y códigos de carácter en tiempo real.',
      };

    // --- CASE CONVERTERS ---
    case 'camel-case': {
      const w = splitWords(text);
      return { text: w.map((s, i) => (i === 0 ? s.toLowerCase() : s.charAt(0).toUpperCase() + s.slice(1).toLowerCase())).join('') };
    }
    case 'pascal-case':
      return { text: splitWords(text).map((s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()).join('') };
    case 'snake-case':
      return { text: splitWords(text).map((s) => s.toLowerCase()).join('_') };
    case 'kebab-case':
    case 'slug-generator':
      return {
        text: text
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, ''),
      };
    case 'constant-case':
      return { text: splitWords(text).map((s) => s.toUpperCase()).join('_') };
    case 'dot-case':
      return { text: splitWords(text).map((s) => s.toLowerCase()).join('.') };
    case 'path-case':
      return { text: splitWords(text).map((s) => s.toLowerCase()).join('/') };
    case 'lowercase':
      return { text: text.toLowerCase() };
    case 'uppercase':
      return { text: text.toUpperCase() };
    case 'title-case':
      return { text: text.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()) };
    case 'sentence-case':
      return { text: text.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase()) };
    case 'case-converter': {
      const mode = String(params['mode'] ?? 'title');
      return runDevTextOperation(`${mode}-case`, text, params);
    }

    // --- MARKDOWN & TEXT ---
    case 'markdown-editor':
    case 'markdown-preview':
    case 'markdown-to-html': {
      const html = markdownToHtml(text);
      return { text: html, htmlPreview: html, mimeType: 'text/html', fileName: 'document.html' };
    }
    case 'html-to-markdown':
      return { text: htmlToMarkdown(text), mimeType: 'text/markdown', fileName: 'document.md' };
    case 'markdown-toc': {
      const headings = text.split(/\r?\n/).map((l) => l.match(/^(#{1,6})\s+(.+)$/)).filter(Boolean) as RegExpMatchArray[];
      const toc = headings.map((h) => {
        const lvl = h[1].length;
        const title = h[2].trim();
        const slug = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
        return `${'  '.repeat(lvl - 1)}- [${title}](#${slug})`;
      });
      return { text: toc.join('\n') || 'No se encontraron encabezados Markdown (#).', stats: { Encabezados: headings.length } };
    }
    case 'markdown-link-extractor': {
      const links = [...text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((m) => `${m[1]} -> ${m[2]}`);
      return { text: links.join('\n') || 'No se encontraron enlaces Markdown.', stats: { Enlaces: links.length } };
    }
    case 'markdown-formatter':
      return {
        text: text
          .replace(/[ \t]+$/gm, '')
          .replace(/\n{3,}/g, '\n\n')
          .replace(/^(#{1,6})([^#\s])/gm, '$1 $2')
          .trim(),
      };
    case 'word-counter':
    case 'character-counter':
    case 'reading-time':
    case 'text-analyzer':
    case 'sentence-counter':
    case 'paragraph-counter':
    case 'line-counter': {
      const words = text.trim() ? text.trim().split(/\s+/) : [];
      const chars = [...text].length;
      const charsNoSpaces = text.replace(/\s/g, '').length;
      const lines = text ? text.split(/\r?\n/).length : 0;
      const paragraphs = text.trim() ? text.trim().split(/\n\s*\n/).length : 0;
      const sentences = text.trim() ? text.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
      const readMin = Math.max(1, Math.ceil(words.length / 200));
      const speakMin = Math.max(1, Math.ceil(words.length / 130));
      return {
        text: [
          `Palabras: ${words.length}`,
          `Caracteres (con espacios): ${chars}`,
          `Caracteres (sin espacios): ${charsNoSpaces}`,
          `Oraciones: ${sentences}`,
          `Párrafos: ${paragraphs}`,
          `Líneas: ${lines}`,
          `Tiempo de lectura (~200 ppm): ${readMin} min`,
          `Tiempo de locución (~130 ppm): ${speakMin} min`,
        ].join('\n'),
        stats: { Palabras: words.length, Caracteres: chars, Líneas: lines, LecturaMin: readMin },
      };
    }
    case 'text-cleaner':
      return { text: text.replace(/<[^>]+>/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim() };
    case 'remove-duplicate-lines': {
      const seen = new Set<string>();
      const out = text.split(/\r?\n/).filter((l) => {
        if (seen.has(l)) return false;
        seen.add(l);
        return true;
      });
      return { text: out.join('\n'), stats: { LíneasÚnicas: out.length } };
    }
    case 'sort-lines': {
      const desc = params['order'] === 'desc';
      const lines = text.split(/\r?\n/).sort((a, b) => a.localeCompare(b));
      if (desc) lines.reverse();
      return { text: lines.join('\n') };
    }
    case 'reverse-lines':
      return { text: text.split(/\r?\n/).reverse().join('\n') };
    case 'shuffle-lines': {
      const lines = text.split(/\r?\n/);
      for (let i = lines.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lines[i], lines[j]] = [lines[j], lines[i]];
      }
      return { text: lines.join('\n') };
    }
    case 'remove-empty-lines':
      return { text: text.split(/\r?\n/).filter((l) => l.trim().length > 0).join('\n') };
    case 'trim-whitespace':
      return { text: text.split(/\r?\n/).map((l) => l.trim()).join('\n') };
    case 'remove-extra-spaces':
      return { text: text.replace(/[ \t]{2,}/g, ' ').trim() };
    case 'strip-html-tags':
      return { text: text.replace(/<[^>]+>/g, '') };
    case 'smart-quotes':
      return { text: text.replace(/"([^"]*)"/g, '“$1”').replace(/'([^']*)'/g, '‘$1’') };
    case 'line-numbers':
      return { text: text.split(/\r?\n/).map((l, i) => `${String(i + 1).padStart(3, ' ')} | ${l}`).join('\n') };
    case 'find-replace': {
      const find = String(params['find'] ?? '');
      const replace = String(params['replace'] ?? '');
      if (!find) return { text };
      return { text: text.split(find).join(replace) };
    }
    case 'whitespace-visualizer':
      return { text: text.replace(/ /g, '·').replace(/\t/g, '→\t').replace(/\r/g, '␍').replace(/\n/g, '↵\n') };
    case 'extract-urls': {
      const found = [...new Set(text.match(/https?:\/\/[^\s"'<>]+/gi) ?? [])];
      return { text: found.join('\n') || 'Sin URLs detectadas.', stats: { URLs: found.length } };
    }
    case 'extract-emails': {
      const found = [...new Set(text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) ?? [])];
      return { text: found.join('\n') || 'Sin correos detectados.', stats: { Correos: found.length } };
    }
    case 'extract-hashtags': {
      const found = [...new Set(text.match(/#[\p{L}\p{N}_]+/gu) ?? [])];
      return { text: found.join('\n') || 'Sin hashtags detectados.', stats: { Hashtags: found.length } };
    }
    case 'extract-mentions': {
      const found = [...new Set(text.match(/@[a-zA-Z0-9_.-]+/g) ?? [])];
      return { text: found.join('\n') || 'Sin menciones detectadas.', stats: { Menciones: found.length } };
    }
    case 'extract-numbers': {
      const found = text.match(/-?\d+(?:[.,]\d+)?/g) ?? [];
      return { text: found.join('\n') || 'Sin números detectados.', stats: { Números: found.length } };
    }
    case 'extract-phone-numbers': {
      const found = [...new Set(text.match(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)?\d{3,4}[\s.-]?\d{3,4}/g) ?? [])];
      return { text: found.join('\n') || 'Sin teléfonos detectados.', stats: { Teléfonos: found.length } };
    }
    case 'duplicate-word-finder':
    case 'repeated-phrase-finder': {
      const words = (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
      const freq = new Map<string, number>();
      for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);
      const dups = [...freq.entries()].filter(([, c]) => c > 1).sort((a, b) => b[1] - a[1]);
      return {
        text: dups.map(([w, c]) => `${w}: ${c} veces`).join('\n') || 'No se encontraron repeticiones.',
        stats: { Repetidas: dups.length },
      };
    }
    case 'lorem-ipsum': {
      const paragraphs = Math.min(20, Math.max(1, Number(params['paragraphs'] ?? 3)));
      const out: string[] = [];
      for (let p = 0; p < paragraphs; p++) {
        const sentence: string[] = [];
        for (let w = 0; w < 42; w++) {
          sentence.push(LOREM_WORDS[(p * 17 + w) % LOREM_WORDS.length]);
        }
        sentence[0] = sentence[0].charAt(0).toUpperCase() + sentence[0].slice(1);
        out.push(`${sentence.join(' ')}.`);
      }
      return { text: out.join('\n\n'), stats: { Párrafos: paragraphs } };
    }
    case 'fancy-text-generator':
    case 'bold-text-generator':
    case 'italic-text-generator':
    case 'cursive-text-generator':
    case 'strikethrough-text':
    case 'upside-down-text':
    case 'small-caps-text':
    case 'bubble-text':
    case 'fancy-to-plain-text': {
      const styleMap: Record<string, string> = {
        'bold-text-generator': 'bold',
        'italic-text-generator': 'italic',
        'cursive-text-generator': 'cursive',
        'strikethrough-text': 'strikethrough',
        'upside-down-text': 'upside-down',
        'small-caps-text': 'small-caps',
        'bubble-text': 'bubble',
        'fancy-to-plain-text': 'fancy-to-plain',
      };
      const style = styleMap[operationId] ?? String(params['style'] ?? 'bold');
      return { text: toFancyUnicode(text, style) };
    }
    case 'text-redactor': {
      const mask = String(params['mask'] ?? '[REDACTADO]');
      const redacted = text
        .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, mask)
        .replace(/\b(?:\d[ -]*?){13,16}\b/g, mask)
        .replace(/\+?\d[\d\s.-]{7,14}\d/g, mask);
      return { text: redacted };
    }

    // --- SOCIAL TEXT TOOLS ---
    case 'social-character-counter': {
      const len = [...text].length;
      return {
        text: [
          `Longitud actual: ${len} caracteres`,
          `X / Twitter (280): ${280 - len >= 0 ? `Quedan ${280 - len}` : `Excede por ${len - 280}`}`,
          `Instagram Caption (2200): ${2200 - len >= 0 ? `Quedan ${2200 - len}` : `Excede por ${len - 2200}`}`,
          `LinkedIn Post (3000): ${3000 - len >= 0 ? `Quedan ${3000 - len}` : `Excede por ${len - 3000}`}`,
          `YouTube Título (100): ${100 - len >= 0 ? `Quedan ${100 - len}` : `Excede por ${len - 100}`}`,
          `Meta Description (160): ${160 - len >= 0 ? `Quedan ${160 - len}` : `Excede por ${len - 160}`}`,
        ].join('\n'),
        stats: { Caracteres: len, XRestante: 280 - len },
      };
    }
    case 'caption-formatter':
    case 'line-break-formatter':
      return { text: text.replace(/\n\n/g, '\n⠀\n') };
    case 'hashtag-formatter': {
      const tags = text
        .split(/[\s,;]+/)
        .filter(Boolean)
        .map((t) => `#${t.replace(/^#+/, '').replace(/[^\p{L}\p{N}_]/gu, '')}`);
      return { text: [...new Set(tags)].join(' '), stats: { Hashtags: tags.length } };
    }
    case 'thread-splitter': {
      const limit = Math.max(50, Number(params['limit'] ?? 260));
      const words = text.trim().split(/\s+/).filter(Boolean);
      const chunks: string[] = [];
      let cur = '';
      for (const w of words) {
        if ((cur + ' ' + w).trim().length > limit) {
          if (cur) chunks.push(cur.trim());
          cur = w;
        } else {
          cur = (cur + ' ' + w).trim();
        }
      }
      if (cur) chunks.push(cur.trim());
      return {
        text: chunks.map((c, i) => `[${i + 1}/${chunks.length}]\n${c}`).join('\n\n---\n\n'),
        stats: { Publicaciones: chunks.length },
      };
    }

    // --- ADDITIONAL DEVELOPER TOOLS ---
    case 'query-string-parser': {
      const clean = text.includes('?') ? text.slice(text.indexOf('?') + 1) : text.trim();
      const sp = new URLSearchParams(clean);
      const obj = Object.fromEntries(sp.entries());
      return { text: JSON.stringify(obj, null, 2), stats: { Parámetros: Object.keys(obj).length } };
    }
    case 'utm-builder': {
      const base = text.trim() || 'https://osmanjimenez.github.io/Fluxen/';
      const u = new URL(base);
      u.searchParams.set('utm_source', String(params['source'] ?? 'newsletter'));
      u.searchParams.set('utm_medium', String(params['medium'] ?? 'email'));
      u.searchParams.set('utm_campaign', String(params['campaign'] ?? 'lanzamiento'));
      return { text: u.toString() };
    }
    case 'curl-generator':
    case 'curl-converter':
    case 'fetch-generator':
    case 'axios-generator':
    case 'httpie-generator': {
      const url = text.trim().startsWith('http') ? text.trim() : 'https://api.ejemplo.dev/v1/items';
      if (operationId === 'fetch-generator') {
        return { text: `const response = await fetch('${url}', {\n  method: 'GET',\n  headers: { 'Accept': 'application/json' }\n});\nconst data = await response.json();` };
      }
      if (operationId === 'axios-generator') {
        return { text: `import axios from 'axios';\n\nconst { data } = await axios.get('${url}', {\n  headers: { Accept: 'application/json' }\n});` };
      }
      if (operationId === 'httpie-generator') {
        return { text: `http GET '${url}' Accept:application/json` };
      }
      return { text: `curl -X GET '${url}' \\\n  -H 'Accept: application/json'` };
    }
    case 'http-headers-reference':
      return {
        text: [
          'Authorization: Bearer <token> — Credenciales de autenticación',
          'Content-Type: application/json — Tipo MIME del cuerpo enviado',
          'Accept: application/json — Formato esperado en la respuesta',
          'Cache-Control: no-cache — Directivas de caché HTTP',
          'Origin / Access-Control-Allow-Origin — Políticas CORS',
          'Content-Security-Policy — Política de seguridad de contenido (CSP)',
        ].join('\n'),
      };
    case 'git-commands':
      return {
        text: [
          'git status -sb                   # Estado resumido',
          'git switch -c feat/mi-cambio     # Crear y cambiar de rama',
          'git add -p                       # Revisar cambios por bloque',
          'git commit -m "feat: resumen"    # Commit convencional',
          'git log --oneline --graph -n 15  # Historial gráfico',
          'git rebase -i HEAD~3             # Limpiar últimos 3 commits',
        ].join('\n'),
      };
    case 'ascii-table': {
      const rows = Array.from({ length: 95 }, (_, i) => {
        const code = i + 32;
        return `${String(code).padStart(3)}  0x${code.toString(16).toUpperCase().padStart(2, '0')}  '${String.fromCharCode(code)}'`;
      });
      return { text: rows.join('\n'), stats: { CaracteresImprimibles: rows.length } };
    }
    case 'gitignore-generator':
      return {
        text: `# Dependencias\nnode_modules/\n\n# Compilación\ndist/\n.angular/\n\n# Entorno\n.env\n.env.local\n\n# Sistema\n.DS_Store\nThumbs.db\n${text ? `\n# Personalizado\n${text}` : ''}`,
      };
    case 'conventional-commit': {
      const clean = text.trim() || 'implementar validación semántica de motores';
      return { text: `feat(core): ${clean.toLowerCase()}` };
    }
    case 'git-branch-name': {
      const slug = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
      return { text: `feat/${slug || 'nueva-funcionalidad'}` };
    }
    case 'semver-parser':
    case 'semver-calculator': {
      const m = text.trim().match(/^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/);
      if (!m) throw new Error('Versión SemVer inválida (ejemplo: 1.4.2-beta.1).');
      const [, maj, min, pat, pre, build] = m;
      return {
        text: `Major: ${maj}\nMinor: ${min}\nPatch: ${pat}\nPrerelease: ${pre ?? '(ninguno)'}\nBuild: ${build ?? '(ninguno)'}\nSiguiente patch: ${maj}.${min}.${Number(pat) + 1}\nSiguiente minor: ${maj}.${Number(min) + 1}.0\nSiguiente major: ${Number(maj) + 1}.0.0`,
      };
    }
    case 'github-url-parser': {
      const u = new URL(text.trim().startsWith('http') ? text.trim() : 'https://github.com/OsmanJimenez/Fluxen');
      const segs = u.pathname.split('/').filter(Boolean);
      return { text: `Propietario: ${segs[0] ?? 'N/A'}\nRepositorio: ${segs[1] ?? 'N/A'}\nRuta interna: /${segs.slice(2).join('/')}` };
    }
    case 'sql-insert-generator': {
      const lines = text.split(/\r?\n/).filter(Boolean);
      const stmts = lines.map((l, i) => `INSERT INTO registros (id, valor) VALUES (${i + 1}, '${l.replace(/'/g, "''")}');`);
      return { text: stmts.join('\n'), stats: { Sentencias: stmts.length } };
    }
    case 'sql-in-clause': {
      const items = text.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean);
      return { text: `IN (${items.map((x) => (/^-?\d+(\.\d+)?$/.test(x) ? x : `'${x.replace(/'/g, "''")}'`)).join(', ')})`, stats: { Elementos: items.length } };
    }
    case 'mock-json':
      return {
        text: JSON.stringify(
          Array.from({ length: 5 }, (_, i) => ({ id: i + 1, nombre: `Usuario ${i + 1}`, activo: i % 2 === 0, creado: new Date().toISOString() })),
          null,
          2
        ),
        mimeType: 'application/json',
        fileName: 'mock.json',
      };
    case 'html-formatter':
      return { text: formatXml(text), mimeType: 'text/html', fileName: 'formatted.html' };
    case 'html-minifier':
      return { text: text.replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim(), mimeType: 'text/html' };
    case 'css-formatter':
      return {
        text: text.replace(/\s*{\s*/g, ' {\n  ').replace(/;\s*/g, ';\n  ').replace(/\s*}\s*/g, '\n}\n').replace(/  \n}/g, '}').trim(),
        mimeType: 'text/css',
      };
    case 'css-minifier':
      return {
        text: text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,])\s*/g, '$1').trim(),
        mimeType: 'text/css',
      };
    case 'html-playground':
    case 'css-playground':
    case 'javascript-playground':
      return { text, htmlPreview: text };

    default:
      throw new Error(`Operación de texto/desarrollo no soportada: ${operationId}`);
  }
}

export class DevTextEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    context.onProgress({ mode: 'indeterminate', stage: 'Procesando texto localmente...' });
    let input = String(context.params['input'] ?? '');
    if (!input && context.files.length > 0) {
      input = await context.files[0].text();
    }
    const res = runDevTextOperation(operationId, input, context.params);
    const mime = res.mimeType ?? 'text/plain;charset=utf-8';
    const fileName = res.fileName ?? `${operationId}.txt`;
    return {
      outputs: [
        {
          blob: new Blob([res.text], { type: mime }),
          fileName,
          mimeType: mime,
        },
      ],
      summary: res.stats,
      warnings: res.warnings,
      report: res,
    };
  }
}
