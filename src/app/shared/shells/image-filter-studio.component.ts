import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnChanges,
  OnDestroy,
  ViewChild,
  input,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../infrastructure/files/file-download';
import { CanvasOutputFormat, canvasToBlob, decodeImageFile } from '../../infrastructure/images/canvas-io';
import { FilePickerComponent } from '../components/file-picker.component';

export type PixelTransformFn = (
  pixels: Uint8ClampedArray,
  width: number,
  height: number
) => Uint8ClampedArray;

@Component({
  selector: 'fx-image-filter-studio',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge, FilePickerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-ifs fx-stack">
      @if (!sourceFile()) {
        <section class="fx-card">
          <fx-file-picker
            [files]="[]"
            accept=".png,.jpg,.jpeg,.webp,.avif,.bmp,image/*"
            [multiple]="false"
            [maxCount]="1"
            [emptyTitle]="emptyTitle()"
            hint="Procesamiento 100 % local píxel a píxel con previsualización instantánea antes/después."
            buttonLabel="Elegir imagen"
            (filesChange)="onFileSelected($event)"
          />
        </section>
      } @else {
        <section class="fx-card fx-ifs-toolbar">
          <div class="fx-row fx-ifs-controls">
            <ng-content />
          </div>
          <div class="fx-row">
            <select class="fx-select" [ngModel]="outputFormat()" (ngModelChange)="outputFormat.set($event)" aria-label="Formato de exportación">
              <option value="png">PNG (sin pérdida / transparencia)</option>
              <option value="webp">WebP</option>
              <option value="jpg">JPG</option>
            </select>
            <button type="button" atrButton appearance="filled" size="small" [disabled]="exporting()" (click)="exportImage()">
              {{ exporting() ? 'Exportando...' : 'Descargar ' + outputFormat().toUpperCase() }}
            </button>
            <button type="button" atrButton appearance="text" size="small" (click)="reset()">Cambiar</button>
          </div>
        </section>

        @if (errorMessage()) {
          <div class="fx-alert fx-alert--danger" role="alert">{{ errorMessage() }}</div>
        }

        <div class="fx-ifs-compare">
          <section class="fx-card fx-stack">
            <div class="fx-row" style="justify-content: space-between;">
              <strong>Original</strong>
              <atr-badge tone="neutral" appearance="outlined" size="small">{{ width() }}×{{ height() }} px</atr-badge>
            </div>
            <div class="fx-canvas-stage">
              <img [src]="sourceUrl()!" alt="Imagen original" class="fx-stage-media" />
            </div>
          </section>

          <section class="fx-card fx-stack">
            <div class="fx-row" style="justify-content: space-between;">
              <strong>Resultado en vivo</strong>
              <atr-badge tone="success" appearance="soft" size="small">{{ renderMs() }} ms</atr-badge>
            </div>
            <div class="fx-canvas-stage fx-canvas-stage--checker">
              <canvas #outputCanvas class="fx-stage-media"></canvas>
            </div>
          </section>
        </div>
      }
    </div>
  `,
  styles: `
    .fx-ifs-toolbar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }
    .fx-ifs-controls { flex: 1 1 280px; }
    .fx-select {
      padding: 0.4rem 0.65rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      color: var(--fx-text);
      font-size: 0.85rem;
    }
    .fx-ifs-compare {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }
    .fx-canvas-stage {
      display: grid;
      place-items: center;
      min-height: 300px;
      padding: 0.75rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      overflow: hidden;
    }
    .fx-canvas-stage--checker {
      background-image:
        linear-gradient(45deg, rgba(148, 163, 184, 0.2) 25%, transparent 25%),
        linear-gradient(-45deg, rgba(148, 163, 184, 0.2) 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, rgba(148, 163, 184, 0.2) 75%),
        linear-gradient(-45deg, transparent 75%, rgba(148, 163, 184, 0.2) 75%);
      background-size: 16px 16px;
      background-position: 0 0, 0 8px, 8px -8px, -8px 0;
    }
    .fx-stage-media {
      display: block;
      max-width: 100%;
      max-height: 420px;
      object-fit: contain;
    }
    @media (max-width: 820px) {
      .fx-ifs-compare { grid-template-columns: 1fr; }
    }
  `,
})
export class ImageFilterStudioComponent implements OnChanges, OnDestroy {
  readonly emptyTitle = input('Selecciona una imagen para aplicar el efecto');
  readonly transform = input.required<PixelTransformFn>();
  readonly revision = input<number>(0);

  @ViewChild('outputCanvas') private canvasRef?: ElementRef<HTMLCanvasElement>;

  readonly sourceFile = signal<File | null>(null);
  readonly sourceUrl = signal<string | null>(null);
  readonly width = signal(0);
  readonly height = signal(0);
  readonly outputFormat = signal<CanvasOutputFormat>('png');
  readonly renderMs = signal(0);
  readonly exporting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  private sourcePixels: Uint8ClampedArray | null = null;

  ngOnChanges(): void {
    if (this.sourcePixels) {
      this.renderLivePreview();
    }
  }

  async onFileSelected(files: readonly File[]): Promise<void> {
    this.reset();
    const file = files[0];
    if (!file) return;
    try {
      const decoded = await decodeImageFile(file);
      const w = decoded.width;
      const h = decoded.height;
      const tmp = document.createElement('canvas');
      tmp.width = w;
      tmp.height = h;
      const ctx = tmp.getContext('2d');
      if (!ctx) throw new Error('Contexto 2D de Canvas no disponible.');
      ctx.drawImage(decoded.source, 0, 0);
      this.sourcePixels = new Uint8ClampedArray(ctx.getImageData(0, 0, w, h).data);
      decoded.dispose();

      this.width.set(w);
      this.height.set(h);
      this.sourceFile.set(file);
      this.sourceUrl.set(URL.createObjectURL(file));
      setTimeout(() => this.renderLivePreview(), 0);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo decodificar la imagen.');
    }
  }

  private renderLivePreview(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas || !this.sourcePixels) return;
    const w = this.width();
    const h = this.height();
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const t0 = performance.now();
    try {
      const processed = this.transform()(this.sourcePixels, w, h);
      ctx.putImageData(new ImageData(new Uint8ClampedArray(processed), w, h), 0, 0);
      this.renderMs.set(Math.max(1, Math.round(performance.now() - t0)));
      this.errorMessage.set(null);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error aplicando transformación.');
    }
  }

  async exportImage(): Promise<void> {
    const canvas = this.canvasRef?.nativeElement;
    const file = this.sourceFile();
    if (!canvas || !file) return;
    this.exporting.set(true);
    try {
      const fmt = this.outputFormat();
      let exportCanvas = canvas;
      if (fmt === 'jpg') {
        exportCanvas = document.createElement('canvas');
        exportCanvas.width = canvas.width;
        exportCanvas.height = canvas.height;
        const ctx = exportCanvas.getContext('2d')!;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(canvas, 0, 0);
      }
      const blob = await canvasToBlob(exportCanvas, fmt, 0.92);
      triggerBlobDownload(blob, replaceExtension(file.name, fmt));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al exportar imagen.');
    } finally {
      this.exporting.set(false);
    }
  }

  reset(): void {
    const url = this.sourceUrl();
    if (url) URL.revokeObjectURL(url);
    this.sourceUrl.set(null);
    this.sourceFile.set(null);
    this.sourcePixels = null;
    this.width.set(0);
    this.height.set(0);
    this.errorMessage.set(null);
  }

  ngOnDestroy(): void {
    this.reset();
  }
}
