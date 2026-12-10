import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FRACTION_CALCULATOR_DEFINITION } from './fraction-calculator.definition';
import { computeFraction } from './fraction-calculator.logic';

@Component({
  selector: 'fx-fraction-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './fraction-calculator.component.html',
  styleUrl: './fraction-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FractionCalculatorComponent {
  readonly def = FRACTION_CALCULATOR_DEFINITION;
  readonly n1 = signal(3);
  readonly d1 = signal(4);
  readonly op = signal<'+' | '-' | '*' | '/'>('+');
  readonly n2 = signal(5);
  readonly d2 = signal(6);
  readonly result = computed(() => computeFraction(this.n1(), this.d1(), this.op(), this.n2(), this.d2()));
  readonly summaryText = computed(() => `${this.result().simplified} (= ${this.result().decimal.toFixed(6)})`);
}
