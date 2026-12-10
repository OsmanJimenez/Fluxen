import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_VALIDATOR_DEFINITION } from './csv-validator.definition';
import { validateCsvSyntax } from './csv-validator.logic';

@Component({
  selector: 'fx-feat-csv-validator',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-validator.component.html',
  styleUrl: './csv-validator.component.scss',
})
export class CsvValidatorComponent {
  readonly definition = CSV_VALIDATOR_DEFINITION;
  readonly rawCsv = signal('id,nombre,nombre\n1,Ana,Extra\n2,SoloDos');
  readonly report = computed(() => validateCsvSyntax(this.rawCsv()));
  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
}
