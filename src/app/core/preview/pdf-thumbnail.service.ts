import { Injectable } from '@angular/core';

export interface RenderedPdfPage {
  readonly pageNumber: number;
  readonly blobUrl: string;
  readonly width: number;
  readonly height: number;
}

@Injectable({ providedIn: 'root' })
export class PdfThumbnailService {
  private pdfjsPromise: Promise<typeof import('pdfjs-dist')> | null = null;
  private workerConfigured = false;

  private async getPdfJs(): Promise<typeof import('pdfjs-dist')> {
    if (!this.pdfjsPromise) {
      this.pdfjsPromise = import('pdfjs-dist');
    }
    const lib = await this.pdfjsPromise;
    if (!this.workerConfigured && typeof document !== 'undefined') {
      this.workerConfigured = true;
      const baseHref = document.baseURI || window.location.href;
      lib.GlobalWorkerOptions.workerSrc = new URL('assets/pdfjs/pdf.worker.min.mjs', baseHref).toString();
    }
    return lib;
  }

  async getPageCount(file: File): Promise<number> {
    const lib = await this.getPdfJs();
    const data = new Uint8Array(await file.arrayBuffer());
    const doc = await lib.getDocument({ data }).promise;
    try {
      return doc.numPages;
    } finally {
      await doc.destroy();
    }
  }

  async renderPageThumbnail(
    file: File,
    pageNumber: number,
    scale = 0.45,
    signal?: AbortSignal
  ): Promise<RenderedPdfPage> {
    if (signal?.aborted) {
      throw new DOMException('Renderizado cancelado', 'AbortError');
    }
    const lib = await this.getPdfJs();
    const data = new Uint8Array(await file.arrayBuffer());
    const doc = await lib.getDocument({ data }).promise;

    try {
      if (signal?.aborted) {
        throw new DOMException('Renderizado cancelado', 'AbortError');
      }
      const page = await doc.getPage(pageNumber);
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Contexto Canvas 2D no disponible.');

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: ctx, viewport, canvas }).promise;

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error('No se pudo generar la miniatura PDF.'))),
          'image/webp',
          0.8
        );
      });

      return {
        pageNumber,
        blobUrl: URL.createObjectURL(blob),
        width: canvas.width,
        height: canvas.height,
      };
    } finally {
      await doc.destroy();
    }
  }

  async renderDocumentThumbnails(
    file: File,
    options: {
      scale?: number;
      maxPages?: number;
      signal?: AbortSignal;
      onPageRendered?: (page: RenderedPdfPage) => void;
    } = {}
  ): Promise<{ totalPages: number; pages: RenderedPdfPage[] }> {
    const scale = options.scale ?? 0.4;
    const maxPages = options.maxPages ?? 40;
    const lib = await this.getPdfJs();
    const data = new Uint8Array(await file.arrayBuffer());
    const doc = await lib.getDocument({ data }).promise;
    const pages: RenderedPdfPage[] = [];

    try {
      const limit = Math.min(doc.numPages, maxPages);
      for (let pageNum = 1; pageNum <= limit; pageNum++) {
        if (options.signal?.aborted) {
          throw new DOMException('Renderizado cancelado', 'AbortError');
        }
        const page = await doc.getPage(pageNum);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));
        const ctx = canvas.getContext('2d');
        if (!ctx) continue;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;

        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), 'image/webp', 0.78)
        );
        if (!blob) continue;

        const rendered: RenderedPdfPage = {
          pageNumber: pageNum,
          blobUrl: URL.createObjectURL(blob),
          width: canvas.width,
          height: canvas.height,
        };
        pages.push(rendered);
        options.onPageRendered?.(rendered);
      }

      return { totalPages: doc.numPages, pages };
    } finally {
      await doc.destroy();
    }
  }

  revokeUrls(urls: readonly (string | null | undefined)[]): void {
    if (typeof URL === 'undefined' || typeof URL.revokeObjectURL !== 'function') return;
    for (const url of urls) {
      if (url) URL.revokeObjectURL(url);
    }
  }
}
