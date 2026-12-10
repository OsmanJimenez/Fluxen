import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_TO_TSV_DEFINITION } from './csv-to-tsv.definition';
import { convertCsvToTsv } from './csv-to-tsv.logic';

@Component({
  selector: 'fx-feat-csv-to-tsv',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-to-tsv.component.html',
  styleUrl: './csv-to-tsv.component.scss',
})
export class CsvToTsvComponent {
  readonly definition = CSV_TO_TSV_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly tsvOutput = computed(() => convertCsvToTsv(this.rawCsv()));
  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
}
