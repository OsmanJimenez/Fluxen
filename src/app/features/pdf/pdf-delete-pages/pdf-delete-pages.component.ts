import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_DELETE_PAGES_DEFINITION } from './pdf-delete-pages.definition';
import { deletePdfPages } from './pdf-delete-pages.logic';

@Component({
  selector: 'fx-feat-pdf-delete-pages',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-delete-pages.component.html',
  styleUrl: './pdf-delete-pages.component.scss',
})
export class PdfDeletePagesComponent {
  readonly definition = PDF_DELETE_PAGES_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly removeSpec = signal('1');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onSpec(e: Event): void { this.removeSpec.set((e.target as HTMLInputElement).value); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await deletePdfPages(f, this.removeSpec());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-trimmed.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al eliminar páginas.');
    } finally {
      this.busy.set(false);
    }
  }
}
