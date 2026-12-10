import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_STUDIO_DEFINITION } from './csv-studio.definition';
import { buildCsvStudioPreview } from './csv-studio.logic';

@Component({
  selector: 'fx-feat-csv-studio',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-studio.component.html',
  styleUrl: './csv-studio.component.scss',
})
export class CsvStudioComponent {
  readonly definition = CSV_STUDIO_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly query = signal('');
  readonly view = computed(() => buildCsvStudioPreview(this.rawCsv(), this.query()));

  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
  onQuery(e: Event): void { this.query.set((e.target as HTMLInputElement).value); }
  downloadCsv(): void { triggerBlobDownload(new Blob([this.rawCsv()], { type: 'text/csv;charset=utf-8' }), 'dataset.csv'); }
}
