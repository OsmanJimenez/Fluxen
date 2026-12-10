import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SCIENTIFIC_CALCULATOR_DEFINITION } from './scientific-calculator.definition';
import { evaluateScientific } from './scientific-calculator.logic';

@Component({
  selector: 'fx-scientific-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './scientific-calculator.component.html',
  styleUrl: './scientific-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScientificCalculatorComponent {
  readonly def = SCIENTIFIC_CALCULATOR_DEFINITION;
  readonly expression = signal('sin(pi / 6) + sqrt(144) + 5!');
  readonly angleMode = signal<'rad' | 'deg'>('rad');
  readonly varX = signal(4);
  readonly history = signal<Array<{ expr: string; out: string }>>([]);
  readonly evalState = computed(() => evaluateScientific(this.expression(), this.angleMode(), { x: this.varX() }));
  saveHistory() {
    const s = this.evalState();
    if (!s.error) this.history.update((h) => [{ expr: this.expression(), out: String(s.value) }, ...h].slice(0, 12));
  }
}
