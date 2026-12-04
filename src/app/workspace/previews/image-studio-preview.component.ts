import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { ProcessingOutputItem } from '../../core/models/task.model';
import { formatBytes } from '../../core/utilities/file-magic';

interface LoadedImageMeta {
  readonly file: File;
  readonly url: string;
  readonly width: number;
  readonly height: number;
}

@Component({
  selector: 'fx-image-studio-preview',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-img-studio">
      <div class="fx-img-studio__bar">
        <div class="fx-row">
          <strong>Previsualización de imagen</strong>
          @if (activeOriginal(); as orig) {
            <atr-badge tone="info" appearance="soft" size="small">
              {{ orig.width }} × {{ orig.height }} px
            </atr-badge>
            <atr-badge tone="neutral" appearance="outlined" size="small">
              Original: {{ formatSize(orig.file.size) }}
            </atr-badge>
          }
          @if (activeOutput(); as out) {
            <atr-badge tone="success" appearance="soft" size="small">
              Resultado: {{ formatSize(out.blob.size) }} ({{ deltaLabel() }})
            </atr-badge>
          }
        </div>

        @if (activeOutput()) {
          <div class="fx-seg" role="tablist" aria-label="Modo de comparación de imagen">
            <button type="button" role="tab" [class.is-active]="compareMode() === 'slider'" (click)="compareMode.set('slider')">
              Deslizador
            </button>
            <button type="button" role="tab" [class.is-active]="compareMode() === 'side'" (click)="compareMode.set('side')">
              Lado a lado
            </button>
            <button type="button" role="tab" [class.is-active]="compareMode() === 'original'" (click)="compareMode.set('original')">
              Original
            </button>
            <button type="button" role="tab" [class.is-active]="compareMode() === 'result'" (click)="compareMode.set('result')">
              Resultado
            </button>
          </div>
        }
      </div>

      @if (activeOriginal(); as orig) {
        @if (activeOutput(); as out) {
          @if (compareMode() === 'slider') {
            <div class="fx-compare-stage">
              <div class="fx-compare-frame">
                <img [src]="out.objectUrl" [alt]="'Resultado ' + out.fileName" class="fx-compare-img" />
                <div
                  class="fx-compare-overlay"
                  [style.clip-path]="'inset(0 ' + (100 - splitPercent()) + '% 0 0)'"
                >
                  <img [src]="orig.url" [alt]="'Original ' + orig.file.name" class="fx-compare-img" />
                </div>
                <div class="fx-compare-divider" [style.left.%]="splitPercent()"></div>
                <span class="fx-tag fx-tag--left">Original ({{ formatSize(orig.file.size) }})</span>
                <span class="fx-tag fx-tag--right">Resultado ({{ formatSize(out.blob.size) }})</span>
              </div>
              <div class="fx-compare-slider-row">
                <span>Original</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  aria-label="Posición del deslizador de comparación"
                  [ngModel]="splitPercent()"
                  (ngModelChange)="splitPercent.set(+$event)"
                />
                <span>Resultado</span>
              </div>
            </div>
          } @else if (compareMode() === 'side') {
            <div class="fx-side-grid">
              <figure class="fx-side-card">
                <img [src]="orig.url" [alt]="orig.file.name" />
                <figcaption>Original · {{ orig.width }}×{{ orig.height }} · {{ formatSize(orig.file.size) }}</figcaption>
              </figure>
              <figure class="fx-side-card">
                <img [src]="out.objectUrl" [alt]="out.fileName" />
                <figcaption>Resultado · {{ out.fileName }} · {{ formatSize(out.blob.size) }}</figcaption>
              </figure>
            </div>
          } @else if (compareMode() === 'result') {
            <div class="fx-single-stage">
              <img [src]="out.objectUrl" [alt]="out.fileName" />
            </div>
          } @else {
            <div class="fx-single-stage">
              <img [src]="orig.url" [alt]="orig.file.name" />
            </div>
          }
        } @else {
          <div class="fx-single-stage">
            <img [src]="orig.url" [alt]="orig.file.name" />
          </div>
        }
      }

      @if (items().length > 1) {
        <div class="fx-thumb-strip">
          @for (item of items(); track item.file.name + $index; let idx = $index) {
            <div class="fx-strip-item" [class.is-active]="activeIndex() === idx">
              <button type="button" class="fx-strip-select" (click)="activeIndex.set(idx)">
                <img [src]="item.url" [alt]="item.file.name" />
                <span>{{ idx + 1 }}. {{ item.file.name }}</span>
              </button>
              @if (allowReorder()) {
                <div class="fx-strip-controls">
                  <button type="button" atrButton appearance="text" size="small" [disabled]="idx === 0" (click)="moveItem(idx, -1)">←</button>
                  <button type="button" atrButton appearance="text" size="small" [disabled]="idx === items().length - 1" (click)="moveItem(idx, 1)">→</button>
                </div>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: `
    .fx-img-studio {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .fx-img-studio__bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.6rem;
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
        font-size: 0.78rem;
        font-weight: 600;
        padding: 0.32rem 0.6rem;
        border-radius: 6px;
        cursor: pointer;

        &.is-active {
          background: var(--fx-bg-elevated);
          color: var(--fx-accent);
          box-shadow: var(--fx-shadow-sm);
        }
      }
    }

    .fx-single-stage {
      border-radius: var(--fx-radius-md);
      border: 1px solid var(--fx-border);
      background:
        repeating-conic-gradient(var(--fx-bg-subtle) 0% 25%, var(--fx-bg-elevated) 0% 50%)
        50% / 16px 16px;
      min-height: 240px;
      max-height: 440px;
      display: grid;
      place-items: center;
      overflow: hidden;
      padding: 0.75rem;

      img {
        max-width: 100%;
        max-height: 410px;
        object-fit: contain;
        border-radius: 6px;
      }
    }

    .fx-compare-stage {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }

    .fx-compare-frame {
      position: relative;
      height: 360px;
      border-radius: var(--fx-radius-md);
      border: 1px solid var(--fx-border);
      background:
        repeating-conic-gradient(var(--fx-bg-subtle) 0% 25%, var(--fx-bg-elevated) 0% 50%)
        50% / 16px 16px;
      overflow: hidden;
    }

    .fx-compare-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      user-select: none;
      pointer-events: none;
    }

    .fx-compare-overlay {
      position: absolute;
      inset: 0;
    }

    .fx-compare-divider {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--fx-accent);
      box-shadow: 0 0 0 1px #ffffff;
      pointer-events: none;
    }

    .fx-tag {
      position: absolute;
      bottom: 10px;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      font-size: 0.74rem;
      font-weight: 600;
      background: rgba(15, 23, 42, 0.78);
      color: #ffffff;
    }

    .fx-tag--left {
      left: 10px;
    }

    .fx-tag--right {
      right: 10px;
    }

    .fx-compare-slider-row {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: 0.65rem;
      font-size: 0.78rem;
      color: var(--fx-text-muted);

      input[type='range'] {
        width: 100%;
        accent-color: var(--fx-accent);
      }
    }

    .fx-side-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.75rem;

      @media (max-width: 640px) {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .fx-side-card {
      margin: 0;
      padding: 0.65rem;
      border-radius: var(--fx-radius-md);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      display: flex;
      flex-direction: column;
      gap: 0.45rem;

      img {
        width: 100%;
        height: 240px;
        object-fit: contain;
        border-radius: 6px;
        background: var(--fx-bg-elevated);
      }

      figcaption {
        font-size: 0.78rem;
        color: var(--fx-text-muted);
      }
    }

    .fx-thumb-strip {
      display: flex;
      gap: 0.55rem;
      overflow-x: auto;
      padding-bottom: 0.2rem;
    }

    .fx-strip-item {
      flex: 0 0 130px;
      border-radius: var(--fx-radius-sm);
      border: 1.5px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      padding: 0.35rem;
      display: flex;
      flex-direction: column;
      gap: 0.3rem;

      &.is-active {
        border-color: var(--fx-accent);
      }
    }

    .fx-strip-select {
      border: 0;
      background: transparent;
      padding: 0;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      color: var(--fx-text);
      text-align: left;

      img {
        width: 100%;
        height: 70px;
        object-fit: cover;
        border-radius: 4px;
      }

      span {
        font-size: 0.72rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        width: 100%;
      }
    }

    .fx-strip-controls {
      display: flex;
      justify-content: space-between;
    }
  `,
})
export class ImageStudioPreviewComponent implements OnDestroy {
  readonly files = input<readonly File[]>([]);
  readonly outputs = input<readonly ProcessingOutputItem[]>([]);
  readonly allowReorder = input<boolean>(false);

  readonly filesReordered = output<readonly File[]>();

  readonly items = signal<readonly LoadedImageMeta[]>([]);
  readonly activeIndex = signal(0);
  readonly compareMode = signal<'slider' | 'side' | 'original' | 'result'>('slider');
  readonly splitPercent = signal(50);

  private allocatedUrls: string[] = [];

  readonly activeOriginal = computed(() => this.items()[this.activeIndex()] ?? this.items()[0] ?? null);
  readonly activeOutput = computed(() => {
    const outs = this.outputs().filter((o) => o.mimeType.startsWith('image/') && o.objectUrl);
    return outs[this.activeIndex()] ?? outs[0] ?? null;
  });

  readonly deltaLabel = computed(() => {
    const orig = this.activeOriginal();
    const out = this.activeOutput();
    if (!orig || !out || orig.file.size <= 0) return '';
    const diff = Math.round(((out.blob.size - orig.file.size) / orig.file.size) * 100);
    return diff <= 0 ? `${diff}%` : `+${diff}%`;
  });

  constructor() {
    effect(() => {
      const list = this.files();
      void this.loadImages(list);
    });
  }

  ngOnDestroy(): void {
    this.cleanupUrls();
  }

  moveItem(index: number, delta: -1 | 1): void {
    const files = [...this.files()];
    const target = index + delta;
    if (target < 0 || target >= files.length) return;
    [files[index], files[target]] = [files[target], files[index]];
    this.activeIndex.set(target);
    this.filesReordered.emit(files);
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }

  private async loadImages(files: readonly File[]): Promise<void> {
    this.cleanupUrls();
    if (files.length === 0) {
      this.items.set([]);
      this.activeIndex.set(0);
      return;
    }

    const loaded: LoadedImageMeta[] = [];
    for (const file of files) {
      const url = URL.createObjectURL(file);
      this.allocatedUrls.push(url);
      let width = 0;
      let height = 0;
      try {
        if (typeof createImageBitmap === 'function') {
          const bmp = await createImageBitmap(file);
          width = bmp.width;
          height = bmp.height;
          bmp.close();
        }
      } catch {
        // Dimensions remain 0 if browser cannot decode
      }
      loaded.push({ file, url, width, height });
    }

    this.items.set(loaded);
    if (this.activeIndex() >= loaded.length) {
      this.activeIndex.set(0);
    }
  }

  private cleanupUrls(): void {
    if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      for (const u of this.allocatedUrls) URL.revokeObjectURL(u);
    }
    this.allocatedUrls = [];
  }
}
