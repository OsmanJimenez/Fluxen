import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, ViewChild, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat, decodeImageFile } from '../../../infrastructure/images/canvas-io';
import { FilePickerComponent } from '../../../shared/components/file-picker.component';
import {
  PixelCropRect,
  clampCropRect,
  computePresetCropRect,
  cropImageFile,
} from './image-crop.processor';

@Component({
  selector: 'fx-image-crop',
  standalone: true,
  imports: [FormsModule, RouterLink, AtralumeButton, AtralumeBadge, AtralumeIcon, FilePickerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <header class="fx-stack" style="gap: 0.35rem;">
        <a routerLink="/" class="fx-back"><atr-icon name="fx-arrow-left" /><span>Todas las herramientas</span></a>
        <div class="fx-row">
          <h1 style="margin:0;">Recortar imagen</h1>
          <atr-badge tone="success" appearance="soft" size="small">Editor visual interactivo</atr-badge>
        </div>
        <p class="fx-muted">Arrastra directamente sobre la imagen o elige una relación de aspecto para recortar la región exacta.</p>
      </header>

      @if (!sourceFile()) {
        <section class="fx-card">
          <fx-file-picker
            [files]="[]"
            accept=".png,.jpg,.jpeg,.webp,.avif,.bmp,image/*"
            [multiple]="false"
            [maxCount]="1"
            emptyTitle="Selecciona una imagen para recortar"
            hint="Procesamiento 100 % local en Canvas."
            buttonLabel="Elegir imagen"
            (filesChange)="onFileSelected($event)"
          />
        </section>
      } @else {
        <section class="fx-card fx-toolbar">
          <div class="fx-row">
            <button type="button" atrButton appearance="outlined" size="small" (click)="applyPreset(null)">Libre</button>
            <button type="button" atrButton appearance="outlined" size="small" (click)="applyPreset(1)">1:1</button>
            <button type="button" atrButton appearance="outlined" size="small" (click)="applyPreset(16 / 9)">16:9</button>
            <button type="button" atrButton appearance="outlined" size="small" (click)="applyPreset(4 / 3)">4:3</button>
            <button type="button" atrButton appearance="outlined" size="small" (click)="applyPreset(9 / 16)">9:16</button>
          </div>
          <div class="fx-row">
            <select class="fx-select" [ngModel]="outputFormat()" (ngModelChange)="outputFormat.set($event)" aria-label="Formato de salida">
              <option value="png">PNG (sin pérdida)</option>
              <option value="webp">WebP</option>
              <option value="jpg">JPG</option>
            </select>
            <button type="button" atrButton appearance="filled" size="small" [disabled]="processing()" (click)="applyCrop()">
              {{ processing() ? 'Recortando...' : 'Aplicar recorte' }}
            </button>
            <button type="button" atrButton appearance="text" size="small" (click)="reset()">Cambiar imagen</button>
          </div>
        </section>

        @if (errorMessage()) {
          <div class="fx-alert fx-alert--danger" role="alert">{{ errorMessage() }}</div>
        }

        <div class="fx-crop-layout">
          <section class="fx-card fx-stack">
            <div class="fx-row" style="justify-content: space-between;">
              <strong>Área de recorte (arrastra para seleccionar)</strong>
              <span class="fx-mono fx-muted">
                Original: {{ imageWidth() }}×{{ imageHeight() }} px · Selección: {{ cropRect().width }}×{{ cropRect().height }} px
              </span>
            </div>
            <div class="fx-stage">
              <div
                #imgBox
                class="fx-img-box"
                (pointerdown)="onPointerDown($event)"
                (pointermove)="onPointerMove($event)"
                (pointerup)="onPointerUp()"
              >
                <img [src]="sourceUrl()!" alt="Imagen original a recortar" class="fx-img" draggable="false" />
                <div
                  class="fx-marquee"
                  [style.left.%]="(cropRect().x / imageWidth()) * 100"
                  [style.top.%]="(cropRect().y / imageHeight()) * 100"
                  [style.width.%]="(cropRect().width / imageWidth()) * 100"
                  [style.height.%]="(cropRect().height / imageHeight()) * 100"
                ></div>
              </div>
            </div>
          </section>

          @if (resultUrl()) {
            <section class="fx-card fx-stack">
              <div class="fx-row" style="justify-content: space-between;">
                <strong>Resultado recortado ({{ resultDims() }})</strong>
                <button type="button" atrButton appearance="filled" size="small" (click)="download()">
                  Descargar {{ outputFormat().toUpperCase() }}
                </button>
              </div>
              <img [src]="resultUrl()!" alt="Imagen recortada" class="fx-result-img" />
            </section>
          }
        </div>
      }
    </div>
  `,
  styles: `
    .fx-back { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--fx-text-muted); text-decoration: none; font-size: 0.85rem; font-weight: 600; width: fit-content; }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; margin: 0; }
    .fx-toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; }
    .fx-select { padding: 0.4rem 0.65rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); font-size: 0.85rem; }
    .fx-crop-layout { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1rem; align-items: start; }
    .fx-stage { display: grid; place-items: center; background: var(--fx-bg-subtle); padding: 1rem; border-radius: var(--fx-radius-md); overflow: auto; }
    .fx-img-box { position: relative; display: inline-block; line-height: 0; cursor: crosshair; user-select: none; touch-action: none; }
    .fx-img, .fx-result-img { display: block; max-width: 100%; max-height: 460px; object-fit: contain; }
    .fx-marquee { position: absolute; border: 2px dashed #2563eb; background: rgba(37, 99, 235, 0.18); box-sizing: border-box; pointer-events: none; }
  `,
})
export class ImageCropComponent implements OnDestroy {
  @ViewChild('imgBox') private imgBoxRef?: ElementRef<HTMLDivElement>;

  readonly sourceFile = signal<File | null>(null);
  readonly sourceUrl = signal<string | null>(null);
  readonly imageWidth = signal(1);
  readonly imageHeight = signal(1);
  readonly cropRect = signal<PixelCropRect>({ x: 0, y: 0, width: 1, height: 1 });
  readonly outputFormat = signal<CanvasOutputFormat>('png');
  readonly processing = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly resultBlob = signal<Blob | null>(null);
  readonly resultUrl = signal<string | null>(null);
  readonly resultDims = signal('');

  private dragStart: { x: number; y: number } | null = null;

  async onFileSelected(files: readonly File[]): Promise<void> {
    this.reset();
    const file = files[0];
    if (!file) return;
    try {
      const decoded = await decodeImageFile(file);
      const w = decoded.width;
      const h = decoded.height;
      decoded.dispose();
      this.sourceFile.set(file);
      this.sourceUrl.set(URL.createObjectURL(file));
      this.imageWidth.set(w);
      this.imageHeight.set(h);
      this.cropRect.set(computePresetCropRect(w, h, null));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo cargar la imagen.');
    }
  }

  applyPreset(ratio: number | null): void {
    this.cropRect.set(computePresetCropRect(this.imageWidth(), this.imageHeight(), ratio));
  }

  onPointerDown(ev: PointerEvent): void {
    const box = this.imgBoxRef?.nativeElement.getBoundingClientRect();
    if (!box) return;
    const x = ((ev.clientX - box.left) / Math.max(1, box.width)) * this.imageWidth();
    const y = ((ev.clientY - box.top) / Math.max(1, box.height)) * this.imageHeight();
    this.dragStart = { x, y };
  }

  onPointerMove(ev: PointerEvent): void {
    if (!this.dragStart) return;
    const box = this.imgBoxRef?.nativeElement.getBoundingClientRect();
    if (!box) return;
    const cx = ((ev.clientX - box.left) / Math.max(1, box.width)) * this.imageWidth();
    const cy = ((ev.clientY - box.top) / Math.max(1, box.height)) * this.imageHeight();
    this.cropRect.set(
      clampCropRect(
        {
          x: Math.min(this.dragStart.x, cx),
          y: Math.min(this.dragStart.y, cy),
          width: Math.abs(cx - this.dragStart.x),
          height: Math.abs(cy - this.dragStart.y),
        },
        this.imageWidth(),
        this.imageHeight()
      )
    );
  }

  onPointerUp(): void {
    this.dragStart = null;
  }

  async applyCrop(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.processing.set(true);
    this.errorMessage.set(null);
    try {
      const { blob, rect } = await cropImageFile(file, {
        rect: this.cropRect(),
        format: this.outputFormat(),
      });
      this.revokeResult();
      this.resultBlob.set(blob);
      this.resultUrl.set(URL.createObjectURL(blob));
      this.resultDims.set(`${rect.width}×${rect.height} px`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al recortar la imagen.');
    } finally {
      this.processing.set(false);
    }
  }

  download(): void {
    const blob = this.resultBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, this.outputFormat()));
  }

  reset(): void {
    const src = this.sourceUrl();
    if (src) URL.revokeObjectURL(src);
    this.sourceUrl.set(null);
    this.sourceFile.set(null);
    this.revokeResult();
    this.errorMessage.set(null);
  }

  private revokeResult(): void {
    const r = this.resultUrl();
    if (r) URL.revokeObjectURL(r);
    this.resultUrl.set(null);
    this.resultBlob.set(null);
  }

  ngOnDestroy(): void {
    this.reset();
  }
}
