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
    if (operationId !== 'pdf-to-images') {
      throw new Error(`Operación PDF.js no soportada: ${operationId}`);
    }

    ensurePdfJsWorker();
    const { files, params, signal, onProgress } = context;
    const file = files[0];
    const format = String(params['format'] ?? 'png');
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
