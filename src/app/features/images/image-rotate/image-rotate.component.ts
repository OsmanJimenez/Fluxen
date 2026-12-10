import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat, decodeImageFile } from '../../../infrastructure/images/canvas-io';
import { FilePickerComponent } from '../../../shared/components/file-picker.component';
import {
  RightAngle,
  computeRotatedDimensions,
  normalizeRightAngle,
  rotateImageFile,
} from './image-rotate.processor';

@Component({
  selector: 'fx-image-rotate',
  standalone: true,
  imports: [FormsModule, RouterLink, AtralumeButton, AtralumeBadge, AtralumeIcon, FilePickerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <header class="fx-stack" style="gap: 0.35rem;">
        <a routerLink="/" class="fx-back"><atr-icon name="fx-arrow-left" /><span>Todas las herramientas</span></a>
        <div class="fx-row">
          <h1 style="margin:0;">Rotar y voltear imagen</h1>
          <atr-badge tone="info" appearance="soft" size="small">Vista previa inmediata</atr-badge>
        </div>
        <p class="fx-muted">Acciones directas de orientación y espejo con actualización instantánea antes de exportar.</p>
      </header>

      @if (!sourceFile()) {
        <section class="fx-card">
          <fx-file-picker
            [files]="[]"
            accept=".png,.jpg,.jpeg,.webp,.avif,.bmp,image/*"
            [multiple]="false"
            [maxCount]="1"
            emptyTitle="Selecciona una imagen para rotar o voltear"
            hint="Procesamiento 100 % local en tu navegador."
            buttonLabel="Elegir imagen"
            (filesChange)="onFileSelected($event)"
          />
        </section>
      } @else {
        <section class="fx-card fx-toolbar">
          <div class="fx-row">
            <button type="button" atrButton appearance="outlined" size="small" (click)="rotateBy(-90)">⟲ −90°</button>
            <button type="button" atrButton appearance="outlined" size="small" (click)="rotateBy(90)">⟳ +90°</button>
            <button type="button" atrButton appearance="outlined" size="small" (click)="rotateBy(180)">180°</button>
            <button type="button" atrButton [appearance]="flipH() ? 'filled' : 'outlined'" size="small" (click)="flipH.set(!flipH())">↔ Espejo H</button>
            <button type="button" atrButton [appearance]="flipV() ? 'filled' : 'outlined'" size="small" (click)="flipV.set(!flipV())">↕ Espejo V</button>
          </div>
          <div class="fx-row">
            <select class="fx-select" [ngModel]="outputFormat()" (ngModelChange)="outputFormat.set($event)" aria-label="Formato">
              <option value="png">PNG</option>
              <option value="webp">WebP</option>
              <option value="jpg">JPG</option>
            </select>
            <button type="button" atrButton appearance="filled" size="small" [disabled]="exporting()" (click)="exportResult()">
              {{ exporting() ? 'Exportando...' : 'Descargar resultado' }}
            </button>
            <button type="button" atrButton appearance="text" size="small" (click)="reset()">Cambiar</button>
          </div>
        </section>

        @if (errorMessage()) {
          <div class="fx-alert fx-alert--danger" role="alert">{{ errorMessage() }}</div>
        }

        <section class="fx-card fx-stack">
          <div class="fx-row" style="justify-content: space-between;">
            <span class="fx-mono fx-muted">
              Ángulo: {{ angle() }}° · Espejo H: {{ flipH() ? 'Sí' : 'No' }} · Espejo V: {{ flipV() ? 'Sí' : 'No' }}
            </span>
            <atr-badge tone="neutral" appearance="outlined" size="small">
              Salida: {{ outputDims().width }}×{{ outputDims().height }} px
            </atr-badge>
          </div>
          <div class="fx-preview-stage">
            <img
              [src]="sourceUrl()!"
              alt="Vista previa de rotación"
              class="fx-preview-img"
              [style.transform]="previewTransform()"
            />
          </div>
        </section>
      }
    </div>
  `,
  styles: `
    .fx-back { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--fx-text-muted); text-decoration: none; font-size: 0.85rem; font-weight: 600; width: fit-content; }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; margin: 0; }
    .fx-toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; }
    .fx-select { padding: 0.4rem 0.65rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); font-size: 0.85rem; }
    .fx-preview-stage { display: grid; place-items: center; min-height: 360px; padding: 2rem; border-radius: var(--fx-radius-md); background: var(--fx-bg-subtle); overflow: hidden; }
    .fx-preview-img { max-width: 100%; max-height: 320px; object-fit: contain; transition: transform 180ms ease; }
  `,
})
export class ImageRotateComponent implements OnDestroy {
  readonly sourceFile = signal<File | null>(null);
  readonly sourceUrl = signal<string | null>(null);
  readonly origWidth = signal(1);
  readonly origHeight = signal(1);

  readonly angle = signal<RightAngle>(0);
  readonly flipH = signal(false);
  readonly flipV = signal(false);
  readonly outputFormat = signal<CanvasOutputFormat>('png');
  readonly exporting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly outputDims = computed(() =>
    computeRotatedDimensions(this.origWidth(), this.origHeight(), this.angle())
  );

  readonly previewTransform = computed(
    () => `rotate(${this.angle()}deg) scale(${this.flipH() ? -1 : 1}, ${this.flipV() ? -1 : 1})`
  );

  async onFileSelected(files: readonly File[]): Promise<void> {
    this.reset();
    const file = files[0];
    if (!file) return;
    try {
      const decoded = await decodeImageFile(file);
      this.origWidth.set(decoded.width);
      this.origHeight.set(decoded.height);
      decoded.dispose();
      this.sourceFile.set(file);
      this.sourceUrl.set(URL.createObjectURL(file));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo cargar la imagen.');
    }
  }

  rotateBy(delta: number): void {
    this.angle.set(normalizeRightAngle(this.angle() + delta));
  }

  async exportResult(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.exporting.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await rotateImageFile(file, {
        angle: this.angle(),
        flipHorizontal: this.flipH(),
        flipVertical: this.flipV(),
        format: this.outputFormat(),
      });
      triggerBlobDownload(blob, replaceExtension(file.name, this.outputFormat()));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al rotar la imagen.');
    } finally {
      this.exporting.set(false);
    }
  }

  reset(): void {
    const url = this.sourceUrl();
    if (url) URL.revokeObjectURL(url);
    this.sourceUrl.set(null);
    this.sourceFile.set(null);
    this.angle.set(0);
    this.flipH.set(false);
    this.flipV.set(false);
    this.errorMessage.set(null);
  }

  ngOnDestroy(): void {
    this.reset();
  }
}
