import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_DUPLICATES_DEFINITION } from './csv-duplicates.definition';
import { findAndRemoveCsvDuplicates } from './csv-duplicates.logic';

@Component({
  selector: 'fx-feat-csv-duplicates',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-duplicates.component.html',
  styleUrl: './csv-duplicates.component.scss',
})
export class CsvDuplicatesComponent {
  readonly definition = CSV_DUPLICATES_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly report = computed(() => findAndRemoveCsvDuplicates(this.rawCsv()));
  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
}
