import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXPONENT_CALCULATOR_DEFINITION } from './exponent-calculator.definition';
import { computeExponentAndRoot } from './exponent-calculator.logic';

@Component({
  selector: 'fx-exponent-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './exponent-calculator.component.html',
  styleUrl: './exponent-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExponentCalculatorComponent {
  readonly def = EXPONENT_CALCULATOR_DEFINITION;
  readonly base = signal(2);
  readonly exponent = signal(10);
  readonly result = computed(() => computeExponentAndRoot(this.base(), this.exponent()));
  readonly summaryText = computed(() => `${this.base()}^${this.exponent()} = ${this.result().power} | raíz = ${this.result().nthRoot}`);
}
