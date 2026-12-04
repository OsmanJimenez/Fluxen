import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { PdfThumbnailService } from '../../core/preview/pdf-thumbnail.service';
import { PdfDocumentSummary, PdfPageInstruction, PdfPageItem } from '../../core/preview/preview.model';
import { formatBytes } from '../../core/utilities/file-magic';

export type PdfOrganizerMode = 'merge' | 'split' | 'rotate' | 'select' | 'readonly';

const DOC_COLORS = ['#4f46e5', '#0284c7', '#059669', '#d97706', '#dc2626', '#7c3aed'];

@Component({
  selector: 'fx-pdf-organizer-preview',
  standalone: true,
  imports: [AtralumeButton, AtralumeBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-pdf-org">
      <div class="fx-pdf-org__bar">
        <div class="fx-row">
          <strong>{{ headerTitle() }}</strong>
          <atr-badge tone="info" appearance="soft" size="small">
            {{ activePages().length }} pág. activas
          </atr-badge>
          @if (loading()) {
            <atr-badge tone="neutral" appearance="soft" size="small">
              Renderizando miniaturas...
            </atr-badge>
          }
        </div>

        <div class="fx-row">
          @if (mode() === 'merge') {
            <div class="fx-seg" role="tablist" aria-label="Modo de organización PDF">
              <button
                type="button"
                role="tab"
                [class.is-active]="viewMode() === 'documents'"
                [attr.aria-selected]="viewMode() === 'documents'"
                (click)="viewMode.set('documents')"
              >
                Por documentos ({{ documents().length }})
              </button>
              <button
                type="button"
                role="tab"
                [class.is-active]="viewMode() === 'pages'"
                [attr.aria-selected]="viewMode() === 'pages'"
                (click)="viewMode.set('pages')"
              >
                Por páginas ({{ pages().length }})
              </button>
            </div>
          }

          @if (mode() === 'split' || mode() === 'select') {
            <button type="button" atrButton appearance="outlined" size="small" (click)="selectAllPages(true)">
              Todas
            </button>
            <button type="button" atrButton appearance="text" size="small" (click)="selectAllPages(false)">
              Ninguna
            </button>
          }

          @if (mode() === 'rotate') {
            <button type="button" atrButton appearance="outlined" size="small" (click)="rotateAll(90)">
              Rotar todas +90°
            </button>
            <button type="button" atrButton appearance="text" size="small" (click)="resetRotations()">
              Restaurar
            </button>
          }
        </div>
      </div>

      @if (mode() === 'merge' && viewMode() === 'documents') {
        <div class="fx-doc-list">
          @for (doc of documents(); track doc.fileName + doc.fileIndex; let idx = $index) {
            <div class="fx-doc-card">
              <span class="fx-doc-swatch" [style.background]="docColor(doc.fileIndex)"></span>
              @if (doc.coverUrl) {
                <img [src]="doc.coverUrl" [alt]="'Portada de ' + doc.fileName" class="fx-doc-thumb" />
              } @else {
                <div class="fx-doc-thumb fx-doc-thumb--empty">PDF</div>
              }
              <div class="fx-doc-info">
                <strong>{{ idx + 1 }}. {{ doc.fileName }}</strong>
                <span class="fx-mono fx-muted">
                  {{ doc.pageCount }} pág. · {{ formatSize(doc.sizeBytes) }}
                </span>
              </div>
              <div class="fx-row">
                <button
                  type="button"
                  atrButton
                  appearance="outlined"
                  size="small"
                  [disabled]="idx === 0"
                  (click)="moveDocument(idx, -1)"
                >
                  ↑ Subir
                </button>
                <button
                  type="button"
                  atrButton
                  appearance="outlined"
                  size="small"
                  [disabled]="idx === documents().length - 1"
                  (click)="moveDocument(idx, 1)"
                >
                  ↓ Bajar
                </button>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="fx-page-grid">
          @for (page of pages(); track page.uid; let idx = $index) {
            <article
              class="fx-page-tile"
              [class.is-selected]="(mode() === 'split' || mode() === 'select') && page.selected"
              [class.is-deleted]="page.deleted"
            >
              <div
                class="fx-page-tile__media"
                (click)="onTileClick(page, idx)"
                role="button"
                tabindex="0"
                (keydown.enter)="onTileClick(page, idx)"
                (keydown.space)="onTileClick(page, idx); $event.preventDefault()"
              >
                @if (page.thumbnailUrl) {
                  <img
                    [src]="page.thumbnailUrl"
                    [alt]="'Página ' + (page.sourcePageIndex + 1) + ' de ' + page.fileName"
                    [style.transform]="'rotate(' + page.rotation + 'deg)'"
                  />
                } @else {
                  <div class="fx-page-placeholder">Pág. {{ page.sourcePageIndex + 1 }}</div>
                }
                <span class="fx-page-origin" [style.background]="docColor(page.fileIndex)">
                  #{{ page.fileIndex + 1 }} · p.{{ page.sourcePageIndex + 1 }}
                </span>
                @if (page.rotation % 360 !== 0) {
                  <span class="fx-page-rot">{{ page.rotation }}°</span>
                }
              </div>

              <div class="fx-page-tile__foot">
                <span class="fx-mono fx-page-order">Pos. {{ idx + 1 }}</span>

                <div class="fx-page-actions">
                  <button
                    type="button"
                    class="fx-mini-btn"
                    title="Ampliar página"
                    (click)="openZoom(page)"
                  >
                    🔍
                  </button>

                  @if (mode() === 'merge') {
                    <button
                      type="button"
                      class="fx-mini-btn"
                      title="Mover a la izquierda"
                      [disabled]="idx === 0"
                      (click)="movePage(idx, -1)"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      class="fx-mini-btn"
                      title="Mover a la derecha"
                      [disabled]="idx === pages().length - 1"
                      (click)="movePage(idx, 1)"
                    >
                      →
                    </button>
                    <button
                      type="button"
                      class="fx-mini-btn"
                      title="Rotar 90°"
                      (click)="rotatePage(idx, 90)"
                    >
                      ↻
                    </button>
                    <button
                      type="button"
                      class="fx-mini-btn"
                      [title]="page.deleted ? 'Restaurar página' : 'Excluir página'"
                      (click)="toggleDelete(idx)"
                    >
                      {{ page.deleted ? '↩' : '✕' }}
                    </button>
                  } @else if (mode() === 'rotate') {
                    <button
                      type="button"
                      class="fx-mini-btn"
                      title="Rotar 90°"
                      (click)="rotatePage(idx, 90)"
                    >
                      ↻ 90°
                    </button>
                  } @else if (mode() === 'split' || mode() === 'select') {
                    <button
                      type="button"
                      class="fx-mini-btn"
                      (click)="toggleSelect(idx)"
                    >
                      {{ page.selected ? '✓ Incluida' : '+ Incluir' }}
                    </button>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      }

      @if (zoomedPage(); as z) {
        <div class="fx-zoom-backdrop" (click)="closeZoom()" role="dialog" aria-modal="true" aria-label="Vista ampliada de página PDF">
          <div class="fx-zoom-card" (click)="$event.stopPropagation()">
            <div class="fx-row" style="justify-content: space-between;">
              <strong>{{ z.fileName }} — Página {{ z.sourcePageIndex + 1 }}</strong>
              <button type="button" atrButton appearance="outlined" size="small" (click)="closeZoom()">
                Cerrar
              </button>
            </div>
            @if (zoomImageUrl()) {
              <img [src]="zoomImageUrl()" [alt]="z.fileName" class="fx-zoom-img" [style.transform]="'rotate(' + z.rotation + 'deg)'" />
            } @else {
              <p class="fx-muted">Generando vista ampliada...</p>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: `
    .fx-pdf-org {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .fx-pdf-org__bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.65rem;
    }

    .fx-seg {
      display: inline-flex;
      padding: 0.2rem;
      border-radius: var(--fx-radius-sm);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
      gap: 0.2rem;

      button {
        border: 0;
        background: transparent;
        color: var(--fx-text-muted);
        font-family: inherit;
        font-size: 0.8rem;
        font-weight: 600;
        padding: 0.35rem 0.65rem;
        border-radius: 6px;
        cursor: pointer;

        &.is-active {
          background: var(--fx-bg-elevated);
          color: var(--fx-accent);
          box-shadow: var(--fx-shadow-sm);
        }
      }
    }

    .fx-doc-list {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }

    .fx-doc-card {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.6rem 0.75rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
      flex-wrap: wrap;
    }

    .fx-doc-swatch {
      width: 6px;
      height: 46px;
      border-radius: 999px;
      flex-shrink: 0;
    }

    .fx-doc-thumb {
      width: 42px;
      height: 54px;
      object-fit: cover;
      border-radius: 6px;
      border: 1px solid var(--fx-border);
      background: #ffffff;
    }

    .fx-doc-thumb--empty {
      display: grid;
      place-items: center;
      font-size: 0.7rem;
      font-weight: 700;
      color: var(--fx-text-muted);
    }

    .fx-doc-info {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 160px;

      strong {
        font-size: 0.88rem;
        word-break: break-word;
      }
    }

    .fx-muted {
      color: var(--fx-text-muted);
      font-size: 0.8rem;
    }

    .fx-page-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
      gap: 0.75rem;
      max-height: 540px;
      overflow-y: auto;
      padding: 0.2rem;
    }

    .fx-page-tile {
      display: flex;
      flex-direction: column;
      border-radius: var(--fx-radius-md);
      border: 1.5px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      overflow: hidden;
      transition: border-color 140ms ease, opacity 140ms ease;

      &.is-selected {
        border-color: var(--fx-accent);
        box-shadow: 0 0 0 2px var(--fx-accent-soft);
      }

      &.is-deleted {
        opacity: 0.42;
        border-style: dashed;
      }
    }

    .fx-page-tile__media {
      position: relative;
      aspect-ratio: 3 / 4;
      background: #ffffff;
      display: grid;
      place-items: center;
      overflow: hidden;
      cursor: pointer;

      img {
        max-width: 92%;
        max-height: 92%;
        object-fit: contain;
        transition: transform 180ms ease;
      }
    }

    .fx-page-placeholder {
      font-size: 0.78rem;
      color: #475569;
      font-weight: 600;
    }

    .fx-page-origin {
      position: absolute;
      top: 6px;
      left: 6px;
      padding: 0.12rem 0.4rem;
      border-radius: 999px;
      color: #ffffff;
      font-size: 0.68rem;
      font-weight: 700;
    }

    .fx-page-rot {
      position: absolute;
      bottom: 6px;
      right: 6px;
      padding: 0.12rem 0.4rem;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.78);
      color: #ffffff;
      font-size: 0.68rem;
      font-weight: 700;
    }

    .fx-page-tile__foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.25rem;
      padding: 0.35rem 0.45rem;
      background: var(--fx-bg-elevated);
      border-top: 1px solid var(--fx-border);
    }

    .fx-page-order {
      font-size: 0.72rem;
      color: var(--fx-text-muted);
    }

    .fx-page-actions {
      display: inline-flex;
      gap: 0.2rem;
    }

    .fx-mini-btn {
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      color: var(--fx-text);
      border-radius: 5px;
      padding: 0.14rem 0.34rem;
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;

      &:hover:not(:disabled) {
        border-color: var(--fx-accent);
        color: var(--fx-accent);
      }

      &:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }
    }

    .fx-zoom-backdrop {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(15, 23, 42, 0.72);
      display: grid;
      place-items: center;
      padding: 1.25rem;
    }

    .fx-zoom-card {
      background: var(--fx-bg-elevated);
      border: 1px solid var(--fx-border);
      border-radius: var(--fx-radius-lg);
      padding: 1rem;
      max-width: min(860px, 95vw);
      max-height: 90vh;
      overflow: auto;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .fx-zoom-img {
      max-width: 100%;
      max-height: 75vh;
      object-fit: contain;
      background: #ffffff;
      border-radius: 8px;
      margin: 0 auto;
    }
  `,
})
export class PdfOrganizerPreviewComponent implements OnDestroy {
  private readonly thumbnails = inject(PdfThumbnailService);

  readonly files = input<readonly File[]>([]);
  readonly mode = input<PdfOrganizerMode>('merge');
  readonly title = input<string>('');

  readonly pagePlanChange = output<readonly PdfPageInstruction[]>();
  readonly selectedPagesChange = output<readonly number[]>();

  readonly viewMode = signal<'documents' | 'pages'>('pages');
  readonly documents = signal<readonly PdfDocumentSummary[]>([]);
  readonly pages = signal<readonly PdfPageItem[]>([]);
  readonly loading = signal(false);

  readonly zoomedPage = signal<PdfPageItem | null>(null);
  readonly zoomImageUrl = signal<string | null>(null);

  private renderController: AbortController | null = null;
  private allocatedUrls: string[] = [];

  readonly activePages = computed(() => {
    const m = this.mode();
    if (m === 'split' || m === 'select') {
      return this.pages().filter((p) => p.selected);
    }
    return this.pages().filter((p) => !p.deleted);
  });

  readonly headerTitle = computed(() => {
    if (this.title()) return this.title();
    switch (this.mode()) {
      case 'merge':
        return 'Organizador visual de documentos y páginas';
      case 'split':
        return 'Selecciona las páginas a extraer';
      case 'rotate':
        return 'Previsualización y rotación por página';
      case 'select':
        return 'Selecciona páginas para exportar';
      default:
        return 'Previsualización del documento PDF';
    }
  });

  constructor() {
    effect(() => {
      const incoming = this.files();
      void this.loadFiles(incoming);
    });
  }

  ngOnDestroy(): void {
    this.cancelAndCleanup();
  }

  docColor(fileIndex: number): string {
    return DOC_COLORS[fileIndex % DOC_COLORS.length];
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }

  onTileClick(page: PdfPageItem, index: number): void {
    const m = this.mode();
    if (m === 'split' || m === 'select') {
      this.toggleSelect(index);
    } else if (m === 'rotate') {
      this.rotatePage(index, 90);
    } else {
      void this.openZoom(page);
    }
  }

  moveDocument(docIdx: number, delta: -1 | 1): void {
    const docs = [...this.documents()];
    const targetIdx = docIdx + delta;
    if (targetIdx < 0 || targetIdx >= docs.length) return;
    [docs[docIdx], docs[targetIdx]] = [docs[targetIdx], docs[docIdx]];
    this.documents.set(docs);

    // Reorder pages to match document order
    const byFile = new Map<number, PdfPageItem[]>();
    for (const p of this.pages()) {
      const list = byFile.get(p.fileIndex) ?? [];
      list.push(p);
      byFile.set(p.fileIndex, list);
    }
    const reorderedPages: PdfPageItem[] = [];
    for (const d of docs) {
      reorderedPages.push(...(byFile.get(d.fileIndex) ?? []));
    }
    this.pages.set(reorderedPages);
    this.emitCurrentPlan();
  }

  movePage(index: number, delta: -1 | 1): void {
    const list = [...this.pages()];
    const target = index + delta;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    this.pages.set(list);
    this.emitCurrentPlan();
  }

  rotatePage(index: number, deltaDeg: number): void {
    this.pages.update((list) =>
      list.map((p, i) => (i === index ? { ...p, rotation: (p.rotation + deltaDeg) % 360 } : p))
    );
    this.emitCurrentPlan();
  }

  rotateAll(deltaDeg: number): void {
    this.pages.update((list) => list.map((p) => ({ ...p, rotation: (p.rotation + deltaDeg) % 360 })));
    this.emitCurrentPlan();
  }

  resetRotations(): void {
    this.pages.update((list) => list.map((p) => ({ ...p, rotation: 0 })));
    this.emitCurrentPlan();
  }

  toggleDelete(index: number): void {
    this.pages.update((list) =>
      list.map((p, i) => (i === index ? { ...p, deleted: !p.deleted } : p))
    );
    this.emitCurrentPlan();
  }

  toggleSelect(index: number): void {
    this.pages.update((list) =>
      list.map((p, i) => (i === index ? { ...p, selected: !p.selected } : p))
    );
    this.emitCurrentPlan();
  }

  selectAllPages(selected: boolean): void {
    this.pages.update((list) => list.map((p) => ({ ...p, selected })));
    this.emitCurrentPlan();
  }

  async openZoom(page: PdfPageItem): Promise<void> {
    this.closeZoom();
    this.zoomedPage.set(page);
    const file = this.files()[page.fileIndex];
    if (!file) return;
    try {
      const rendered = await this.thumbnails.renderPageThumbnail(file, page.sourcePageIndex + 1, 1.5);
      this.zoomImageUrl.set(rendered.blobUrl);
    } catch {
      this.zoomImageUrl.set(page.thumbnailUrl);
    }
  }

  closeZoom(): void {
    const zUrl = this.zoomImageUrl();
    if (zUrl && !this.allocatedUrls.includes(zUrl)) {
      this.thumbnails.revokeUrls([zUrl]);
    }
    this.zoomImageUrl.set(null);
    this.zoomedPage.set(null);
  }

  private async loadFiles(files: readonly File[]): Promise<void> {
    this.cancelAndCleanup();
    if (files.length === 0) {
      this.documents.set([]);
      this.pages.set([]);
      return;
    }

    const controller = new AbortController();
    this.renderController = controller;
    this.loading.set(true);

    const docs: PdfDocumentSummary[] = [];
    const allPages: PdfPageItem[] = [];

    try {
      for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
        if (controller.signal.aborted) return;
        const file = files[fileIndex];
        let totalPages = 0;

        try {
          const rendered = await this.thumbnails.renderDocumentThumbnails(file, {
            scale: 0.38,
            maxPages: 36,
            signal: controller.signal,
          });
          totalPages = rendered.totalPages;
          const coverUrl = rendered.pages[0]?.blobUrl ?? null;

          docs.push({
            fileIndex,
            file,
            fileName: file.name,
            pageCount: totalPages,
            sizeBytes: file.size,
            coverUrl,
          });

          for (let p = 0; p < totalPages; p++) {
            const thumb = rendered.pages[p]?.blobUrl ?? null;
            if (thumb) this.allocatedUrls.push(thumb);
            allPages.push({
              uid: `${fileIndex}-${p}-${file.size}`,
              fileIndex,
              fileName: file.name,
              sourcePageIndex: p,
              rotation: 0,
              selected: true,
              deleted: false,
              thumbnailUrl: thumb,
            });
          }
        } catch (err) {
          if (controller.signal.aborted) return;
          docs.push({
            fileIndex,
            file,
            fileName: file.name,
            pageCount: 0,
            sizeBytes: file.size,
            coverUrl: null,
          });
        }
      }

      if (!controller.signal.aborted) {
        this.documents.set(docs);
        this.pages.set(allPages);
        this.emitCurrentPlan();
      }
    } finally {
      if (this.renderController === controller) {
        this.loading.set(false);
      }
    }
  }

  private emitCurrentPlan(): void {
    const plan: PdfPageInstruction[] = this.pages()
      .filter((p) => !p.deleted)
      .map((p) => ({
        fileIndex: p.fileIndex,
        sourcePageIndex: p.sourcePageIndex,
        rotation: p.rotation,
      }));
    this.pagePlanChange.emit(plan);

    const selected = this.pages()
      .filter((p) => p.selected)
      .map((p) => p.sourcePageIndex + 1);
    this.selectedPagesChange.emit(selected);
  }

  private cancelAndCleanup(): void {
    this.closeZoom();
    if (this.renderController) {
      this.renderController.abort();
      this.renderController = null;
    }
    this.thumbnails.revokeUrls(this.allocatedUrls);
    this.allocatedUrls = [];
  }
}
