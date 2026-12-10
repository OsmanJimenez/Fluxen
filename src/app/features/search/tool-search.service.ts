import { Injectable, inject } from '@angular/core';
import { FileCategory } from '../../core/models/format.model';
import { ToolDefinition } from '../../core/models/tool.model';
import { ToolRegistryService } from '../../core/registries/tool-registry.service';
import { PreferencesService } from '../../core/storage/preferences.service';

export interface ToolSearchResult {
  readonly tool: ToolDefinition;
  readonly score: number;
}

const SYNONYM_MAP: Readonly<Record<string, readonly string[]>> = {
  comprimir: ['compress', 'reducir', 'peso', 'optimizar', 'shrink', 'minificar'],
  reducir: ['comprimir', 'compress', 'peso', 'optimizar', 'redimensionar'],
  peso: ['comprimir', 'compress', 'optimizar', 'tamaño', 'size'],
  quitar: ['eliminar', 'remove', 'borrar', 'limpiar', 'strip'],
  eliminar: ['quitar', 'remove', 'delete', 'borrar', 'limpiar'],
  fondo: ['background', 'transparente', 'png', 'remove-background'],
  unir: ['merge', 'combinar', 'juntar', 'join'],
  combinar: ['unir', 'merge', 'join', 'intercalar'],
  dividir: ['split', 'separar', 'cortar', 'extraer'],
  recortar: ['crop', 'trim', 'cortar'],
  rotar: ['rotate', 'girar', 'voltear'],
  convertir: ['convert', 'pasar', 'transformar', 'cambiar'],
  pasar: ['convertir', 'convert', 'a'],
  extraer: ['extract', 'sacar', 'obtener'],
  limpiar: ['clean', 'formatear', 'format', 'sanear'],
  formatear: ['format', 'beautify', 'prettier', 'indentar'],
  contrasena: ['password', 'clave', 'passphrase', 'segura'],
  clave: ['password', 'key', 'secret', 'rsa', 'ssh'],
  qr: ['codigo', 'barcode', 'wifi', 'vcard', 'escaner'],
  exif: ['metadatos', 'metadata', 'gps', 'privacidad', 'foto'],
  interes: ['interest', 'compuesto', 'prestamo', 'hipoteca', 'cuota', 'emi'],
  cuota: ['loan', 'prestamo', 'hipoteca', 'mortgage', 'emi'],
  porcentaje: ['percentage', 'descuento', 'iva', 'vat', 'margen', 'cambio'],
  comparar: ['compare', 'diff', 'diferencias', 'contrastar'],
  cifrar: ['encrypt', 'encriptar', 'proteger', 'aes'],
  descifrar: ['decrypt', 'desencriptar', 'abrir'],
  video: ['mp4', 'webm', 'fotogramas', 'silenciar', 'mute'],
  audio: ['mp3', 'wav', 'sonido', 'voz', 'volumen', 'ruido', 'tono'],
  imagen: ['image', 'foto', 'png', 'jpg', 'webp', 'avif', 'svg'],
  imagenes: ['image', 'images', 'foto', 'png', 'jpg', 'webp'],
};

const STOP_WORDS = new Set(['de', 'la', 'el', 'los', 'las', 'un', 'una', 'en', 'con', 'para', 'por', 'tu', 'su', 'del', 'al', 'y', 'o']);

export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9+#./-]+/g, ' ')
    .trim();
}

interface IndexedTool {
  readonly tool: ToolDefinition;
  readonly idNorm: string;
  readonly nameNorm: string;
  readonly descNorm: string;
  readonly keywordsNorm: string;
  readonly catNorm: string;
  readonly allNorm: string;
  readonly tokens: readonly string[];
}

function isFuzzyMatch(queryTerm: string, token: string): boolean {
  if (Math.abs(queryTerm.length - token.length) > 1) return false;
  if (queryTerm[0] !== token[0]) return false;
  let i = 0; let j = 0; let edits = 0;
  while (i < queryTerm.length && j < token.length) {
    if (queryTerm[i] === token[j]) { i++; j++; continue; }
    edits++;
    if (edits > 1) return false;
    if (queryTerm.length > token.length) i++;
    else if (token.length > queryTerm.length) j++;
    else { i++; j++; }
  }
  if (i < queryTerm.length || j < token.length) edits++;
  return edits <= 1;
}

export function indexToolsForSearch(
  tools: readonly ToolDefinition[],
  getCategoryLabel: (cat: FileCategory) => string,
): readonly IndexedTool[] {
  return tools.map((tool) => {
    const idNorm = normalizeSearchText(tool.id.replace(/-/g, ' '));
    const nameNorm = normalizeSearchText(tool.name);
    const descNorm = normalizeSearchText(`${tool.shortDescription} ${tool.description}`);
    const keywordsNorm = normalizeSearchText(
      [...tool.keywords, ...tool.inputFormats, ...tool.outputFormats, tool.operationType].join(' '),
    );
    const catNorm = normalizeSearchText(`${tool.category} ${getCategoryLabel(tool.category)}`);
    const allNorm = `${idNorm} ${nameNorm} ${keywordsNorm} ${catNorm} ${descNorm}`;
    const tokens = Array.from(new Set(allNorm.split(/\s+/).filter((t) => t.length >= 3)));
    return { tool, idNorm, nameNorm, descNorm, keywordsNorm, catNorm, allNorm, tokens };
  });
}

