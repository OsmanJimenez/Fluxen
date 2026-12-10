import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { INFLATION_CALCULATOR_DEFINITION } from './inflation-calculator.definition';
import { computeInflation } from './inflation-calculator.logic';

@Component({
  selector: 'fx-inflation-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './inflation-calculator.component.html',
  styleUrl: './inflation-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InflationCalculatorComponent {
  readonly def = INFLATION_CALCULATOR_DEFINITION;
  readonly amount = signal(1000);
  readonly ratePct = signal(3.5);
  readonly years = signal(10);
  readonly result = computed(() => computeInflation(this.amount(), this.ratePct(), this.years()));
  readonly summaryText = computed(() => `Costo futuro: ${this.result().futureCost.toFixed(2)} | Poder adquisitivo: ${this.result().purchasingPower.toFixed(2)}`);
}
