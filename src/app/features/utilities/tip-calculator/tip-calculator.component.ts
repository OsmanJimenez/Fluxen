import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TIP_CALCULATOR_DEFINITION } from './tip-calculator.definition';
import { computeTip } from './tip-calculator.logic';

@Component({
  selector: 'fx-tip-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './tip-calculator.component.html',
  styleUrl: './tip-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TipCalculatorComponent {
  readonly def = TIP_CALCULATOR_DEFINITION;
  readonly amount = signal(85);
  readonly tipPct = signal(18);
  readonly split = signal(2);
  readonly result = computed(() => computeTip(this.amount(), this.tipPct(), this.split()));
}
