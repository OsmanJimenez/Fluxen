import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { PAPER_SIZES } from '../../../infrastructure/pdf/pdf-lib-helpers';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGES_TO_PDF_DEFINITION } from './images-to-pdf.definition';
import { buildPdfFromImages, ImagesPdfSizeMode } from './images-to-pdf.logic';

@Component({
  selector: 'fx-feat-images-to-pdf',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './images-to-pdf.component.html',
  styleUrl: './images-to-pdf.component.scss',
})
export class ImagesToPdfComponent {
  readonly definition = IMAGES_TO_PDF_DEFINITION;
  readonly papers = PAPER_SIZES;

  readonly files = signal<File[]>([]);
  readonly sizeMode = signal<ImagesPdfSizeMode>('A4');
  readonly marginPt = signal(24);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFilesSelected(e: Event): void {
    const input = e.target as HTMLInputElement;
    const picked = Array.from(input.files ?? []);
    if (picked.length) this.files.update((prev) => [...prev, ...picked]);
    input.value = '';
  }

  move(index: number, delta: -1 | 1): void {
    this.files.update((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  remove(index: number): void {
    this.files.update((prev) => prev.filter((_, i) => i !== index));
  }

  onSizeChange(e: Event): void { this.sizeMode.set((e.target as HTMLSelectElement).value as ImagesPdfSizeMode); }
  onMargin(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.marginPt.set(v); }

  async exportPdf(): Promise<void> {
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await buildPdfFromImages(this.files(), this.sizeMode(), this.marginPt());
      triggerBlobDownload(blob, 'imagenes-combinadas.pdf');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al crear el PDF.');
    } finally {
      this.busy.set(false);
    }
  }
}
