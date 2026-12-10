import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_BOOKLET_DEFINITION } from './pdf-booklet.definition';
import { createPdfBooklet } from './pdf-booklet.logic';

@Component({
  selector: 'fx-feat-pdf-booklet',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-booklet.component.html',
  styleUrl: './pdf-booklet.component.scss',
})
export class PdfBookletComponent {
  readonly definition = PDF_BOOKLET_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await createPdfBooklet(f);
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-booklet.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al imponer cuadernillo.');
    } finally {
      this.busy.set(false);
    }
  }
}
