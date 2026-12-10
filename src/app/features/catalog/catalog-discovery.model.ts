import { FileCategory } from '../../core/models/format.model';
import { ToolDefinition } from '../../core/models/tool.model';

export type IntentId =
  | 'convertir'
  | 'editar'
  | 'optimizar'
  | 'crear'
  | 'analizar'
  | 'organizar'
  | 'proteger'
  | 'calcular';

export interface ToolIntent {
  readonly id: IntentId;
  readonly label: string;
  readonly description: string;
  readonly icon: string;
}

export const TOOL_INTENTS: readonly ToolIntent[] = [
  { id: 'convertir', label: 'Convertir', description: 'Imágenes, PDF, Office, audio, video y datos', icon: 'fx-convert' },
  { id: 'editar', label: 'Editar', description: 'Recortar, rotar, filtrar, anotar y limpiar', icon: 'fx-edit' },
  { id: 'optimizar', label: 'Optimizar', description: 'Reducir peso, minificar y acelerar recursos', icon: 'fx-compress' },
  { id: 'crear', label: 'Crear', description: 'QR, facturas, contraseñas, paletas y mockups', icon: 'fx-sparkles' },
  { id: 'analizar', label: 'Analizar', description: 'EXIF, JSON, diffs, checksums e inspectores', icon: 'fx-analyze' },
  { id: 'organizar', label: 'Organizar', description: 'Unir, dividir, reordenar y empaquetar', icon: 'fx-organize' },
  { id: 'proteger', label: 'Proteger', description: 'Cifrado AES-GCM, privacidad, metadatos y claves', icon: 'fx-lock' },
  { id: 'calcular', label: 'Calcular', description: 'Finanzas, impuestos, unidades, fechas y matemáticas', icon: 'fx-calculator' },
];

export interface CategoryGroup {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly categories: readonly FileCategory[];
}

export const CATEGORY_GROUPS: readonly CategoryGroup[] = [
  {
    id: 'files-media',
    label: 'Archivos y multimedia',
    description: 'Documentos, fotografías, audio, video y archivos comprimidos.',
    categories: ['pdf', 'images', 'office', 'video', 'audio', 'archives'],
  },
  {
    id: 'dev-data',
    label: 'Desarrollo y datos',
    description: 'Código, formatos estructurados, texto y criptografía local.',
    categories: ['developer', 'data', 'text', 'security'],
  },
  {
    id: 'productivity-design',
    label: 'Productividad y creatividad',
    description: 'Calculadoras, diseño visual, documentos comerciales y redes.',
    categories: ['utilities', 'design', 'business', 'social'],
  },
];

/** Curated editorial starter picks for first-time visitors (never presented as popularity metrics). */
export const EDITORIAL_STARTER_IDS: readonly string[] = [
  'pdf-merge',
  'image-compress',
  'image-crop',
  'remove-background',
  'json-formatter',
  'qr-generator',
  'exif-remover',
  'word-to-pdf',
  'password-generator',
  'regex-tester',
  'unit-converter',
  'diff-checker',
];

export function matchesIntent(tool: ToolDefinition, intent: IntentId): boolean {
  const id = tool.id;
  const op = tool.operationType;
  switch (intent) {
    case 'convertir':
      return op === 'convert' || id.includes('-to-') || id.includes('converter') || id.includes('convert');
    case 'editar':
      return (
        id.includes('crop') || id.includes('rotate') || id.includes('flip') || id.includes('resize') ||
        id.includes('trim') || id.includes('editor') || id.includes('annotate') || id.includes('sign') ||
        id.includes('watermark') || id.includes('blur') || id.includes('sharpen') || id.includes('filter') ||
        id.includes('remove-background') || id.includes('cleaner') || id.includes('replace')
      );
    case 'optimizar':
      return op === 'compress' || id.includes('compress') || id.includes('minif') || id.includes('optimiz') || id.includes('normalize');
    case 'crear':
      return op === 'generate' || id.includes('generator') || id.includes('maker') || id.includes('builder') || id.includes('invoice') || id.includes('qr');
    case 'analizar':
      return op === 'inspect' || id.includes('inspect') || id.includes('viewer') || id.includes('analyzer') || id.includes('compare') || id.includes('diff') || id.includes('counter') || id.includes('validator') || id.includes('checker') || id.includes('tester');
    case 'organizar':
      return id.includes('merge') || id.includes('split') || id.includes('reorder') || id.includes('organizer') || id.includes('extract') || id.includes('join') || id.includes('zip') || id.includes('rename') || id.includes('sort');
    case 'proteger':
      return tool.category === 'security' || id.includes('encrypt') || id.includes('decrypt') || id.includes('exif') || id.includes('censor') || id.includes('redact') || id.includes('hash') || id.includes('password') || id.includes('jwt') || id.includes('totp') || id.includes('key');
    case 'calcular':
      return id.includes('calculator') || id.includes('interest') || id.includes('margin') || id.includes('roi') || id.includes('emi') || id.includes('loan') || id.includes('mortgage') || id.includes('bmi') || id.includes('vat') || id.includes('tip') || id.includes('ratio') || id.includes('average') || id.includes('subnet');
  }
}

