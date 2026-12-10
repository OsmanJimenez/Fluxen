export function parseUrlParts(raw: string) {
  try {
    const u = new URL(raw.trim());
    return { protocol: u.protocol, host: u.host, hostname: u.hostname, port: u.port || '(default)', pathname: u.pathname, search: u.search, hash: u.hash, origin: u.origin, error: null as string | null };
  } catch {
    return { protocol: '', host: '', hostname: '', port: '', pathname: '', search: '', hash: '', origin: '', error: 'URL inválida (incluye protocolo como https://)' };
  }
}