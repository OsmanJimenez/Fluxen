import { Injectable, inject } from '@angular/core';
import { ToolDefinition } from '../models/tool.model';
import { ToolRegistryService } from './tool-registry.service';

export type RecommendationIntent =
  | 'edit'
  | 'transform'
  | 'convert'
  | 'optimize'
  | 'organize'
  | 'analyze'
  | 'protect'
  | 'export';

export interface RecommendedToolItem {
  readonly tool: ToolDefinition;
  readonly score: number;
  readonly intent: RecommendationIntent;
  readonly reason: string;
}

export interface RecommendationContext {
  readonly sourceToolId: string;
  readonly outputFormats: readonly string[];
  readonly fileCount: number;
  readonly maxRecommendations?: number;
}

const TRANSPARENCY_PRESERVING_SOURCES = new Set([
  'remove-background',
  'remove-white-background',
  'green-screen-remover',
  'circle-crop',
  'rounded-corners',
  'signature-extractor',
]);

const INTENT_LABELS: Readonly<Record<RecommendationIntent, string>> = {
  edit: 'Editar',
  transform: 'Transformar',
  convert: 'Convertir',
  optimize: 'Optimizar',
  organize: 'Organizar',
  analyze: 'Analizar',
  protect: 'Proteger',
  export: 'Exportar',
};

export function inferToolIntent(tool: ToolDefinition): RecommendationIntent {
  const id = tool.id;
  if (id.includes('encrypt') || id.includes('redact') || id.includes('remove-metadata') || id.includes('exif-remover') || id.includes('watermark')) return 'protect';
  if (id.includes('compress') || id.includes('optimizer')) return 'optimize';
  if (id.includes('merge') || id.includes('split') || id.includes('reorder') || id.includes('organizer') || id.includes('interleave')) return 'organize';
  if (id.includes('inspect') || id.includes('hash') || id.includes('metadata') || id.includes('dimensions') || id.includes('analyzer') || id.includes('compare') || id.includes('palette')) return 'analyze';
  if (id.includes('zip') || id.includes('base64') || id.includes('ico') || id.includes('to-pdf')) return 'export';
  if (tool.operationType === 'convert' || id.includes('-to-')) return 'convert';
  if (id.includes('crop') || id.includes('rotate') || id.includes('flip') || id.includes('resize')) return 'transform';
  return 'edit';
}

export function intentLabel(intent: RecommendationIntent): string {
  return INTENT_LABELS[intent];
}

@Injectable({ providedIn: 'root' })
export class RecommendationEngineService {
  private readonly registry = inject(ToolRegistryService);

  getCompatibleTools(
    outputFormats: readonly string[],
    excludeToolId?: string
  ): readonly ToolDefinition[] {
    return this.registry.findCompatibleToolsForFormats(outputFormats, excludeToolId);
  }

