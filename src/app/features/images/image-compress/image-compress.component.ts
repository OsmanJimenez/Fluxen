import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_COMPRESS_DEFINITION } from './image-compress.definition';
import {
  ImageCompressResult,
  compressImageFile,
  formatBytes,
} from './image-compress.logic';

@Component({
  selector: 'fx-feat-image-compress',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-compress.component.html',
  styleUrl: './image-compress.component.scss',
})
export class ImageCompressComponent implements OnDestroy {
  readonly definition = IMAGE_COMPRESS_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly originalUrl = signal<string | null>(null);
  readonly outputUrl = signal<string | null>(null);
  readonly result = signal<ImageCompressResult | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly format = signal<CanvasOutputFormat>('webp');
  readonly qualityPct = signal(78);
  readonly limitWidth = signal(false);
  readonly maxWidth = signal(1920);
  readonly jpgBackground = signal('#ffffff');

  readonly formattedOriginal = computed(() =>
    this.sourceFile() ? formatBytes(this.sourceFile()!.size) : '',
  );
  readonly formattedOutput = computed(() =>
    this.result() ? formatBytes(this.result()!.savings.outputBytes) : '',
  );

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.revokeUrls();
    this.sourceFile.set(file);
    this.originalUrl.set(URL.createObjectURL(file));
    input.value = '';
    await this.runCompress();
  }

  async runCompress(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const res = await compressImageFile(file, {
        format: this.format(),
        quality: this.qualityPct() / 100,
        maxWidth: this.limitWidth() ? this.maxWidth() : undefined,
        jpgBackground: this.jpgBackground(),
      });
      if (this.outputUrl()) URL.revokeObjectURL(this.outputUrl()!);
      this.outputUrl.set(URL.createObjectURL(res.blob));
      this.result.set(res);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al comprimir la imagen.');
    } finally {
      this.busy.set(false);
    }
  }

  downloadResult(): void {
    const res = this.result();
    const file = this.sourceFile();
    if (!res || !file) return;
    triggerBlobDownload(res.blob, replaceExtension(file.name, res.format));
  }

  clear(): void {
    this.revokeUrls();
    this.sourceFile.set(null);
    this.result.set(null);
    this.errorMessage.set(null);
  }

  ngOnDestroy(): void {
    this.revokeUrls();
  }

  private revokeUrls(): void {
    if (this.originalUrl()) URL.revokeObjectURL(this.originalUrl()!);
    if (this.outputUrl()) URL.revokeObjectURL(this.outputUrl()!);
    this.originalUrl.set(null);
    this.outputUrl.set(null);
  }
}
