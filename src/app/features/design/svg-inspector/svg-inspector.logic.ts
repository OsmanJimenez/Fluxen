export interface SvgSafetyFinding {
  readonly severity: 'danger' | 'warning';
  readonly rule: string;
  readonly detail: string;
}

export interface SvgElementCount {
  readonly tag: string;
  readonly count: number;
}

export interface SvgInspectionReport {
  readonly byteSize: number;
  readonly viewBox: string | null;
  readonly width: string | null;
  readonly height: string | null;
  readonly hasXmlns: boolean;
  readonly totalElements: number;
  readonly elementCounts: readonly SvgElementCount[];
  readonly colors: readonly string[];
  readonly safetyStatus: 'safe' | 'warning' | 'danger';
  readonly findings: readonly SvgSafetyFinding[];
  readonly dataUrl: string;
}

export const SAMPLE_INSPECT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" width="160" height="120">
  <rect x="8" y="8" width="144" height="104" rx="16" fill="#0f172a"/>
  <circle cx="52" cy="60" r="24" fill="#38bdf8"/>
  <circle cx="108" cy="60" r="24" fill="#818cf8" fill-opacity="0.85"/>
  <path d="M52 60 L108 60" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
</svg>`;

export function inspectSvg(raw: string): SvgInspectionReport {
  const trimmed = raw.trim();
  if (!trimmed || !/<svg[\s>]/i.test(trimmed)) {
    throw new Error('Proporciona código SVG válido que incluya una etiqueta <svg>.');
  }

  const byteSize = new TextEncoder().encode(trimmed).byteLength;
  const openTag = trimmed.match(/<svg\b[^>]*>/i)?.[0] ?? '';
  const readAttr = (name: string): string | null => {
    const m = openTag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']+)["']`, 'i'));
    return m ? m[1] : null;
  };

  const viewBox = readAttr('viewBox');
  const width = readAttr('width');
  const height = readAttr('height');
  const hasXmlns = /\bxmlns\s*=/i.test(openTag);

  const tagMap = new Map<string, number>();
  const tagRegex = /<([a-zA-Z][a-zA-Z0-9:_-]*)\b/g;
  let match: RegExpExecArray | null;
  let totalElements = 0;
  while ((match = tagRegex.exec(trimmed)) !== null) {
    const tag = match[1].toLowerCase();
    tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
    totalElements++;
  }

  const elementCounts: SvgElementCount[] = Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));

  const colorSet = new Set<string>();
  const colorRegex = /(?:fill|stroke|stop-color)\s*=\s*["']([^"']+)["']/gi;
  while ((match = colorRegex.exec(trimmed)) !== null) {
    const val = match[1].trim();
    if (val && val !== 'none' && !val.startsWith('url(')) {
      colorSet.add(val.toLowerCase());
    }
  }

  const findings: SvgSafetyFinding[] = [];
  if (/<script\b/i.test(trimmed)) {
    findings.push({
      severity: 'danger',
      rule: 'script-tag',
      detail: 'Contiene etiquetas <script> ejecutables (riesgo XSS si se inserta inline).',
    });
  }
  if (/\bon[a-z]+\s*=/i.test(trimmed)) {
    findings.push({
      severity: 'danger',
      rule: 'inline-event-handler',
      detail: 'Contiene atributos de eventos inline (onload, onclick, etc.).',
    });
  }
  if (/javascript\s*:/i.test(trimmed)) {
    findings.push({
      severity: 'danger',
      rule: 'javascript-uri',
      detail: 'Contiene enlaces o referencias con esquema javascript:.',
    });
  }
  if (/<foreignObject\b/i.test(trimmed)) {
    findings.push({
      severity: 'warning',
      rule: 'foreign-object',
      detail: 'Usa <foreignObject>, que puede incrustar HTML arbitrario.',
    });
  }
  if (/(?:href|xlink:href)\s*=\s*["']https?:\/\//i.test(trimmed)) {
    findings.push({
      severity: 'warning',
      rule: 'external-reference',
      detail: 'Referencia recursos externos por HTTP/HTTPS (posible fuga de privacidad).',
    });
  }
  if (!viewBox) {
    findings.push({
      severity: 'warning',
      rule: 'missing-viewbox',
      detail: 'No define atributo viewBox; el escalado responsivo puede fallar.',
    });
  }

  const safetyStatus: 'safe' | 'warning' | 'danger' = findings.some((f) => f.severity === 'danger')
    ? 'danger'
    : findings.length > 0
      ? 'warning'
      : 'safe';

  const withXmlns = hasXmlns
    ? trimmed
    : trimmed.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(withXmlns)}`;

  return {
    byteSize,
    viewBox,
    width,
    height,
    hasXmlns,
    totalElements,
    elementCounts,
    colors: Array.from(colorSet),
    safetyStatus,
    findings,
    dataUrl,
  };
}
