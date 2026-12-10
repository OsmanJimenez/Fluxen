import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ELECTRICITY_COST_CALCULATOR_DEFINITION } from './electricity-cost-calculator.definition';
import { computeElectricityCost } from './electricity-cost-calculator.logic';

@Component({
  selector: 'fx-electricity-cost-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './electricity-cost-calculator.component.html',
  styleUrl: './electricity-cost-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ElectricityCostCalculatorComponent {
  readonly def = ELECTRICITY_COST_CALCULATOR_DEFINITION;
  readonly watts = signal(150);
  readonly hoursPerDay = signal(8);
  readonly costPerKwh = signal(0.18);
  readonly result = computed(() => computeElectricityCost(this.watts(), this.hoursPerDay(), this.costPerKwh()));
  readonly summaryText = computed(() => `Día: ${this.result().dailyCost.toFixed(2)} (${this.result().dailyKwh.toFixed(2)} kWh) | Mes: ${this.result().monthlyCost.toFixed(2)} | Año: ${this.result().yearlyCost.toFixed(2)}`);
}
