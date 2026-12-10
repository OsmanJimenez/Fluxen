import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_INTERLEAVE_DEFINITION } from './pdf-interleave.definition';
import { interleaveFrontAndBackPdfs } from './pdf-interleave.logic';

@Component({
  selector: 'fx-feat-pdf-interleave',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-interleave.component.html',
  styleUrl: './pdf-interleave.component.scss',
})
export class PdfInterleaveComponent {
  readonly definition = PDF_INTERLEAVE_DEFINITION;
  readonly frontFile = signal<File | null>(null);
  readonly backFile = signal<File | null>(null);
  readonly reverseBack = signal(true);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFront(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) this.frontFile.set(i.files[0]); i.value = ''; }
  onBack(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) this.backFile.set(i.files[0]); i.value = ''; }

  async run(): Promise<void> {
    const f = this.frontFile();
    const b = this.backFile();
    if (!f || !b) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await interleaveFrontAndBackPdfs(f, b, this.reverseBack());
      triggerBlobDownload(blob, 'interleaved-duplex.pdf');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al intercalar PDFs.');
    } finally {
      this.busy.set(false);
    }
  }
}
