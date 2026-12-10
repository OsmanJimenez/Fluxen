import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { LOGARITHM_CALCULATOR_DEFINITION } from './logarithm-calculator.definition';
import { computeLogarithms } from './logarithm-calculator.logic';

@Component({
  selector: 'fx-logarithm-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './logarithm-calculator.component.html',
  styleUrl: './logarithm-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogarithmCalculatorComponent {
  readonly def = LOGARITHM_CALCULATOR_DEFINITION;
  readonly x = signal(1024);
  readonly base = signal(2);
  readonly result = computed(() => computeLogarithms(this.x(), this.base()));
  readonly summaryText = computed(() => `log_${this.base()}(${this.x()}) = ${this.result().logBase} | ln = ${this.result().ln.toFixed(6)} | log10 = ${this.result().log10.toFixed(6)}`);
}
