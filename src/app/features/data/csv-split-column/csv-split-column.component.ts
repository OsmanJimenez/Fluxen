import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_SPLIT_COLUMN_DEFINITION } from './csv-split-column.definition';
import { splitCsvColumn } from './csv-split-column.logic';

@Component({
  selector: 'fx-feat-csv-split-column',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-split-column.component.html',
  styleUrl: './csv-split-column.component.scss',
})
export class CsvSplitColumnComponent {
  readonly definition = CSV_SPLIT_COLUMN_DEFINITION;
  readonly rawCsv = signal('nombre_completo,rol\nAda Lovelace,Ingeniera\nAlan Turing,Matematico');
  readonly colIdx = signal(0);
  readonly delimiter = signal(' ');
  readonly headers = computed(() => parseCsvTable(this.rawCsv()).headers);
  readonly output = computed(() => splitCsvColumn(this.rawCsv(), this.colIdx(), this.delimiter()));

  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
  onCol(e: Event): void { this.colIdx.set(Number((e.target as HTMLSelectElement).value)); }
  onDelim(e: Event): void { this.delimiter.set((e.target as HTMLInputElement).value); }
}
