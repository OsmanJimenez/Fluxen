import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { LOAN_CALCULATOR_DEFINITION } from './loan-calculator.definition';
import { computeLoanSchedule } from './loan-calculator.logic';

@Component({
  selector: 'fx-loan-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './loan-calculator.component.html',
  styleUrl: './loan-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoanCalculatorComponent {
  readonly def = LOAN_CALCULATOR_DEFINITION;
  readonly principal = signal(20000);
  readonly annualRate = signal(7.5);
  readonly years = signal(5);
  readonly result = computed(() => computeLoanSchedule(this.principal(), this.annualRate(), this.years()));
  readonly summaryText = computed(() => `Cuota mensual: ${this.result().monthlyPayment.toFixed(2)} | Total intereses: ${this.result().totalInterest.toFixed(2)}`);
}
