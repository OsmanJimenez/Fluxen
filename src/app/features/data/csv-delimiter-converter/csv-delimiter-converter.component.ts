import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_DELIMITER_CONVERTER_DEFINITION } from './csv-delimiter-converter.definition';
import { convertCsvDelimiter } from './csv-delimiter-converter.logic';

@Component({
  selector: 'fx-feat-csv-delimiter-converter',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-delimiter-converter.component.html',
  styleUrl: './csv-delimiter-converter.component.scss',
})
export class CsvDelimiterConverterComponent {
  readonly definition = CSV_DELIMITER_CONVERTER_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly targetDelimiter = signal<',' | ';' | '\t' | '|'>(';');
  readonly output = computed(() => convertCsvDelimiter(this.rawCsv(), this.targetDelimiter()));
  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
  onDelim(e: Event): void { this.targetDelimiter.set((e.target as HTMLSelectElement).value as ',' | ';' | '\t' | '|'); }
}
