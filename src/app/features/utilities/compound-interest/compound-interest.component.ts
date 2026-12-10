import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { COMPOUND_INTEREST_DEFINITION } from './compound-interest.definition';
import { computeCompoundInterest } from './compound-interest.logic';

@Component({
  selector: 'fx-compound-interest',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './compound-interest.component.html',
  styleUrl: './compound-interest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompoundInterestComponent {
  readonly def = COMPOUND_INTEREST_DEFINITION;
  readonly principal = signal(10000);
  readonly monthly = signal(200);
  readonly annualRate = signal(8);
  readonly years = signal(10);
  readonly compoundsPerYear = signal(12);
  readonly result = computed(() => computeCompoundInterest(this.principal(), this.monthly(), this.annualRate(), this.years(), this.compoundsPerYear()));
  readonly summaryText = computed(() => `Monto final: ${this.result().finalAmount.toFixed(2)} | Aportado: ${this.result().totalContributed.toFixed(2)} | Intereses: ${this.result().totalInterest.toFixed(2)}`);
}
