import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_MISSING_DEFINITION } from './csv-missing.definition';
import { analyzeMissingCells } from './csv-missing.logic';

@Component({
  selector: 'fx-feat-csv-missing',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-missing.component.html',
  styleUrl: './csv-missing.component.scss',
})
export class CsvMissingComponent {
  readonly definition = CSV_MISSING_DEFINITION;
  readonly rawCsv = signal('id,email,telefono\n1,a@b.com,555-01\n2,,555-02\n3,c@d.com,');
  readonly stats = computed(() => analyzeMissingCells(this.rawCsv()));
  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
}
