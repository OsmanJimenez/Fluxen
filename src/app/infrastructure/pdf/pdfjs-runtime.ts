import * as pdfjsLib from 'pdfjs-dist';

let workerInitialized = false;

export function ensurePdfJsWorkerConfigured(): void {
  if (workerInitialized) return;
  workerInitialized = true;
  if (typeof document !== 'undefined') {
    const baseHref = document.baseURI || window.location.href;
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('assets/pdfjs/pdf.worker.min.mjs', baseHref).toString();
  }
}

export async function openPdfDocument(
  file: File,
  signal?: AbortSignal
): Promise<pdfjsLib.PDFDocumentProxy> {
  ensurePdfJsWorkerConfigured();
  if (signal?.aborted) {
    throw new DOMException('Operación cancelada.', 'AbortError');
  }
  const data = new Uint8Array(await file.arrayBuffer());
  if (data.length < 5) {
    throw new Error(`El archivo "${file.name}" está vacío o no es un PDF válido.`);
  }
  const task = pdfjsLib.getDocument({ data });
  const onAbort = () => void task.destroy();
  signal?.addEventListener('abort', onAbort, { once: true });
  try {
    return await task.promise;
  } catch (err) {
    if (signal?.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
    if (err instanceof Error && err.name === 'PasswordException') {
      throw new Error(`El documento "${file.name}" está protegido con contraseña.`);
    }
    throw new Error(`No se pudo abrir el PDF "${file.name}".`);
  } finally {
    signal?.removeEventListener('abort', onAbort);
  }
}

export async function renderPdfPageToCanvas(
  page: pdfjsLib.PDFPageProxy,
  canvas: HTMLCanvasElement,
  scale: number,
  rotation = 0
): Promise<void> {
  const viewport = page.getViewport({ scale, rotation });
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Contexto 2D de Canvas no disponible.');
  await page.render({ canvasContext: ctx, viewport, canvas }).promise;
}
