import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_SORT_FILTER_DEFINITION } from './csv-sort-filter.definition';
import { sortAndFilterCsv } from './csv-sort-filter.logic';

@Component({
  selector: 'fx-feat-csv-sort-filter',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-sort-filter.component.html',
  styleUrl: './csv-sort-filter.component.scss',
})
export class CsvSortFilterComponent {
  readonly definition = CSV_SORT_FILTER_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly sortCol = signal(2);
  readonly direction = signal<'asc' | 'desc'>('desc');
  readonly filterQuery = signal('');
  readonly headers = computed(() => parseCsvTable(this.rawCsv()).headers);
  readonly result = computed(() => sortAndFilterCsv(this.rawCsv(), this.sortCol(), this.direction(), this.filterQuery()));

  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
  onCol(e: Event): void { this.sortCol.set(Number((e.target as HTMLSelectElement).value)); }
  onDir(e: Event): void { this.direction.set((e.target as HTMLSelectElement).value as 'asc' | 'desc'); }
  onFilter(e: Event): void { this.filterQuery.set((e.target as HTMLInputElement).value); }
}
