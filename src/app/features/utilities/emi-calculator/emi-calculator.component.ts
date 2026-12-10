import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EMI_CALCULATOR_DEFINITION } from './emi-calculator.definition';
import { computeEmi } from './emi-calculator.logic';

@Component({
  selector: 'fx-emi-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './emi-calculator.component.html',
  styleUrl: './emi-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmiCalculatorComponent {
  readonly def = EMI_CALCULATOR_DEFINITION;
  readonly principal = signal(25000);
  readonly annualRate = signal(9.5);
  readonly months = signal(48);
  readonly result = computed(() => computeEmi(this.principal(), this.annualRate(), this.months()));
  readonly summaryText = computed(() => `EMI: ${this.result().emi.toFixed(2)} | Total: ${this.result().totalPayment.toFixed(2)} | Intereses: ${this.result().totalInterest.toFixed(2)}`);
}
