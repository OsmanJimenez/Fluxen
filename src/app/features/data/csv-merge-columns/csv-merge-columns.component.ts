import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_MERGE_COLUMNS_DEFINITION } from './csv-merge-columns.definition';
import { mergeCsvColumns } from './csv-merge-columns.logic';

@Component({
  selector: 'fx-feat-csv-merge-columns',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-merge-columns.component.html',
  styleUrl: './csv-merge-columns.component.scss',
})
export class CsvMergeColumnsComponent {
  readonly definition = CSV_MERGE_COLUMNS_DEFINITION;
  readonly rawCsv = signal('nombre,apellido,ciudad\nAna,Perez,Madrid\nLuis,Gomez,Lima');
  readonly colA = signal(0);
  readonly colB = signal(1);
  readonly separator = signal(' ');
  readonly newHeader = signal('nombre_completo');
  readonly headers = computed(() => parseCsvTable(this.rawCsv()).headers);
  readonly output = computed(() => mergeCsvColumns(this.rawCsv(), this.colA(), this.colB(), this.separator(), this.newHeader()));

  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
  onNum(t: { set(v: number): void }, e: Event): void { t.set(Number((e.target as HTMLSelectElement).value)); }
  onStr(t: { set(v: string): void }, e: Event): void { t.set((e.target as HTMLInputElement).value); }
}
