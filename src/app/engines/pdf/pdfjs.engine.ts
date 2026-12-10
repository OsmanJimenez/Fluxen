import * as pdfjsLib from 'pdfjs-dist';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { sanitizeFileName } from '../../core/utilities/file-magic';

let workerConfigured = false;

function ensurePdfJsWorker(): void {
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
    const imageOps = new Set([
      'pdf-to-images',
      'pdf-to-png',
      'pdf-to-jpg',
      'pdf-to-webp',
      'pdf-screenshot',
      'pdf-viewer',
      'pdf-presentation',
    ]);
    const textOps = new Set(['pdf-to-text', 'pdf-to-html', 'pdf-word-counter']);

    if (!imageOps.has(operationId) && !textOps.has(operationId)) {
      throw new Error(`Operación PDF.js no soportada: ${operationId}`);
    }

    ensurePdfJsWorker();
    const { files, params, signal, onProgress } = context;
    const file = files[0];
    if (!file) throw new Error('Selecciona un archivo PDF para procesar.');

    if (textOps.has(operationId)) {
      const data = new Uint8Array(await file.arrayBuffer());
      const pdf = await pdfjsLib.getDocument({ data }).promise;
      const baseName = sanitizeFileName(file.name.replace(/\.pdf$/i, ''));
      const pageTexts: string[] = [];
      try {
        for (let p = 1; p <= pdf.numPages; p++) {
          if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
          onProgress({ mode: 'determinate', percent: Math.round((p / pdf.numPages) * 100), stage: `Extrayendo texto de página ${p}/${pdf.numPages}...` });
          const page = await pdf.getPage(p);
          const content = await page.getTextContent();
          const line = content.items
            .map((it) => ('str' in it ? it.str : ''))
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
          pageTexts.push(line);
        }
      } finally {
        await pdf.destroy();
      }
      const fullText = pageTexts.map((t, i) => `--- Página ${i + 1} ---\n${t}`).join('\n\n');
      const words = pageTexts.join(' ').trim().split(/\s+/).filter(Boolean).length;

      if (operationId === 'pdf-word-counter') {
        const report = `Archivo: ${file.name}\nPáginas: ${pageTexts.length}\nPalabras: ${words}\nCaracteres: ${fullText.length}`;
        return {
          outputs: [{ blob: new Blob([report], { type: 'text/plain;charset=utf-8' }), fileName: `${baseName}-conteo.txt`, mimeType: 'text/plain' }],
          summary: { Páginas: pageTexts.length, Palabras: words },
        };
      }
      if (operationId === 'pdf-to-html') {
        const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(baseName)}</title></head><body>${pageTexts.map((t, i) => `<section><h2>Página ${i + 1}</h2><p>${esc(t)}</p></section>`).join('\n')}</body></html>`;
        return {
          outputs: [{ blob: new Blob([html], { type: 'text/html;charset=utf-8' }), fileName: `${baseName}.html`, mimeType: 'text/html' }],
          summary: { Páginas: pageTexts.length, Palabras: words },
        };
      }
      return {
        outputs: [{ blob: new Blob([fullText], { type: 'text/plain;charset=utf-8' }), fileName: `${baseName}.txt`, mimeType: 'text/plain' }],
        summary: { Páginas: pageTexts.length, Palabras: words },
      };
    }

    const format =
      operationId === 'pdf-to-jpg' ? 'jpg'
      : operationId === 'pdf-to-webp' ? 'webp'
      : operationId === 'pdf-to-png' ? 'png'
      : String(params['format'] ?? 'png');
    const scale = Number(params['scale'] ?? 1.5);
    const quality = Number(params['quality'] ?? 90) / 100;
    const selectedPages = Array.isArray(params['selectedPages'])
      ? (params['selectedPages'] as number[])
      : [];

    const mimeType =
      format === 'jpg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';
    const ext = format === 'jpg' ? 'jpg' : format === 'webp' ? 'webp' : 'png';

    const data = new Uint8Array(await file.arrayBuffer());
    const loadingTask = pdfjsLib.getDocument({ data });
    const pdf = await loadingTask.promise;
    const baseName = sanitizeFileName(file.name.replace(/\.pdf$/i, ''));
    const outputs: EngineOutputFile[] = [];

    const pagesToRender =
      selectedPages.length > 0
        ? Array.from(new Set(selectedPages.filter((p) => p >= 1 && p <= pdf.numPages))).sort((a, b) => a - b)
        : Array.from({ length: pdf.numPages }, (_, i) => i + 1);

    try {
      for (let i = 0; i < pagesToRender.length; i++) {
        const pageNum = pagesToRender[i];
        if (signal.aborted) {
          throw new DOMException('Operación cancelada.', 'AbortError');
        }
        onProgress({
          mode: 'determinate',
          percent: Math.round((i / Math.max(1, pagesToRender.length)) * 100),
          stage: `Renderizando página ${pageNum} (${i + 1}/${pagesToRender.length})...`,
        });

        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));

        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Contexto 2D no disponible para renderizar PDF.');

        if (mimeType === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        await page.render({ canvasContext: ctx, viewport, canvas }).promise;

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => (b ? resolve(b) : reject(new Error(`No se pudo codificar la página ${pageNum}.`))),
            mimeType,
            mimeType === 'image/png' ? undefined : quality
          );
        });

        outputs.push({
          blob,
          fileName: `${baseName}-pagina-${String(pageNum).padStart(2, '0')}.${ext}`,
          mimeType,
          metadata: {
            page: pageNum,
            width: canvas.width,
            height: canvas.height,
          },
        });
      }
    } finally {
      await pdf.destroy();
    }

    onProgress({ mode: 'determinate', percent: 100, stage: 'Renderizado completado' });

    return {
      outputs,
      summary: {
        'Páginas renderizadas': outputs.length,
        'Formato de salida': ext.toUpperCase(),
        'Escala': `${scale}x`,
      },
    };
  }
}
