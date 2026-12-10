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
  templateUrl: './image-rotate.component.html',
  styleUrl: './image-rotate.component.scss',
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
