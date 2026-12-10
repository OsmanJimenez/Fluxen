import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MODULO_CALCULATOR_DEFINITION } from './modulo-calculator.definition';
import { computeModulo } from './modulo-calculator.logic';

@Component({
  selector: 'fx-modulo-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './modulo-calculator.component.html',
  styleUrl: './modulo-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModuloCalculatorComponent {
  readonly def = MODULO_CALCULATOR_DEFINITION;
  readonly dividend = signal(-17);
  readonly divisor = signal(5);
  readonly result = computed(() => computeModulo(this.dividend(), this.divisor()));
  readonly summaryText = computed(() => `${this.dividend()} mod ${this.divisor()} = ${this.result().modulo} | Residuo: ${this.result().remainder} | Cociente: ${this.result().quotient}`);
}
