import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SCIENTIFIC_CALCULATOR_PRO_DEFINITION } from './scientific-calculator-pro.definition';
import { evaluateScientific } from './scientific-calculator-pro.logic';

@Component({
  selector: 'fx-scientific-calculator-pro',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './scientific-calculator-pro.component.html',
  styleUrl: './scientific-calculator-pro.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScientificCalculatorProComponent {
  readonly def = SCIENTIFIC_CALCULATOR_PRO_DEFINITION;
  readonly expression = signal('sin(30) + log10(1000) + x^2');
  readonly angleMode = signal<'rad' | 'deg'>('deg');
  readonly varX = signal(4);
  readonly history = signal<Array<{ expr: string; out: string }>>([]);
  readonly evalState = computed(() => evaluateScientific(this.expression(), this.angleMode(), { x: this.varX() }));
  saveHistory() {
    const s = this.evalState();
    if (!s.error) this.history.update((h) => [{ expr: this.expression(), out: String(s.value) }, ...h].slice(0, 12));
  }
}
