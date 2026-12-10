import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_EXTRACT_DEFINITION } from './pdf-extract.definition';
import { extractPdfPages } from './pdf-extract.logic';

@Component({
  selector: 'fx-feat-pdf-extract',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-extract.component.html',
  styleUrl: './pdf-extract.component.scss',
})
export class PdfExtractComponent {
  readonly definition = PDF_EXTRACT_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly rangeSpec = signal('1-2');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onRange(e: Event): void { this.rangeSpec.set((e.target as HTMLInputElement).value); }

  async extract(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await extractPdfPages(f, this.rangeSpec());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-extracted.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al extraer páginas.');
    } finally {
      this.busy.set(false);
    }
  }
}
