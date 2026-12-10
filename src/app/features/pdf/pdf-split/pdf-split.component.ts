import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_SPLIT_DEFINITION } from './pdf-split.definition';
import { splitPdfByChunkSize } from './pdf-split.logic';

@Component({
  selector: 'fx-feat-pdf-split',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-split.component.html',
  styleUrl: './pdf-split.component.scss',
})
export class PdfSplitComponent {
  readonly definition = PDF_SPLIT_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly pagesPerChunk = signal(1);
  readonly lastParts = signal<number | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void {
    const input = e.target as HTMLInputElement;
    const f = input.files?.[0];
    if (f) { this.sourceFile.set(f); this.lastParts.set(null); this.errorMessage.set(null); }
    input.value = '';
  }

  onChunk(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.pagesPerChunk.set(Math.max(1, Math.round(v))); }

  async split(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { zipBlob, partCount } = await splitPdfByChunkSize(f, this.pagesPerChunk());
      this.lastParts.set(partCount);
      triggerBlobDownload(zipBlob, `${f.name.replace(/\.pdf$/i, '')}-split.zip`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al dividir el PDF.');
    } finally {
      this.busy.set(false);
    }
  }
}
