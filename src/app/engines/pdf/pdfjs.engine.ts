import * as pdfjsLib from 'pdfjs-dist';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { sanitizeFileName } from '../../core/utilities/file-magic';
import {
  MAX_PDF_CANVAS_PIXELS,
  PdfHtmlExtractionReport,
  PdfImageFormat,
  PdfTextExtractionReport,
  PdfTextItemLike,
  computeWordStats,
  extractStructuredBlocks,
  reconstructPageLines,
  renderStructuredHtmlDocument,
  validatePdfRenderParams,
  validateSelectedPages,
  verifyBinaryImageSignature,
} from './pdfjs-extractors';

let workerConfigured = false;

export function ensurePdfJsWorker(): void {
  if (workerConfigured) return;
  workerConfigured = true;
  if (typeof document !== 'undefined') {
    const baseHref = document.baseURI || window.location.href;
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('assets/pdfjs/pdf.worker.min.mjs', baseHref).toString();
  }
}

export class PdfJsEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    switch (operationId) {
      case 'pdf-to-images':
        return this.renderPagesToImages(context);
      case 'pdf-to-png':
        return this.renderPagesToImages(context, 'png');
      case 'pdf-to-jpg':
        return this.renderPagesToImages(context, 'jpg');
      case 'pdf-to-webp':
        return this.renderPagesToImages(context, 'webp');
      case 'pdf-to-text':
        return this.extractText(context);
      case 'pdf-to-html':
        return this.extractHtml(context);
      case 'pdf-word-counter':
        return this.countWords(context);
      case 'pdf-viewer':
      case 'pdf-presentation':
      case 'pdf-screenshot':
        throw new Error(
          `La operación "${operationId}" es una sesión interactiva dedicada y no debe ejecutarse como exportación por lotes en PdfJsEngine.`
        );
      default:
        throw new Error(`Operación PDF.js no soportada: ${operationId}`);
    }
  }

  private async openPdfDocument(file: File, signal: AbortSignal): Promise<pdfjsLib.PDFDocumentProxy> {
    ensurePdfJsWorker();
    if (signal.aborted) {
      throw new DOMException('Operación cancelada.', 'AbortError');
    }
    const data = new Uint8Array(await file.arrayBuffer());
    if (data.length < 5) {
      throw new Error(`El archivo "${file.name}" está vacío o no es un PDF válido.`);
    }
    const loadingTask = pdfjsLib.getDocument({ data });
    const onAbort = () => {
      void loadingTask.destroy();
    };
    signal.addEventListener('abort', onAbort, { once: true });
    try {
      return await loadingTask.promise;
    } catch (err) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      const name = err instanceof Error ? err.name : '';
      if (name === 'PasswordException') {
        throw new Error(`El documento "${file.name}" está protegido con contraseña y no puede abrirse sin desbloquearlo primero.`);
      }
      throw new Error(`No se pudo abrir el PDF "${file.name}". Verifica que el archivo no esté corrupto.`);
    } finally {
      signal.removeEventListener('abort', onAbort);
    }
  }

  private async renderPagesToImages(
    context: EngineExecutionContext,
    forcedFormat?: PdfImageFormat
  ): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const file = files[0];
    if (!file) throw new Error('Selecciona un archivo PDF para convertir.');

    const cfg = validatePdfRenderParams(params, forcedFormat);
    const pdf = await this.openPdfDocument(file, signal);
    const baseName = sanitizeFileName(file.name.replace(/\.pdf$/i, ''));
    const outputs: EngineOutputFile[] = [];

    try {
      const pagesToRender = validateSelectedPages(params['selectedPages'], pdf.numPages);

      for (let i = 0; i < pagesToRender.length; i++) {
        const pageNum = pagesToRender[i];
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');

        onProgress({
          mode: 'determinate',
          percent: Math.round((i / Math.max(1, pagesToRender.length)) * 100),
          stage: `Renderizando página ${pageNum} (${i + 1}/${pagesToRender.length}) como ${cfg.extension.toUpperCase()}...`,
        });

        const page = await pdf.getPage(pageNum);
        try {
          const viewport = page.getViewport({ scale: cfg.scale });
          const width = Math.max(1, Math.floor(viewport.width));
          const height = Math.max(1, Math.floor(viewport.height));
          if (width * height > MAX_PDF_CANVAS_PIXELS) {
            throw new Error(
              `La página ${pageNum} a escala ${cfg.scale}x supera el límite seguro de memoria (${width}×${height} px). Reduce la escala.`
            );
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('Contexto 2D de Canvas no disponible para renderizar PDF.');

          if (cfg.format === 'jpg') {
            ctx.fillStyle = cfg.backgroundColor;
            ctx.fillRect(0, 0, width, height);
          }

          const renderTask = page.render({ canvasContext: ctx, viewport, canvas });
          const onAbort = () => renderTask.cancel();
          signal.addEventListener('abort', onAbort, { once: true });
          try {
            await renderTask.promise;
          } finally {
            signal.removeEventListener('abort', onAbort);
          }

          const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
              (b) => (b ? resolve(b) : reject(new Error(`No se pudo codificar la página ${pageNum} como ${cfg.extension.toUpperCase()}.`))),
              cfg.mimeType,
              cfg.format === 'png' ? undefined : cfg.quality
            );
          });

          const headerBytes = new Uint8Array(await blob.slice(0, 16).arrayBuffer());
          if (!verifyBinaryImageSignature(headerBytes, cfg.format)) {
            throw new Error(
              `Tu navegador no codificó un archivo ${cfg.extension.toUpperCase()} binario válido (MIME devuelto: ${blob.type || 'desconocido'}). No se exportará un formato incorrecto renombrado.`
            );
          }

          outputs.push({
            blob,
            fileName: `${baseName}-pagina-${String(pageNum).padStart(2, '0')}.${cfg.extension}`,
            mimeType: cfg.mimeType,
            metadata: { page: pageNum, width, height, format: cfg.format },
          });
        } finally {
          page.cleanup();
        }
      }
    } finally {
      await pdf.destroy();
    }

    onProgress({ mode: 'determinate', percent: 100, stage: 'Renderizado completado' });
    return {
      outputs,
      summary: {
        'Páginas renderizadas': outputs.length,
        'Formato binario': cfg.extension.toUpperCase(),
        Escala: `${cfg.scale}x`,
      },
    };
  }

  private async extractText(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const file = files[0];
    if (!file) throw new Error('Selecciona un archivo PDF para extraer texto.');

    const pdf = await this.openPdfDocument(file, signal);
    const baseName = sanitizeFileName(file.name.replace(/\.pdf$/i, ''));
    const pages: { page: number; text: string }[] = [];

    try {
      const selected = validateSelectedPages(params['selectedPages'], pdf.numPages);
      for (let i = 0; i < selected.length; i++) {
        const pageNum = selected[i];
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
        onProgress({
          mode: 'determinate',
          percent: Math.round(((i + 1) / selected.length) * 100),
          stage: `Extrayendo texto de página ${pageNum}/${pdf.numPages}...`,
        });
        const page = await pdf.getPage(pageNum);
        try {
          const content = await page.getTextContent();
          const text = reconstructPageLines(content.items as PdfTextItemLike[]);
          pages.push({ page: pageNum, text });
        } finally {
          page.cleanup();
        }
      }
    } finally {
      await pdf.destroy();
    }

    const stats = computeWordStats(file.name, pages.map((p) => p.text));
    const fullText = pages.map((p) => `--- Página ${p.page} ---\n${p.text}`).join('\n\n');
    const report: PdfTextExtractionReport = {
      kind: 'pdf-text',
      fileName: file.name,
      totalPages: pages.length,
      totalWords: stats.totalWords,
      isScannedOrEmpty: stats.isScannedOrEmpty,
      fullText,
      pages,
    };

    const warnings = stats.isScannedOrEmpty
      ? ['No se encontró capa textual extraíble. Este documento parece escaneado o basado en imágenes (esta herramienta extrae texto embebido y no ejecuta OCR).']
      : undefined;

    return {
      outputs: [
        {
          blob: new Blob([fullText], { type: 'text/plain;charset=utf-8' }),
          fileName: `${baseName}.txt`,
          mimeType: 'text/plain',
        },
      ],
      summary: {
        Páginas: pages.length,
        Palabras: stats.totalWords,
        'Caracteres reales': stats.totalCharacters,
      },
      warnings,
      report,
    };
  }

  private async extractHtml(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const file = files[0];
    if (!file) throw new Error('Selecciona un archivo PDF para convertir a HTML estructural.');

    const pdf = await this.openPdfDocument(file, signal);
    const baseName = sanitizeFileName(file.name.replace(/\.pdf$/i, ''));
    const pageBlocks: { page: number; blocks: ReturnType<typeof extractStructuredBlocks> }[] = [];

    try {
      const selected = validateSelectedPages(params['selectedPages'], pdf.numPages);
      for (let i = 0; i < selected.length; i++) {
        const pageNum = selected[i];
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
        onProgress({
          mode: 'determinate',
          percent: Math.round(((i + 1) / selected.length) * 100),
          stage: `Analizando estructura de página ${pageNum}/${pdf.numPages}...`,
        });
        const page = await pdf.getPage(pageNum);
        try {
          const content = await page.getTextContent();
          const blocks = extractStructuredBlocks(content.items as PdfTextItemLike[]);
          pageBlocks.push({ page: pageNum, blocks });
        } finally {
          page.cleanup();
        }
      }
    } finally {
      await pdf.destroy();
    }

    const rendered = renderStructuredHtmlDocument(baseName, pageBlocks);
    const isScannedOrEmpty = rendered.totalBlocks === 0;
    const report: PdfHtmlExtractionReport = {
      kind: 'pdf-html',
      fileName: file.name,
      totalPages: pageBlocks.length,
      totalBlocks: rendered.totalBlocks,
      isScannedOrEmpty,
      bodyHtml: rendered.bodyHtml,
      fullHtml: rendered.fullHtml,
    };

    const warnings = [
      'Conversión estructural: reconstruye encabezados y párrafos a partir de la capa de texto y tamaños de fuente del PDF; no reproduce maquetación gráfica ni imágenes embebidas.',
      ...(isScannedOrEmpty
        ? ['No se detectaron bloques de texto extraíbles (documento vacío o escaneado sin OCR).']
        : []),
    ];

    return {
      outputs: [
        {
          blob: new Blob([rendered.fullHtml], { type: 'text/html;charset=utf-8' }),
          fileName: `${baseName}.html`,
          mimeType: 'text/html',
        },
      ],
      summary: {
        Páginas: pageBlocks.length,
        'Bloques semánticos': rendered.totalBlocks,
      },
      warnings,
      report,
    };
  }

  private async countWords(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const file = files[0];
    if (!file) throw new Error('Selecciona un archivo PDF para contar palabras y caracteres.');

    const pdf = await this.openPdfDocument(file, signal);
    const baseName = sanitizeFileName(file.name.replace(/\.pdf$/i, ''));
    const rawPageTexts: string[] = [];

    try {
      const selected = validateSelectedPages(params['selectedPages'], pdf.numPages);
      for (let i = 0; i < selected.length; i++) {
        const pageNum = selected[i];
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
        onProgress({
          mode: 'determinate',
          percent: Math.round(((i + 1) / selected.length) * 100),
          stage: `Analizando página ${pageNum}/${pdf.numPages}...`,
        });
        const page = await pdf.getPage(pageNum);
        try {
          const content = await page.getTextContent();
          rawPageTexts.push(reconstructPageLines(content.items as PdfTextItemLike[]));
        } finally {
          page.cleanup();
        }
      }
    } finally {
      await pdf.destroy();
    }

    const report = computeWordStats(file.name, rawPageTexts);
    const warnings = report.isScannedOrEmpty
      ? ['El documento no contiene texto extraíble (0 palabras). Si es un PDF escaneado, requiere OCR antes de contar palabras.']
      : undefined;

    return {
      outputs: [
        {
          blob: new Blob([JSON.stringify(report, null, 2)], { type: 'application/json;charset=utf-8' }),
          fileName: `${baseName}-estadisticas.json`,
          mimeType: 'application/json',
        },
      ],
      summary: {
        Palabras: report.totalWords,
        Caracteres: report.totalCharacters,
        'Sin espacios': report.totalCharactersNoSpaces,
        Páginas: report.totalPages,
      },
      warnings,
      report,
    };
  }
}
