export type ViewerBackdrop = 'checker' | 'light' | 'dark';

export interface SvgPreviewMeta {
  readonly byteSize: number;
  readonly viewBox: string | null;
  readonly width: string | null;
  readonly height: string | null;
  readonly dataUrl: string;
}

export const SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <linearGradient id="fxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2563eb"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
  </defs>
  <rect x="16" y="16" width="168" height="168" rx="36" fill="url(#fxGrad)"/>
  <circle cx="100" cy="100" r="44" fill="#ffffff" fill-opacity="0.2"/>
  <path d="M76 102 L94 120 L128 82" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export function validateSvgMarkup(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) {
    throw new Error('Pega código SVG o carga un archivo .svg para previsualizarlo.');
  }
  if (!/<svg[\s>]/i.test(trimmed)) {
    throw new Error('El contenido no contiene una etiqueta raíz <svg>.');
  }
  return trimmed;
}

export function extractSvgMeta(raw: string): SvgPreviewMeta {
  const svg = validateSvgMarkup(raw);
  const openTagMatch = svg.match(/<svg\b[^>]*>/i);
  const openTag = openTagMatch?.[0] ?? '';

  const readAttr = (name: string): string | null => {
    const m = openTag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']+)["']`, 'i'));
    return m ? m[1] : null;
  };

  const withXmlns = /\bxmlns\s*=/i.test(openTag)
    ? svg
    : svg.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');

  const byteSize = new TextEncoder().encode(withXmlns).byteLength;
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(withXmlns)}`;

  return {
    byteSize,
    viewBox: readAttr('viewBox'),
    width: readAttr('width'),
    height: readAttr('height'),
    dataUrl,
  };
}
