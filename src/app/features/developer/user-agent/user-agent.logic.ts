export function parseUserAgent(ua: string) {
  const browser = /Edg\/([\d.]+)/.exec(ua)?.[0] ?? /Chrome\/([\d.]+)/.exec(ua)?.[0] ?? /Firefox\/([\d.]+)/.exec(ua)?.[0] ?? /Version\/([\d.]+).*Safari/.exec(ua)?.[0] ?? 'Desconocido';
  const engine = /Gecko\//.test(ua) && !/like Gecko/.test(ua) ? 'Gecko' : /AppleWebKit\//.test(ua) ? 'Blink / WebKit' : 'Desconocido';
  const os = /Windows NT ([\d.]+)/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Linux/.test(ua) ? 'Linux' : 'Desconocido';
  const device = /Mobile|Android|iPhone/.test(ua) ? 'Móvil' : /iPad|Tablet/.test(ua) ? 'Tablet' : 'Escritorio';
  return { browser, engine, os, device };
}