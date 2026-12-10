import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnChanges,
  OnDestroy,
  ViewChild,
  computed,
  input,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as pdfjsLib from 'pdfjs-dist';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { ToolDefinition } from '../../core/models/tool.model';
import { ensurePdfJsWorker } from '../../engines/pdf/pdfjs.engine';
import {
  PdfImageFormat,
  PdfTextItemLike,
  reconstructPageLines,
  verifyBinaryImageSignature,
} from '../../engines/pdf/pdfjs-extractors';
import { FilePickerComponent } from '../../shared/components/file-picker.component';

interface SelectionRect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

@Component({
  selector: 'fx-pdf-session-workspace',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge, AtralumeCopyButton, FilePickerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-pdf-session fx-stack">
      @if (files().length === 0) {
        <section class="fx-card fx-stack">
          <fx-file-picker
            [files]="files()"
            accept=".pdf,application/pdf"
            [multiple]="false"
            [maxCount]="1"
            [emptyTitle]="emptyTitle()"
            hint="El documento se renderiza página por página localmente sin convertirse ni subirse a ningún servidor."
            buttonLabel="Abrir PDF"
            (filesChange)="onFileSelected($event)"
          />
        </section>
      } @else {
        <section class="fx-card fx-session-bar">
          <div class="fx-row">
            <strong class="fx-filename">{{ files()[0].name }}</strong>
            <atr-badge tone="info" appearance="soft" size="small">
              Página {{ currentPage() }} / {{ totalPages() }}
            </atr-badge>
            @if (isViewer()) {
              <atr-badge tone="neutral" appearance="outlined" size="small">{{ Math.round(zoom() * 100) }}%</atr-badge>
            }
          </div>

          <div class="fx-row">
            <button type="button" atrButton appearance="outlined" size="small" [disabled]="currentPage() <= 1" (click)="goToPage(currentPage() - 1)">
              ← Anterior
            </button>
            <input
              type="number"
              class="fx-page-input"
              [min]="1"
              [max]="totalPages()"
              [ngModel]="currentPage()"
              (ngModelChange)="goToPage(+$event)"
              aria-label="Número de página"
            />
            <button type="button" atrButton appearance="outlined" size="small" [disabled]="currentPage() >= totalPages()" (click)="goToPage(currentPage() + 1)">
              Siguiente →
            </button>

            @if (isViewer()) {
              <button type="button" atrButton appearance="outlined" size="small" [disabled]="zoom() <= 0.5" (click)="setZoom(zoom() - 0.25)">−</button>
              <button type="button" atrButton appearance="outlined" size="small" [disabled]="zoom() >= 2.5" (click)="setZoom(zoom() + 0.25)">+</button>
              <button type="button" atrButton appearance="outlined" size="small" (click)="rotateView()">Rotar 90°</button>
            }

            @if (isPresentation()) {
              <button type="button" atrButton appearance="filled" size="small" (click)="toggleFullscreen()">
                {{ isFullscreen() ? 'Salir pantalla completa' : 'Pantalla completa (F)' }}
              </button>
            }

            @if (isScreenshot()) {
              <select class="fx-select" [ngModel]="captureFormat()" (ngModelChange)="captureFormat.set($event)" aria-label="Formato de captura">
                <option value="png">PNG (sin pérdida)</option>
                <option value="webp">WebP</option>
                <option value="jpg">JPG</option>
              </select>
              <button type="button" atrButton appearance="filled" size="small" [disabled]="!selectionRect()" (click)="exportSelection()">
                Exportar región seleccionada
              </button>
            }

            <button type="button" atrButton appearance="text" size="small" (click)="resetDocument()">
              Cambiar PDF
            </button>
          </div>
        </section>

        @if (errorMessage()) {
          <div class="fx-alert fx-alert--danger" role="alert">{{ errorMessage() }}</div>
        }

        @if (isViewer()) {
          <section class="fx-card fx-row" style="justify-content: space-between;">
            <div class="fx-row" style="flex: 1;">
              <input
                type="search"
                class="fx-search-input"
                [ngModel]="searchQuery()"
                (ngModelChange)="searchQuery.set($event)"
                (keydown.enter)="searchText()"
                placeholder="Buscar texto dentro del PDF..."
                aria-label="Buscar texto en el PDF"
              />
              <button type="button" atrButton appearance="outlined" size="small" (click)="searchText()">Buscar</button>
              @if (searchStatus()) {
                <span class="fx-muted">{{ searchStatus() }}</span>
              }
            </div>
            @if (currentPageText()) {
              <button type="button" atrCopyButton [text]="currentPageText()">Copiar texto de página</button>
            }
          </section>
        }

        @if (isScreenshot()) {
          <div class="fx-alert fx-alert--info" role="note">
            Arrastra sobre la página para trazar el rectángulo de captura. Solo se exportará la región seleccionada.
            @if (selectionRect(); as r) {
              <strong class="fx-mono"> · Selección: {{ Math.round(r.w) }}×{{ Math.round(r.h) }} px (x:{{ Math.round(r.x) }}, y:{{ Math.round(r.y) }})</strong>
            }
          </div>
        }

        <div
          #stageHost
          class="fx-stage-wrap"
          [class.fx-stage-wrap--presentation]="isPresentation()"
        >
          <div class="fx-canvas-frame" [class.fx-canvas-frame--capture]="isScreenshot()">
            <canvas
              #pageCanvas
              class="fx-pdf-canvas"
              (pointerdown)="onPointerDown($event)"
              (pointermove)="onPointerMove($event)"
              (pointerup)="onPointerUp()"
            ></canvas>

            @if (isScreenshot() && selectionRect(); as rect) {
              <div
                class="fx-marquee"
                [style.left.px]="rect.x"
                [style.top.px]="rect.y"
                [style.width.px]="rect.w"
                [style.height.px]="rect.h"
              ></div>
            }
          </div>

          @if (isPresentation()) {
            <div class="fx-pres-hint">
              Usa ← / → o Espacio para navegar · F para pantalla completa · Esc para salir
            </div>
          }
        </div>

        @if (isScreenshot() && capturedPreviewUrl()) {
          <section class="fx-card fx-stack">
            <div class="fx-row" style="justify-content: space-between;">
              <h3>Vista previa de la región capturada</h3>
              <a [href]="capturedPreviewUrl()!" [download]="capturedFileName()" atrButton appearance="filled" size="small">
                Descargar captura ({{ captureFormat().toUpperCase() }})
              </a>
            </div>
            <img [src]="capturedPreviewUrl()!" alt="Región capturada del PDF" class="fx-captured-img" />
          </section>
        }
      }
    </div>
  `,
  styles: `
    .fx-session-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }
    .fx-filename { font-size: 0.9rem; max-width: 240px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .fx-page-input, .fx-select, .fx-search-input {
      padding: 0.38rem 0.6rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      color: var(--fx-text);
      font-size: 0.85rem;
    }
    .fx-page-input { width: 64px; text-align: center; }
    .fx-search-input { flex: 1 1 220px; max-width: 380px; }
    .fx-stage-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      padding: 1.25rem;
      border-radius: var(--fx-radius-md);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      overflow: auto;
      min-height: 460px;
    }
    .fx-stage-wrap--presentation {
      background: #0b1120;
      color: #e2e8f0;
      min-height: 70vh;
      justify-content: center;
    }
    .fx-canvas-frame {
      position: relative;
      display: inline-block;
      line-height: 0;
      box-shadow: 0 12px 32px rgba(15, 23, 42, 0.22);
    }
    .fx-canvas-frame--capture {
      cursor: crosshair;
      user-select: none;
      touch-action: none;
    }
    .fx-pdf-canvas {
      display: block;
      max-width: 100%;
      height: auto;
      background: #ffffff;
    }
    .fx-marquee {
      position: absolute;
      border: 2px dashed #2563eb;
      background: rgba(37, 99, 235, 0.16);
      pointer-events: none;
      box-sizing: border-box;
    }
    .fx-pres-hint { font-size: 0.8rem; opacity: 0.8; }
    .fx-captured-img {
      max-width: 100%;
      max-height: 360px;
      object-fit: contain;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
    }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.82rem; }
  `,
})
export class PdfSessionWorkspaceComponent implements OnChanges, OnDestroy {
  readonly Math = Math;
  readonly tool = input.required<ToolDefinition>();

  @ViewChild('pageCanvas') private canvasRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('stageHost') private stageHostRef?: ElementRef<HTMLDivElement>;

  readonly files = signal<readonly File[]>([]);
  readonly totalPages = signal(0);
  readonly currentPage = signal(1);
  readonly zoom = signal(1.25);
  readonly rotation = signal(0);
  readonly errorMessage = signal<string | null>(null);
  readonly isFullscreen = signal(false);

  // Viewer search & text state
  readonly searchQuery = signal('');
  readonly searchStatus = signal('');
  readonly currentPageText = signal('');

  // Screenshot marquee state
  readonly captureFormat = signal<PdfImageFormat>('png');
  readonly selectionRect = signal<SelectionRect | null>(null);
  readonly capturedPreviewUrl = signal<string | null>(null);
  readonly capturedFileName = signal('captura-pdf.png');

  private dragOrigin: { x: number; y: number } | null = null;
  private pdfDoc: pdfjsLib.PDFDocumentProxy | null = null;
  private activeRenderTask: pdfjsLib.RenderTask | null = null;

  readonly isViewer = computed(() => this.tool().operationId === 'pdf-viewer');
  readonly isPresentation = computed(() => this.tool().operationId === 'pdf-presentation');
  readonly isScreenshot = computed(() => this.tool().operationId === 'pdf-screenshot');

  readonly emptyTitle = computed(() => {
    if (this.isPresentation()) return 'Abre un PDF para presentar en modo diapositivas';
    if (this.isScreenshot()) return 'Abre un PDF para capturar una región visual exacta';
    return 'Abre un PDF para visualizarlo interactivamente';
  });

  ngOnChanges(): void {
    this.selectionRect.set(null);
    if (this.pdfDoc) {
      void this.renderCurrentPage();
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(ev: KeyboardEvent): void {
    if (this.files().length === 0 || !this.pdfDoc) return;
    const tag = (ev.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (ev.key === 'ArrowRight' || (this.isPresentation() && ev.key === ' ')) {
      ev.preventDefault();
      this.goToPage(this.currentPage() + 1);
    } else if (ev.key === 'ArrowLeft') {
      ev.preventDefault();
      this.goToPage(this.currentPage() - 1);
    } else if (this.isPresentation() && (ev.key === 'f' || ev.key === 'F')) {
      ev.preventDefault();
      void this.toggleFullscreen();
    }
  }

  @HostListener('document:fullscreenchange')
  onFullscreenChange(): void {
    this.isFullscreen.set(Boolean(document.fullscreenElement));
  }

  async onFileSelected(selected: readonly File[]): Promise<void> {
    this.errorMessage.set(null);
    this.cleanupCapturedUrl();
    this.selectionRect.set(null);
    await this.destroyPdf();

    if (selected.length === 0) {
      this.files.set([]);
      return;
    }

    this.files.set(selected);
    try {
      ensurePdfJsWorker();
      const bytes = new Uint8Array(await selected[0].arrayBuffer());
      this.pdfDoc = await pdfjsLib.getDocument({ data: bytes }).promise;
      this.totalPages.set(this.pdfDoc.numPages);
      this.currentPage.set(1);
      this.rotation.set(0);
      setTimeout(() => void this.renderCurrentPage(), 0);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo abrir el PDF.');
    }
  }

  goToPage(pageNum: number): void {
    if (!this.pdfDoc || !Number.isFinite(pageNum)) return;
    const clamped = Math.max(1, Math.min(this.totalPages(), Math.floor(pageNum)));
    if (clamped === this.currentPage() && this.canvasRef?.nativeElement.width) return;
    this.currentPage.set(clamped);
    this.selectionRect.set(null);
    void this.renderCurrentPage();
  }

  setZoom(next: number): void {
    this.zoom.set(Math.max(0.5, Math.min(2.5, Number(next.toFixed(2)))));
    void this.renderCurrentPage();
  }

  rotateView(): void {
    this.rotation.update((r) => (r + 90) % 360);
    void this.renderCurrentPage();
  }

  async toggleFullscreen(): Promise<void> {
    const el = this.stageHostRef?.nativeElement;
    if (!el) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (el.requestFullscreen) {
      await el.requestFullscreen();
    }
  }

  async searchText(): Promise<void> {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q || !this.pdfDoc) {
      this.searchStatus.set('');
      return;
    }
    const matchingPages: number[] = [];
    for (let p = 1; p <= this.pdfDoc.numPages; p++) {
      const page = await this.pdfDoc.getPage(p);
      try {
        const tc = await page.getTextContent();
        const txt = reconstructPageLines(tc.items as PdfTextItemLike[]).toLowerCase();
        if (txt.includes(q)) matchingPages.push(p);
      } finally {
        page.cleanup();
      }
    }
    if (matchingPages.length === 0) {
      this.searchStatus.set('Sin coincidencias en el documento.');
    } else {
      this.searchStatus.set(`Encontrado en ${matchingPages.length} página(s): ${matchingPages.slice(0, 8).join(', ')}`);
      this.goToPage(matchingPages[0]);
    }
  }

  onPointerDown(ev: PointerEvent): void {
    if (!this.isScreenshot() || !this.canvasRef) return;
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, ev.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, ev.clientY - rect.top));
    this.dragOrigin = { x, y };
    this.selectionRect.set({ x, y, w: 0, h: 0 });
  }

  onPointerMove(ev: PointerEvent): void {
    if (!this.dragOrigin || !this.canvasRef) return;
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    const cx = Math.max(0, Math.min(rect.width, ev.clientX - rect.left));
    const cy = Math.max(0, Math.min(rect.height, ev.clientY - rect.top));
    this.selectionRect.set({
      x: Math.min(this.dragOrigin.x, cx),
      y: Math.min(this.dragOrigin.y, cy),
      w: Math.abs(cx - this.dragOrigin.x),
      h: Math.abs(cy - this.dragOrigin.y),
    });
  }

  onPointerUp(): void {
    if (!this.dragOrigin) return;
    this.dragOrigin = null;
    const sel = this.selectionRect();
    if (!sel || sel.w < 8 || sel.h < 8) {
      this.selectionRect.set(null);
    }
  }

  async exportSelection(): Promise<void> {
    const sel = this.selectionRect();
    const srcCanvas = this.canvasRef?.nativeElement;
    if (!sel || !srcCanvas || sel.w < 4 || sel.h < 4) return;

    const displayRect = srcCanvas.getBoundingClientRect();
    const ratioX = srcCanvas.width / Math.max(1, displayRect.width);
    const ratioY = srcCanvas.height / Math.max(1, displayRect.height);

    const sx = Math.round(sel.x * ratioX);
    const sy = Math.round(sel.y * ratioY);
    const sw = Math.max(1, Math.round(sel.w * ratioX));
    const sh = Math.max(1, Math.round(sel.h * ratioY));

    const outCanvas = document.createElement('canvas');
    outCanvas.width = sw;
    outCanvas.height = sh;
    const ctx = outCanvas.getContext('2d');
    if (!ctx) return;

    const fmt = this.captureFormat();
    const mime = fmt === 'jpg' ? 'image/jpeg' : fmt === 'webp' ? 'image/webp' : 'image/png';
    if (fmt === 'jpg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, sw, sh);
    }
    ctx.drawImage(srcCanvas, sx, sy, sw, sh, 0, 0, sw, sh);

    const blob = await new Promise<Blob | null>((resolve) =>
      outCanvas.toBlob((b) => resolve(b), mime, fmt === 'png' ? undefined : 0.92)
    );
    if (!blob) {
      this.errorMessage.set(`No se pudo codificar la captura como ${fmt.toUpperCase()}.`);
      return;
    }
    const sig = new Uint8Array(await blob.slice(0, 16).arrayBuffer());
    if (!verifyBinaryImageSignature(sig, fmt)) {
      this.errorMessage.set(`El navegador no soporta codificación nativa ${fmt.toUpperCase()}.`);
      return;
    }

    this.cleanupCapturedUrl();
    const url = URL.createObjectURL(blob);
    this.capturedPreviewUrl.set(url);
    const base = this.files()[0].name.replace(/\.pdf$/i, '');
    this.capturedFileName.set(`${base}-p${this.currentPage()}-region.${fmt}`);
  }

  async resetDocument(): Promise<void> {
    await this.destroyPdf();
    this.cleanupCapturedUrl();
    this.files.set([]);
    this.totalPages.set(0);
    this.currentPage.set(1);
    this.selectionRect.set(null);
    this.currentPageText.set('');
    this.searchStatus.set('');
  }

  private async renderCurrentPage(): Promise<void> {
    if (!this.pdfDoc || !this.canvasRef) return;
    if (this.activeRenderTask) {
      this.activeRenderTask.cancel();
      this.activeRenderTask = null;
    }

    const page = await this.pdfDoc.getPage(this.currentPage());
    try {
      const scale = this.isPresentation() ? 1.45 : this.zoom();
      const viewport = page.getViewport({ scale, rotation: this.rotation() });
      const canvas = this.canvasRef.nativeElement;
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const task = page.render({ canvasContext: ctx, viewport, canvas });
      this.activeRenderTask = task;
      await task.promise;
      this.activeRenderTask = null;

      if (this.isViewer()) {
        const tc = await page.getTextContent();
        this.currentPageText.set(reconstructPageLines(tc.items as PdfTextItemLike[]));
      }
    } catch (err) {
      if ((err as { name?: string })?.name !== 'RenderingCancelledException') {
        this.errorMessage.set(err instanceof Error ? err.message : 'Error renderizando página.');
      }
    } finally {
      page.cleanup();
    }
  }

  private cleanupCapturedUrl(): void {
    const prev = this.capturedPreviewUrl();
    if (prev) URL.revokeObjectURL(prev);
    this.capturedPreviewUrl.set(null);
  }

  private async destroyPdf(): Promise<void> {
    if (this.activeRenderTask) {
      this.activeRenderTask.cancel();
      this.activeRenderTask = null;
    }
    if (this.pdfDoc) {
      await this.pdfDoc.destroy();
      this.pdfDoc = null;
    }
  }

  ngOnDestroy(): void {
    this.cleanupCapturedUrl();
    void this.destroyPdf();
  }
}
