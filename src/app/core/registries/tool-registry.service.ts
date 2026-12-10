import { Injectable } from '@angular/core';
import { ALL_FEATURE_ENTRIES } from '../catalog/feature-manifests';
import { FileCategory } from '../models/format.model';
import { ToolDefinition } from '../models/tool.model';

export interface CategoryMeta {
  readonly id: FileCategory;
  readonly label: string;
  readonly icon: string;
  readonly color: string;
  readonly description: string;
}

export interface ConversionShortcut {
  readonly id: string;
  readonly label: string;
  readonly targetToolId: string;
  readonly presetParams: Readonly<Record<string, unknown>>;
  readonly keywords: readonly string[];
}

export const FLUXEN_CATEGORIES: readonly CategoryMeta[] = [
  { id: 'pdf', label: 'PDF', icon: 'fx-pdf', color: '#dc2626', description: 'Unir, organizar, dividir, rotar, firmar y convertir documentos PDF.' },
  { id: 'images', label: 'Imágenes', icon: 'fx-image', color: '#0284c7', description: 'Conversión universal, compresión, filtros, recorte, EXIF y mockups.' },
  { id: 'developer', label: 'Desarrollo', icon: 'fx-dev', color: '#4f46e5', description: 'JSON, YAML, XML, SQL, Regex, Diff, JWT, redes IP y playgrounds.' },
  { id: 'text', label: 'Texto', icon: 'fx-text', color: '#0891b2', description: 'Markdown, limpieza, contadores, extractores y estilos tipográficos.' },
  { id: 'utilities', label: 'Utilidades', icon: 'fx-calculator', color: '#475569', description: 'Calculadoras científicas, financieras, unidades, fechas, QR y barras.' },
  { id: 'data', label: 'Datos', icon: 'fx-data', color: '#059669', description: 'CSV Studio, JSON Studio, análisis estadístico, limpieza y SQL.' },
  { id: 'design', label: 'Diseño', icon: 'fx-design', color: '#e11d48', description: 'Color, contraste WCAG, paletas, gradientes, sombras CSS y SVG.' },
  { id: 'business', label: 'Negocios', icon: 'fx-business', color: '#0f766e', description: 'Facturas, cotizaciones, recibos PDF y métricas financieras/marketing.' },
  { id: 'social', label: 'Redes Sociales', icon: 'fx-social', color: '#9333ea', description: 'Formatos multiplataforma, OG images, captions, hashtags e hilos.' },
  { id: 'security', label: 'Seguridad', icon: 'fx-security', color: '#b91c1c', description: 'Cifrado AES-GCM, contraseñas CSPRNG, TOTP, JWT y claves RSA/ECDSA.' },
  { id: 'office', label: 'Office', icon: 'fx-office', color: '#2563eb', description: 'Reconstrucción estructural local de Word, PowerPoint y Excel a PDF.' },
  { id: 'video', label: 'Video', icon: 'fx-video', color: '#7c3aed', description: 'Conversión, recorte, fotogramas y compresión acelerada por WebCodecs.' },
  { id: 'audio', label: 'Audio', icon: 'fx-audio', color: '#db2777', description: 'Edición DSP local, normalización, recorte, extracción y sintetizadores.' },
  { id: 'archives', label: 'Comprimidos', icon: 'fx-archive', color: '#d97706', description: 'Empaquetado, exploración selectiva segura de ZIP y comparación.' },
];

export const CONVERSION_SHORTCUTS: readonly ConversionShortcut[] = [
  { id: 'png-to-jpg', label: 'PNG a JPG', targetToolId: 'image-convert', presetParams: { targetFormat: 'jpg', quality: 88 }, keywords: ['png', 'jpg', 'jpeg', 'png a jpg', 'convertir'] },
  { id: 'jpg-to-png', label: 'JPG a PNG', targetToolId: 'image-convert', presetParams: { targetFormat: 'png', quality: 100 }, keywords: ['jpg', 'jpeg', 'png', 'jpg a png', 'sin perdida'] },
  { id: 'image-to-webp', label: 'JPG / PNG a WebP', targetToolId: 'image-convert', presetParams: { targetFormat: 'webp', quality: 82 }, keywords: ['webp', 'jpg a webp', 'png a webp', 'optimizar'] },
  { id: 'webp-to-png', label: 'WebP a PNG', targetToolId: 'image-convert', presetParams: { targetFormat: 'png', quality: 100 }, keywords: ['webp', 'png', 'webp a png'] },
  { id: 'webp-to-jpg', label: 'WebP a JPG', targetToolId: 'image-convert', presetParams: { targetFormat: 'jpg', quality: 88 }, keywords: ['webp', 'jpg', 'webp a jpg'] },
];