export function rankIndexedTools(
  query: string,
  index: readonly IndexedTool[],
  poolIds: ReadonlySet<string>,
  opts?: {
    readonly isFavorite?: (id: string) => boolean;
    readonly getUsageCount?: (id: string) => number;
    readonly limit?: number;
  },
): readonly ToolSearchResult[] {
  const qNorm = normalizeSearchText(query);
  if (!qNorm) {
    return index.filter((e) => poolIds.has(e.tool.id)).map((e) => ({ tool: e.tool, score: 1 }));
  }

  const rawTerms = qNorm.split(/\s+/).filter(Boolean);
  const meaningfulTerms = rawTerms.filter((t) => !STOP_WORDS.has(t));
  const terms = meaningfulTerms.length > 0 ? meaningfulTerms : rawTerms;

  const dirMatch = qNorm.match(/\b(png|jpg|jpeg|webp|avif|svg|pdf|csv|json|yaml|xml|html|md|markdown|docx|xlsx|pptx|mp4|webm|mp3|wav)\s+(?:a|to|->|en)?\s*(png|jpg|jpeg|webp|avif|svg|pdf|csv|json|yaml|xml|html|md|markdown|docx|xlsx|pptx|mp4|webm|mp3|wav)\b/);
  const srcFmt = dirMatch ? dirMatch[1].replace('jpeg', 'jpg').replace('markdown', 'md') : null;
  const dstFmt = dirMatch ? dirMatch[2].replace('jpeg', 'jpg').replace('markdown', 'md') : null;

  const results: ToolSearchResult[] = [];

  for (const entry of index) {
    if (!poolIds.has(entry.tool.id)) continue;

    let score = 0;

    if (entry.idNorm === qNorm || entry.nameNorm === qNorm) score += 160;
    else if (entry.nameNorm.startsWith(qNorm) || entry.idNorm.startsWith(qNorm)) score += 95;
    else if (entry.nameNorm.includes(qNorm)) score += 70;

    if (srcFmt && dstFmt && srcFmt !== dstFmt) {
      const expectedSlug = `${srcFmt}-to-${dstFmt}`;
      const reverseSlug = `${dstFmt}-to-${srcFmt}`;
      if (entry.idNorm === expectedSlug || entry.idNorm.includes(expectedSlug)) {
        score += 130;
      } else if (entry.idNorm === reverseSlug || entry.idNorm.includes(reverseSlug)) {
        score -= 80;
      } else {
        const hasIn = entry.tool.inputFormats.includes(srcFmt);
        const hasOut = entry.tool.outputFormats.includes(dstFmt);
        if (hasIn && hasOut) score += 65;
      }
    }

    let matchedTerms = 0;
    for (const term of terms) {
      const variants = [term, ...(SYNONYM_MAP[term] ?? [])];
      let termBest = 0;

      for (let vi = 0; vi < variants.length; vi++) {
        const v = variants[vi];
        const weight = vi === 0 ? 1 : 0.72;
        if (entry.nameNorm.includes(v) || entry.idNorm.includes(v)) {
          termBest = Math.max(termBest, 34 * weight);
        } else if (entry.keywordsNorm.includes(v)) {
          termBest = Math.max(termBest, 24 * weight);
        } else if (entry.catNorm.includes(v)) {
          termBest = Math.max(termBest, 18 * weight);
        } else if (entry.descNorm.includes(v)) {
          termBest = Math.max(termBest, 14 * weight);
        } else if (v.length >= 4 && entry.tokens.some((tok) => isFuzzyMatch(v, tok))) {
          termBest = Math.max(termBest, 10 * weight);
        }
      }

      if (termBest > 0) {
        matchedTerms++;
        score += termBest;
      }
    }

    const minRequired = terms.length <= 3 ? terms.length : Math.ceil(terms.length * 0.65);
    if (matchedTerms < minRequired || score <= 0) continue;

    if (matchedTerms === terms.length) score += 20;
    if (opts?.isFavorite?.(entry.tool.id)) score += 6;
    const uses = opts?.getUsageCount?.(entry.tool.id) ?? 0;
    if (uses > 0) score += Math.min(8, uses * 2);

    results.push({ tool: entry.tool, score });
  }

  results.sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name, 'es'));
  return opts?.limit ? results.slice(0, opts.limit) : results;
}

@Injectable({ providedIn: 'root' })
export class ToolSearchService {
  private readonly registry = inject(ToolRegistryService);
  private readonly preferences = inject(PreferencesService);
  private indexCache: readonly IndexedTool[] | null = null;

  search(
    query: string,
    opts?: {
      readonly category?: FileCategory | 'all';
      readonly pool?: readonly ToolDefinition[];
      readonly limit?: number;
    },
  ): readonly ToolSearchResult[] {
    const pool = opts?.pool ?? (
      opts?.category && opts.category !== 'all'
        ? this.registry.getByCategory(opts.category)
        : this.registry.getAvailableTools()
    );
    const poolIds = new Set(pool.map((t) => t.id));
    return rankIndexedTools(query, this.getIndex(), poolIds, {
      isFavorite: (id) => this.preferences.isFavorite(id),
      getUsageCount: (id) => this.preferences.getUsageCount(id),
      limit: opts?.limit,
    });
  }

  private getIndex(): readonly IndexedTool[] {
    if (!this.indexCache) {
      this.indexCache = indexToolsForSearch(
        this.registry.tools,
        (cat) => this.registry.getCategoryMeta(cat)?.label ?? cat,
      );
    }
    return this.indexCache;
  }
}
