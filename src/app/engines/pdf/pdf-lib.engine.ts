import { PDFDocument, StandardFonts, degrees, rgb } from '@cantoo/pdf-lib';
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
      case 'pdf-merge':
      case 'pdf-organizer':
      case 'pdf-reorder':
        return this.mergeOrOrganizePdfs(context);
      case 'split':
      case 'pdf-split':
      case 'pdf-extract':
        return this.splitPdf(context);
      case 'rotate':
      case 'pdf-rotate':
        return this.rotatePdf(context);
      case 'images-to-pdf':
        return this.imagesToPdf(context);
      case 'text-to-pdf':
      case 'markdown-to-pdf':
      case 'html-to-pdf':
      case 'latex-editor':
        return this.textToPdf(operationId, context);
      case 'pdf-reverse':
      case 'pdf-duplicate':
      case 'pdf-delete-pages':
      case 'pdf-extract-odd-even':
      case 'pdf-watermark':
      case 'pdf-page-numbers':
      case 'pdf-header-footer':
      case 'pdf-add-date':
      case 'pdf-bates':
      case 'pdf-remove-metadata':
      case 'pdf-compress':
      case 'pdf-flatten':
      case 'pdf-margins':
      case 'pdf-resize':
      case 'pdf-crop':
      case 'pdf-n-up':
      case 'pdf-booklet':
      case 'pdf-sign':
      case 'pdf-annotate':
      case 'pdf-editor':
      case 'pdf-studio':
        return this.transformSinglePdf(operationId, context);
      case 'pdf-interleave':
      case 'pdf-compare':
        return this.multiPdfOp(operationId, context);
      case 'pdf-inspector':
      case 'pdf-page-counter':
      case 'pdf-page-dimensions':
      case 'pdf-size-analyzer':
      case 'pdf-structure':
      case 'pdf-version':
      case 'pdf-fonts':
      case 'pdf-attachments':
      case 'pdf-color-space':
        return this.inspectPdf(context);
      case 'pdf-protect':
      case 'pdf-unlock':
      case 'pdf-change-password':
      case 'pdf-restrict':
        throw new Error(
          'El cifrado/desbloqueo nativo por contraseña de PDF requiere un motor WASM dedicado (ej. qpdf) no incluido en esta compilación. Para cifrado local real AES-256-GCM de archivos utiliza «Encrypt File».'
        );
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

  private async textToPdf(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    let raw = String(context.params['input'] ?? '');
    if (!raw && context.files.length > 0) raw = await context.files[0].text();
    const cleaned = operationId === 'html-to-pdf' ? raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : raw;
    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const lines = (cleaned || 'Documento generado localmente con Fluxen.').split(/\r?\n/);
    let page = pdf.addPage([595.28, 841.89]);
    let y = 795;

    for (const rawLine of lines) {
      const wrapped = rawLine.match(/.{1,86}/g) ?? [''];
      for (const line of wrapped) {
        if (y < 52) {
          page = pdf.addPage([595.28, 841.89]);
          y = 795;
        }
        const safeLine = line.replace(/[^\x20-\x7E\xA0-\xFF]/g, ' ');
        page.drawText(safeLine, { x: 48, y, size: 10.5, font, color: rgb(0.1, 0.12, 0.16) });
        y -= 15;
      }
    }

    const bytes = await pdf.save();
    return {
      outputs: [{ blob: new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' }), fileName: `${operationId}.pdf`, mimeType: 'application/pdf' }],
      summary: { Páginas: pdf.getPageCount(), Caracteres: cleaned.length },
      warnings: operationId === 'latex-editor' ? ['Compilación documental ligera local (no incluye motor TeX/dvips completo).'] : undefined,
    };
  }

  private async transformSinglePdf(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    const file = context.files[0];
    if (!file) throw new Error('Selecciona un archivo PDF para procesar.');
    const src = await PDFDocument.load(await file.arrayBuffer());
    const out = await PDFDocument.create();
    const total = src.getPageCount();
    const indices = src.getPageIndices();

    let targetIndices = [...indices];
    if (operationId === 'pdf-reverse') {
      targetIndices.reverse();
    } else if (operationId === 'pdf-duplicate') {
      targetIndices = indices.flatMap((i) => [i, i]);
    } else if (operationId === 'pdf-extract-odd-even') {
      const mode = String(context.params['parity'] ?? 'odd');
      targetIndices = indices.filter((i) => (mode === 'even' ? (i + 1) % 2 === 0 : (i + 1) % 2 === 1));
    } else if (operationId === 'pdf-delete-pages') {
      const del = new Set(parsePageRange(String(context.params['pageRange'] ?? ''), total));
      targetIndices = indices.filter((i) => !del.has(i));
    }

    const copied = await out.copyPages(src, targetIndices.length ? targetIndices : [0]);
    const font = await out.embedFont(StandardFonts.HelveticaBold);
    const watermarkText = String(context.params['text'] ?? 'CONFIDENCIAL · FLUXEN');
    const batesPrefix = String(context.params['prefix'] ?? 'DOC-');

    copied.forEach((page, idx) => {
      const { width, height } = page.getSize();
      if (operationId === 'pdf-watermark') {
        page.drawText(watermarkText, {
          x: width * 0.18,
          y: height * 0.48,
          size: 36,
          font,
          color: rgb(0.5, 0.55, 0.65),
          opacity: 0.3,
          rotate: degrees(35),
        });
      } else if (operationId === 'pdf-page-numbers') {
        page.drawText(`Página ${idx + 1} de ${copied.length}`, { x: width / 2 - 36, y: 22, size: 9.5, font, color: rgb(0.3, 0.3, 0.3) });
      } else if (operationId === 'pdf-header-footer') {
        page.drawText(String(context.params['header'] ?? 'Fluxen Document'), { x: 42, y: height - 26, size: 9, font, color: rgb(0.35, 0.35, 0.35) });
        page.drawText(String(context.params['footer'] ?? `Página ${idx + 1}`), { x: 42, y: 20, size: 9, font, color: rgb(0.35, 0.35, 0.35) });
      } else if (operationId === 'pdf-add-date') {
        page.drawText(new Date().toISOString().slice(0, 10), { x: width - 96, y: height - 26, size: 9.5, font, color: rgb(0.25, 0.25, 0.25) });
      } else if (operationId === 'pdf-bates') {
        page.drawText(`${batesPrefix}${String(idx + 1).padStart(6, '0')}`, { x: width - 120, y: 20, size: 9.5, font, color: rgb(0.2, 0.2, 0.2) });
      } else if (operationId === 'pdf-crop') {
        const margin = Math.max(0, Math.min(Math.min(width, height) * 0.35, Number(context.params['cropMarginPt'] ?? 36)));
        page.setCropBox(margin, margin, width - margin * 2, height - margin * 2);
      } else if (operationId === 'pdf-margins') {
        const pad = Math.max(0, Math.min(144, Number(context.params['marginPt'] ?? 36)));
        page.setSize(width + pad * 2, height + pad * 2);
        page.translateContent(pad, pad);
      } else if (operationId === 'pdf-resize') {
        const scale = Math.max(0.25, Math.min(3, Number(context.params['scale'] ?? 0.85)));
        page.setSize(width * scale, height * scale);
        page.scaleContent(scale, scale);
      } else if (operationId === 'pdf-sign' || operationId === 'pdf-annotate') {
        const label = String(context.params['text'] ?? 'Firmado visualmente (no criptográfico) · Fluxen');
        page.drawText(label, { x: 42, y: 36, size: 10, font, color: rgb(0.1, 0.25, 0.65) });
      }
      out.addPage(page);
    });

    if (operationId === 'pdf-remove-metadata') {
      out.setTitle('');
      out.setAuthor('');
      out.setSubject('');
      out.setKeywords([]);
      out.setProducer('Fluxen');
      out.setCreator('Fluxen');
    }

    const bytes = await out.save({ useObjectStreams: true });
    const base = file.name.replace(/\.pdf$/i, '');
    return {
      outputs: [{ blob: new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' }), fileName: `${base}-${operationId}.pdf`, mimeType: 'application/pdf' }],
      summary: { PáginasOriginales: total, PáginasSalida: out.getPageCount() },
    };
  }

  private async inspectPdf(context: EngineExecutionContext): Promise<EngineResult> {
    const file = context.files[0];
    if (!file) throw new Error('Selecciona un archivo PDF para inspeccionar.');
    const doc = await PDFDocument.load(await file.arrayBuffer());
    const pages = doc.getPages().map((p, i) => ({
      pagina: i + 1,
      anchoPt: Math.round(p.getWidth()),
      altoPt: Math.round(p.getHeight()),
      rotacion: p.getRotation().angle,
    }));
    const report = {
      archivo: file.name,
      tamañoBytes: file.size,
      paginas: doc.getPageCount(),
      titulo: doc.getTitle() ?? '',
      autor: doc.getAuthor() ?? '',
      productor: doc.getProducer() ?? '',
      creador: doc.getCreator() ?? '',
      dimensiones: pages.slice(0, 50),
    };
    return {
      outputs: [{ blob: new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }), fileName: `${file.name}-info.json`, mimeType: 'application/json' }],
      summary: { Páginas: doc.getPageCount(), TamañoKB: Math.round(file.size / 1024) },
      report,
    };
  }

  private async multiPdfOp(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    if (context.files.length < 2) {
      throw new Error('Selecciona al menos 2 archivos PDF para esta operación.');
    }
    const docA = await PDFDocument.load(await context.files[0].arrayBuffer());
    const docB = await PDFDocument.load(await context.files[1].arrayBuffer());

    if (operationId === 'pdf-compare') {
      const report = {
        archivoA: { nombre: context.files[0].name, paginas: docA.getPageCount(), bytes: context.files[0].size },
        archivoB: { nombre: context.files[1].name, paginas: docB.getPageCount(), bytes: context.files[1].size },
        mismoConteoPaginas: docA.getPageCount() === docB.getPageCount(),
        diferenciaBytes: context.files[1].size - context.files[0].size,
      };
      return {
        outputs: [{ blob: new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }), fileName: 'pdf-compare.json', mimeType: 'application/json' }],
        summary: { PáginasA: docA.getPageCount(), PáginasB: docB.getPageCount() },
        report,
      };
    }

    // pdf-interleave: A1, B1, A2, B2...
    const out = await PDFDocument.create();
    const maxPages = Math.max(docA.getPageCount(), docB.getPageCount());
    for (let i = 0; i < maxPages; i++) {
      if (i < docA.getPageCount()) {
        const [p] = await out.copyPages(docA, [i]);
        out.addPage(p);
      }
      if (i < docB.getPageCount()) {
        const [p] = await out.copyPages(docB, [i]);
        out.addPage(p);
      }
    }
    const bytes = await out.save();
    return {
      outputs: [{ blob: new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' }), fileName: 'pdf-intercalado.pdf', mimeType: 'application/pdf' }],
      summary: { PáginasTotales: out.getPageCount() },
    };
  }
}
