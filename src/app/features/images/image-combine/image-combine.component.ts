import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_COMBINE_DEFINITION } from './image-combine.definition';
import { combineImages } from './image-combine.logic';

@Component({
  selector: 'fx-feat-image-combine',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-combine.component.html',
  styleUrl: './image-combine.component.scss',
})
export class ImageCombineComponent implements OnDestroy {
  readonly definition = IMAGE_COMBINE_DEFINITION;

  readonly files = signal<File[]>([]);
  readonly direction = signal<'horizontal' | 'vertical'>('horizontal');
  readonly gapPx = signal(12);
  readonly bgColor = signal('#ffffff');
  readonly align = signal<'start' | 'center' | 'end'>('center');
  readonly format = signal<CanvasOutputFormat>('png');

  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);
  readonly outDims = signal<{ width: number; height: number } | null>(null);
  readonly errorMessage = signal<string | null>(null);

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const added = Array.from(input.files ?? []);
    if (added.length > 0) this.files.set([...this.files(), ...added]);
    input.value = '';
  }

  removeFile(idx: number): void {
    this.files.set(this.files().filter((_, i) => i !== idx));
  }

  async runCombine(): Promise<void> {
    this.errorMessage.set(null);
    try {
      const res = await combineImages(this.files(), {
        direction: this.direction(),
        gapPx: this.gapPx(),
        bgColor: this.bgColor(),
        align: this.align(),
        format: this.format(),
      });
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(res.blob));
      this.outputBlob.set(res.blob);
      this.outDims.set({ width: res.width, height: res.height });
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al combinar imágenes.');
    }
  }

  download(): void {
    const blob = this.outputBlob();
    if (!blob) return;
    triggerBlobDownload(blob, `combined.${this.format()}`);
  }

  clear(): void {
    this.revokeUrl();
    this.files.set([]);
    this.outputBlob.set(null);
    this.outDims.set(null);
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
