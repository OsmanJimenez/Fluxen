import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_FLATTEN_DEFINITION } from './pdf-flatten.definition';
import { flattenPdfFormFields } from './pdf-flatten.logic';

@Component({
  selector: 'fx-feat-pdf-flatten',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-flatten.component.html',
  styleUrl: './pdf-flatten.component.scss',
})
export class PdfFlattenComponent {
  readonly definition = PDF_FLATTEN_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly flattenedCount = signal<number | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.flattenedCount.set(null); this.errorMessage.set(null); } i.value = ''; }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob, flattenedFieldCount } = await flattenPdfFormFields(f);
      this.flattenedCount.set(flattenedFieldCount);
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-flattened.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al aplanar el formulario.');
    } finally {
      this.busy.set(false);
    }
  }
}
