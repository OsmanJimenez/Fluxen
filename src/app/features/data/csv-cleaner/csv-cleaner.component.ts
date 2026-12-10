import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_CLEANER_DEFINITION } from './csv-cleaner.definition';
import { cleanCsvDataset } from './csv-cleaner.logic';

@Component({
  selector: 'fx-feat-csv-cleaner',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-cleaner.component.html',
  styleUrl: './csv-cleaner.component.scss',
})
export class CsvCleanerComponent {
  readonly definition = CSV_CLEANER_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly trimCells = signal(true);
  readonly removeDuplicates = signal(true);
  readonly snakeCaseHeaders = signal(false);

  readonly result = computed(() =>
    cleanCsvDataset(this.rawCsv(), {
      trimCells: this.trimCells(),
      removeDuplicates: this.removeDuplicates(),
      snakeCaseHeaders: this.snakeCaseHeaders(),
    }),
  );
  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
}