const BASE_TOOL_IDS = new Set([
  'image-convert', 'image-compress', 'image-resize',
  'pdf-merge', 'pdf-split', 'pdf-rotate', 'pdf-to-images', 'images-to-pdf',
  'word-to-pdf', 'pptx-to-pdf', 'excel-to-pdf',
  'video-convert', 'video-compress', 'video-extract-audio', 'audio-convert',
  'zip-create', 'zip-extract',
  'csv-to-json', 'json-to-csv', 'xlsx-to-csv',
  'file-inspect', 'hash-sha256',
]);

const ALL_DEFINITIONS: readonly ToolDefinition[] = ALL_FEATURE_ENTRIES.map((e) => e.definition);

@Injectable({ providedIn: 'root' })
export class ToolRegistryService {
  readonly categories = FLUXEN_CATEGORIES;
  readonly tools = ALL_DEFINITIONS;
  readonly baseTools = ALL_DEFINITIONS.filter((t) => BASE_TOOL_IDS.has(t.id));
  readonly shortcuts = CONVERSION_SHORTCUTS;

  getAvailableTools(): readonly ToolDefinition[] {
    return this.tools.filter((t) => t.availability === 'available');
  }

  getTool(id: string): ToolDefinition | undefined {
    const shortcut = this.shortcuts.find((s) => s.id === id);
    if (shortcut) {
      return this.tools.find((t) => t.id === shortcut.targetToolId);
    }
    return this.tools.find((t) => t.id === id);
  }

  getShortcut(id: string): ConversionShortcut | undefined {
    return this.shortcuts.find((s) => s.id === id);
  }

  getByCategory(category: FileCategory): readonly ToolDefinition[] {
    return this.getAvailableTools().filter((t) => t.category === category);
  }

  getCategoryMeta(category: FileCategory): CategoryMeta | undefined {
    return this.categories.find((c) => c.id === category);
  }

  getOrbitCapabilities(): {
    readonly app: string;
    readonly version: string;
    readonly totalTools: number;
    readonly categories: readonly { id: FileCategory; label: string; count: number }[];
  } {
    return {
      app: 'fluxen',
      version: '1.0.0',
      totalTools: this.getAvailableTools().length,
      categories: this.categories.map((c) => ({
        id: c.id,
        label: c.label,
        count: this.getByCategory(c.id).length,
      })),
    };
  }

  searchShortcuts(query: string): readonly ConversionShortcut[] {
    const normalized = this.normalize(query);
    if (!normalized) return [];
    const terms = normalized.split(/\s+/).filter(Boolean);
    return this.shortcuts.filter((s) => {
      const hay = this.normalize([s.label, ...s.keywords].join(' '));
      return terms.every((t) => hay.includes(t));
    });
  }

  search(query: string, category?: FileCategory | 'all'): readonly ToolDefinition[] {
    const base =
      category && category !== 'all' ? this.getByCategory(category) : this.getAvailableTools();
    const normalized = this.normalize(query);
    if (!normalized) return base;

    const terms = normalized.split(/\s+/).filter(Boolean);
    return base.filter((tool) => {
      const haystack = this.normalize(
        [
          tool.name,
          tool.shortDescription,
          tool.description,
          tool.category,
          tool.operationType,
          ...tool.inputFormats,
          ...tool.outputFormats,
          ...tool.keywords,
        ].join(' ')
      );
      return terms.every((term) => haystack.includes(term));
    });
  }

  findCompatibleToolsForFormats(
    formatIds: readonly string[],
    excludeToolId?: string
  ): readonly ToolDefinition[] {
    if (formatIds.length === 0) return [];
    const uniqueFormats = Array.from(new Set(formatIds));

    return this.getAvailableTools()
      .filter((tool) => {
        if (excludeToolId && tool.id === excludeToolId) return false;
        if ((tool.archetype ?? 'file-workspace') !== 'file-workspace') return false;
        if (tool.inputFormats.includes('*')) return true;
        return uniqueFormats.every((fmt) => tool.inputFormats.includes(fmt));
      })
      .sort((a, b) => {
        const aSpecific = a.inputFormats.includes('*') ? 1 : 0;
        const bSpecific = b.inputFormats.includes('*') ? 1 : 0;
        return aSpecific - bSpecific;
      });
  }

  private normalize(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }
}