export interface SubcategoryDef {
  readonly id: string;
  readonly label: string;
  readonly match: (tool: ToolDefinition) => boolean;
}

const SUBCATEGORIES_BY_CAT: Partial<Record<FileCategory, readonly SubcategoryDef[]>> = {
  images: [
    { id: 'convert', label: 'Conversión de formatos', match: (t) => t.id.includes('-to-') || t.id === 'image-convert' },
    { id: 'transform', label: 'Recorte, tamaño y rotación', match: (t) => /(crop|resize|rotate|flip|aspect|circle|rounded|padding|border)/.test(t.id) },
    { id: 'optimize', label: 'Compresión y privacidad', match: (t) => /(compress|exif|background|censor|watermark)/.test(t.id) },
    { id: 'filters', label: 'Filtros y ajustes', match: (t) => /(grayscale|sepia|blur|sharpen|pixelate|invert|brightness|contrast|saturation|vintage|duotone|tint|vignette|filter)/.test(t.id) },
    { id: 'compose', label: 'Composición, mockups e iconos', match: (t) => /(join|collage|compare|meme|mockup|favicon|icon|sprite|grid|polaroid|frame|placeholder|badge)/.test(t.id) },
  ],
  pdf: [
    { id: 'organize', label: 'Organización de páginas', match: (t) => /(merge|split|rotate|reorder|reverse|delete|extract|duplicate|interleave|organizer|studio)/.test(t.id) },
    { id: 'convert', label: 'Conversión', match: (t) => t.id.includes('-to-') || t.id.includes('to-pdf') },
    { id: 'edit', label: 'Edición, sellos y diseño', match: (t) => /(editor|annotate|sign|watermark|header|footer|page-numbers|bates|date|margins|resize|n-up|booklet|flatten|compress)/.test(t.id) },
    { id: 'view', label: 'Visualización y análisis', match: (t) => /(viewer|presentation|screenshot|inspector|metadata|compare|attachments|word-counter)/.test(t.id) },
  ],
  developer: [
    { id: 'encode', label: 'Codificación y texto', match: (t) => /(base64|base32|hex|binary|octal|ascii|unicode|code-point|html-entit|html-decode|rot13|morse|url-|utm-|query-string|case|slug|uppercase|lowercase|whitespace)/.test(t.id) },
    { id: 'format', label: 'Formateadores y validadores', match: (t) => /(formatter|minifier|validator|sql-|diff|xml|yaml)/.test(t.id) },
    { id: 'regex', label: 'Expresiones regulares', match: (t) => t.id.startsWith('regex-') },
    { id: 'network', label: 'HTTP, cURL y redes IP', match: (t) => /(http|curl|axios|fetch|ip-|ipv6|subnet|cidr|mime|user-agent)/.test(t.id) },
    { id: 'security', label: 'Claves, JWT, TOTP y hashes', match: (t) => /(jwt|totp|rsa|ssh|key-pair|secret|uuid|nanoid|random-string|file-hash)/.test(t.id) },
    { id: 'git-dev', label: 'Git, SemVer, CSS y playgrounds', match: (t) => /(git|semver|cron|chmod|clamp|golden|grid|px-to-rem|viewport|color-tools|contrast|og-image|code-to-image|playground|browser-info|keyboard|timestamp|mock-json)/.test(t.id) },
  ],
  utilities: [
    { id: 'finance', label: 'Finanzas e impuestos', match: (t) => /(interest|loan|mortgage|emi|cagr|roi|sip|savings|salary|freelance|discount|vat|tip|split-bill|inflation|rule-of-72|electricity|fuel|unit-price|amount-in-words)/.test(t.id) },
    { id: 'math', label: 'Matemáticas y salud', match: (t) => /(scientific|average|weighted|fraction|exponent|factorial|gcd|logarithm|modulo|prime|proportion|ratio|quadratic|percentage|roman|number-to-words|bmi|calorie|pace|resolution)/.test(t.id) },
    { id: 'units', label: 'Conversores de unidades', match: (t) => t.id.includes('-converter') },
    { id: 'dates', label: 'Fechas, relojes y temporizadores', match: (t) => /(date|days|age|duration|iso-8601|relative-time|time-|timezone|week|working-days|world-clock|countdown|timer|stopwatch|pomodoro)/.test(t.id) },
    { id: 'qr-files', label: 'QR, barras, archivos y audio', match: (t) => /(qr|barcode|file|folder|batch-rename|duplicate|hash|encrypt|decrypt|dice|random|metronome|noise|tone)/.test(t.id) },
  ],
  text: [
    { id: 'markdown', label: 'Markdown y HTML', match: (t) => /(markdown|html)/.test(t.id) },
    { id: 'clean', label: 'Limpieza y líneas', match: (t) => /(remove-|reverse|trim|clean|sort|shuffle|line-numbers|find-replace|smart-quotes|redactor|diff)/.test(t.id) },
    { id: 'extract', label: 'Extractores y análisis', match: (t) => /(extract-|counter|reading-time|analyzer|duplicate-word|repeated-phrase)/.test(t.id) },
    { id: 'styles', label: 'Estilos Unicode y cifrado', match: (t) => /(bold|italic|cursive|bubble|small-caps|strikethrough|upside-down|fancy|case-converter|encrypt|decrypt|lorem)/.test(t.id) },
  ],
  data: [
    { id: 'json', label: 'JSON Studio y esquemas', match: (t) => t.id.includes('json') },
    { id: 'csv', label: 'CSV y hojas de cálculo', match: (t) => /(csv|tsv|xlsx|excel|table)/.test(t.id) },
    { id: 'other', label: 'YAML, SQL, análisis y mocks', match: (t) => /(yaml|sql|mock|stat|xml|toml)/.test(t.id) },
  ],
};

