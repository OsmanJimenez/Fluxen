import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_COLOR_SPACE_DEFINITION } from './pdf-color-space.definition';
import { inspectPdfColorSpaces, PdfColorSpaceReport } from './pdf-color-space.logic';

@Component({
  selector: 'fx-feat-pdf-color-space',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-color-space.component.html',
  styleUrl: './pdf-color-space.component.scss',
})
export class PdfColorSpaceComponent {
  readonly definition = PDF_COLOR_SPACE_DEFINITION;
  readonly report = signal<PdfColorSpaceReport | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      this.report.set(inspectPdfColorSpaces(new Uint8Array(await f.arrayBuffer())));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al inspeccionar espacios de color.');
    } finally {
      i.value = '';
    }
  }
}
