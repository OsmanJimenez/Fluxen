export const HTTP_STATUS_CODES = [
  { code: 100, text: 'Continue', group: '1xx', desc: 'El servidor recibió cabeceras iniciales; el cliente puede enviar el cuerpo.' },
  { code: 200, text: 'OK', group: '2xx', desc: 'Solicitud procesada correctamente.' },
  { code: 201, text: 'Created', group: '2xx', desc: 'Recurso creado exitosamente.' },
  { code: 204, text: 'No Content', group: '2xx', desc: 'Éxito sin cuerpo de respuesta.' },
  { code: 301, text: 'Moved Permanently', group: '3xx', desc: 'Redirección permanente hacia la URL en Location.' },
  { code: 302, text: 'Found', group: '3xx', desc: 'Redirección temporal.' },
  { code: 304, text: 'Not Modified', group: '3xx', desc: 'El recurso en caché sigue vigente (ETag/Last-Modified).' },
  { code: 400, text: 'Bad Request', group: '4xx', desc: 'Sintaxis o validación de entrada incorrecta.' },
  { code: 401, text: 'Unauthorized', group: '4xx', desc: 'Requiere autenticación válida.' },
  { code: 403, text: 'Forbidden', group: '4xx', desc: 'Autenticado o no, carece de permisos.' },
  { code: 404, text: 'Not Found', group: '4xx', desc: 'Recurso no encontrado.' },
  { code: 409, text: 'Conflict', group: '4xx', desc: 'Conflicto con el estado actual del recurso.' },
  { code: 422, text: 'Unprocessable Content', group: '4xx', desc: 'Errores semánticos de validación.' },
  { code: 429, text: 'Too Many Requests', group: '4xx', desc: 'Límite de tasa (rate limit) excedido.' },
  { code: 500, text: 'Internal Server Error', group: '5xx', desc: 'Error inesperado en el servidor.' },
  { code: 502, text: 'Bad Gateway', group: '5xx', desc: 'Respuesta inválida de un servidor upstream.' },
  { code: 503, text: 'Service Unavailable', group: '5xx', desc: 'Servidor sobrecargado o en mantenimiento.' },
  { code: 504, text: 'Gateway Timeout', group: '5xx', desc: 'Tiempo de espera agotado hacia upstream.' },
] as const;
export function filterHttpStatuses(q: string) {
  const s = q.trim().toLowerCase();
  return s ? HTTP_STATUS_CODES.filter((c) => String(c.code).includes(s) || c.text.toLowerCase().includes(s) || c.desc.toLowerCase().includes(s)) : [...HTTP_STATUS_CODES];
}