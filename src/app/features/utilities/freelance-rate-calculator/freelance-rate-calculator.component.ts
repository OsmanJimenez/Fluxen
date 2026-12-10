import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FREELANCE_RATE_CALCULATOR_DEFINITION } from './freelance-rate-calculator.definition';
import { computeFreelanceRate } from './freelance-rate-calculator.logic';

@Component({
  selector: 'fx-freelance-rate-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './freelance-rate-calculator.component.html',
  styleUrl: './freelance-rate-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FreelanceRateCalculatorComponent {
  readonly def = FREELANCE_RATE_CALCULATOR_DEFINITION;
  readonly targetNetAnnual = signal(60000);
  readonly annualExpenses = signal(6000);
  readonly taxRatePct = signal(25);
  readonly billableHoursPerWeek = signal(30);
  readonly workingWeeks = signal(46);
  readonly result = computed(() => computeFreelanceRate(this.targetNetAnnual(), this.annualExpenses(), this.taxRatePct(), this.billableHoursPerWeek(), this.workingWeeks()));
  readonly summaryText = computed(() => `Tarifa/hora: ${this.result().hourlyRate.toFixed(2)} | Día (8h): ${this.result().dayRate.toFixed(2)} | Facturación bruta anual: ${this.result().grossAnnual.toFixed(0)}`);
}
