import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FUEL_COST_CALCULATOR_DEFINITION } from './fuel-cost-calculator.definition';
import { computeFuelCost } from './fuel-cost-calculator.logic';

@Component({
  selector: 'fx-fuel-cost-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './fuel-cost-calculator.component.html',
  styleUrl: './fuel-cost-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FuelCostCalculatorComponent {
  readonly def = FUEL_COST_CALCULATOR_DEFINITION;
  readonly distanceKm = signal(420);
  readonly litersPer100Km = signal(7.2);
  readonly pricePerLiter = signal(1.55);
  readonly result = computed(() => computeFuelCost(this.distanceKm(), this.litersPer100Km(), this.pricePerLiter()));
  readonly summaryText = computed(() => `Combustible: ${this.result().litersNeeded.toFixed(2)} L | Costo total: ${this.result().totalCost.toFixed(2)}`);
}
