import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FACTORIAL_CALCULATOR_DEFINITION } from './factorial-calculator.definition';
import { computeBigFactorial } from './factorial-calculator.logic';

@Component({
  selector: 'fx-factorial-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './factorial-calculator.component.html',
  styleUrl: './factorial-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FactorialCalculatorComponent {
  readonly def = FACTORIAL_CALCULATOR_DEFINITION;
  readonly n = signal(25);
  readonly result = computed(() => computeBigFactorial(this.n()));
  readonly summaryText = computed(() => `${this.n()}! = ${this.result().value}`);
}
