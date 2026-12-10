import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_N_UP_DEFINITION } from './pdf-n-up.definition';
import { imposePdfNUp, NUpGrid } from './pdf-n-up.logic';

@Component({
  selector: 'fx-feat-pdf-n-up',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-n-up.component.html',
  styleUrl: './pdf-n-up.component.scss',
})
export class PdfNUpComponent {
  readonly definition = PDF_N_UP_DEFINITION;
  readonly grids: readonly NUpGrid[] = [2, 4, 6, 9, 16];
  readonly sourceFile = signal<File | null>(null);
  readonly perSheet = signal<NUpGrid>(4);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await imposePdfNUp(f, this.perSheet());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-${this.perSheet()}up.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar N-up.');
    } finally {
      this.busy.set(false);
    }
  }
}
