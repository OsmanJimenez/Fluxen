import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_TO_JSON_DEFINITION } from './csv-to-json.definition';
import { convertCsvToJson } from './csv-to-json.logic';

@Component({
  selector: 'fx-feat-csv-to-json',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-to-json.component.html',
  styleUrl: './csv-to-json.component.scss',
})
export class CsvToJsonComponent {
  readonly definition = CSV_TO_JSON_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly autoType = signal(true);
  readonly jsonOutput = computed(() => convertCsvToJson(this.rawCsv(), this.autoType()));

  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
  download(): void { triggerBlobDownload(new Blob([this.jsonOutput()], { type: 'application/json' }), 'data.json'); }
}
