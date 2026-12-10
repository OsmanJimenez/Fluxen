import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_IMAGES_DEFINITION } from './pdf-images.definition';
import {
  ExtractedPdfImage,
  extractEmbeddedImagesFromPdf,
  packageExtractedImagesZip,
} from './pdf-images.logic';

interface PreviewedImage extends ExtractedPdfImage {
  readonly url: string;
}

@Component({
  selector: 'fx-feat-pdf-images',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-images.component.html',
  styleUrl: './pdf-images.component.scss',
})
export class PdfImagesComponent implements OnDestroy {
  readonly definition = PDF_IMAGES_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly images = signal<PreviewedImage[]>([]);
  readonly busy = signal(false);
  readonly finished = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.clearResults();
    this.sourceFile.set(file);
    this.busy.set(true);
    this.finished.set(false);
    this.errorMessage.set(null);
    input.value = '';

    try {
      const items = await extractEmbeddedImagesFromPdf(file);
      this.images.set(items.map((item) => ({ ...item, url: URL.createObjectURL(item.blob) })));
      this.finished.set(true);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al extraer imágenes del PDF.');
    } finally {
      this.busy.set(false);
    }
  }

  downloadOne(img: PreviewedImage): void {
    triggerBlobDownload(img.blob, img.fileName);
  }

  async downloadAllZip(): Promise<void> {
    const items = this.images();
    if (items.length === 0) return;
    const zip = await packageExtractedImagesZip(items);
    triggerBlobDownload(zip, 'pdf-embedded-images.zip');
  }

  clear(): void {
    this.clearResults();
    this.sourceFile.set(null);
    this.finished.set(false);
    this.errorMessage.set(null);
  }

  ngOnDestroy(): void {
    this.clearResults();
  }

  private clearResults(): void {
    for (const img of this.images()) URL.revokeObjectURL(img.url);
    this.images.set([]);
  }
}
