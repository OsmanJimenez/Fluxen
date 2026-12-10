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
  templateUrl: './image-crop.component.html',
  styleUrl: './image-crop.component.scss',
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
