import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXCEL_TO_PDF_DEFINITION } from './excel-to-pdf.definition';
import { convertXlsxToPdf, ExcelToPdfResult } from './excel-to-pdf.logic';

@Component({
  selector: 'fx-feat-excel-to-pdf',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './excel-to-pdf.component.html',
  styleUrl: './excel-to-pdf.component.scss',
})
export class ExcelToPdfComponent {
  readonly definition = EXCEL_TO_PDF_DEFINITION;
  readonly busy = signal(false);
  readonly result = signal<ExcelToPdfResult | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      this.result.set(await convertXlsxToPdf(file));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo convertir el XLSX.');
    } finally {
      this.busy.set(false);
      input.value = '';
    }
  }

  download(): void {
    const r = this.result();
    if (r) triggerBlobDownload(r.pdfBlob, r.outputName);
  }

  clear(): void {
    this.result.set(null);
    this.errorMessage.set(null);
  }
}
