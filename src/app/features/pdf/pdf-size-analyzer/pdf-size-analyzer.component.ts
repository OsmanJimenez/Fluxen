import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_SIZE_ANALYZER_DEFINITION } from './pdf-size-analyzer.definition';
import { analyzePdfSizeComposition, PdfSizeReport } from './pdf-size-analyzer.logic';

@Component({
  selector: 'fx-feat-pdf-size-analyzer',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-size-analyzer.component.html',
  styleUrl: './pdf-size-analyzer.component.scss',
})
export class PdfSizeAnalyzerComponent {
  readonly definition = PDF_SIZE_ANALYZER_DEFINITION;
  readonly report = signal<PdfSizeReport | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      this.report.set(await analyzePdfSizeComposition(f));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al analizar el tamaño del PDF.');
    } finally {
      i.value = '';
    }
  }

  fmtKb(b: number): string { return `${(b / 1024).toFixed(1)} KB`; }
}
