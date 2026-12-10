import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_PAGE_COUNTER_DEFINITION } from './pdf-page-counter.definition';
import { countPdfPagesAndSizes, PdfPageCounterReport } from './pdf-page-counter.logic';

@Component({
  selector: 'fx-feat-pdf-page-counter',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-page-counter.component.html',
  styleUrl: './pdf-page-counter.component.scss',
})
export class PdfPageCounterComponent {
  readonly definition = PDF_PAGE_COUNTER_DEFINITION;
  readonly report = signal<PdfPageCounterReport | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      this.report.set(await countPdfPagesAndSizes(f));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al contar páginas.');
    } finally {
      i.value = '';
    }
  }
}
