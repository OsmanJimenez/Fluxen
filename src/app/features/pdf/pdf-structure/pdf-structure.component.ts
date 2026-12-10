import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_STRUCTURE_DEFINITION } from './pdf-structure.definition';
import { inspectPdfFullStructure, PdfStructureSummary } from './pdf-structure.logic';

@Component({
  selector: 'fx-feat-pdf-structure',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-structure.component.html',
  styleUrl: './pdf-structure.component.scss',
})
export class PdfStructureComponent {
  readonly definition = PDF_STRUCTURE_DEFINITION;
  readonly report = signal<PdfStructureSummary | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      this.report.set(await inspectPdfFullStructure(f));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al inspeccionar la estructura.');
    } finally {
      i.value = '';
    }
  }
}
