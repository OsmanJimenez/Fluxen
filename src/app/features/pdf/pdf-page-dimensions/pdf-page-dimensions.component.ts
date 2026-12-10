import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_PAGE_DIMENSIONS_DEFINITION } from './pdf-page-dimensions.definition';
import { inspectPdfPageDimensions, PdfPageDimRow } from './pdf-page-dimensions.logic';

@Component({
  selector: 'fx-feat-pdf-page-dimensions',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-page-dimensions.component.html',
  styleUrl: './pdf-page-dimensions.component.scss',
})
export class PdfPageDimensionsComponent {
  readonly definition = PDF_PAGE_DIMENSIONS_DEFINITION;
  readonly rows = signal<PdfPageDimRow[]>([]);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      this.rows.set(await inspectPdfPageDimensions(f));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al inspeccionar dimensiones.');
    } finally {
      i.value = '';
    }
  }
}
