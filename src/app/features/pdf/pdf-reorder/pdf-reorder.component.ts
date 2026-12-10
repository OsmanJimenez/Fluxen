import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { loadPdfLibDoc } from '../../../infrastructure/pdf/pdf-lib-helpers';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_REORDER_DEFINITION } from './pdf-reorder.definition';
import { reorderPdfPages } from './pdf-reorder.logic';

@Component({
  selector: 'fx-feat-pdf-reorder',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-reorder.component.html',
  styleUrl: './pdf-reorder.component.scss',
})
export class PdfReorderComponent {
  readonly definition = PDF_REORDER_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly totalPages = signal(0);
  readonly orderSpec = signal('');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const input = e.target as HTMLInputElement;
    const f = input.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      const doc = await loadPdfLibDoc(f);
      const count = doc.getPageCount();
      this.sourceFile.set(f);
      this.totalPages.set(count);
      this.orderSpec.set(Array.from({ length: count }, (_, i) => i + 1).join(', '));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo leer el PDF.');
    } finally {
      input.value = '';
    }
  }

  onOrder(e: Event): void { this.orderSpec.set((e.target as HTMLInputElement).value); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await reorderPdfPages(f, this.orderSpec());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-reordered.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al reordenar.');
    } finally {
      this.busy.set(false);
    }
  }
}
