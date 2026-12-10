import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_DUPLICATE_DEFINITION } from './pdf-duplicate.definition';
import { duplicatePdfPages } from './pdf-duplicate.logic';

@Component({
  selector: 'fx-feat-pdf-duplicate',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-duplicate.component.html',
  styleUrl: './pdf-duplicate.component.scss',
})
export class PdfDuplicateComponent {
  readonly definition = PDF_DUPLICATE_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly selectionSpec = signal('1');
  readonly extraCopies = signal(1);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onSpec(e: Event): void { this.selectionSpec.set((e.target as HTMLInputElement).value); }
  onCopies(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.extraCopies.set(Math.max(1, Math.min(20, Math.round(v)))); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await duplicatePdfPages(f, this.selectionSpec(), this.extraCopies());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-duplicated.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al duplicar páginas.');
    } finally {
      this.busy.set(false);
    }
  }
}
