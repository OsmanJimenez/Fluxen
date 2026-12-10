import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_ANALYZER_DEFINITION } from './csv-analyzer.definition';
import { analyzeCsvColumns } from './csv-analyzer.logic';

@Component({
  selector: 'fx-feat-csv-analyzer',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-analyzer.component.html',
  styleUrl: './csv-analyzer.component.scss',
})
export class CsvAnalyzerComponent {
  readonly definition = CSV_ANALYZER_DEFINITION;
  readonly rawCsv = signal("producto,categoria,precio,unidades\nTeclado,Perifericos,85,12\nMouse,Perifericos,42,25\nMonitor,Pantallas,320,6\nCable USB-C,Accesorios,15,50\nMouse,Perifericos,42,25");
  readonly report = computed(() => analyzeCsvColumns(this.rawCsv()));
  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
}
