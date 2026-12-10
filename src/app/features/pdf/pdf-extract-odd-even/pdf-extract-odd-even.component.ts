import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_EXTRACT_ODD_EVEN_DEFINITION } from './pdf-extract-odd-even.definition';
import { extractOddOrEvenPages, OddEvenParity } from './pdf-extract-odd-even.logic';

@Component({
  selector: 'fx-feat-pdf-extract-odd-even',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-extract-odd-even.component.html',
  styleUrl: './pdf-extract-odd-even.component.scss',
})
export class PdfExtractOddEvenComponent {
  readonly definition = PDF_EXTRACT_ODD_EVEN_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly parity = signal<OddEvenParity>('odd');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await extractOddOrEvenPages(f, this.parity());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-${this.parity()}.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al extraer páginas.');
    } finally {
      this.busy.set(false);
    }
  }
}
