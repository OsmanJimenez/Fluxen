import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_FORMATTER_DEFINITION } from './csv-formatter.definition';
import { formatCsvString } from './csv-formatter.logic';

@Component({
  selector: 'fx-feat-csv-formatter',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-formatter.component.html',
  styleUrl: './csv-formatter.component.scss',
})
export class CsvFormatterComponent {
  readonly definition = CSV_FORMATTER_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly quoteAll = signal(true);
  readonly trimCells = signal(true);
  readonly newline = signal<'\n' | '\r\n'>('\n');
  readonly output = computed(() =>
    formatCsvString(this.rawCsv(), { quoteAll: this.quoteAll(), trimCells: this.trimCells(), newline: this.newline() }),
  );
  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
  onNl(e: Event): void { this.newline.set((e.target as HTMLSelectElement).value as '\n' | '\r\n'); }
}
