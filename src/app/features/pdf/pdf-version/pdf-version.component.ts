import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_VERSION_DEFINITION } from './pdf-version.definition';
import { inspectPdfVersionBytes, PdfVersionReport } from './pdf-version.logic';

@Component({
  selector: 'fx-feat-pdf-version',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-version.component.html',
  styleUrl: './pdf-version.component.scss',
})
export class PdfVersionComponent {
  readonly definition = PDF_VERSION_DEFINITION;
  readonly report = signal<PdfVersionReport | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      this.report.set(inspectPdfVersionBytes(bytes));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Archivo PDF no válido.');
    } finally {
      i.value = '';
    }
  }
}
