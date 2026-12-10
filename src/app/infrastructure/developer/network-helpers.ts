// IPv4, IPv6, CIDR, Subnetting, and HTTP/cURL request code generation helpers.

export function ipv4ToInt(ip: string): number {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) throw new Error('IPv4 inválida (se esperan 4 octetos).');
  let val = 0;
  for (const p of parts) {
    if (!/^\d+$/.test(p)) throw new Error(`Octeto inválido: "${p}"`);
    const n = Number(p);
    if (n < 0 || n > 255) throw new Error(`Octeto fuera de rango (0-255): ${n}`);
    val = ((val << 8) | n) >>> 0;
  }
  return val;
}

export function intToIpv4(n: number): string {
  const u = n >>> 0;
  return `${(u >>> 24) & 255}.${(u >>> 16) & 255}.${(u >>> 8) & 255}.${u & 255}`;
}

export function analyzeIpv4Cidr(cidr: string) {
  const [ipPart, prefixPart] = cidr.trim().split('/');
  const prefix = prefixPart === undefined ? 24 : Number(prefixPart);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) throw new Error('Prefijo CIDR debe estar entre 0 y 32.');
  const ip = ipv4ToInt(ipPart);
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const totalHosts = Math.pow(2, 32 - prefix);
  const usableHosts = prefix >= 31 ? totalHosts : Math.max(0, totalHosts - 2);
  const firstHost = prefix >= 31 ? network : (network + 1) >>> 0;
  const lastHost = prefix >= 31 ? broadcast : (broadcast - 1) >>> 0;
  return {
    cidr: `${intToIpv4(network)}/${prefix}`,
    network: intToIpv4(network),
    broadcast: intToIpv4(broadcast),
    mask: intToIpv4(mask),
    wildcard: intToIpv4(~mask >>> 0),
    firstHost: intToIpv4(firstHost),
    lastHost: intToIpv4(lastHost),
    totalHosts,
    usableHosts,
    prefix,
  };
}

export function ipRangeToCidrs(startIp: string, endIp: string): string[] {
  let start = ipv4ToInt(startIp);
  const end = ipv4ToInt(endIp);
  if (start > end) throw new Error('La IP inicial debe ser menor o igual a la final.');
  const out: string[] = [];
  while (start <= end) {
    let maxSize = 32;
    while (maxSize > 0) {
      const mask = (0xffffffff << (32 - (maxSize - 1))) >>> 0;
      if ((start & mask) >>> 0 !== start) break;
      maxSize--;
    }
    const maxDiff = 32 - Math.floor(Math.log2(end - start + 1));
    const prefix = Math.max(maxSize, maxDiff);
    out.push(`${intToIpv4(start)}/${prefix}`);
    const step = Math.pow(2, 32 - prefix);
    if (start + step > 0xffffffff) break;
    start = (start + step) >>> 0;
  }
  return out;
}

export function expandIpv6(addr: string): string {
  const clean = addr.trim().split('/')[0];
  const halves = clean.split('::');
  if (halves.length > 2) throw new Error('IPv6 inválida: múltiples "::".');
  const left = halves[0] ? halves[0].split(':') : [];
  const right = halves[1] ? halves[1].split(':') : [];
  const missing = halves.length === 2 ? 8 - (left.length + right.length) : 0;
  if (missing < 0 || (halves.length === 1 && left.length !== 8)) throw new Error('IPv6 inválida: cantidad incorrecta de grupos.');
  const groups = [...left, ...Array(missing).fill('0'), ...right];
  return groups.map((g) => {
    if (!/^[0-9a-fA-F]{1,4}$/.test(g)) throw new Error(`Grupo IPv6 inválido: "${g}"`);
    return g.toLowerCase().padStart(4, '0');
  }).join(':');
}

export function compressIpv6(expanded: string): string {
  const groups = expandIpv6(expanded).split(':').map((g) => g.replace(/^0+/, '') || '0');
  let bestStart = -1; let bestLen = 0; let curStart = -1; let curLen = 0;
  for (let i = 0; i < 8; i++) {
    if (groups[i] === '0') {
      if (curStart === -1) curStart = i;
      curLen++;
      if (curLen > bestLen) { bestLen = curLen; bestStart = curStart; }
    } else { curStart = -1; curLen = 0; }
  }
  if (bestLen < 2) return groups.join(':');
  const before = groups.slice(0, bestStart).join(':');
  const after = groups.slice(bestStart + bestLen).join(':');
  return `${before}::${after}`;
}

export interface HttpReqSpec {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
}

export function parseCurlCommand(cmd: string): HttpReqSpec {
  const tokens = cmd.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) ?? [];
  let method = '';
  let url = '';
  const headers: Record<string, string> = {};
  let body = '';
  const stripQ = (s: string) => s.replace(/^['"]|['"]$/g, '');
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === 'curl') continue;
    if ((t === '-X' || t === '--request') && tokens[i + 1]) { method = stripQ(tokens[++i]).toUpperCase(); }
    else if ((t === '-H' || t === '--header') && tokens[i + 1]) {
      const h = stripQ(tokens[++i]);
      const idx = h.indexOf(':');
      if (idx > 0) headers[h.slice(0, idx).trim()] = h.slice(idx + 1).trim();
    } else if ((t === '-d' || t === '--data' || t === '--data-raw') && tokens[i + 1]) {
      body = stripQ(tokens[++i]);
    } else if (!t.startsWith('-') && !url) {
      url = stripQ(t);
    }
  }
  if (!method) method = body ? 'POST' : 'GET';
  return { method, url: url || 'https://api.example.com/v1/items', headers, body };
}

export function renderFetchCode(req: HttpReqSpec): string {
  const opts: Record<string, unknown> = { method: req.method };
  if (Object.keys(req.headers).length) opts['headers'] = req.headers;
  if (req.body && req.method !== 'GET' && req.method !== 'HEAD') opts['body'] = req.body;
  return `const res = await fetch(${JSON.stringify(req.url)}, ${JSON.stringify(opts, null, 2)});\nconst data = await res.json();\nconsole.log(data);`;
}

export function renderAxiosCode(req: HttpReqSpec): string {
  const cfg: Record<string, unknown> = { method: req.method.toLowerCase(), url: req.url };
  if (Object.keys(req.headers).length) cfg['headers'] = req.headers;
  if (req.body && req.method !== 'GET' && req.method !== 'HEAD') {
    try { cfg['data'] = JSON.parse(req.body); } catch { cfg['data'] = req.body; }
  }
  return `import axios from 'axios';\n\nconst { data } = await axios(${JSON.stringify(cfg, null, 2)});\nconsole.log(data);`;
}

export function renderCurlCode(req: HttpReqSpec): string {
  const parts = [`curl -X ${req.method} '${req.url}'`];
  for (const [k, v] of Object.entries(req.headers)) parts.push(`  -H '${k}: ${v}'`);
  if (req.body && req.method !== 'GET' && req.method !== 'HEAD') parts.push(`  -d '${req.body.replace(/'/g, "'\\''")}'`);
  return parts.join(' \\\n');
}

export function renderHttpieCode(req: HttpReqSpec): string {
  const parts = [`http ${req.method} '${req.url}'`];
  for (const [k, v] of Object.entries(req.headers)) parts.push(`  '${k}:${v}'`);
  if (req.body && req.method !== 'GET' && req.method !== 'HEAD') parts.push(`  <<< '${req.body}'`);
  return parts.join(' \\\n');
}
