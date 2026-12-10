import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TSV_TO_CSV_DEFINITION } from './tsv-to-csv.definition';
import { convertTsvToCsv } from './tsv-to-csv.logic';

@Component({
  selector: 'fx-feat-tsv-to-csv',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tsv-to-csv.component.html',
  styleUrl: './tsv-to-csv.component.scss',
})
export class TsvToCsvComponent {
  readonly definition = TSV_TO_CSV_DEFINITION;
  readonly rawTsv = signal('nombre\tciudad\tnota\nAna\tMadrid, ES\tExcelente');
  readonly csvOutput = computed(() => convertTsvToCsv(this.rawTsv()));
  onInput(e: Event): void { this.rawTsv.set((e.target as HTMLTextAreaElement).value); }
}
