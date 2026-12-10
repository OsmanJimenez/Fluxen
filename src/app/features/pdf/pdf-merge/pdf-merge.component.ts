import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_MERGE_DEFINITION } from './pdf-merge.definition';
import { mergePdfFiles } from './pdf-merge.logic';

@Component({
  selector: 'fx-feat-pdf-merge',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-merge.component.html',
  styleUrl: './pdf-merge.component.scss',
})
export class PdfMergeComponent {
  readonly definition = PDF_MERGE_DEFINITION;
  readonly files = signal<File[]>([]);
  readonly busy = signal(false);
  readonly mergedPages = signal<number | null>(null);
  readonly errorMessage = signal<string | null>(null);

  onFilesSelected(e: Event): void {
    const input = e.target as HTMLInputElement;
    const picked = Array.from(input.files ?? []);
    if (picked.length) this.files.update((prev) => [...prev, ...picked]);
    input.value = '';
  }

  move(i: number, delta: -1 | 1): void {
    this.files.update((prev) => {
      const next = [...prev];
      const t = i + delta;
      if (t < 0 || t >= next.length) return prev;
      [next[i], next[t]] = [next[t], next[i]];
      return next;
    });
  }

  remove(i: number): void { this.files.update((prev) => prev.filter((_, idx) => idx !== i)); }

  async merge(): Promise<void> {
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob, totalPages } = await mergePdfFiles(this.files());
      this.mergedPages.set(totalPages);
      triggerBlobDownload(blob, 'documentos-unidos.pdf');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al unir los PDFs.');
    } finally {
      this.busy.set(false);
    }
  }
}
