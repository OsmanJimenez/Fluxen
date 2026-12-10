export const HTTP_HEADERS = [
  { name: 'Authorization', kind: 'Request', desc: 'Credenciales de autenticación (Bearer JWT, Basic, Digest).' },
  { name: 'Content-Type', kind: 'Both', desc: 'Tipo MIME del cuerpo (ej. application/json; charset=utf-8).' },
  { name: 'Cache-Control', kind: 'Both', desc: 'Directivas de caché (no-store, max-age, immutable, stale-while-revalidate).' },
  { name: 'Accept', kind: 'Request', desc: 'Tipos MIME aceptados por el cliente en la respuesta.' },
  { name: 'ETag', kind: 'Response', desc: 'Identificador de versión del recurso para validación condicional.' },
  { name: 'Content-Security-Policy', kind: 'Response', desc: 'Restringe orígenes permitidos de scripts, estilos, imágenes y conexiones.' },
  { name: 'Strict-Transport-Security', kind: 'Response', desc: 'Fuerza conexiones HTTPS (HSTS) durante max-age segundos.' },
  { name: 'Access-Control-Allow-Origin', kind: 'Response', desc: 'Define qué orígenes pueden leer la respuesta bajo CORS.' },
  { name: 'X-Content-Type-Options', kind: 'Response', desc: 'Con valor nosniff evita MIME-sniffing del navegador.' },
  { name: 'Location', kind: 'Response', desc: 'URL destino en redirecciones 3xx o recursos recién creados (201).' },
  { name: 'Retry-After', kind: 'Response', desc: 'Segundos o fecha HTTP para reintentar tras 429 o 503.' },
  { name: 'User-Agent', kind: 'Request', desc: 'Cadena identificadora del cliente/navegador.' },
] as const;
export function filterHttpHeaders(q: string) {
  const s = q.trim().toLowerCase();
  return s ? HTTP_HEADERS.filter((h) => h.name.toLowerCase().includes(s) || h.desc.toLowerCase().includes(s)) : [...HTTP_HEADERS];
}