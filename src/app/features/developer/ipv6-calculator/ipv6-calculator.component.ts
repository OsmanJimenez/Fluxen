import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IPV6_CALCULATOR_DEFINITION } from './ipv6-calculator.definition';
import { analyzeIpv6 } from './ipv6-calculator.logic';
@Component({
  selector: 'fx-ipv6-calculator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './ipv6-calculator.component.html',
  styleUrl: './ipv6-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Ipv6CalculatorComponent {
  readonly def = IPV6_CALCULATOR_DEFINITION;
  readonly addr = signal('2001:db8:0:0:0:ff00:42:8329');
  readonly res = computed(() => analyzeIpv6(this.addr()));
}
