import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { PAPER_SIZES, PaperSizePt } from '../../../infrastructure/pdf/pdf-lib-helpers';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_RESIZE_DEFINITION } from './pdf-resize.definition';
import { resizePdfToPaper } from './pdf-resize.logic';

@Component({
  selector: 'fx-feat-pdf-resize',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-resize.component.html',
  styleUrl: './pdf-resize.component.scss',
})
export class PdfResizeComponent {
  readonly definition = PDF_RESIZE_DEFINITION;
  readonly papers = PAPER_SIZES;
  readonly sourceFile = signal<File | null>(null);
  readonly paperId = signal<PaperSizePt['id']>('A4');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onPaper(e: Event): void { this.paperId.set((e.target as HTMLSelectElement).value as PaperSizePt['id']); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await resizePdfToPaper(f, this.paperId());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-${this.paperId()}.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al redimensionar.');
    } finally {
      this.busy.set(false);
    }
  }
}
