import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SIP_CALCULATOR_DEFINITION } from './sip-calculator.definition';
import { computeSip } from './sip-calculator.logic';

@Component({
  selector: 'fx-sip-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './sip-calculator.component.html',
  styleUrl: './sip-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SipCalculatorComponent {
  readonly def = SIP_CALCULATOR_DEFINITION;
  readonly monthly = signal(500);
  readonly annualReturn = signal(12);
  readonly years = signal(10);
  readonly result = computed(() => computeSip(this.monthly(), this.annualReturn(), this.years()));
}
