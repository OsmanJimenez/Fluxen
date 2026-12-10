import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { XlsxSheetData } from '../../../infrastructure/documents/ooxml-reader';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { XLSX_TO_CSV_DEFINITION } from './xlsx-to-csv.definition';
import { loadXlsxSheetsForCsv, sheetToCsvString } from './xlsx-to-csv.logic';

@Component({
  selector: 'fx-feat-xlsx-to-csv',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './xlsx-to-csv.component.html',
  styleUrl: './xlsx-to-csv.component.scss',
})
export class XlsxToCsvComponent {
  readonly definition = XLSX_TO_CSV_DEFINITION;
  readonly sheets = signal<XlsxSheetData[]>([]);
  readonly activeIndex = signal(0);
  readonly errorMessage = signal<string | null>(null);

  readonly csvOutput = computed(() => {
    const list = this.sheets();
    const sheet = list[this.activeIndex()];
    return sheet ? sheetToCsvString(sheet) : '';
  });

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      this.sheets.set(await loadXlsxSheetsForCsv(f));
      this.activeIndex.set(0);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo leer el archivo XLSX.');
    } finally {
      i.value = '';
    }
  }

  download(): void {
    const csv = this.csvOutput();
    if (!csv) return;
    triggerBlobDownload(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `hoja-${this.activeIndex() + 1}.csv`);
  }
}