export interface SubcategoryGroup {
  readonly id: string;
  readonly label: string;
  readonly tools: readonly ToolDefinition[];
}

export function groupToolsBySubcategory(
  category: FileCategory,
  tools: readonly ToolDefinition[],
): readonly SubcategoryGroup[] {
  const defs = SUBCATEGORIES_BY_CAT[category];
  if (!defs || tools.length < 10) return [];

  const assigned = new Set<string>();
  const groups: SubcategoryGroup[] = [];

  for (const sub of defs) {
    const matched = tools.filter((t) => !assigned.has(t.id) && sub.match(t));
    if (matched.length > 0) {
      matched.forEach((t) => assigned.add(t.id));
      groups.push({ id: sub.id, label: sub.label, tools: matched });
    }
  }

  const remaining = tools.filter((t) => !assigned.has(t.id));
  if (remaining.length > 0) {
    groups.push({ id: 'other', label: 'Otras herramientas', tools: remaining });
  }
  return groups;
}

const NOISY_FORMATS = new Set(['text', 'bin', '*', 'any', 'file']);

/** Returns a concise format badge like "PDF → PNG" only when formats are genuinely informative. */
export function formatToolFormatsBadge(tool: ToolDefinition): string | null {
  const ins = tool.inputFormats.filter((f) => !NOISY_FORMATS.has(f.toLowerCase()));
  const outs = tool.outputFormats.filter((f) => !NOISY_FORMATS.has(f.toLowerCase()));
  if (ins.length === 0 || outs.length === 0) return null;
  const inLabel = ins.slice(0, 2).join('/').toUpperCase();
  const outLabel = outs.slice(0, 2).join('/').toUpperCase();
  if (inLabel === outLabel && ins.length === 1 && outs.length === 1) return inLabel;
  return `${inLabel} → ${outLabel}`;
}

/** Resolves an action-specific icon name when applicable, avoiding identical category icons everywhere. */
export function resolveActionIcon(tool: ToolDefinition): string {
  const id = tool.id;
  if (id.includes('crop') || id.includes('trim')) return 'fx-crop';
  if (id.includes('rotate') || id.includes('flip')) return 'fx-rotate';
  if (id.includes('compress') || id.includes('minif')) return 'fx-compress';
  if (id.includes('-to-') || id.includes('convert')) return 'fx-convert';
  if (id.includes('encrypt') || id.includes('decrypt') || id.includes('password') || id.includes('protect') || id.includes('exif')) return 'fx-lock';
  if (id.includes('diff') || id.includes('compare')) return 'fx-diff';
  if (id.includes('inspect') || id.includes('analyzer') || id.includes('counter')) return 'fx-analyze';
  if (id.includes('generator') || id.includes('maker') || id.includes('qr')) return 'fx-sparkles';
  return tool.icon;
}
