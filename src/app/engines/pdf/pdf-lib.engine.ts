import { PDFDocument, degrees } from '@cantoo/pdf-lib';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { PdfPageInstruction } from '../../core/preview/preview.model';
import { getFileExtension, sanitizeFileName } from '../../core/utilities/file-magic';

export function parsePageRange(rangeInput: string, totalPages: number): number[] {
  const trimmed = rangeInput.trim();
  if (!trimmed) {
    return Array.from({ length: totalPages }, (_, i) => i);
  }
  const indices = new Set<number>();
  for (const part of trimmed.split(',')) {
    const token = part.trim();
    if (!token) continue;
    const dash = token.split('-').map((s) => s.trim());
    if (dash.length === 1) {
      const pageNum = Number.parseInt(dash[0], 10);
      if (Number.isFinite(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
        indices.add(pageNum - 1);
      }
    } else if (dash.length === 2) {
      const start = Math.max(1, Number.parseInt(dash[0], 10));
      const end = Math.min(totalPages, Number.parseInt(dash[1], 10));
      if (Number.isFinite(start) && Number.isFinite(end) && start <= end) {
        for (let p = start; p <= end; p++) {
          indices.add(p - 1);
        }
      }
    }
  }
  return Array.from(indices).sort((a, b) => a - b);
}

export class PdfLibEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    switch (operationId) {
      case 'merge':
      case 'organize':
        return this.mergeOrOrganizePdfs(context);
      case 'split':
        return this.splitPdf(context);
      case 'rotate':
        return this.rotatePdf(context);
      case 'images-to-pdf':
        return this.imagesToPdf(context);
      default:
        throw new Error(`Operación PDF no soportada: ${operationId}`);
    }
  }

  private async mergeOrOrganizePdfs(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const pagePlan = Array.isArray(params['pagePlan'])
      ? (params['pagePlan'] as PdfPageInstruction[])
      : null;

    const merged = await PDFDocument.create();
    let totalPages = 0;

    if (pagePlan && pagePlan.length > 0) {
      const loadedDocs = new Map<number, PDFDocument>();
      for (let i = 0; i < files.length; i++) {
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
        onProgress({
          mode: 'determinate',
          percent: Math.round((i / Math.max(1, files.length)) * 45),
          stage: `Cargando documento ${i + 1} de ${files.length}...`,
        });
        loadedDocs.set(i, await PDFDocument.load(await files[i].arrayBuffer()));
      }

      for (let idx = 0; idx < pagePlan.length; idx++) {
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
        const step = pagePlan[idx];
        const src = loadedDocs.get(step.fileIndex);
        if (!src || step.sourcePageIndex < 0 || step.sourcePageIndex >= src.getPageCount()) {
          continue;
        }
        const [copied] = await merged.copyPages(src, [step.sourcePageIndex]);
        if (step.rotation && step.rotation % 360 !== 0) {
          const currentAngle = copied.getRotation().angle;
          copied.setRotation(degrees((currentAngle + step.rotation) % 360));
        }
        merged.addPage(copied);
        totalPages++;

        if (idx % 5 === 0 || idx === pagePlan.length - 1) {
          onProgress({
            mode: 'determinate',
            percent: 45 + Math.round(((idx + 1) / pagePlan.length) * 50),
            stage: `Ensamblando página ${idx + 1} de ${pagePlan.length}...`,
          });
        }
      }
    } else {
      for (let i = 0; i < files.length; i++) {
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
        onProgress({
          mode: 'determinate',
          percent: Math.round((i / files.length) * 90),
          stage: `Uniendo PDF ${i + 1} de ${files.length}: ${files[i].name}`,
        });
        const bytes = await files[i].arrayBuffer();
        const src = await PDFDocument.load(bytes);
        const copied = await merged.copyPages(src, src.getPageIndices());
        for (const page of copied) {
          merged.addPage(page);
          totalPages++;
        }
      }
    }

    if (totalPages === 0) {
      throw new Error('No quedaron páginas seleccionadas para generar el PDF.');
    }

    const pdfBytes = await merged.save();
    const rawName = String(params['outputName'] ?? 'documento-unido.pdf').trim();
    const fileName = sanitizeFileName(rawName.endsWith('.pdf') ? rawName : `${rawName}.pdf`);

    onProgress({ mode: 'determinate', percent: 100, stage: 'PDF generado correctamente' });

    return {
      outputs: [
        {
          blob: new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }),
          fileName,
          mimeType: 'application/pdf',
          metadata: { pages: totalPages },
        },
      ],
      summary: {
        'Documentos origen': files.length,
        'Páginas finales': totalPages,
      },
    };
  }

  private async splitPdf(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const file = files[0];
    const src = await PDFDocument.load(await file.arrayBuffer());
    const totalPages = src.getPageCount();
    const mode = String(params['mode'] ?? 'range');
    const baseName = sanitizeFileName(file.name.replace(/\.pdf$/i, ''));
    const outputs: EngineOutputFile[] = [];

    if (mode === 'each') {
      for (let i = 0; i < totalPages; i++) {
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
        onProgress({
          mode: 'determinate',
          percent: Math.round(((i + 1) / totalPages) * 100),
          stage: `Extrayendo página ${i + 1} de ${totalPages}`,
        });
        const single = await PDFDocument.create();
        const [page] = await single.copyPages(src, [i]);
        single.addPage(page);
        const bytes = await single.save();
        outputs.push({
          blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
          fileName: `${baseName}-pagina-${i + 1}.pdf`,
          mimeType: 'application/pdf',
          metadata: { page: i + 1 },
        });
      }
    } else if (mode === 'chunk') {
      const chunkSize = Math.max(1, Number.parseInt(String(params['chunkSize'] ?? '5'), 10));
      const totalChunks = Math.ceil(totalPages / chunkSize);
      for (let c = 0; c < totalChunks; c++) {
        if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
        const start = c * chunkSize;
        const end = Math.min(totalPages, start + chunkSize);
        const indices = Array.from({ length: end - start }, (_, k) => start + k);
        onProgress({
          mode: 'determinate',
          percent: Math.round(((c + 1) / totalChunks) * 100),
          stage: `Generando bloque ${c + 1} de ${totalChunks} (págs. ${start + 1}-${end})`,
        });
        const partDoc = await PDFDocument.create();
        const copied = await partDoc.copyPages(src, indices);
        for (const p of copied) partDoc.addPage(p);
        const bytes = await partDoc.save();
        outputs.push({
          blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
          fileName: `${baseName}-parte-${c + 1}-p${start + 1}-a-${end}.pdf`,
          mimeType: 'application/pdf',
          metadata: { pages: indices.length },
        });
      }
    } else {
      const selectedVisual = Array.isArray(params['selectedPages'])
        ? (params['selectedPages'] as number[])
            .map((p) => p - 1)
            .filter((idx) => idx >= 0 && idx < totalPages)
        : [];

      const indices =
        selectedVisual.length > 0
          ? Array.from(new Set(selectedVisual)).sort((a, b) => a - b)
          : parsePageRange(String(params['pageRange'] ?? '1'), totalPages);

      if (indices.length === 0) {
        throw new Error(`El rango especificado no contiene páginas válidas (el documento tiene ${totalPages} páginas).`);
      }
      onProgress({ mode: 'determinate', percent: 50, stage: `Extrayendo ${indices.length} páginas...` });
      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(src, indices);
      for (const p of copied) outDoc.addPage(p);
      const bytes = await outDoc.save();
      outputs.push({
        blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
        fileName: `${baseName}-extracto.pdf`,
        mimeType: 'application/pdf',
        metadata: { pages: indices.length },
      });
    }

    return {
      outputs,
      summary: {
        'Páginas de origen': totalPages,
        'Documentos generados': outputs.length,
      },
    };
  }

  private async rotatePdf(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const pagePlan = Array.isArray(params['pagePlan'])
      ? (params['pagePlan'] as PdfPageInstruction[])
      : null;

    if (pagePlan && pagePlan.length > 0 && files.length === 1) {
      return this.mergeOrOrganizePdfs({
        ...context,
        params: {
          ...params,
          outputName: `${sanitizeFileName(files[0].name.replace(/\.pdf$/i, ''))}-rotado.pdf`,
        },
      });
    }

    const angle = Number.parseInt(String(params['angle'] ?? '90'), 10);
    const rangeStr = String(params['pageRange'] ?? '');
    const outputs: EngineOutputFile[] = [];

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      onProgress({
        mode: 'determinate',
        percent: Math.round(((i + 1) / files.length) * 100),
        stage: `Rotando ${files[i].name}...`,
      });
      const doc = await PDFDocument.load(await files[i].arrayBuffer());
      const indices = parsePageRange(rangeStr, doc.getPageCount());
      for (const idx of indices) {
        const page = doc.getPage(idx);
        const current = page.getRotation().angle;
        page.setRotation(degrees((current + angle) % 360));
      }
      const bytes = await doc.save();
      const baseName = sanitizeFileName(files[i].name.replace(/\.pdf$/i, ''));
      outputs.push({
        blob: new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
        fileName: `${baseName}-rotado.pdf`,
        mimeType: 'application/pdf',
        metadata: { pagesRotated: indices.length, angle },
      });
    }

    return {
      outputs,
      summary: {
        'Documentos rotados': outputs.length,
        'Ángulo aplicado': `${angle}°`,
      },
    };
  }

  private async imagesToPdf(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const pdf = await PDFDocument.create();
    const pageSize = String(params['pageSize'] ?? 'fit');
    const orientation = String(params['orientation'] ?? 'portrait');
    const margin = Math.max(0, Number(params['margin'] ?? 24));
    const A4_W = orientation === 'landscape' ? 841.89 : 595.28;
    const A4_H = orientation === 'landscape' ? 595.28 : 841.89;

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      onProgress({
        mode: 'determinate',
        percent: Math.round((i / files.length) * 90),
        stage: `Incrustando imagen ${i + 1} de ${files.length}...`,
      });

      const file = files[i];
      const ext = getFileExtension(file.name);
      let embedded;

      if (ext === 'jpg' || ext === 'jpeg' || file.type === 'image/jpeg') {
        embedded = await pdf.embedJpg(await file.arrayBuffer());
      } else if (ext === 'png' || file.type === 'image/png') {
        embedded = await pdf.embedPng(await file.arrayBuffer());
      } else {
        const pngBytes = await this.rasterizeToPngBytes(file);
        embedded = await pdf.embedPng(pngBytes);
      }

      const { width, height } = embedded.scale(1);
      if (pageSize === 'a4') {
        const page = pdf.addPage([A4_W, A4_H]);
        const maxW = Math.max(10, A4_W - margin * 2);
        const maxH = Math.max(10, A4_H - margin * 2);
        const scale = Math.min(maxW / width, maxH / height, 1);
        const drawW = width * scale;
        const drawH = height * scale;
        page.drawImage(embedded, {
          x: (A4_W - drawW) / 2,
          y: (A4_H - drawH) / 2,
          width: drawW,
          height: drawH,
        });
      } else {
        const page = pdf.addPage([width + margin * 2, height + margin * 2]);
        page.drawImage(embedded, { x: margin, y: margin, width, height });
      }
    }

    const pdfBytes = await pdf.save();
    const rawName = String(params['outputName'] ?? 'imagenes.pdf').trim();
    const fileName = sanitizeFileName(rawName.endsWith('.pdf') ? rawName : `${rawName}.pdf`);
    onProgress({ mode: 'determinate', percent: 100, stage: 'PDF creado correctamente' });

    return {
      outputs: [
        {
          blob: new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }),
          fileName,
          mimeType: 'application/pdf',
          metadata: { pages: files.length },
        },
      ],
      summary: {
        'Imágenes incluidas': files.length,
        'Formato de página': pageSize === 'a4' ? `A4 (${orientation === 'landscape' ? 'Horizontal' : 'Vertical'})` : 'Ajustado a imagen',
      },
    };
  }

  private async rasterizeToPngBytes(file: File): Promise<ArrayBuffer> {
    const bitmap = await createImageBitmap(file);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Contexto Canvas no disponible.');
      ctx.drawImage(bitmap, 0, 0);
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Error convirtiendo imagen a PNG.'))), 'image/png')
      );
      return await blob.arrayBuffer();
    } finally {
      bitmap.close();
    }
  }
}