  getRecommendedTools(ctx: RecommendationContext): readonly RecommendedToolItem[] {
    const compatible = this.getCompatibleTools(ctx.outputFormats, ctx.sourceToolId);
    if (compatible.length === 0) return [];

    const maxItems = ctx.maxRecommendations ?? 4;
    const isImage = ctx.outputFormats.some((f) => ['png', 'jpg', 'webp', 'avif', 'gif', 'bmp'].includes(f));
    const isPdf = ctx.outputFormats.includes('pdf');
    const isAudio = ctx.outputFormats.some((f) => ['wav', 'mp3', 'ogg', 'm4a'].includes(f));
    const isVideo = ctx.outputFormats.some((f) => ['mp4', 'webm', 'mov', 'mkv'].includes(f));
    const preserveAlpha = TRANSPARENCY_PRESERVING_SOURCES.has(ctx.sourceToolId);

    const curatedPriority: Record<string, { score: number; reason: string }> = {};

    if (isImage) {
      if (ctx.sourceToolId === 'image-compress' || ctx.sourceToolId === 'image-optimizer') {
        curatedPriority['image-resize'] = { score: 95, reason: 'Ajusta dimensiones exactas tras optimizar' };
        curatedPriority['image-convert'] = { score: 88, reason: 'Cambia de formato conservando calidad' };
        curatedPriority['image-watermark'] = { score: 82, reason: 'Protege la imagen con marca de agua' };
        curatedPriority['images-to-pdf'] = { score: 78, reason: 'Agrupa en un documento PDF listo para compartir' };
      } else if (preserveAlpha) {
        curatedPriority['image-resize'] = { score: 96, reason: 'Redimensiona preservando transparencia PNG' };
        curatedPriority['image-border'] = { score: 86, reason: 'Añade marco o fondo controlado' };
        curatedPriority['image-to-ico'] = { score: 82, reason: 'Exporta como icono .ico transparente' };
        curatedPriority['images-to-pdf'] = { score: 76, reason: 'Inserta el recorte en un PDF' };
      } else {
        curatedPriority['image-compress'] = { score: 94, reason: 'Reduce el peso del archivo resultante' };
        curatedPriority['image-resize'] = { score: 88, reason: 'Ajusta ancho y alto exactos' };
        curatedPriority['remove-metadata'] = { score: 84, reason: 'Elimina metadatos EXIF/GPS antes de publicar' };
        curatedPriority['images-to-pdf'] = { score: 78, reason: 'Convierte la imagen en documento PDF' };
      }
      if (ctx.fileCount > 1) {
        curatedPriority['zip-create'] = { score: 92, reason: 'Empaqueta todas las salidas en un solo ZIP' };
      }
    }

    if (isPdf) {
      curatedPriority['pdf-split'] = { score: 92, reason: 'Extrae solo las páginas necesarias' };
      curatedPriority['pdf-page-numbers'] = { score: 88, reason: 'Numera las páginas del documento' };
      curatedPriority['pdf-watermark'] = { score: 84, reason: 'Añade marca de agua visible' };
      curatedPriority['pdf-to-images'] = { score: 80, reason: 'Exporta páginas como PNG/JPG' };
      curatedPriority['pdf-merge'] = { score: 76, reason: 'Combina con otros documentos PDF' };
    }

    if (isAudio) {
      curatedPriority['audio-trimmer'] = { score: 94, reason: 'Recorta el segmento exacto de audio' };
      curatedPriority['normalize-audio'] = { score: 88, reason: 'Equilibra el volumen máximo sin distorsión' };
      curatedPriority['audio-convert'] = { score: 84, reason: 'Convierte a WAV, OGG o M4A' };
      curatedPriority['audio-inspector'] = { score: 76, reason: 'Inspecciona canales y frecuencia de muestreo' };
    }

    if (isVideo) {
      curatedPriority['video-compress'] = { score: 92, reason: 'Reduce el peso manteniendo compatibilidad' };
      curatedPriority['video-extract-audio'] = { score: 88, reason: 'Extrae la pista de audio en WAV' };
      curatedPriority['video-convert'] = { score: 82, reason: 'Convierte contenedor MP4 / WebM' };
    }

    if (ctx.fileCount >= 1) {
      curatedPriority['zip-create'] = curatedPriority['zip-create'] ?? { score: 65, reason: 'Empaqueta el resultado en un archivo ZIP' };
      curatedPriority['encrypt-file'] = { score: 62, reason: 'Cifra el archivo localmente con AES-256-GCM' };
    }

    const scored: RecommendedToolItem[] = [];
    for (const tool of compatible) {
      // Negative rules: never recommend same op, redundant EXIF strip, or blocked tools
      if (tool.id === ctx.sourceToolId) continue;
      if (tool.availability !== 'available') continue;
      if (ctx.sourceToolId === 'remove-metadata' && (tool.id === 'exif-remover' || tool.id === 'remove-metadata')) continue;
      if (preserveAlpha && (tool.id === 'png-to-jpg' || tool.id === 'webp-to-jpg' || tool.id === 'avif-to-jpg')) continue;

      const rule = curatedPriority[tool.id];
      if (!rule) continue;

      scored.push({
        tool,
        score: rule.score,
        intent: inferToolIntent(tool),
        reason: rule.reason,
      });
    }

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, maxItems);
  }
}
