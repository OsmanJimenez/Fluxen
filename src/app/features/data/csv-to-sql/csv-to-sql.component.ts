import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_TO_SQL_DEFINITION } from './csv-to-sql.definition';
import { convertCsvToSql } from './csv-to-sql.logic';

@Component({
  selector: 'fx-feat-csv-to-sql',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-to-sql.component.html',
  styleUrl: './csv-to-sql.component.scss',
})
export class CsvToSqlComponent {
  readonly definition = CSV_TO_SQL_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly tableName = signal('productos');
  readonly includeCreate = signal(true);
  readonly sqlOutput = computed(() => convertCsvToSql(this.rawCsv(), this.tableName(), this.includeCreate()));

  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
  onTable(e: Event): void { this.tableName.set((e.target as HTMLInputElement).value); }
}
