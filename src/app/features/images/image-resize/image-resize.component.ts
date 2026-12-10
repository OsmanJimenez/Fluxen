import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat, decodeImageFile } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_RESIZE_DEFINITION } from './image-resize.definition';
import {
  RESIZE_PRESETS,
  computeLockedHeight,
  computeLockedWidth,
  resizeImageFile,
  scaleByPercent,
} from './image-resize.logic';

@Component({
  selector: 'fx-feat-image-resize',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-resize.component.html',
  styleUrl: './image-resize.component.scss',
})
export class ImageResizeComponent implements OnDestroy {
  readonly definition = IMAGE_RESIZE_DEFINITION;
  readonly presets = RESIZE_PRESETS;

  readonly sourceFile = signal<File | null>(null);
  readonly origWidth = signal(0);
  readonly origHeight = signal(0);
  readonly targetWidth = signal(0);
  readonly targetHeight = signal(0);
  readonly scalePct = signal(100);
  readonly mode = signal<'pixels' | 'percent'>('pixels');
  readonly lockAspect = signal(true);
  readonly format = signal<CanvasOutputFormat>('png');

  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.errorMessage.set(null);
    try {
      const decoded = await decodeImageFile(file);
      this.origWidth.set(decoded.width);
      this.origHeight.set(decoded.height);
      this.targetWidth.set(decoded.width);
      this.targetHeight.set(decoded.height);
      this.scalePct.set(100);
      decoded.dispose();

      this.sourceFile.set(file);
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(file));
      this.outputBlob.set(null);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo leer la imagen.');
    } finally {
      input.value = '';
    }
  }

  onWidthInput(w: number): void {
    this.targetWidth.set(w);
    if (this.lockAspect() && w > 0 && this.origWidth() > 0) {
      this.targetHeight.set(computeLockedHeight(w, this.origWidth(), this.origHeight()));
    }
  }

  onHeightInput(h: number): void {
    this.targetHeight.set(h);
    if (this.lockAspect() && h > 0 && this.origHeight() > 0) {
      this.targetWidth.set(computeLockedWidth(h, this.origWidth(), this.origHeight()));
    }
  }

  onPercentInput(pct: number): void {
    this.scalePct.set(pct);
    if (pct > 0 && this.origWidth() > 0) {
      const dims = scaleByPercent(this.origWidth(), this.origHeight(), pct);
      this.targetWidth.set(dims.width);
      this.targetHeight.set(dims.height);
    }
  }

  applyPreset(w: number, h: number): void {
    this.mode.set('pixels');
    this.lockAspect.set(false);
    this.targetWidth.set(w);
    this.targetHeight.set(h);
  }

  async applyResize(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const res = await resizeImageFile(file, this.targetWidth(), this.targetHeight(), this.format());
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(res.blob));
      this.outputBlob.set(res.blob);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al redimensionar.');
    } finally {
      this.busy.set(false);
    }
  }

  downloadResult(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, this.format()));
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
    this.outputBlob.set(null);
    this.errorMessage.set(null);
  }

  ngOnDestroy(): void {
    this.revokeUrl();
  }

  private revokeUrl(): void {
    if (this.previewUrl()) {
      URL.revokeObjectURL(this.previewUrl()!);
      this.previewUrl.set(null);
    }
  }
}
