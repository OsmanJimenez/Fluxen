import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MORTGAGE_CALCULATOR_DEFINITION } from './mortgage-calculator.definition';
import { computeMortgage } from './mortgage-calculator.logic';

@Component({
  selector: 'fx-mortgage-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './mortgage-calculator.component.html',
  styleUrl: './mortgage-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MortgageCalculatorComponent {
  readonly def = MORTGAGE_CALCULATOR_DEFINITION;
  readonly homePrice = signal(350000);
  readonly downPaymentPct = signal(20);
  readonly annualRate = signal(6.5);
  readonly years = signal(30);
  readonly annualTax = signal(3600);
  readonly result = computed(() => computeMortgage(this.homePrice(), this.downPaymentPct(), this.annualRate(), this.years(), this.annualTax()));
  readonly summaryText = computed(() => `Hipoteca mensual: ${this.result().totalMonthly.toFixed(2)} (P&I ${this.result().principalAndInterest.toFixed(2)}) | Interés total: ${this.result().totalInterest.toFixed(2)}`);
}
